// Stories of the prophets: chapter progress and quiz marks. Quizzes are marked
// here (the answers come from src/stories) so XP can't be faked. A chapter
// opens only after the one before it, and a story after the story before it.
import { CHAPTER_XP, STORIES, STORY_XP } from "../src/stories/all.js";
import { PROPHETS, UNLOCK_ALL } from "../src/stories/prophets.js";
import { BOSS_XP } from "../src/stories/extras.js";

// Boss quiz: 10 questions from the whole story, 15 seconds each.
export const BOSS_Q = 10, BOSS_SECONDS = 15;
// The week starts on Monday (UTC).
export function weekKey(t = Date.now()) {
  const d = new Date(t);
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

export const STORY_TABLES = [
  `CREATE TABLE IF NOT EXISTS story_progress (
    user_id INTEGER NOT NULL,
    story TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    done_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, story, chapter)
  )`,
  `CREATE TABLE IF NOT EXISTS story_boss (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    story TEXT NOT NULL,
    picks TEXT NOT NULL,
    started INTEGER NOT NULL,
    finished INTEGER,
    score INTEGER,
    total INTEGER,
    points INTEGER,
    week TEXT NOT NULL,
    class_code TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS story_boss_week ON story_boss (week, user_id)`,
  `CREATE TABLE IF NOT EXISTS story_classes (
    code TEXT PRIMARY KEY,
    teacher_id INTEGER NOT NULL,
    story TEXT NOT NULL,
    name TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
];

export function storyRoutes({ json, readJson, currentUser }) {
  const need = (fn) => async (request, env) => {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    return fn(request, env, user);
  };
  const qp = (request, k) => new URL(request.url).searchParams.get(k) || "";
  const storyDone = async (env, userId, story) => {
    const { results } = await env.DB.prepare("SELECT chapter FROM story_progress WHERE user_id = ? AND story = ?").bind(userId, story.id).all();
    return story.chapters.every((c) => results.some((r) => r.chapter === c.n));
  };
  // Stories picked as study material for a competition that hasn't finished
  // are open to everyone, so players can revise them even if they haven't
  // reached that prophet on their journey yet.
  const competitionStories = async (env) => {
    try {
      const { results } = await env.DB.prepare("SELECT materials_json FROM competitions WHERE status != 'published' AND ends_at >= ?").bind(new Date().toISOString()).all();
      const ids = new Set();
      for (const r of results) {
        try { for (const k of JSON.parse(r.materials_json || "[]")) if (String(k).startsWith("story:")) ids.add(String(k).slice(6)); } catch { /* bad row */ }
      }
      return [...ids];
    } catch { return []; } // no competitions table yet
  };
  return {
    // ---------- Boss quiz ----------
    "POST /api/stories/boss/start": need(async (request, env, user) => {
      const b = (await readJson(request)) || {};
      const story = STORIES[String(b.story || "")];
      if (!story) return json({ error: "Story not found." }, 404);
      let code = String(b.classCode || "").trim().toUpperCase().slice(0, 8) || null;
      if (code) {
        const cls = await env.DB.prepare("SELECT story FROM story_classes WHERE code = ?").bind(code).first();
        if (!cls) return json({ error: "That class code was not found." }, 404);
        if (cls.story !== story.id) return json({ error: "That class code is for a different story." }, 400);
      }
      // A teacher's class code opens the boss quiz even if the story isn't finished.
      if (!UNLOCK_ALL && user.role !== "admin" && !code && !(await storyDone(env, user.id, story)) && !(await competitionStories(env)).includes(story.id)) {
        return json({ error: "Finish the whole story first, then face the boss quiz." }, 403);
      }
      const pool = story.chapters.flatMap((c) => c.quiz.map((_, i) => [c.n, i]));
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      const picks = pool.slice(0, BOSS_Q);
      const r = await env.DB.prepare("INSERT INTO story_boss (user_id, story, picks, started, week, class_code) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(user.id, story.id, JSON.stringify(picks), Date.now(), weekKey(), code).run();
      return json({ run: r.meta.last_row_id, picks, seconds: BOSS_SECONDS });
    }),

    "POST /api/stories/boss/submit": need(async (request, env, user) => {
      const b = (await readJson(request)) || {};
      const row = await env.DB.prepare("SELECT * FROM story_boss WHERE id = ? AND user_id = ?").bind(Number(b.run) || 0, user.id).first();
      if (!row) return json({ error: "Quiz not found." }, 404);
      if (row.finished) return json({ error: "This quiz was already handed in." }, 409);
      const story = STORIES[row.story];
      const picks = JSON.parse(row.picks);
      const answers = Array.isArray(b.answers) ? b.answers : [];
      const limit = picks.length * BOSS_SECONDS * 1000;
      const used = Date.now() - row.started;
      // A little slack for slow networks; far too late counts as zero.
      const late = used > limit + 20000;
      let score = 0;
      picks.forEach(([n, i], k) => {
        const q = story.chapters.find((c) => c.n === n)?.quiz[i];
        if (!late && q && answers[k] === q[2]) score += 1;
      });
      const left = Math.max(0, Math.round((limit - used) / 1000));
      const points = score * 10 + (score ? Math.min(left, picks.length * BOSS_SECONDS) : 0);
      const perfect = score === picks.length;
      const had = perfect && await env.DB.prepare("SELECT 1 FROM story_boss WHERE user_id = ? AND story = ? AND score = total AND finished IS NOT NULL").bind(user.id, story.id).first();
      await env.DB.prepare("UPDATE story_boss SET finished = ?, score = ?, total = ?, points = ? WHERE id = ?").bind(Date.now(), score, picks.length, points, row.id).run();
      const xp = perfect && !had ? BOSS_XP : 0;
      if (xp) await env.DB.prepare("UPDATE users SET xp = xp + ? WHERE id = ?").bind(xp, user.id).run();
      return json({ score, total: picks.length, points, perfect, badgeNew: !!xp, xp, late });
    }),

    "GET /api/stories/boss/badges": need(async (request, env, user) => {
      const { results } = await env.DB.prepare("SELECT story, MAX(points) AS best, MAX(score = total) AS perfect FROM story_boss WHERE user_id = ? AND finished IS NOT NULL GROUP BY story").bind(user.id).all();
      return json({ badges: results.filter((r) => r.perfect).map((r) => r.story), best: Object.fromEntries(results.map((r) => [r.story, r.best])) });
    }),

    // Weekly leaderboard: each person's best boss score per story this week, added up.
    "GET /api/stories/weekly": need(async (request, env, user) => {
      const week = weekKey();
      const friends = qp(request, "scope") !== "all";
      const sql = `SELECT u.id, u.name, SUM(b.best) AS points, COUNT(*) AS stories FROM
        (SELECT user_id, story, MAX(points) AS best FROM story_boss WHERE week = ? AND finished IS NOT NULL GROUP BY user_id, story) b
        JOIN users u ON u.id = b.user_id
        WHERE COALESCE(u.is_locked, 0) = 0 ${friends ? `AND (u.id = ? OR u.id IN (SELECT friend_id FROM friendships WHERE user_id = ? AND status = 'accepted') OR u.id IN (SELECT user_id FROM friendships WHERE friend_id = ? AND status = 'accepted'))` : ""}
        GROUP BY u.id ORDER BY points DESC, u.id ASC LIMIT 50`;
      const st = env.DB.prepare(sql);
      const { results } = await (friends ? st.bind(week, user.id, user.id, user.id) : st.bind(week)).all();
      const ends = new Date(Date.parse(week + "T00:00:00Z") + 7 * 864e5).toISOString();
      return json({ week, ends, me: user.id, top: results.map((r, i) => ({ rank: i + 1, id: r.id, name: r.name, points: r.points, stories: r.stories })) });
    }),

    // ---------- Teacher pack: class codes and results ----------
    "POST /api/stories/class": need(async (request, env, user) => {
      const b = (await readJson(request)) || {};
      const story = STORIES[String(b.story || "")];
      if (!story) return json({ error: "Story not found." }, 404);
      const name = String(b.name || "").trim().slice(0, 60) || "My class";
      const abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
      let code = "";
      for (let t = 0; t < 5; t++) {
        code = Array.from(crypto.getRandomValues(new Uint8Array(6)), (x) => abc[x % abc.length]).join("");
        if (!(await env.DB.prepare("SELECT 1 FROM story_classes WHERE code = ?").bind(code).first())) break;
      }
      await env.DB.prepare("INSERT INTO story_classes (code, teacher_id, story, name) VALUES (?, ?, ?, ?)").bind(code, user.id, story.id, name).run();
      return json({ code, story: story.id, name });
    }),

    "GET /api/stories/classes": need(async (request, env, user) => {
      const { results } = await env.DB.prepare(`SELECT c.code, c.story, c.name, c.created_at, (SELECT COUNT(DISTINCT user_id) FROM story_boss b WHERE b.class_code = c.code AND b.finished IS NOT NULL) AS students
        FROM story_classes c WHERE c.teacher_id = ? ORDER BY c.created_at DESC LIMIT 50`).bind(user.id).all();
      return json({ classes: results });
    }),

    "GET /api/stories/class": need(async (request, env, user) => {
      const code = qp(request, "code").toUpperCase();
      const cls = await env.DB.prepare("SELECT * FROM story_classes WHERE code = ?").bind(code).first();
      if (!cls) return json({ error: "Class not found." }, 404);
      if (cls.teacher_id !== user.id && user.role !== "admin") return json({ error: "Only the teacher can see the results." }, 403);
      const { results } = await env.DB.prepare(`SELECT u.id, u.name, MAX(b.score) AS best, MAX(b.total) AS total, COUNT(*) AS tries, MAX(b.finished) AS last
        FROM story_boss b JOIN users u ON u.id = b.user_id WHERE b.class_code = ? AND b.finished IS NOT NULL GROUP BY u.id ORDER BY best DESC, last ASC`).bind(code).all();
      return json({ class: { code: cls.code, story: cls.story, name: cls.name }, results });
    }),

    "GET /api/stories/progress": async (request, env) => {
      const user = await currentUser(request, env);
      if (!user) return json({ error: "Please log in." }, 401);
      const { results } = await env.DB.prepare("SELECT story, chapter, score, total FROM story_progress WHERE user_id = ?").bind(user.id).all();
      const progress = {};
      for (const r of results) (progress[r.story] ||= {})[r.chapter] = { score: r.score, total: r.total };
      // Admins can open every story and chapter (testing); others follow the journey.
      return json({ progress, open: user.role === "admin" ? PROPHETS.map((p) => p.id) : await competitionStories(env) });
    },

    "POST /api/stories/chapter": async (request, env) => {
      const user = await currentUser(request, env);
      if (!user) return json({ error: "Please log in." }, 401);
      const b = (await readJson(request)) || {};
      const story = STORIES[String(b.story || "")];
      const chapter = story?.chapters.find((c) => c.n === Number(b.chapter));
      if (!chapter) return json({ error: "Chapter not found." }, 404);

      const { results } = await env.DB.prepare("SELECT story, chapter, score FROM story_progress WHERE user_id = ?").bind(user.id).all();
      const done = (s, n) => results.some((r) => r.story === s && r.chapter === n);
      // The story before this one must be finished, and so must the chapter before.
      const idx = PROPHETS.findIndex((p) => p.id === story.id);
      const free = UNLOCK_ALL || user.role === "admin" || (await competitionStories(env)).includes(story.id);
      if (idx > 0 && !free) {
        const prev = STORIES[PROPHETS[idx - 1].id];
        if (prev && !prev.chapters.every((c) => done(prev.id, c.n))) return json({ error: "Finish the story before this one first." }, 403);
      }
      if (!free && chapter.n > 1 && !done(story.id, chapter.n - 1)) return json({ error: "Finish the chapter before this one first." }, 403);

      const answers = Array.isArray(b.answers) ? b.answers : [];
      const score = chapter.quiz.filter((q, i) => answers[i] === q[2]).length;
      const total = chapter.quiz.length;
      const passed = score >= total - 1;
      if (!passed) return json({ passed, score, total, xp: 0 });

      const first = !done(story.id, chapter.n);
      const prevBest = results.find((r) => r.story === story.id && r.chapter === chapter.n)?.score || 0;
      await env.DB.prepare("INSERT OR REPLACE INTO story_progress (user_id, story, chapter, score, total) VALUES (?, ?, ?, ?, ?)")
        .bind(user.id, story.id, chapter.n, Math.max(score, prevBest), total).run();
      let xp = first ? CHAPTER_XP : 0;
      const storyDone = story.chapters.every((c) => c.n === chapter.n || done(story.id, c.n));
      if (first && storyDone) xp += STORY_XP;
      if (xp) await env.DB.prepare("UPDATE users SET xp = xp + ? WHERE id = ?").bind(xp, user.id).run();
      return json({ passed, score, total, xp, storyDone });
    },
  };
}
