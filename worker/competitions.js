// Competitions ("Arena"): admins create timed quizzes, every user gets exactly
// one attempt, admins publish results, winners get XP, a popup and a certificate.
//
// Users never receive the answer key: questions are sent without answers and
// scoring happens here on the server.

export const COMPETITION_TABLES = [
  `CREATE TABLE IF NOT EXISTS competitions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    starts_at TEXT NOT NULL,
    ends_at TEXT NOT NULL,
    seconds_per_question INTEGER NOT NULL DEFAULT 10,
    status TEXT NOT NULL DEFAULT 'open',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    published_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS competition_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    competition_id INTEGER NOT NULL,
    position INTEGER NOT NULL,
    text TEXT NOT NULL,
    options_json TEXT NOT NULL,
    answer_index INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS competition_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    competition_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    started_at TEXT NOT NULL,
    finished_at TEXT,
    answers_json TEXT,
    score INTEGER NOT NULL DEFAULT 0,
    total INTEGER NOT NULL DEFAULT 0,
    time_ms INTEGER,
    UNIQUE (competition_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS competition_results (
    competition_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    rank INTEGER NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    xp INTEGER NOT NULL DEFAULT 0,
    seen INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (competition_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS certificates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    rank INTEGER,
    code TEXT NOT NULL,
    issued_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
];

// XP for places 1 to 10.
export const PRIZES = [500, 300, 200, 150, 100, 75, 50, 30, 20, 10];
const GRACE_MS = 20000; // allowance for slow connections

const now = () => new Date().toISOString();
const ordinal = (n) => n + (["th", "st", "nd", "rd"][((n % 100) - 20) % 10] || ["th", "st", "nd", "rd"][n % 100] || "th");

function stateOf(c, t = now()) {
  if (c.status === "published") return "finished";
  if (t < c.starts_at) return "upcoming";
  if (t > c.ends_at) return "ended";
  return "live";
}

function cleanQuestions(list) {
  if (!Array.isArray(list) || list.length === 0 || list.length > 50) return null;
  const out = [];
  for (const q of list) {
    const text = String(q?.text ?? "").trim();
    const options = Array.isArray(q?.options) ? q.options.map((o) => String(o ?? "").trim()).filter(Boolean) : [];
    const answer = Number(q?.answer);
    if (!text || text.length > 500) return null;
    if (options.length < 2 || options.length > 6 || options.some((o) => o.length > 200)) return null;
    if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) return null;
    out.push({ text, options, answer });
  }
  return out;
}

export function competitionRoutes({ json, readJson, currentUser, randomHex }) {
  async function needUser(request, env) {
    const user = await currentUser(request, env);
    if (!user) return [null, json({ error: "Please log in." }, 401)];
    return [user, null];
  }
  async function needAdmin(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return [null, err];
    if (user.role !== "admin") return [null, json({ error: "Admins only." }, 403)];
    return [user, null];
  }

  // ---------- users ----------
  async function list(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      `SELECT c.id, c.title, c.description, c.starts_at, c.ends_at, c.seconds_per_question, c.status,
              (SELECT COUNT(*) FROM competition_questions q WHERE q.competition_id = c.id) AS questions,
              (SELECT COUNT(*) FROM competition_attempts a WHERE a.competition_id = c.id) AS players,
              a.score AS my_score, a.total AS my_total, a.finished_at AS my_finished, a.started_at AS my_started,
              r.rank AS my_rank, r.xp AS my_xp
         FROM competitions c
         LEFT JOIN competition_attempts a ON a.competition_id = c.id AND a.user_id = ?
         LEFT JOIN competition_results r ON r.competition_id = c.id AND r.user_id = ?
        ORDER BY c.starts_at DESC`
    ).bind(user.id, user.id).all();
    const t = now();
    return json({
      competitions: results.map((c) => ({
        ...c,
        state: stateOf(c, t),
        attempted: !!c.my_started,
        // Your own score is only shown once the competition has closed, so answers can't be shared while it's live.
        my_score: c.my_finished && stateOf(c, t) !== "live" ? c.my_score : null,
        my_total: c.my_total,
      })),
      prizes: PRIZES,
    });
  }

  async function start(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const body = await readJson(request);
    const id = Number(body?.id);
    const c = await env.DB.prepare("SELECT * FROM competitions WHERE id = ?").bind(id).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    if (stateOf(c) !== "live") return json({ error: "This competition isn't open right now." }, 403);

    // One attempt only: the row is written before the questions are sent.
    try {
      await env.DB.prepare("INSERT INTO competition_attempts (competition_id, user_id, started_at) VALUES (?, ?, ?)")
        .bind(id, user.id, now())
        .run();
    } catch {
      return json({ error: "You've already taken part in this competition. Only one attempt is allowed.", code: "already" }, 403);
    }
    const { results } = await env.DB.prepare(
      "SELECT id, text, options_json FROM competition_questions WHERE competition_id = ? ORDER BY position"
    ).bind(id).all();
    return json({
      competition: { id: c.id, title: c.title, seconds_per_question: c.seconds_per_question },
      questions: results.map((q) => ({ id: q.id, text: q.text, options: JSON.parse(q.options_json) })),
    });
  }

  async function submit(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const body = await readJson(request);
    const id = Number(body?.id);
    const answers = body?.answers && typeof body.answers === "object" ? body.answers : {};
    const attempt = await env.DB.prepare("SELECT * FROM competition_attempts WHERE competition_id = ? AND user_id = ?")
      .bind(id, user.id)
      .first();
    if (!attempt) return json({ error: "Start the competition first." }, 400);
    if (attempt.finished_at) return json({ error: "Your answers were already submitted." }, 403);

    const c = await env.DB.prepare("SELECT * FROM competitions WHERE id = ?").bind(id).first();
    const { results: qs } = await env.DB.prepare(
      "SELECT id, answer_index FROM competition_questions WHERE competition_id = ? ORDER BY position"
    ).bind(id).all();
    const elapsed = Date.now() - Date.parse(attempt.started_at);
    const limit = qs.length * c.seconds_per_question * 1000 + GRACE_MS;
    const late = elapsed > limit;

    let score = 0;
    const kept = {};
    for (const q of qs) {
      const a = answers[q.id];
      if (Number.isInteger(a)) {
        kept[q.id] = a;
        if (!late && a === q.answer_index) score++;
      }
    }
    await env.DB.prepare(
      "UPDATE competition_attempts SET finished_at = ?, answers_json = ?, score = ?, total = ?, time_ms = ? WHERE id = ?"
    ).bind(now(), JSON.stringify(kept), score, qs.length, Math.min(elapsed, limit), attempt.id).run();
    return json({ score, total: qs.length, late });
  }

  // Public top 10 of a finished competition. Never includes questions or answers.
  async function leaderboard(request, env) {
    const [, err] = await needUser(request, env);
    if (err) return err;
    const id = Number(new URL(request.url).searchParams.get("id"));
    const c = await env.DB.prepare("SELECT id, title, status, published_at FROM competitions WHERE id = ?").bind(id).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    if (c.status !== "published") return json({ error: "Results haven't been published yet." }, 403);
    const { results } = await env.DB.prepare(
      `SELECT r.rank, r.score, r.total, r.xp, u.name FROM competition_results r JOIN users u ON u.id = r.user_id
        WHERE r.competition_id = ? ORDER BY r.rank LIMIT 10`
    ).bind(id).all();
    return json({ competition: { id: c.id, title: c.title, published_at: c.published_at }, top: results });
  }

  // Wins the user hasn't seen yet (shown as a celebration popup).
  async function notices(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      `SELECT r.competition_id, r.rank, r.xp, c.title FROM competition_results r JOIN competitions c ON c.id = r.competition_id
        WHERE r.user_id = ? AND r.seen = 0 AND r.rank <= 10 ORDER BY r.rank`
    ).bind(user.id).all();
    return json({ wins: results.map((w) => ({ ...w, place: ordinal(w.rank) })) });
  }

  async function noticesSeen(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    await env.DB.prepare("UPDATE competition_results SET seen = 1 WHERE user_id = ?").bind(user.id).run();
    return json({ ok: true });
  }

  async function certificates(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      "SELECT id, kind, title, detail, rank, code, issued_at FROM certificates WHERE user_id = ? ORDER BY id DESC"
    ).bind(user.id).all();
    return json({ certificates: results, name: user.name });
  }

  // ---------- admins ----------
  async function adminList(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const [{ results: comps }, { results: qs }, { results: counts }] = await env.DB.batch([
      env.DB.prepare("SELECT * FROM competitions ORDER BY id DESC"),
      env.DB.prepare("SELECT * FROM competition_questions ORDER BY competition_id, position"),
      env.DB.prepare(
        "SELECT competition_id, COUNT(*) AS players, SUM(finished_at IS NOT NULL) AS finished FROM competition_attempts GROUP BY competition_id"
      ),
    ]);
    const t = now();
    return json({
      competitions: comps.map((c) => {
        const n = counts.find((x) => x.competition_id === c.id) || {};
        return {
          ...c,
          state: stateOf(c, t),
          players: n.players || 0,
          finished: n.finished || 0,
          questions: qs
            .filter((q) => q.competition_id === c.id)
            .map((q) => ({ text: q.text, options: JSON.parse(q.options_json), answer: q.answer_index })),
        };
      }),
    });
  }

  async function adminSave(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const body = await readJson(request);
    const title = String(body?.title ?? "").trim();
    const description = String(body?.description ?? "").trim();
    const starts = new Date(body?.starts_at);
    const ends = new Date(body?.ends_at);
    const seconds = Math.round(Number(body?.seconds_per_question) || 10);
    const questions = cleanQuestions(body?.questions);
    if (!title || title.length > 120) return json({ error: "Please give the competition a title (up to 120 letters)." }, 400);
    if (description.length > 1000) return json({ error: "The description is too long." }, 400);
    if (isNaN(starts) || isNaN(ends) || ends <= starts) return json({ error: "Please pick a start time and an end time after it." }, 400);
    if (seconds < 5 || seconds > 120) return json({ error: "Seconds per question must be between 5 and 120." }, 400);
    if (!questions) return json({ error: "Each question needs text, at least 2 answer options, and the correct answer picked." }, 400);

    let id = Number(body?.id) || null;
    if (id) {
      const c = await env.DB.prepare("SELECT status FROM competitions WHERE id = ?").bind(id).first();
      if (!c) return json({ error: "That competition doesn't exist." }, 404);
      if (c.status === "published") return json({ error: "Results are already published, so it can't be changed." }, 400);
      const played = await env.DB.prepare("SELECT COUNT(*) AS n FROM competition_attempts WHERE competition_id = ?").bind(id).first();
      await env.DB.prepare(
        "UPDATE competitions SET title = ?, description = ?, starts_at = ?, ends_at = ?, seconds_per_question = ? WHERE id = ?"
      ).bind(title, description, starts.toISOString(), ends.toISOString(), seconds, id).run();
      if (played.n > 0) return json({ id, note: "Saved the details. Questions can't change once people have played." });
      await env.DB.prepare("DELETE FROM competition_questions WHERE competition_id = ?").bind(id).run();
    } else {
      const r = await env.DB.prepare(
        "INSERT INTO competitions (title, description, starts_at, ends_at, seconds_per_question) VALUES (?, ?, ?, ?, ?)"
      ).bind(title, description, starts.toISOString(), ends.toISOString(), seconds).run();
      id = r.meta.last_row_id;
    }
    await env.DB.batch(
      questions.map((q, i) =>
        env.DB.prepare(
          "INSERT INTO competition_questions (competition_id, position, text, options_json, answer_index) VALUES (?, ?, ?, ?, ?)"
        ).bind(id, i, q.text, JSON.stringify(q.options), q.answer)
      )
    );
    return json({ id });
  }

  async function adminDelete(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const id = Number((await readJson(request))?.id);
    await env.DB.batch([
      env.DB.prepare("DELETE FROM competition_questions WHERE competition_id = ?").bind(id),
      env.DB.prepare("DELETE FROM competition_attempts WHERE competition_id = ?").bind(id),
      env.DB.prepare("DELETE FROM competition_results WHERE competition_id = ?").bind(id),
      env.DB.prepare("DELETE FROM competitions WHERE id = ?").bind(id),
    ]);
    return json({ ok: true });
  }

  // Ranks everyone (most correct first, then fastest), gives XP to the top 10,
  // and puts a certificate in the vault of the top 3.
  async function adminPublish(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const id = Number((await readJson(request))?.id);
    const c = await env.DB.prepare("SELECT * FROM competitions WHERE id = ?").bind(id).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    if (c.status === "published") return json({ error: "Results are already published." }, 400);

    const { results: rows } = await env.DB.prepare(
      `SELECT user_id, score, total, COALESCE(time_ms, 999999999) AS time_ms FROM competition_attempts
        WHERE competition_id = ? ORDER BY score DESC, time_ms ASC, id ASC`
    ).bind(id).all();

    const day = new Date().toISOString().slice(0, 10);
    const stmts = [];
    rows.forEach((r, i) => {
      const rank = i + 1;
      const xp = PRIZES[i] || 0;
      stmts.push(
        env.DB.prepare(
          "INSERT OR REPLACE INTO competition_results (competition_id, user_id, rank, score, total, xp, seen) VALUES (?, ?, ?, ?, ?, ?, ?)"
        ).bind(id, r.user_id, rank, r.score, r.total, xp, xp > 0 ? 0 : 1)
      );
      if (xp) stmts.push(env.DB.prepare("UPDATE users SET xp = xp + ? WHERE id = ?").bind(xp, r.user_id));
      if (rank <= 3) {
        stmts.push(
          env.DB.prepare("INSERT INTO certificates (user_id, kind, title, detail, rank, code) VALUES (?, 'competition', ?, ?, ?, ?)")
            .bind(r.user_id, c.title, `${ordinal(rank)} place · ${r.score}/${r.total} correct · ${day}`, rank, "DH-" + randomHex(5).toUpperCase())
        );
      }
    });
    stmts.push(env.DB.prepare("UPDATE competitions SET status = 'published', published_at = ? WHERE id = ?").bind(now(), id));
    await env.DB.batch(stmts);
    return json({ ok: true, ranked: rows.length });
  }

  return {
    "GET /api/competitions": list,
    "POST /api/competitions/start": start,
    "POST /api/competitions/submit": submit,
    "GET /api/competitions/leaderboard": leaderboard,
    "GET /api/me/notices": notices,
    "POST /api/me/notices/seen": noticesSeen,
    "GET /api/me/certificates": certificates,
    "GET /api/admin/competitions": adminList,
    "POST /api/admin/competitions": adminSave,
    "POST /api/admin/competitions/delete": adminDelete,
    "POST /api/admin/competitions/publish": adminPublish,
  };
}
