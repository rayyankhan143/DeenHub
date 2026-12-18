// Live class quiz (like a quiz-show game in class): a teacher writes questions,
// gets a join code, and students type the code on /quiz. Each student gets one
// question at a time; the right answer only leaves the server after they answer.
// Points: 500 for a right answer + up to 500 more for speed (20 seconds a question).
// The teacher's board (/classes/quiz/:id) refreshes every few seconds and shows
// every student's answers, score and time.
import { cleanExam, newCode } from "./spaces.js";
import { needPlan } from "./plans.js";

export const LIVE_TABLES = [
  `CREATE TABLE IF NOT EXISTS live_quizzes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    teacher_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    questions_json TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS live_quiz_players (
    quiz_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    joined_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (quiz_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS live_quiz_answers (
    quiz_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    q INTEGER NOT NULL,
    shown_at INTEGER NOT NULL,
    picked INTEGER,
    ms INTEGER,
    points INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (quiz_id, user_id, q)
  )`,
];

// A live quiz can belong to one of the teacher's classes: its points then count
// towards that class's own Class XP (never the world XP).
export const LIVE_COLUMNS = ["ALTER TABLE live_quizzes ADD COLUMN class_id INTEGER NOT NULL DEFAULT 0"];

export const SECONDS = 20;
const clean = (s, max) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const deenId = (id) => "DH-" + String(id).padStart(5, "0");

