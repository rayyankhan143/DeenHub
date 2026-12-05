// Stories of the prophets: chapter progress and quiz marks. Quizzes are marked
// here (the answers come from src/stories) so XP can't be faked. A chapter
// opens only after the one before it, and a story after the story before it.
import { CHAPTER_XP, STORIES, STORY_XP } from "../src/stories/all.js";
import { PROPHETS, UNLOCK_ALL } from "../src/stories/prophets.js";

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
];

export function storyRoutes({ json, readJson, currentUser }) {
  return {
    "GET /api/stories/progress": async (request, env) => {
      const user = await currentUser(request, env);
      if (!user) return json({ error: "Please log in." }, 401);
      const { results } = await env.DB.prepare("SELECT story, chapter, score, total FROM story_progress WHERE user_id = ?").bind(user.id).all();
      const progress = {};
      for (const r of results) (progress[r.story] ||= {})[r.chapter] = { score: r.score, total: r.total };
      return json({ progress });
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
      if (idx > 0 && !UNLOCK_ALL) {
        const prev = STORIES[PROPHETS[idx - 1].id];
        if (prev && !prev.chapters.every((c) => done(prev.id, c.n))) return json({ error: "Finish the story before this one first." }, 403);
      }
      if (!UNLOCK_ALL && chapter.n > 1 && !done(story.id, chapter.n - 1)) return json({ error: "Finish the chapter before this one first." }, 403);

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
