// Competitions ("Arena"): admins create timed quizzes, every user gets exactly
// one attempt, admins publish results, winners get XP, a popup and a certificate.
//
// Users never receive the answer key: questions are sent without answers and
// scoring happens here on the server.
//
// Anti-cheat (what a web page can realistically do):
// - Each player gets the questions in their own random order, with the answer
//   options shuffled too, so "the answer to number 3 is B" is useless.
// - Questions are sent ONE at a time. The next one only arrives after the
//   current one is answered, and the server times every answer itself, so a
//   late answer (e.g. after asking an AI on another phone) scores zero.
// - The play screen reports flags (left full screen, switched tab, copy,
//   paste, screenshot key, ...). Each serious flag is a "strike". Admins see
//   every flag per player, can remove a player, and can set an automatic
//   limit. Leaving full screen or switching away also pings admins' phones.
import { COMPETITION_PRIZES, PRIZE_PLACES, planPrizeFor } from "../src/plans.js";
import { rewardStmt } from "./rewards.js";
import { alertAdmins } from "./push.js";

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
  `CREATE TABLE IF NOT EXISTS competition_flags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    competition_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS competition_flags_comp ON competition_flags (competition_id, id)`,
  `CREATE TABLE IF NOT EXISTS user_perks (
    user_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    competition_id INTEGER NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    expires_at TEXT NOT NULL,
    PRIMARY KEY (user_id, kind, competition_id)
  )`,
  // Study material a player has marked as revised ("story:adam", "course:fiqh").
  `CREATE TABLE IF NOT EXISTS competition_study (
    competition_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    item TEXT NOT NULL,
    at TEXT NOT NULL,
    PRIMARY KEY (competition_id, user_id, item)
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

// Columns added after launch (run by ensureTables in index.js).
export const COMPETITION_COLUMNS = [
  "ALTER TABLE competitions ADD COLUMN prize_type TEXT NOT NULL DEFAULT 'gold_frame'",
  "ALTER TABLE competitions ADD COLUMN max_strikes INTEGER NOT NULL DEFAULT 0",
  "ALTER TABLE competitions ADD COLUMN released_info TEXT",
  "ALTER TABLE competition_attempts ADD COLUMN order_json TEXT",
  "ALTER TABLE competitions ADD COLUMN materials_json TEXT NOT NULL DEFAULT '[]'",
  "ALTER TABLE competition_attempts ADD COLUMN q_index INTEGER NOT NULL DEFAULT 0",
  "ALTER TABLE competition_attempts ADD COLUMN q_served_at TEXT",
  "ALTER TABLE competition_attempts ADD COLUMN strikes INTEGER NOT NULL DEFAULT 0",
  "ALTER TABLE competition_attempts ADD COLUMN disqualified INTEGER NOT NULL DEFAULT 0",
];

// No-cost prizes (their look is in src/compete/perks.jsx):
//   - top 15%: BOTH the gold frame and the exclusive chat emojis, for one season
//   - top 1% (rounded down, so a competition needs 100+ players): the Wall of Fame, for life
export const PRIZE_TYPES = {
  gold_frame: "Gold profile frame",
  chat_emoji: "Exclusive animated chat emojis",
  hall_of_fame: "Wall of Fame",
};
const TOP_SHARE = 0.15;
const FAME_SHARE = 0.01;
const FOREVER = "9999-12-31T00:00:00.000Z";
// The top-15% prize lasts one season, then you have to earn it again.
export const SEASON_DAYS = 90;

// Flags the play screen may send. strike = counts towards removal.
const FLAG_KINDS = {
  fullscreen_exit: { strike: true, alert: true },
  tab_hidden: { strike: true, alert: true },
  window_blur: { strike: true },
  screenshot_key: { strike: true },
  copy: { strike: true },
  paste: { strike: true },
  devtools: { strike: true },
  shortcut: { strike: false },
  right_click: { strike: false },
  no_fullscreen: { strike: false },
  second_screen: { strike: false },
  resumed: { strike: false },
  too_fast: { strike: true },   // only the server adds these two
  late_answer: { strike: false },
};
const ANSWER_GRACE_MS = 2500; // network allowance per question
const TOO_FAST_MS = 700;

// XP for places 1 to 10, and for everyone else who took part.
export const PRIZES = [750, 500, 400, 300, 250, 200, 150, 100, 50, 25];
export const TAKING_PART_XP = 10;

const now = () => new Date().toISOString();
const ordinal = (n) => n + (["th", "st", "nd", "rd"][((n % 100) - 20) % 10] || ["th", "st", "nd", "rd"][n % 100] || "th");

function stateOf(c, t = now()) {
  if (c.status === "published") return "finished";
  if (t < c.starts_at) return "upcoming";
  if (t > c.ends_at) return "ended";
  return "live";
}

function shuffle(a) {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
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

// Study material picked by the admin: up to 12 keys like "story:adam" or "course:fiqh".
const MATERIAL_KEY = /^(story|course):[a-z0-9_-]{1,30}$/;
function cleanMaterials(list) {
  if (!Array.isArray(list)) return [];
  return [...new Set(list.map(String).filter((k) => MATERIAL_KEY.test(k)))].slice(0, 12);
}
const materialsOf = (c) => {
  try { return cleanMaterials(JSON.parse(c.materials_json || "[]")); } catch { return []; }
};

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
      `SELECT c.id, c.title, c.description, c.starts_at, c.ends_at, c.seconds_per_question, c.status, c.materials_json,
              (SELECT COUNT(*) FROM competition_questions q WHERE q.competition_id = c.id) AS questions,
              (SELECT COUNT(*) FROM competition_attempts a WHERE a.competition_id = c.id) AS players,
              a.score AS my_score, a.total AS my_total, a.finished_at AS my_finished, a.started_at AS my_started,
              r.rank AS my_rank, r.xp AS my_xp
         FROM competitions c
         LEFT JOIN competition_attempts a ON a.competition_id = c.id AND a.user_id = ?
         LEFT JOIN competition_results r ON r.competition_id = c.id AND r.user_id = ?
        ORDER BY c.starts_at DESC`
    ).bind(user.id, user.id).all();
    const { results: studied } = await env.DB.prepare("SELECT competition_id, item FROM competition_study WHERE user_id = ?").bind(user.id).all();
    const t = now();
    return json({
      competitions: results.map(({ materials_json, ...c }) => ({
        ...c,
        materials: materialsOf({ materials_json }),
        studied: studied.filter((s) => s.competition_id === c.id).map((s) => s.item),
        state: stateOf(c, t),
        attempted: !!c.my_started,
        in_progress: !!c.my_started && !c.my_finished,
        // Your own score is only shown once the competition has closed, so answers can't be shared while it's live.
        my_score: c.my_finished && stateOf(c, t) !== "live" ? c.my_score : null,
        my_total: c.my_total,
      })),
      prizes: PRIZES,
      plan_prizes: COMPETITION_PRIZES,
    });
  }

  // The question at the player's current position, options in their own order.
  async function questionAt(env, attempt, c) {
    const order = JSON.parse(attempt.order_json || "[]");
    const slot = order[attempt.q_index];
    if (!slot) return null;
    const q = await env.DB.prepare("SELECT id, text, options_json FROM competition_questions WHERE id = ?").bind(slot.q).first();
    const options = JSON.parse(q.options_json);
    const shownFor = Date.now() - Date.parse(attempt.q_served_at);
    return {
      index: attempt.q_index,
      total: order.length,
      text: q.text,
      options: slot.p.map((i) => options[i]),
      seconds_left: Math.max(0, Math.ceil((c.seconds_per_question * 1000 - shownFor) / 1000)),
    };
  }

  async function addFlag(env, ctx, c, userId, kind, detail = "") {
    const info = FLAG_KINDS[kind];
    await env.DB.prepare("INSERT INTO competition_flags (competition_id, user_id, kind, detail, at) VALUES (?, ?, ?, ?, ?)")
      .bind(c.id, userId, kind, String(detail).slice(0, 200), now()).run();
    let out = { strikes: 0, disqualified: false };
    if (info?.strike) {
      await env.DB.prepare("UPDATE competition_attempts SET strikes = strikes + 1 WHERE competition_id = ? AND user_id = ?").bind(c.id, userId).run();
      const a = await env.DB.prepare("SELECT strikes, disqualified, finished_at FROM competition_attempts WHERE competition_id = ? AND user_id = ?").bind(c.id, userId).first();
      out.strikes = a?.strikes || 0;
      if (a && c.max_strikes > 0 && a.strikes >= c.max_strikes && !a.disqualified) {
        await env.DB.prepare("UPDATE competition_attempts SET disqualified = 1, finished_at = COALESCE(finished_at, ?) WHERE competition_id = ? AND user_id = ?")
          .bind(now(), c.id, userId).run();
        await env.DB.prepare("INSERT INTO competition_flags (competition_id, user_id, kind, detail, at) VALUES (?, ?, 'removed', ?, ?)")
          .bind(c.id, userId, `Reached ${c.max_strikes} warnings`, now()).run();
        out.disqualified = true;
      } else out.disqualified = !!a?.disqualified;
    }
    if (info?.alert && ctx?.waitUntil) ctx.waitUntil(alertAdmins(env).catch(() => {}));
    return out;
  }

  // Starts (or, after an accidental refresh, resumes) an attempt.
  async function start(request, env, ctx) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const body = await readJson(request);
    const id = Number(body?.id);
    const c = await env.DB.prepare("SELECT * FROM competitions WHERE id = ?").bind(id).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    let attempt = await env.DB.prepare("SELECT * FROM competition_attempts WHERE competition_id = ? AND user_id = ?").bind(id, user.id).first();

    if (attempt) {
      if (attempt.disqualified) return json({ error: "You were removed from this competition for breaking the rules.", code: "removed" }, 403);
      if (attempt.finished_at || !attempt.order_json) return json({ error: "You've already taken part in this competition. Only one attempt is allowed.", code: "already" }, 403);
      await addFlag(env, ctx, c, user.id, "resumed", "Came back after leaving the page");
    } else {
      if (stateOf(c) !== "live") return json({ error: "This competition isn't open right now." }, 403);
      const { results: qs } = await env.DB.prepare("SELECT id, options_json FROM competition_questions WHERE competition_id = ?").bind(id).all();
      const order = shuffle(qs).map((q) => ({ q: q.id, p: shuffle(JSON.parse(q.options_json).map((_, i) => i)) }));
      try {
        // One attempt only: the row is written before any question is sent.
        await env.DB.prepare(
          "INSERT INTO competition_attempts (competition_id, user_id, started_at, order_json, q_index, q_served_at, answers_json, total) VALUES (?, ?, ?, ?, 0, ?, '{}', ?)"
        ).bind(id, user.id, now(), JSON.stringify(order), now(), order.length).run();
      } catch {
        return json({ error: "You've already taken part in this competition. Only one attempt is allowed.", code: "already" }, 403);
      }
      attempt = await env.DB.prepare("SELECT * FROM competition_attempts WHERE competition_id = ? AND user_id = ?").bind(id, user.id).first();
    }
    return json({
      competition: { id: c.id, title: c.title, seconds_per_question: c.seconds_per_question, max_strikes: c.max_strikes },
      strikes: attempt.strikes || 0,
      question: await questionAt(env, attempt, c),
    });
  }

  // Answers the current question (choice -1 = time ran out) and returns the next one.
  async function answer(request, env, ctx) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const body = await readJson(request);
    const id = Number(body?.id);
    const c = await env.DB.prepare("SELECT * FROM competitions WHERE id = ?").bind(id).first();
    const attempt = await env.DB.prepare("SELECT * FROM competition_attempts WHERE competition_id = ? AND user_id = ?").bind(id, user.id).first();
    if (!c || !attempt) return json({ error: "Start the competition first." }, 400);
    if (attempt.disqualified) return json({ error: "You were removed from this competition for breaking the rules.", code: "removed" }, 403);
    if (attempt.finished_at) return json({ done: true });
    // A repeated tap for a question already answered just gets the current one back.
    if (Number(body?.index) !== attempt.q_index) return json({ question: await questionAt(env, attempt, c) });

    const order = JSON.parse(attempt.order_json);
    const slot = order[attempt.q_index];
    const elapsed = Date.now() - Date.parse(attempt.q_served_at);
    const late = elapsed > c.seconds_per_question * 1000 + ANSWER_GRACE_MS;
    const choice = Number(body?.choice);
    const picked = !late && Number.isInteger(choice) && choice >= 0 && choice < slot.p.length ? slot.p[choice] : -1;
    const q = await env.DB.prepare("SELECT answer_index FROM competition_questions WHERE id = ?").bind(slot.q).first();
    const right = picked >= 0 && picked === q.answer_index;
    const answers = JSON.parse(attempt.answers_json || "{}");
    answers[slot.q] = { c: picked, ms: Math.min(elapsed, c.seconds_per_question * 1000) };
    const timeMs = (attempt.time_ms || 0) + answers[slot.q].ms;
    const nextIndex = attempt.q_index + 1;
    const done = nextIndex >= order.length;

    await env.DB.prepare(
      "UPDATE competition_attempts SET answers_json = ?, score = score + ?, time_ms = ?, q_index = ?, q_served_at = ?, finished_at = ? WHERE id = ? AND q_index = ?"
    ).bind(JSON.stringify(answers), right ? 1 : 0, timeMs, nextIndex, now(), done ? now() : null, attempt.id, attempt.q_index).run();

    if (late && Number.isInteger(choice) && choice >= 0) await addFlag(env, ctx, c, user.id, "late_answer", `Question ${nextIndex} answered after ${Math.round(elapsed / 1000)}s`);
    if (picked >= 0 && elapsed < TOO_FAST_MS) await addFlag(env, ctx, c, user.id, "too_fast", `Question ${nextIndex} answered in ${elapsed}ms`);

    if (done) return json({ done: true, total: order.length });
    const fresh = await env.DB.prepare("SELECT * FROM competition_attempts WHERE id = ?").bind(attempt.id).first();
    return json({ question: await questionAt(env, fresh, c) });
  }

  // The play screen reports suspicious events here.
  async function flag(request, env, ctx) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const body = await readJson(request);
    const kind = String(body?.kind || "");
    if (!FLAG_KINDS[kind]) return json({ error: "Unknown flag." }, 400);
    const c = await env.DB.prepare("SELECT * FROM competitions WHERE id = ?").bind(Number(body?.id)).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    const attempt = await env.DB.prepare("SELECT id, finished_at FROM competition_attempts WHERE competition_id = ? AND user_id = ?").bind(c.id, user.id).first();
    if (!attempt || attempt.finished_at) return json({ ok: true, ignored: true });
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM competition_flags WHERE competition_id = ? AND user_id = ?").bind(c.id, user.id).first();
    if (n.n > 300) return json({ ok: true, ignored: true });
    return json({ ok: true, ...(await addFlag(env, ctx, c, user.id, kind, body?.detail || "")), max_strikes: c.max_strikes });
  }

  // A player ticks (or unticks) a piece of study material as revised.
  async function study(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const body = await readJson(request);
    const c = await env.DB.prepare("SELECT id, materials_json FROM competitions WHERE id = ?").bind(Number(body?.id)).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    const item = String(body?.item || "");
    if (!materialsOf(c).includes(item)) return json({ error: "That isn't part of this competition's study material." }, 400);
    if (body?.done === false) {
      await env.DB.prepare("DELETE FROM competition_study WHERE competition_id = ? AND user_id = ? AND item = ?").bind(c.id, user.id, item).run();
    } else {
      await env.DB.prepare("INSERT OR IGNORE INTO competition_study (competition_id, user_id, item, at) VALUES (?, ?, ?, ?)").bind(c.id, user.id, item, now()).run();
    }
    const { results } = await env.DB.prepare("SELECT item FROM competition_study WHERE competition_id = ? AND user_id = ?").bind(c.id, user.id).all();
    return json({ studied: results.map((r) => r.item) });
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
      `SELECT r.rank, r.score, r.total, r.xp, r.user_id, u.name FROM competition_results r JOIN users u ON u.id = r.user_id
        WHERE r.competition_id = ? ORDER BY r.rank LIMIT 10`
    ).bind(id).all();
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM competition_results WHERE competition_id = ?").bind(id).first();
    return json({ competition: { id: c.id, title: c.title, published_at: c.published_at }, top: results.map((r) => ({ ...r, plan_prize: planPrizeFor(r.rank)?.label || null })), players: n.n });
  }

  // Wins the user hasn't seen yet (shown as a celebration popup).
  async function notices(request, env) {
    const [user, err] = await needUser(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      `SELECT r.competition_id, r.rank, r.xp, c.title FROM competition_results r JOIN competitions c ON c.id = r.competition_id
        WHERE r.user_id = ? AND r.seen = 0 AND r.rank <= ? ORDER BY r.rank`
    ).bind(user.id, Math.max(10, PRIZE_PLACES)).all();
    return json({ wins: results.map((w) => ({ ...w, place: ordinal(w.rank), plan_prize: planPrizeFor(w.rank)?.label || null })) });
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
    const [{ results: comps }, { results: qs }, { results: counts }, { results: flags }] = await env.DB.batch([
      env.DB.prepare("SELECT * FROM competitions ORDER BY id DESC"),
      env.DB.prepare("SELECT * FROM competition_questions ORDER BY competition_id, position"),
      env.DB.prepare(
        "SELECT competition_id, COUNT(*) AS players, SUM(finished_at IS NOT NULL) AS finished, SUM(strikes > 0) AS flagged, SUM(disqualified) AS removed FROM competition_attempts GROUP BY competition_id"
      ),
      env.DB.prepare("SELECT competition_id, COUNT(*) AS n FROM competition_flags GROUP BY competition_id"),
    ]);
    const t = now();
    return json({
      prize_types: PRIZE_TYPES,
      competitions: comps.map((c) => {
        const n = counts.find((x) => x.competition_id === c.id) || {};
        return {
          ...c,
          state: stateOf(c, t),
          players: n.players || 0,
          finished: n.finished || 0,
          flagged: n.flagged || 0,
          removed: n.removed || 0,
          flags: flags.find((x) => x.competition_id === c.id)?.n || 0,
          released: c.released_info ? JSON.parse(c.released_info) : null,
          materials: materialsOf(c),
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
    const prize = PRIZE_TYPES[body?.prize_type] ? body.prize_type : "gold_frame";
    const materials = cleanMaterials(body?.materials);
    const maxStrikes = Math.max(0, Math.min(20, Math.round(Number(body?.max_strikes) || 0)));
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
        "UPDATE competitions SET title = ?, description = ?, starts_at = ?, ends_at = ?, seconds_per_question = ?, prize_type = ?, max_strikes = ?, materials_json = ? WHERE id = ?"
      ).bind(title, description, starts.toISOString(), ends.toISOString(), seconds, prize, maxStrikes, JSON.stringify(materials), id).run();
      if (played.n > 0) return json({ id, note: "Saved the details. Questions can't change once people have played." });
      await env.DB.prepare("DELETE FROM competition_questions WHERE competition_id = ?").bind(id).run();
    } else {
      const r = await env.DB.prepare(
        "INSERT INTO competitions (title, description, starts_at, ends_at, seconds_per_question, prize_type, max_strikes, materials_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
      ).bind(title, description, starts.toISOString(), ends.toISOString(), seconds, prize, maxStrikes, JSON.stringify(materials)).run();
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
      env.DB.prepare("DELETE FROM competition_flags WHERE competition_id = ?").bind(id),
      env.DB.prepare("DELETE FROM competition_study WHERE competition_id = ?").bind(id),
      env.DB.prepare("DELETE FROM competitions WHERE id = ?").bind(id),
    ]);
    return json({ ok: true });
  }

  // "Release rewards": ranks everyone who took part and wasn't removed (most
  // correct first, then fastest), then gives
  //   - everyone: a participation certificate
  //   - top 3: a winner certificate
  //   - top 10: XP (PRIZES), everyone else: TAKING_PART_XP
  //   - top 15%: gold frame + exclusive chat emojis for a season
  //   - top 1% (rounded down): Wall of Fame for life
  // Certificates say which competition and out of how many players.
  async function adminPublish(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const id = Number((await readJson(request))?.id);
    const c = await env.DB.prepare("SELECT * FROM competitions WHERE id = ?").bind(id).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    if (c.status === "published") return json({ error: "Rewards were already released." }, 400);
    if (stateOf(c) === "live" || stateOf(c) === "upcoming") return json({ error: "Wait until the competition has ended before releasing rewards." }, 400);

    const { results: rows } = await env.DB.prepare(
      `SELECT user_id, score, total, COALESCE(time_ms, 999999999) AS time_ms FROM competition_attempts
        WHERE competition_id = ? AND disqualified = 0 ORDER BY score DESC, time_ms ASC, id ASC`
    ).bind(id).all();
    const removed = await env.DB.prepare("SELECT COUNT(*) AS n FROM competition_attempts WHERE competition_id = ? AND disqualified = 1").bind(id).first();

    const players = rows.length;
    const topShare = players ? Math.max(1, Math.ceil(players * TOP_SHARE)) : 0;
    const fameShare = Math.floor(players * FAME_SHARE);
    const day = new Date().toISOString().slice(0, 10);
    const code = () => "DH-" + randomHex(5).toUpperCase();
    const seasonEnd = new Date(Date.now() + SEASON_DAYS * 86400000).toISOString();
    const stmts = [];
    rows.forEach((r, i) => {
      const rank = i + 1;
      const xp = PRIZES[i] || TAKING_PART_XP;
      stmts.push(
        env.DB.prepare(
          "INSERT OR REPLACE INTO competition_results (competition_id, user_id, rank, score, total, xp, seen) VALUES (?, ?, ?, ?, ?, ?, ?)"
        ).bind(id, r.user_id, rank, r.score, r.total, xp, rank <= Math.max(10, PRIZE_PLACES) ? 0 : 1)
      );
      // Plan prize (1st: a free month, then discounts down to 25th), used once payments start.
      const planPrize = planPrizeFor(rank);
      if (planPrize) stmts.push(rewardStmt(env, r.user_id, "competition", id, planPrize, `${ordinal(rank)} of ${players} in ${c.title}`));
      if (xp) stmts.push(env.DB.prepare("UPDATE users SET xp = xp + ? WHERE id = ?").bind(xp, r.user_id));
      stmts.push(
        env.DB.prepare("INSERT INTO certificates (user_id, kind, title, detail, rank, code) VALUES (?, 'participation', ?, ?, ?, ?)")
          .bind(r.user_id, c.title, `Took part · ${r.score}/${r.total} correct · ${players} players · ${day}`, rank, code())
      );
      if (rank <= 3) {
        stmts.push(
          env.DB.prepare("INSERT INTO certificates (user_id, kind, title, detail, rank, code) VALUES (?, 'competition', ?, ?, ?, ?)")
            .bind(r.user_id, c.title, `${ordinal(rank)} place of ${players} · ${r.score}/${r.total} correct · ${day}`, rank, code())
        );
      }
      const perk = (kind, detail, until) => stmts.push(
        env.DB.prepare("INSERT OR REPLACE INTO user_perks (user_id, kind, competition_id, detail, expires_at) VALUES (?, ?, ?, ?, ?)")
          .bind(r.user_id, kind, id, detail, until)
      );
      if (rank <= topShare) {
        perk("gold_frame", `Top 15% · ${ordinal(rank)} of ${players} in ${c.title}`, seasonEnd);
        perk("chat_emoji", `Top 15% · ${ordinal(rank)} of ${players} in ${c.title}`, seasonEnd);
      }
      if (rank <= fameShare) perk("hall_of_fame", `Top 1% · ${ordinal(rank)} of ${players} in ${c.title} · ${day}`, FOREVER);
    });
    const prize = "gold_frame";
    const info = {
      players, removed: removed.n, top_share: topShare, fame_share: fameShare, prize,
      prize_name: "Gold frame + exclusive chat emojis", until: seasonEnd, at: now(),
    };
    stmts.push(env.DB.prepare("UPDATE competitions SET status = 'published', published_at = ?, released_info = ? WHERE id = ?").bind(now(), JSON.stringify(info), id));
    // D1 batches are fine with a few hundred statements; split to be safe.
    for (let i = 0; i < stmts.length; i += 90) await env.DB.batch(stmts.slice(i, i + 90));
    return json({ ok: true, ranked: players, ...info });
  }

  // Cheating view: every player of one competition with their flags.
  async function adminCheats(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const id = Number(new URL(request.url).searchParams.get("id"));
    const c = await env.DB.prepare("SELECT id, title, max_strikes, seconds_per_question FROM competitions WHERE id = ?").bind(id).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    const [{ results: players }, { results: flags }] = await env.DB.batch([
      env.DB.prepare(
        `SELECT a.user_id, u.name, u.email, a.started_at, a.finished_at, a.score, a.total, a.time_ms, a.q_index, a.strikes, a.disqualified
           FROM competition_attempts a JOIN users u ON u.id = a.user_id
          WHERE a.competition_id = ? ORDER BY a.strikes DESC, a.score DESC, a.time_ms ASC`
      ).bind(id),
      env.DB.prepare("SELECT user_id, kind, detail, at FROM competition_flags WHERE competition_id = ? ORDER BY id").bind(id),
    ]);
    return json({
      competition: c,
      players: players.map((p) => ({ ...p, flags: flags.filter((f) => f.user_id === p.user_id) })),
    });
  }

  // Results view: every player's score, time, revision ticks and each answer
  // (question, what they picked, the right answer). Admins can see a player's
  // answers as soon as that player has finished, even while it's still live.
  async function adminAnswers(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const id = Number(new URL(request.url).searchParams.get("id"));
    const c = await env.DB.prepare("SELECT * FROM competitions WHERE id = ?").bind(id).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    const [{ results: qs }, { results: rows }, { results: ranks }, { results: studied }] = await env.DB.batch([
      env.DB.prepare("SELECT id, position, text, options_json, answer_index FROM competition_questions WHERE competition_id = ? ORDER BY position").bind(id),
      env.DB.prepare(
        `SELECT a.user_id, u.name, u.email, a.started_at, a.finished_at, a.score, a.total, a.time_ms, a.q_index, a.answers_json, a.strikes, a.disqualified
           FROM competition_attempts a JOIN users u ON u.id = a.user_id
          WHERE a.competition_id = ? ORDER BY a.disqualified ASC, (a.finished_at IS NULL) ASC, a.score DESC, COALESCE(a.time_ms, 999999999) ASC, a.id ASC`
      ).bind(id),
      env.DB.prepare("SELECT user_id, rank, xp FROM competition_results WHERE competition_id = ?").bind(id),
      env.DB.prepare("SELECT user_id, item FROM competition_study WHERE competition_id = ?").bind(id),
    ]);
    const questions = qs.map((q) => ({ id: q.id, text: q.text, options: JSON.parse(q.options_json), answer: q.answer_index }));
    return json({
      competition: { id: c.id, title: c.title, materials: materialsOf(c) },
      questions: questions.map(({ id: _, ...q }) => q),
      players: rows.map((p) => {
        const given = JSON.parse(p.answers_json || "{}");
        const r = ranks.find((x) => x.user_id === p.user_id);
        return {
          user_id: p.user_id, name: p.name, email: p.email,
          finished: !!p.finished_at, finished_at: p.finished_at, started_at: p.started_at,
          score: p.score, total: p.total, time_ms: p.time_ms || 0, strikes: p.strikes, removed: !!p.disqualified,
          rank: r?.rank ?? null, xp: r?.xp ?? 0, plan_prize: r?.rank ? planPrizeFor(r.rank)?.label || null : null,
          studied: studied.filter((s) => s.user_id === p.user_id).map((s) => s.item),
          // One entry per question, in the admin's order. picked: -1 = time ran out, null = not reached.
          answers: questions.map((q) => {
            const a = given[q.id];
            return a ? { picked: a.c, ms: a.ms, right: a.c >= 0 && a.c === q.answer } : { picked: null, ms: null, right: false };
          }),
        };
      }),
    });
  }

  // New flags since the last check, for the live alert in the admin page.
  async function adminAlerts(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const raw = new URL(request.url).searchParams.get("since");
    const since = Number(raw) || 0;
    if (raw === null) {
      const last = await env.DB.prepare("SELECT MAX(id) AS id FROM competition_flags").first();
      return json({ last: last.id || 0, alerts: [] });
    }
    const { results } = await env.DB.prepare(
      `SELECT f.id, f.kind, f.detail, f.at, f.competition_id, c.title, u.name FROM competition_flags f
         JOIN competitions c ON c.id = f.competition_id JOIN users u ON u.id = f.user_id
        WHERE f.id > ? AND f.kind IN ('fullscreen_exit', 'tab_hidden', 'removed', 'screenshot_key') ORDER BY f.id LIMIT 30`
    ).bind(since).all();
    const last = await env.DB.prepare("SELECT MAX(id) AS id FROM competition_flags").first();
    return json({ last: last.id || since, alerts: results });
  }

  async function adminRemove(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const b = await readJson(request);
    const id = Number(b?.id), userId = Number(b?.user_id), back = !!b?.undo;
    const c = await env.DB.prepare("SELECT status FROM competitions WHERE id = ?").bind(id).first();
    if (!c) return json({ error: "That competition doesn't exist." }, 404);
    if (c.status === "published") return json({ error: "Rewards are already released, so players can't be changed." }, 400);
    await env.DB.prepare(
      back ? "UPDATE competition_attempts SET disqualified = 0 WHERE competition_id = ? AND user_id = ?"
        : "UPDATE competition_attempts SET disqualified = 1, finished_at = COALESCE(finished_at, ?) WHERE competition_id = ? AND user_id = ?"
    ).bind(...(back ? [id, userId] : [now(), id, userId])).run();
    await env.DB.prepare("INSERT INTO competition_flags (competition_id, user_id, kind, detail, at) VALUES (?, ?, ?, 'By an admin', ?)")
      .bind(id, userId, back ? "restored" : "removed", now()).run();
    return json({ ok: true });
  }

  // Everyone's no-cost prizes, so names can show a gold frame and chats can
  // show exclusive emojis. Small list, so the app loads it once.
  async function perks(request, env) {
    const [, err] = await needUser(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      `SELECT p.user_id, p.kind, p.detail, p.created_at, p.expires_at, u.name FROM user_perks p JOIN users u ON u.id = p.user_id
        WHERE COALESCE(u.is_locked, 0) = 0 AND p.expires_at > ? ORDER BY p.created_at DESC LIMIT 1000`
    ).bind(now()).all();
    return json({ perks: results, types: PRIZE_TYPES, season_days: SEASON_DAYS });
  }

  return {
    "GET /api/competitions": list,
    "POST /api/competitions/start": start,
    "POST /api/competitions/answer": answer,
    "POST /api/competitions/flag": flag,
    "POST /api/competitions/study": study,
    "GET /api/perks": perks,
    "GET /api/competitions/leaderboard": leaderboard,
    "GET /api/me/notices": notices,
    "POST /api/me/notices/seen": noticesSeen,
    "GET /api/me/certificates": certificates,
    "GET /api/admin/competitions": adminList,
    "POST /api/admin/competitions": adminSave,
    "POST /api/admin/competitions/delete": adminDelete,
    "POST /api/admin/competitions/publish": adminPublish,
    "GET /api/admin/competitions/cheats": adminCheats,
    "GET /api/admin/competitions/answers": adminAnswers,
    "GET /api/admin/competitions/alerts": adminAlerts,
    "POST /api/admin/competitions/remove": adminRemove,
  };
}