export function liveRoutes({ json, readJson, currentUser }) {
  const need = (fn) => async (request, env) => {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    return fn(request, env, user);
  };
  const body = async (request) => (await readJson(request)) || {};
  const qsOf = (z) => { try { return JSON.parse(z.questions_json); } catch { return []; } };
  const byCode = (env, code) => env.DB.prepare("SELECT * FROM live_quizzes WHERE code = ?")
    .bind(clean(code, 10).toUpperCase().replace(/[^A-Z0-9]/g, "")).first();

  // Where a player is: the next question (without its answer), or finished.
  async function state(env, z, user) {
    const qs = qsOf(z);
    const { results } = await env.DB.prepare("SELECT q, picked, points, shown_at FROM live_quiz_answers WHERE quiz_id = ? AND user_id = ? ORDER BY q").bind(z.id, user.id).all();
    const answered = results.filter((r) => r.picked !== null);
    const score = answered.reduce((n, r) => n + r.points, 0);
    const base = { id: z.id, title: z.title, code: z.code, total: qs.length, answered: answered.length, score, seconds: SECONDS };
    if (answered.length >= qs.length) return { ...base, finished: true };
    if (z.status !== "open") return { ...base, closed: true };
    const i = answered.length;
    let row = results.find((r) => r.q === i);
    const now = Date.now();
    if (!row) {
      await env.DB.prepare("INSERT OR IGNORE INTO live_quiz_answers (quiz_id, user_id, q, shown_at) VALUES (?, ?, ?, ?)").bind(z.id, user.id, i, now).run();
      row = { shown_at: now };
    }
    const left = Math.max(0, SECONDS * 1000 - (now - row.shown_at));
    return { ...base, index: i, question: { q: qs[i].q, options: qs[i].options }, ms_left: left };
  }

  return {
    // Teacher: my live quizzes.
    "GET /api/live": need(async (request, env, user) => {
      const { results } = await env.DB.prepare(
        `SELECT z.id, z.title, z.code, z.status, z.created_at, (SELECT COUNT(*) FROM live_quiz_players p WHERE p.quiz_id = z.id) AS players
           FROM live_quizzes z WHERE z.teacher_id = ? ORDER BY z.id DESC LIMIT 30`
      ).bind(user.id).all();
      return json({ quizzes: results });
    }),

    "POST /api/live/create": need(async (request, env, user) => {
      const locked = await needPlan(env, user, "teacher");
      if (locked) return json({ error: locked, need_plan: "teacher" }, 403);
      const b = await body(request);
      const title = clean(b.title, 90);
      if (!title) return json({ error: "Give the quiz a title." }, 400);
      const qs = cleanExam(b.questions);
      if (!qs) return json({ error: "Every question needs its text, at least 2 answers, and the right answer picked." }, 400);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM live_quizzes WHERE teacher_id = ? AND created_at > datetime('now', '-1 day')").bind(user.id).first();
      if (n.n >= 20) return json({ error: "That's 20 quizzes today. Please try again tomorrow." }, 400);
      let classId = Number(b.class_id) || 0;
      if (classId && !(await env.DB.prepare("SELECT 1 FROM classes WHERE id = ? AND teacher_id = ?").bind(classId, user.id).first())) classId = 0;
      const r = await env.DB.prepare("INSERT INTO live_quizzes (teacher_id, title, code, questions_json, class_id) VALUES (?, ?, ?, ?, ?)")
        .bind(user.id, title, await newCode(env, "live_quizzes", "code"), JSON.stringify(qs), classId).run();
      return json({ ok: true, id: r.meta.last_row_id });
    }),

    // Teacher: open/close or delete.
    "POST /api/live/update": need(async (request, env, user) => {
      const b = await body(request);
      const z = await env.DB.prepare("SELECT * FROM live_quizzes WHERE id = ? AND teacher_id = ?").bind(Number(b.id), user.id).first();
      if (!z) return json({ error: "Quiz not found." }, 404);
      if (b.action === "delete") {
        await env.DB.batch([
          env.DB.prepare("DELETE FROM live_quiz_answers WHERE quiz_id = ?").bind(z.id),
          env.DB.prepare("DELETE FROM live_quiz_players WHERE quiz_id = ?").bind(z.id),
          env.DB.prepare("DELETE FROM live_quizzes WHERE id = ?").bind(z.id),
        ]);
      } else {
        await env.DB.prepare("UPDATE live_quizzes SET status = ? WHERE id = ?").bind(b.action === "close" ? "closed" : "open", z.id).run();
      }
      return json({ ok: true });
    }),

    // Teacher: the live board, every student's answers.
    "GET /api/live/board": need(async (request, env, user) => {
      const id = Number(new URL(request.url).searchParams.get("id"));
      const z = await env.DB.prepare("SELECT * FROM live_quizzes WHERE id = ? AND teacher_id = ?").bind(id, user.id).first();
      if (!z) return json({ error: "Quiz not found." }, 404);
      const qs = qsOf(z);
      const [players, answers] = await Promise.all([
        env.DB.prepare("SELECT u.id, u.name FROM live_quiz_players p JOIN users u ON u.id = p.user_id WHERE p.quiz_id = ? ORDER BY p.joined_at").bind(z.id).all(),
        env.DB.prepare("SELECT user_id, q, picked, ms, points FROM live_quiz_answers WHERE quiz_id = ? AND picked IS NOT NULL").bind(z.id).all(),
      ]);
      const by = new Map(players.results.map((p) => [p.id, { id: p.id, name: p.name, deen_id: deenId(p.id), answers: [], score: 0, right: 0, ms: 0 }]));
      for (const a of answers.results) {
        const p = by.get(a.user_id);
        if (!p) continue;
        const right = a.picked === qs[a.q]?.answer;
        p.answers[a.q] = { picked: a.picked, right, ms: a.ms };
        p.score += a.points;
        p.right += right ? 1 : 0;
        p.ms += a.ms || 0;
      }
      const list = [...by.values()].sort((a, b) => b.score - a.score || a.ms - b.ms);
      return json({
        quiz: { id: z.id, title: z.title, code: z.code, status: z.status, questions: qs, seconds: SECONDS },
        players: list.map((p) => ({ ...p, answered: p.answers.filter(Boolean).length })),
      });
    }),

    // Student: join with a code.
    "POST /api/live/join": need(async (request, env, user) => {
      const z = await byCode(env, (await body(request)).code);
      if (!z) return json({ error: "That quiz code wasn't found. Check it with your teacher." }, 404);
      if (z.teacher_id === user.id) return json({ error: "That's your own quiz. Open it from Classes to see the board." }, 400);
      if (z.status !== "open") return json({ error: "This quiz is closed." }, 400);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM live_quiz_players WHERE quiz_id = ?").bind(z.id).first();
      if (n.n >= 150) return json({ error: "This quiz is full." }, 400);
      await env.DB.prepare("INSERT OR IGNORE INTO live_quiz_players (quiz_id, user_id) VALUES (?, ?)").bind(z.id, user.id).run();
      return json({ ok: true, code: z.code });
    }),

    "GET /api/live/play": need(async (request, env, user) => {
      const z = await byCode(env, new URL(request.url).searchParams.get("code"));
      if (!z || !(await env.DB.prepare("SELECT 1 FROM live_quiz_players WHERE quiz_id = ? AND user_id = ?").bind(z.id, user.id).first())) {
        return json({ error: "Join the quiz with its code first." }, 404);
      }
      return json(await state(env, z, user));
    }),

    // Student: answer the current question (-1 = time ran out).
    "POST /api/live/answer": need(async (request, env, user) => {
      const b = await body(request);
      const z = await byCode(env, b.code);
      if (!z || !(await env.DB.prepare("SELECT 1 FROM live_quiz_players WHERE quiz_id = ? AND user_id = ?").bind(z.id, user.id).first())) {
        return json({ error: "Join the quiz first." }, 404);
      }
      if (z.status !== "open") return json({ error: "The teacher has closed this quiz." }, 400);
      const qs = qsOf(z);
      const i = Number(b.index);
      const row = await env.DB.prepare("SELECT * FROM live_quiz_answers WHERE quiz_id = ? AND user_id = ? AND q = ?").bind(z.id, user.id, i).first();
      if (!row || row.picked !== null || !qs[i]) return json({ error: "That question is already done." }, 409);
      const ms = Math.min(SECONDS * 1000, Date.now() - row.shown_at);
      let picked = Math.round(Number(b.picked));
      if (!(picked >= 0 && picked < qs[i].options.length) || ms >= SECONDS * 1000 + 1500) picked = -1; // too late or no answer
      const right = picked === qs[i].answer;
      const points = right ? 500 + Math.round(500 * Math.max(0, 1 - ms / (SECONDS * 1000))) : 0;
      await env.DB.prepare("UPDATE live_quiz_answers SET picked = ?, ms = ?, points = ? WHERE quiz_id = ? AND user_id = ? AND q = ? AND picked IS NULL")
        .bind(picked, ms, points, z.id, user.id, i).run();
      return json({ ok: true, right, answer: qs[i].answer, points });
    }),
  };
}
