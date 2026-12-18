// Academy: lesson quizzes, final exams (one try, then a retake must be approved
// by an admin), and certificates. Course content lives in src/academy and is
// shared with the app; scoring happens here so marks can't be faked.
import { CERT_PCT, COURSE_GIFTS, COURSE_XP, HIFZ, PASS_MARK, UNIT_PASS_PCT, examQuestions, findCourse, unitQuestions, unitsOf } from "../src/academy/courses.js";

export const ACADEMY_TABLES = [
  `CREATE TABLE IF NOT EXISTS academy_progress (
    user_id INTEGER NOT NULL,
    course TEXT NOT NULL,
    lesson TEXT NOT NULL,
    score INTEGER NOT NULL DEFAULT 0,
    total INTEGER NOT NULL DEFAULT 0,
    passed_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, course, lesson)
  )`,
  `CREATE TABLE IF NOT EXISTS academy_exams (
    user_id INTEGER NOT NULL,
    course TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    pct INTEGER NOT NULL,
    answers_json TEXT,
    taken_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, course)
  )`,
  // Unit exams (retries allowed; the best pass is kept). Passing opens the
  // next unit and that unit's Gift video.
  `CREATE TABLE IF NOT EXISTS academy_units (
    user_id INTEGER NOT NULL,
    course TEXT NOT NULL,
    unit TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    pct INTEGER NOT NULL,
    passed_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, course, unit)
  )`,
  `CREATE TABLE IF NOT EXISTS academy_retakes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    course TEXT NOT NULL,
    reason TEXT NOT NULL DEFAULT '',
    score TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    decided_at TEXT
  )`,
];

const LESSON_XP = 10;
const HIFZ_XP = 15;
const EXAM_XP = COURSE_XP; // finishing a whole course

export function academyRoutes({ json, readJson, currentUser, randomHex }) {
  async function needUser(request, env) {
    const user = await currentUser(request, env);
    if (!user) return [null, json({ error: "Please log in." }, 401)];
    return [user, null];
  }

  async function progress(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const [p, e, r, u] = await env.DB.batch([
      env.DB.prepare("SELECT course, lesson, score, total FROM academy_progress WHERE user_id = ?").bind(user.id),
      env.DB.prepare("SELECT course, score, total, pct, taken_at FROM academy_exams WHERE user_id = ?").bind(user.id),
      env.DB.prepare("SELECT course, status, created_at FROM academy_retakes WHERE user_id = ? ORDER BY id").bind(user.id),
      env.DB.prepare("SELECT course, unit, score, total, pct, passed_at FROM academy_units WHERE user_id = ?").bind(user.id),
    ]);
    const lessons = {}, exams = {}, retakes = {}, units = {};
    for (const row of u.results) (units[row.course] ||= {})[row.unit] = { score: row.score, total: row.total, pct: row.pct, passed_at: row.passed_at };
    for (const row of p.results) (lessons[row.course] ||= {})[row.lesson] = { score: row.score, total: row.total };
    for (const row of e.results) exams[row.course] = row;
    for (const row of r.results) retakes[row.course] = row.status; // latest wins
    return json({ lessons, exams, retakes, units });
  }

  async function addXp(env, userId, xp) {
    await env.DB.prepare("UPDATE users SET xp = xp + ? WHERE id = ?").bind(xp, userId).run();
  }

  async function lesson(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const b = (await readJson(request)) || {};
    const course = findCourse(String(b.course || ""));
    const l = course?.lessons.find((x) => x.id === b.lesson);
    if (!l) return json({ error: "Lesson not found." }, 404);
    const answers = Array.isArray(b.answers) ? b.answers : [];
    const correct = l.quiz.map((q, i) => answers[i] === q[2]);
    const score = correct.filter(Boolean).length;
    const total = l.quiz.length;
    const passed = score >= Math.min(PASS_MARK, total);
    let xp = 0;
    if (passed) {
      const res = await env.DB.prepare(
        "INSERT OR IGNORE INTO academy_progress (user_id, course, lesson, score, total) VALUES (?, ?, ?, ?, ?)"
      ).bind(user.id, course.id, l.id, score, total).run();
      if (res.meta?.changes) {
        xp = LESSON_XP;
        await addXp(env, user.id, xp);
      }
    }
    return json({ score, total, passed, correct, xp });
  }

  async function memorized(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const b = (await readJson(request)) || {};
    const surah = Number(b.surah);
    if (!(surah >= HIFZ.first && surah <= HIFZ.last)) return json({ error: "That surah isn’t in the memorisation course." }, 400);
    const res = await env.DB.prepare(
      "INSERT OR IGNORE INTO academy_progress (user_id, course, lesson, score, total) VALUES (?, 'hifz', ?, 3, 3)"
    ).bind(user.id, String(surah)).run();
    let xp = 0;
    if (res.meta?.changes) {
      xp = HIFZ_XP;
      await addXp(env, user.id, xp);
    }
    return json({ ok: true, xp });
  }

  async function exam(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const b = (await readJson(request)) || {};
    const course = findCourse(String(b.course || ""));
    if (!course) return json({ error: "Course not found." }, 404);
    const done = await env.DB.prepare("SELECT COUNT(*) AS n FROM academy_progress WHERE user_id = ? AND course = ?").bind(user.id, course.id).first();
    if ((done?.n || 0) < course.lessons.length) return json({ error: "Pass every lesson quiz first, then the final exam opens." }, 403);
    const unitRows = await env.DB.prepare("SELECT unit FROM academy_units WHERE user_id = ? AND course = ?").bind(user.id, course.id).all();
    const unitsDone = new Set(unitRows.results.map((x) => x.unit));
    if (!unitsOf(course.id).every((x) => unitsDone.has(x.id))) return json({ error: "Pass every unit exam first, then the final exam opens." }, 403);
    const qs = examQuestions(course);
    const answers = b.answers && typeof b.answers === "object" ? b.answers : {};
    const score = qs.filter((q) => answers[q.key] === q.answer).length;
    const total = qs.length;
    const pct = Math.round((score / total) * 100);
    // One try only. The primary key stops a second row; a retake must be approved first.
    const res = await env.DB.prepare(
      "INSERT OR IGNORE INTO academy_exams (user_id, course, score, total, pct, answers_json) VALUES (?, ?, ?, ?, ?, ?)"
    ).bind(user.id, course.id, score, total, pct, JSON.stringify(answers)).run();
    if (!res.meta?.changes) return json({ error: "You’ve already taken this exam. Ask for a retake if you’d like another try.", code: "locked" }, 403);
    let certificate = null, xp = 0;
    // XP and a certificate only the first time a course exam is passed (not again after a retake).
    const before = pct >= CERT_PCT
      ? await env.DB.prepare("SELECT 1 FROM certificates WHERE user_id = ? AND kind = 'academy' AND title = ?").bind(user.id, course.title).first()
      : null;
    if (pct >= CERT_PCT && !before) {
      xp = EXAM_XP;
      await addXp(env, user.id, xp);
      {
        // Every course now gives a certificate when it is finished.
        certificate = "DH-" + randomHex(5).toUpperCase();
        const day = new Date().toISOString().slice(0, 10);
        await env.DB.prepare("INSERT INTO certificates (user_id, kind, title, detail, rank, code) VALUES (?, 'academy', ?, ?, NULL, ?)")
          .bind(user.id, course.title, `Final exam passed · ${score}/${total} (${pct}%) · ${day}`, certificate).run();
      }
    }
    // Which questions were right, so the app can show the review.
    const correct = Object.fromEntries(qs.map((q) => [q.key, answers[q.key] === q.answer]));
    return json({ score, total, pct, passed: pct >= CERT_PCT, certificate, xp, correct, gift: pct >= CERT_PCT ? COURSE_GIFTS[course.id] || null : null });
  }

  // A unit exam: every lesson of the unit passed first; retries allowed.
  async function unit(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const b = (await readJson(request)) || {};
    const course = findCourse(String(b.course || ""));
    const u = course && unitsOf(course.id).find((x) => x.id === b.unit);
    if (!u) return json({ error: "Unit not found." }, 404);
    const { results } = await env.DB.prepare("SELECT lesson FROM academy_progress WHERE user_id = ? AND course = ?").bind(user.id, course.id).all();
    const done = new Set(results.map((x) => x.lesson));
    if (!u.lessons.every((l) => done.has(l))) return json({ error: "Pass every lesson in this unit first, then its exam opens." }, 403);
    const qs = unitQuestions(course, u.id);
    const answers = b.answers && typeof b.answers === "object" ? b.answers : {};
    const score = qs.filter((q) => answers[q.key] === q.answer).length;
    const total = qs.length;
    const pct = Math.round((score / total) * 100);
    const passed = pct >= UNIT_PASS_PCT;
    let first = false;
    if (passed) {
      const res = await env.DB.prepare("INSERT OR IGNORE INTO academy_units (user_id, course, unit, score, total, pct) VALUES (?, ?, ?, ?, ?, ?)").bind(user.id, course.id, u.id, score, total, pct).run();
      first = !!res.meta?.changes;
      if (!first) await env.DB.prepare("UPDATE academy_units SET score = ?, total = ?, pct = ? WHERE user_id = ? AND course = ? AND unit = ? AND pct < ?").bind(score, total, pct, user.id, course.id, u.id, pct).run();
    }
    const correct = Object.fromEntries(qs.map((q) => [q.key, answers[q.key] === q.answer]));
    return json({ score, total, pct, passed, first, gift: passed ? u.gift : null, correct });
  }

  async function retake(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const b = (await readJson(request)) || {};
    const course = findCourse(String(b.course || ""));
    if (!course) return json({ error: "Course not found." }, 404);
    const ex = await env.DB.prepare("SELECT score, total, pct FROM academy_exams WHERE user_id = ? AND course = ?").bind(user.id, course.id).first();
    if (!ex) return json({ error: "You haven’t taken this exam yet." }, 400);
    const pending = await env.DB.prepare("SELECT id FROM academy_retakes WHERE user_id = ? AND course = ? AND status = 'pending'").bind(user.id, course.id).first();
    if (pending) return json({ error: "Your retake request is already waiting for an admin." }, 409);
    await env.DB.prepare("INSERT INTO academy_retakes (user_id, course, reason, score) VALUES (?, ?, ?, ?)")
      .bind(user.id, course.id, String(b.reason || "").slice(0, 500), `${ex.score}/${ex.total} (${ex.pct}%)`).run();
    return json({ ok: true });
  }

  async function needAdmin(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return [null, err];
    if (user.role !== "admin") return [null, json({ error: "Admins only." }, 403)];
    return [user, null];
  }

  async function adminList(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      `SELECT r.id, r.course, r.reason, r.score, r.status, r.created_at, r.decided_at, u.id AS user_id, u.name, u.email
         FROM academy_retakes r JOIN users u ON u.id = r.user_id
        ORDER BY (r.status = 'pending') DESC, r.id DESC LIMIT 100`
    ).all();
    return json({ requests: results.map((r) => ({ ...r, course_title: findCourse(r.course)?.title || r.course })) });
  }

  async function adminDecide(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const b = (await readJson(request)) || {};
    const r = await env.DB.prepare("SELECT id, user_id, course, status FROM academy_retakes WHERE id = ?").bind(Number(b.id)).first();
    if (!r) return json({ error: "Request not found." }, 404);
    if (r.status !== "pending") return json({ error: "This request was already decided." }, 409);
    const approve = !!b.approve;
    const stmts = [
      env.DB.prepare("UPDATE academy_retakes SET status = ?, decided_at = CURRENT_TIMESTAMP WHERE id = ?").bind(approve ? "approved" : "rejected", r.id),
    ];
    // Approving unlocks the exam by clearing the old attempt.
    if (approve) stmts.push(env.DB.prepare("DELETE FROM academy_exams WHERE user_id = ? AND course = ?").bind(r.user_id, r.course));
    await env.DB.batch(stmts);
    return json({ ok: true });
  }

  return {
    "GET /api/academy/progress": progress,
    "POST /api/academy/lesson": lesson,
    "POST /api/academy/memorized": memorized,
    "POST /api/academy/exam": exam,
    "POST /api/academy/unit": unit,
    "POST /api/academy/retake": retake,
    "GET /api/admin/retakes": adminList,
    "POST /api/admin/retakes/decide": adminDecide,
  };
}
