// Group spaces and guided paths (all free, no payments yet):
//   Family   /api/family/...   parents see their children's prayers, Quran pages,
//                              sunnah and streak, and set their own real-life rewards
//   Classes  /api/classes/...  a teacher's class: join code, tasks, who has done them
//   Programs /api/programs/... Ramadan, Hajj & Umrah and the New Muslim journey
//                              (content in src/spaces/programs.js), one day a day
//   Mentor   /api/mentor/...   New Muslim journey: a mentor sees progress and check-ins
//   Courses  /api/courses/...  simple courses made by an admin (lessons + final
//                              quiz + certificate)
//
// What a child or student did is read from tables that already exist (xp_log,
// story_progress, academy_progress), so nothing is counted twice.
// Rewards stay scarce: none of this pays XP. The only new prize is the course
// certificate (75%+ on the final quiz), the same kind the Academy gives.

import { PROGRAMS, findProgram } from "../src/spaces/programs.js";
import { FAMILY_MAX } from "../src/plans.js";
import { notify, parentsOf } from "./notify.js";
import { findSin } from "../src/sins/lessons.js";
import { needPlan } from "./plans.js";

// Logins a parent or teacher makes for a child/student have no email: the
// person logs in with a username, stored as "<username>@user.deennest".
export const USERNAME_DOMAIN = "@user.deennest";

// A date of birth "YYYY-MM-DD" (a real day, not in the future, after 1900), or "".
export function validBirth(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v ?? "").trim());
  if (!m) return "";
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCDate() !== +m[3] || +m[1] < 1900 || d > new Date()) return "";
  return m[0];
}

// Whole years old today (UTC), or null if unknown.
export function ageOf(birth) {
  if (!birth) return null;
  const [y, mo, d] = birth.split("-").map(Number);
  const now = new Date();
  let age = now.getUTCFullYear() - y;
  if (now.getUTCMonth() + 1 < mo || (now.getUTCMonth() + 1 === mo && now.getUTCDate() < d)) age--;
  return age;
}

export const SPACE_TABLES = [
  // A parent or teacher invites an existing account; it joins only when that person accepts.
  `CREATE TABLE IF NOT EXISTS space_invites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    space_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    role TEXT NOT NULL DEFAULT '',
    invited_by INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (kind, space_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS families (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    owner_id INTEGER NOT NULL,
    child_code TEXT NOT NULL UNIQUE,
    parent_code TEXT NOT NULL UNIQUE,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS family_members (
    family_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL UNIQUE,
    role TEXT NOT NULL,
    joined_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (family_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS family_goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    family_id INTEGER NOT NULL,
    child_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    target INTEGER NOT NULL,
    start_day TEXT NOT NULL,
    end_day TEXT NOT NULL,
    reward TEXT NOT NULL,
    given_at TEXT,
    created_by INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    teacher_id INTEGER NOT NULL,
    program TEXT NOT NULL DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS class_members (
    class_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    joined_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (class_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS class_tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    ref TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    due_day TEXT NOT NULL DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS class_done (
    task_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    done_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (task_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS managed_accounts (
    user_id INTEGER PRIMARY KEY,
    manager_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS family_tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    family_id INTEGER NOT NULL,
    child_id INTEGER NOT NULL DEFAULT 0,
    kind TEXT NOT NULL,
    ref TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    link TEXT NOT NULL DEFAULT '',
    due_day TEXT NOT NULL DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  // Sins lessons (src/sins/) a person has watched or read: shared ones tick themselves.
  `CREATE TABLE IF NOT EXISTS sin_done (
    user_id INTEGER NOT NULL,
    sin TEXT NOT NULL,
    done_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, sin)
  )`,
  `CREATE TABLE IF NOT EXISTS family_done (
    task_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    done_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (task_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS class_exam_results (
    task_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    answers TEXT NOT NULL DEFAULT '[]',
    done_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (task_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS program_starts (
    user_id INTEGER NOT NULL,
    program TEXT NOT NULL,
    start_day TEXT NOT NULL,
    PRIMARY KEY (user_id, program)
  )`,
  `CREATE TABLE IF NOT EXISTS program_progress (
    user_id INTEGER NOT NULL,
    program TEXT NOT NULL,
    day INTEGER NOT NULL,
    ticks TEXT NOT NULL DEFAULT '[]',
    done INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, program, day)
  )`,
  `CREATE TABLE IF NOT EXISTS mentor_links (
    user_id INTEGER PRIMARY KEY,
    mentor_id INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS mentor_checkins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    author_id INTEGER NOT NULL,
    mood TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS custom_courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    teacher TEXT NOT NULL DEFAULT '',
    blurb TEXT NOT NULL DEFAULT '',
    lessons_json TEXT NOT NULL DEFAULT '[]',
    quiz_json TEXT NOT NULL DEFAULT '[]',
    published INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS custom_course_progress (
    user_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    lessons TEXT NOT NULL DEFAULT '[]',
    score INTEGER,
    total INTEGER,
    pct INTEGER,
    exam_at TEXT,
    PRIMARY KEY (user_id, course_id)
  )`,
];

// Columns added after launch (run with ALTER, which fails harmlessly if already there).
export const SPACE_COLUMNS = [
  "ALTER TABLE class_tasks ADD COLUMN link TEXT NOT NULL DEFAULT ''",
  "ALTER TABLE class_tasks ADD COLUMN quiz_json TEXT NOT NULL DEFAULT ''",
];

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const clean = (s, max) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const cleanText = (s, max) => String(s ?? "").replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, max);
const addDays = (day, n) => new Date(Date.parse(day + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 864e5);
const deenId = (id) => "DH-" + String(id).padStart(5, "0");
const CERT_PCT = 75;
const RETAKE_HOURS = 24;

// The user's own calendar day, sent by the app. Must be close to the server's.
function userDay(request) {
  const d = new URL(request.url).searchParams.get("day") || "";
  if (!DAY_RE.test(d)) return new Date().toISOString().slice(0, 10);
  return Math.abs(Date.parse(d + "T12:00:00Z") - Date.now()) < 1.6 * 864e5 ? d : new Date().toISOString().slice(0, 10);
}

export async function newCode(env, table, col) {
  for (let t = 0; t < 8; t++) {
    const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), (x) => ABC[x % ABC.length]).join("");
    if (!(await env.DB.prepare(`SELECT 1 FROM ${table} WHERE ${col} = ?`).bind(code).first())) return code;
  }
  throw new Error("code");
}

// ---------- what someone did (read from xp_log) ----------
// Last `n` days: which prayers were ticked, Quran pages read, sunnah ticked.
// Streak = days in a row (ending today or yesterday) with at least one prayer ticked.
async function activity(env, userIds, day, n = 7) {
  const out = new Map(userIds.map((id) => [id, { days: [], streak: 0, week_xp: 0 }]));
  if (!userIds.length) return out;
  const from = addDays(day, -59);
  const qs = userIds.map(() => "?").join(",");
  const { results } = await env.DB.prepare(
    `SELECT user_id, day, action, xp FROM xp_log WHERE user_id IN (${qs}) AND day >= ? AND day <= ?`
  ).bind(...userIds, from, day).all();
  const byUser = new Map();
  for (const r of results) {
    if (!byUser.has(r.user_id)) byUser.set(r.user_id, new Map());
    const m = byUser.get(r.user_id);
    if (!m.has(r.day)) m.set(r.day, { prayers: [], quran: 0, sunnah: 0, xp: 0 });
    const d = m.get(r.day);
    const [kind, what] = r.action.split(":");
    if (kind === "prayer" && PRAYERS.includes(what)) d.prayers.push(what);
    else if (kind === "quran") d.quran++;
    else if (kind === "sunnah") d.sunnah++;
    d.xp += r.xp;
  }
  for (const id of userIds) {
    const m = byUser.get(id) || new Map();
    const o = out.get(id);
    for (let i = n - 1; i >= 0; i--) {
      const dd = addDays(day, -i);
      const d = m.get(dd) || { prayers: [], quran: 0, sunnah: 0, xp: 0 };
      o.days.push({ day: dd, prayers: d.prayers, quran: d.quran, sunnah: d.sunnah });
      o.week_xp += Math.max(0, d.xp);
    }
    let k = m.get(day)?.prayers.length ? 0 : 1;
    while (k < 60 && m.get(addDays(day, -k))?.prayers.length) { o.streak++; k++; }
  }
  return out;
}

// Days done in each guided program, for a group of people.
async function programTotals(env, userIds) {
  const out = new Map(userIds.map((id) => [id, {}]));
  if (!userIds.length) return out;
  const qs = userIds.map(() => "?").join(",");
  const { results } = await env.DB.prepare(
    `SELECT user_id, program, COUNT(*) AS n FROM program_progress WHERE done = 1 AND user_id IN (${qs}) GROUP BY user_id, program`
  ).bind(...userIds).all();
  for (const r of results) out.get(r.user_id)[r.program] = r.n;
  return out;
}

const GOAL_KINDS = {
  prayers: { label: "prayers", like: "prayer:%" },
  quran: { label: "Quran pages", like: "quran:%" },
  sunnah: { label: "sunnah ticks", like: "sunnah:%" },
};

// An optional https link a parent or teacher attaches (a PDF, a video, a page).
function cleanLink(s) {
  const v = String(s ?? "").trim().slice(0, 400);
  if (!v) return "";
  try {
    const u = new URL(v);
    return u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
}

// A teacher's exam: 1-30 questions, each with 2-4 answers and the right one.
export function cleanExam(list) {
  if (!Array.isArray(list)) return null;
  const out = [];
  for (const q of list.slice(0, 30)) {
    const text = clean(q?.q, 300);
    const options = (Array.isArray(q?.options) ? q.options : []).map((o) => clean(o, 160)).filter(Boolean).slice(0, 4);
    const answer = Math.round(Number(q?.answer));
    if (!text || options.length < 2 || !(answer >= 0 && answer < options.length)) return null;
    out.push({ q: text, options, answer });
  }
  return out.length ? out : null;
}
const parseExam = (t) => { try { return JSON.parse(t.quiz_json || "[]"); } catch { return []; } };

export const COURSE_PASS_XP = 50;
export const CLASS_XP = { examRight: 10, task: 5, livePoints: 50 };

export function spaceRoutes({ json, readJson, currentUser, hashPassword, randomHex }) {
  const need = (fn) => async (request, env) => {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    return fn(request, env, user);
  };
  const body = async (request) => (await readJson(request)) || {};

  // One account can be in a family and in any number of classes.
  // Everyone signs up with their own email, then links up with a code or by accepting an invite.
  // Older username logins made by a parent or teacher (managed_accounts) keep working.

  // Save a date of birth sent with a join (only if the account has none yet). Returns the age or null.
  async function ageNow(env, user, b) {
    if (!user.birth_date) {
      const birth = validBirth(b?.birth_date);
      if (birth) {
        await env.DB.prepare("UPDATE users SET birth_date = ? WHERE id = ? AND birth_date IS NULL").bind(birth, user.id).run();
        user.birth_date = birth;
      }
    }
    return ageOf(user.birth_date);
  }
  const NEED_BIRTH = "Add your date of birth first.";
  const CHILD_AGE = "Only people under 18 can join as a child. Ask for the parent code instead.";
  const PARENT_AGE = "Parents must be 18 or older. Ask for the child code instead.";

  // Can this person join this family with this role? Returns an error or "".
  async function familyCheck(env, uid, age, familyId, role) {
    if (await myFamily(env, uid)) return "You're already in a family. Leave it first to join another.";
    if (age == null) return NEED_BIRTH;
    if (role === "child" && age >= 18) return CHILD_AGE;
    if (role === "parent" && age < 18) return PARENT_AGE;
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM family_members WHERE family_id = ?").bind(familyId).first();
    if (n.n >= FAMILY_MAX) return `This family is full (${FAMILY_MAX} people).`;
    return "";
  }

  // Find an account by Deen ID (DH-00012) or email.
  async function findPerson(env, who) {
    const w = String(who ?? "").trim().toLowerCase();
    const m = /^dh-?(\d{1,9})$/.exec(w);
    if (m) return env.DB.prepare("SELECT id, name, birth_date FROM users WHERE id = ?").bind(Number(m[1])).first();
    if (w.includes("@")) return env.DB.prepare("SELECT id, name, birth_date FROM users WHERE email = ?").bind(w).first();
    return null;
  }

  async function invite(env, user, kind, spaceId, who, role) {
    const p = await findPerson(env, who);
    if (!p) return { error: "No account found. Type their Deen ID (like DH-00012, on their profile) or the email they signed up with." };
    if (p.id === user.id) return { error: "That's you." };
    const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM space_invites WHERE invited_by = ? AND created_at > datetime('now', '-1 day')").bind(user.id).first();
    if (recent.n >= 60) return { error: "That's a lot of invites today. Please try again tomorrow." };
    await env.DB.prepare("INSERT OR REPLACE INTO space_invites (kind, space_id, user_id, role, invited_by) VALUES (?, ?, ?, ?, ?)")
      .bind(kind, spaceId, p.id, role, user.id).run();
    return { ok: true, name: p.name };
  }

  async function pendingFor(env, kind, spaceId) {
    const { results } = await env.DB.prepare(
      "SELECT i.id, i.role, u.name FROM space_invites i JOIN users u ON u.id = i.user_id WHERE i.kind = ? AND i.space_id = ? ORDER BY i.id DESC"
    ).bind(kind, spaceId).all();
    return results;
  }

  // Which of these people have a login this manager made (so they can reset it).
  async function managedBy(env, managerId, ids) {
    if (!ids.length) return new Set();
    const { results } = await env.DB.prepare(
      `SELECT m.user_id, u.email FROM managed_accounts m JOIN users u ON u.id = m.user_id WHERE m.manager_id = ? AND m.user_id IN (${ids.map(() => "?").join(",")})`
    ).bind(managerId, ...ids).all();
    return new Map(results.map((r) => [r.user_id, r.email.endsWith(USERNAME_DOMAIN) ? r.email.slice(0, -USERNAME_DOMAIN.length) : r.email]));
  }

  async function setPassword(env, uid, password) {
    if (password.length < 6 || password.length > 200) return "The password needs at least 6 characters.";
    const salt = randomHex(16);
    await env.DB.batch([
      env.DB.prepare("UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?").bind(await hashPassword(password, salt), salt, uid),
      env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(uid),
    ]);
    return "";
  }

  // Stories chapters finished and Academy lessons passed, per person.
  async function learning(env, ids) {
    const out = new Map(ids.map((id) => [id, { chapters: 0, stories: [], lessons: 0 }]));
    if (!ids.length) return out;
    const qs = ids.map(() => "?").join(",");
    const [st, ac] = await Promise.all([
      env.DB.prepare(`SELECT user_id, story, COUNT(*) AS n FROM story_progress WHERE user_id IN (${qs}) GROUP BY user_id, story`).bind(...ids).all(),
      env.DB.prepare(`SELECT user_id, COUNT(*) AS n FROM academy_progress WHERE user_id IN (${qs}) GROUP BY user_id`).bind(...ids).all(),
    ]);
    for (const r of st.results) { const o = out.get(r.user_id); o.chapters += r.n; o.stories.push({ id: r.story, n: r.n }); }
    for (const r of ac.results) out.get(r.user_id).lessons = r.n;
    return out;
  }

  // ================= FAMILY =================
  async function myFamily(env, uid) {
    return env.DB.prepare("SELECT f.*, m.role FROM family_members m JOIN families f ON f.id = m.family_id WHERE m.user_id = ?").bind(uid).first();
  }

  const family = {
    "GET /api/family": need(async (request, env, user) => {
      const day = userDay(request);
      const fam = await myFamily(env, user.id);
      if (!fam) {
        const reqd = await env.DB.prepare("SELECT r.id, r.role, f.name FROM family_requests r JOIN families f ON f.id = r.family_id WHERE r.user_id = ?").bind(user.id).first();
        return json({ family: null, day, my_request: reqd || null });
      }
      const parent = fam.role === "parent";
      const { results: members } = await env.DB.prepare(
        "SELECT u.id, u.name, u.xp, m.role FROM family_members m JOIN users u ON u.id = m.user_id WHERE m.family_id = ? ORDER BY m.role DESC, u.name"
      ).bind(fam.id).all();
      // Parents see every child; a child sees only their own numbers.
      const visible = members.filter((m) => (parent && m.role === "child") || m.id === user.id).map((m) => m.id);
      const [act, progs, learn, managed] = await Promise.all([
        activity(env, visible, day), programTotals(env, visible), learning(env, visible),
        parent ? managedBy(env, user.id, members.map((m) => m.id)) : new Map(),
      ]);
      const { results: tasks } = await env.DB.prepare(
        `SELECT * FROM family_tasks WHERE family_id = ? ${parent ? "" : "AND child_id IN (0, " + Number(user.id) + ")"} ORDER BY id DESC LIMIT 60`
      ).bind(fam.id).all();
      const kids = members.filter((m) => m.role === "child").map((m) => m.id);
      const done = await doneMap(env, tasks, parent ? kids : [user.id], "family_done");
      const { results: goals } = await env.DB.prepare(
        `SELECT * FROM family_goals WHERE family_id = ? ${parent ? "" : "AND child_id = " + Number(user.id)} ORDER BY given_at IS NOT NULL, id DESC LIMIT 60`
      ).bind(fam.id).all();
      for (const g of goals) {
        const k = GOAL_KINDS[g.kind];
        const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM xp_log WHERE user_id = ? AND day >= ? AND day <= ? AND action LIKE ?")
          .bind(g.child_id, g.start_day, g.end_day, k.like).first();
        g.progress = r?.n || 0;
        g.reached = g.progress >= g.target;
        g.ended = day > g.end_day;
      }
      return json({
        day,
        family: { id: fam.id, name: fam.name, role: fam.role, ...(parent ? { child_code: fam.child_code, parent_code: fam.parent_code } : {}) },
        invites: parent ? await pendingFor(env, "family", fam.id) : [],
        join_requests: parent ? (await env.DB.prepare("SELECT r.id, r.role, u.name, u.id AS user_id FROM family_requests r JOIN users u ON u.id = r.user_id WHERE r.family_id = ? ORDER BY r.id").bind(fam.id).all()).results.map((r) => ({ ...r, deen_id: deenId(r.user_id) })) : [],
        members: members.map((m) => ({
          id: m.id, name: m.name, role: m.role, deen_id: deenId(m.id), me: m.id === user.id,
          ...(visible.includes(m.id) ? { xp: m.xp || 0, ...act.get(m.id), programs: progs.get(m.id), learning: learn.get(m.id) } : {}),
          ...(managed.has(m.id) ? { username: managed.get(m.id) } : {}),
        })),
        max: FAMILY_MAX,
        goals,
        tasks: tasks.map((t) => {
          const forIds = t.child_id ? [t.child_id] : kids;
          return parent
            ? { ...t, done_by: forIds.filter((u) => done.has(`${u}|${t.id}`)) }
            : { ...t, done: done.has(`${user.id}|${t.id}`) };
        }),
      });
    }),

    // Parents only: a 4-week report per child (prayers, Quran, sunnah, time in the
    // app, every quiz try with its score, what they learned, best streak). Children
    // never see this page; they see their own simple week on /family.
    "GET /api/family/report": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only parents see the family report." }, 403);
      const day = userDay(request);
      const from = addDays(day, -27);
      const { results: kids } = await env.DB.prepare(
        "SELECT u.id, u.name FROM family_members m JOIN users u ON u.id = m.user_id WHERE m.family_id = ? AND m.role = 'child' ORDER BY u.name"
      ).bind(fam.id).all();
      const out = [];
      for (const k of kids) {
        const [log, time, tries, exams, stories, lessons, old] = await env.DB.batch([
          env.DB.prepare("SELECT day, action FROM xp_log WHERE user_id = ? AND day >= ? AND day <= ?").bind(k.id, addDays(day, -59), day),
          env.DB.prepare("SELECT day, minutes FROM app_time WHERE user_id = ? AND day >= ?").bind(k.id, from),
          env.DB.prepare("SELECT kind, ref, score, total, passed, day, created_at FROM quiz_attempts WHERE user_id = ? AND day >= ? ORDER BY id DESC LIMIT 30").bind(k.id, from),
          env.DB.prepare("SELECT t.title, c.name AS class_name, r.score, r.total, r.done_at FROM class_exam_results r JOIN class_tasks t ON t.id = r.task_id JOIN classes c ON c.id = t.class_id WHERE r.user_id = ? ORDER BY r.done_at DESC LIMIT 10").bind(k.id),
          env.DB.prepare("SELECT story, chapter, done_at FROM story_progress WHERE user_id = ? AND done_at >= ? ORDER BY done_at DESC").bind(k.id, from),
          env.DB.prepare("SELECT course, lesson, score, total, passed_at FROM academy_progress WHERE user_id = ? AND passed_at >= ? ORDER BY passed_at DESC").bind(k.id, from),
          env.DB.prepare("SELECT MIN(day) AS first FROM xp_log WHERE user_id = ?").bind(k.id),
        ]);
        const byDay = new Map();
        const cell = (d) => { if (!byDay.has(d)) byDay.set(d, { prayers: 0, quran: 0, sunnah: 0, minutes: 0, list: [] }); return byDay.get(d); };
        for (const r of log.results) {
          const [kind, what] = r.action.split(":");
          const c = cell(r.day);
          if (kind === "prayer" && PRAYERS.includes(what)) { c.prayers++; c.list.push(what); }
          else if (kind === "quran") c.quran++;
          else if (kind === "sunnah") c.sunnah++;
        }
        for (const r of time.results) cell(r.day).minutes = r.minutes;
        const days = [];
        for (let i = 27; i >= 0; i--) { const d = addDays(day, -i); const c = byDay.get(d) || { prayers: 0, quran: 0, sunnah: 0, minutes: 0, list: [] }; days.push({ day: d, ...c }); }
        // Streaks over the last 60 days (a day counts with at least one prayer ticked).
        let best = 0, run = 0;
        for (let i = 59; i >= 0; i--) { if (byDay.get(addDays(day, -i))?.prayers) { run++; best = Math.max(best, run); } else run = 0; }
        let streak = 0, k2 = byDay.get(day)?.prayers ? 0 : 1;
        while (k2 < 60 && byDay.get(addDays(day, -k2))?.prayers) { streak++; k2++; }
        // Which prayer is missed most (last 14 days).
        const miss = Object.fromEntries(PRAYERS.map((p) => [p, 0]));
        for (const d of days.slice(-14)) for (const p of PRAYERS) if (!d.list.includes(p)) miss[p]++;
        const sum = (arr, key) => arr.reduce((n, d) => n + d[key], 0);
        const wk = days.slice(-7), lw = days.slice(-14, -7);
        const inWeek = (t) => String(t || "").slice(0, 10) >= addDays(day, -6);
        out.push({
          id: k.id, name: k.name,
          days: days.map(({ list, ...d }) => ({ ...d, five: list })),
          streak, best_streak: best, most_missed: Object.entries(miss).sort((a, b) => b[1] - a[1])[0],
          week: { prayers: sum(wk, "prayers"), quran: sum(wk, "quran"), sunnah: sum(wk, "sunnah"), minutes: sum(wk, "minutes"),
            chapters: stories.results.filter((r) => inWeek(r.done_at)).length, lessons: lessons.results.filter((r) => inWeek(r.passed_at)).length,
            quizzes: tries.results.filter((r) => r.day >= wk[0].day).length },
          last_week: { prayers: sum(lw, "prayers"), quran: sum(lw, "quran"), sunnah: sum(lw, "sunnah"), minutes: sum(lw, "minutes") },
          attempts: tries.results,
          class_exams: exams.results,
          learned: [
            ...stories.results.map((r) => ({ kind: "story", ref: `${r.story}:${r.chapter}`, at: r.done_at })),
            ...lessons.results.map((r) => ({ kind: "academy", ref: `${r.course}:${r.lesson}`, score: `${r.score}/${r.total}`, at: r.passed_at })),
          ].sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(0, 20),
          using_since: old.results[0]?.first || null,
        });
      }
      return json({ day, children: out });
    }),

    "POST /api/family/create": need(async (request, env, user) => {
      const locked = await needPlan(env, user, "family");
      if (locked) return json({ error: locked, need_plan: "family" }, 403);
      if (await myFamily(env, user.id)) return json({ error: "You're already in a family. Leave it first to start a new one." }, 400);
      const b = await body(request);
      const age = await ageNow(env, user, b);
      if (age == null) return json({ error: NEED_BIRTH, need_birth: true }, 400);
      if (age < 18) return json({ error: "A family is started by a parent (18 or older). Ask your parent for the child code." }, 400);
      const name = clean(b.name, 40) || `${user.name.split(" ")[0]}'s family`;
      const child = await newCode(env, "families", "child_code");
      const par = await newCode(env, "families", "parent_code");
      const r = await env.DB.prepare("INSERT INTO families (name, owner_id, child_code, parent_code) VALUES (?, ?, ?, ?)").bind(name, user.id, child, par).run();
      await env.DB.prepare("INSERT INTO family_members (family_id, user_id, role) VALUES (?, ?, 'parent')").bind(r.meta.last_row_id, user.id).run();
      return json({ ok: true });
    }),

    "POST /api/family/join": need(async (request, env, user) => {
      const b = await body(request);
      const code = clean(b.code, 10).toUpperCase().replace(/[^A-Z0-9]/g, "");
      const f = await env.DB.prepare("SELECT id, child_code, parent_code FROM families WHERE child_code = ? OR parent_code = ?").bind(code, code).first();
      if (!f) return json({ error: "That family code wasn't found. Check it with your parent." }, 404);
      const role = f.parent_code === code ? "parent" : "child";
      const err = await familyCheck(env, user.id, await ageNow(env, user, b), f.id, role);
      if (err) return json({ error: err, need_birth: err === NEED_BIRTH }, 400);
      // A code alone never lets anyone in: a parent of that family must accept.
      await env.DB.prepare("INSERT OR REPLACE INTO family_requests (family_id, user_id, role) VALUES (?, ?, ?)").bind(f.id, user.id, role).run();
      const { results: ps } = await env.DB.prepare("SELECT user_id FROM family_members WHERE family_id = ? AND role = 'parent'").bind(f.id).all();
      await notify(env, ps.map((p) => p.user_id), { kind: "request", from: user.id, link: "/family", title: `${user.name} wants to join your family as a ${role}`, body: "Accept or decline in the bell or on your Family page." });
      return json({ ok: true, role, requested: true });
    }),

    // A parent accepts or declines someone who typed the family code.
    "POST /api/family/request/answer": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can do that." }, 403);
      const b = await body(request);
      const r = await env.DB.prepare("SELECT * FROM family_requests WHERE id = ? AND family_id = ?").bind(Number(b.id), fam.id).first();
      if (!r) return json({ error: "That request has gone." }, 404);
      if (!b.accept) {
        await env.DB.prepare("DELETE FROM family_requests WHERE id = ?").bind(r.id).run();
        await notify(env, [r.user_id], { kind: "request", from: user.id, link: "/family", title: `Your request to join “${fam.name}” was declined` });
        return json({ ok: true });
      }
      const p = await env.DB.prepare("SELECT id, birth_date FROM users WHERE id = ?").bind(r.user_id).first();
      const err = p ? await familyCheck(env, p.id, ageOf(p.birth_date), fam.id, r.role) : "That account has gone.";
      if (err) {
        await env.DB.prepare("DELETE FROM family_requests WHERE id = ?").bind(r.id).run();
        return json({ error: err.replace("You're", "They're").replace("Leave it first to join another.", "They must leave it first.") }, 400);
      }
      await env.DB.batch([
        env.DB.prepare("INSERT INTO family_members (family_id, user_id, role) VALUES (?, ?, ?)").bind(fam.id, r.user_id, r.role),
        env.DB.prepare("DELETE FROM family_requests WHERE user_id = ?").bind(r.user_id),
        env.DB.prepare("DELETE FROM space_invites WHERE kind = 'family' AND user_id = ?").bind(r.user_id),
      ]);
      await notify(env, [r.user_id], { kind: "request", from: user.id, link: "/family", title: `Welcome! You're now in “${fam.name}”`, body: `${user.name} accepted you as a ${r.role}.` });
      return json({ ok: true });
    }),

    "POST /api/family/request/cancel": need(async (request, env, user) => {
      await env.DB.prepare("DELETE FROM family_requests WHERE user_id = ?").bind(user.id).run();
      return json({ ok: true });
    }),

    "POST /api/family/leave": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (!fam) return json({ ok: true });
      await env.DB.prepare("DELETE FROM family_members WHERE family_id = ? AND user_id = ?").bind(fam.id, user.id).run();
      const left = await env.DB.prepare("SELECT COUNT(*) AS n FROM family_members WHERE family_id = ? AND role = 'parent'").bind(fam.id).first();
      if (!left.n) {
        // No parent left: close the family.
        await env.DB.batch([
          env.DB.prepare("DELETE FROM family_members WHERE family_id = ?").bind(fam.id),
          env.DB.prepare("DELETE FROM family_goals WHERE family_id = ?").bind(fam.id),
          env.DB.prepare("DELETE FROM family_done WHERE task_id IN (SELECT id FROM family_tasks WHERE family_id = ?)").bind(fam.id),
          env.DB.prepare("DELETE FROM family_tasks WHERE family_id = ?").bind(fam.id),
          env.DB.prepare("DELETE FROM families WHERE id = ?").bind(fam.id),
          env.DB.prepare("DELETE FROM space_invites WHERE kind = 'family' AND space_id = ?").bind(fam.id),
          env.DB.prepare("DELETE FROM family_requests WHERE family_id = ?").bind(fam.id),
        ]);
      }
      return json({ ok: true });
    }),

    "POST /api/family/remove": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can do that." }, 403);
      const id = Number((await body(request)).user_id);
      if (id === user.id) return json({ error: "Use “Leave family” for yourself." }, 400);
      await env.DB.batch([
        env.DB.prepare("DELETE FROM family_members WHERE family_id = ? AND user_id = ?").bind(fam.id, id),
        env.DB.prepare("DELETE FROM family_goals WHERE family_id = ? AND child_id = ?").bind(fam.id, id),
        env.DB.prepare("DELETE FROM family_tasks WHERE family_id = ? AND child_id = ?").bind(fam.id, id),
      ]);
      return json({ ok: true });
    }),

    // A parent invites an existing account (by Deen ID or email); they accept on their side.
    "POST /api/family/invite": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can invite." }, 403);
      const b = await body(request);
      const role = b.role === "parent" ? "parent" : "child";
      const p = await findPerson(env, b.who);
      if (p) {
        const age = ageOf(p.birth_date);
        if (role === "child" && age != null && age >= 18) return json({ error: `${p.name} is 18 or older, so they can only join as a parent.` }, 400);
        if (role === "parent" && age != null && age < 18) return json({ error: `${p.name} is under 18, so they can only join as a child.` }, 400);
        if (await env.DB.prepare("SELECT 1 FROM family_members WHERE user_id = ?").bind(p.id).first()) return json({ error: `${p.name} is already in a family.` }, 400);
      }
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM family_members WHERE family_id = ?").bind(fam.id).first();
      if (n.n >= FAMILY_MAX) return json({ error: `A family can have up to ${FAMILY_MAX} people.` }, 400);
      const r = await invite(env, user, "family", fam.id, b.who, role);
      return r.error ? json({ error: r.error }, 400) : json(r);
    }),

    // A parent sets a new password for a child login they made.
    "POST /api/family/child-password": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can do that." }, 403);
      const b = await body(request);
      const id = Number(b.user_id);
      const ok = await env.DB.prepare(
        "SELECT 1 FROM managed_accounts a JOIN family_members m ON m.user_id = a.user_id WHERE a.user_id = ? AND a.manager_id = ? AND m.family_id = ? AND m.role = 'child'"
      ).bind(id, user.id, fam.id).first();
      if (!ok) return json({ error: "You can only change passwords for logins you made." }, 403);
      const err = await setPassword(env, id, String(b.password ?? ""));
      return err ? json({ error: err }, 400) : json({ ok: true });
    }),

    // Material a parent shares with one child or all of them.
    "POST /api/family/task": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can share material." }, 403);
      const b = await body(request);
      if (b.delete) {
        await env.DB.batch([
          env.DB.prepare("DELETE FROM family_done WHERE task_id = ? AND task_id IN (SELECT id FROM family_tasks WHERE family_id = ?)").bind(Number(b.delete), fam.id),
          env.DB.prepare("DELETE FROM family_tasks WHERE id = ? AND family_id = ?").bind(Number(b.delete), fam.id),
        ]);
        return json({ ok: true });
      }
      const child = Number(b.child_id) || 0;
      if (child && !(await env.DB.prepare("SELECT 1 FROM family_members WHERE family_id = ? AND user_id = ? AND role = 'child'").bind(fam.id, child).first())) {
        return json({ error: "Pick one of your children." }, 400);
      }
      const t = checkTask(b, false);
      if (t.error) return json({ error: t.error }, 400);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM family_tasks WHERE family_id = ?").bind(fam.id).first();
      if (n.n >= 60) return json({ error: "You've shared 60 things. Delete some old ones first." }, 400);
      await env.DB.prepare("INSERT INTO family_tasks (family_id, child_id, kind, ref, title, note, link, due_day) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(fam.id, child, t.kind, t.ref, t.title, t.note, t.link, t.due).run();
      const kids = child ? [child] : (await env.DB.prepare("SELECT user_id FROM family_members WHERE family_id = ? AND role = 'child'").bind(fam.id).all()).results.map((r) => r.user_id);
      await notify(env, kids, { kind: "shared", from: user.id, link: "/family", title: `${user.name} shared “${t.title}” with you`, body: t.due ? `Due ${t.due}` : t.note });
      return json({ ok: true });
    }),

    // A Sins lesson was watched (video) or read (card). If a parent shared it,
    // the task ticks itself and the parents get a message (first time only).
    "POST /api/sins/done": need(async (request, env, user) => {
      const b = await body(request);
      const item = findSin(String(b.id || ""));
      if (!item) return json({ error: "Not found." }, 404);
      const r = await env.DB.prepare("INSERT OR IGNORE INTO sin_done (user_id, sin) VALUES (?, ?)").bind(user.id, item.id).run();
      if (r.meta?.changes) {
        const fam = await myFamily(env, user.id);
        const shared = fam?.role === "child" && await env.DB.prepare("SELECT 1 FROM family_tasks WHERE family_id = ? AND kind = 'sin' AND ref = ? AND child_id IN (0, ?)").bind(fam.id, item.id, user.id).first();
        if (shared) {
          await notify(env, (await parentsOf(env, user.id)).map((p) => p.id), { kind: "result", from: user.id, link: "/family", title: `${user.name} finished “${item.icon} ${item.title}”`, body: "Sins lesson you shared · ✅ done. A good moment to talk about it together." });
        }
      }
      return json({ ok: true });
    }),

    "POST /api/family/tick": need(async (request, env, user) => {
      const b = await body(request);
      const fam = await myFamily(env, user.id);
      const t = fam && await env.DB.prepare("SELECT * FROM family_tasks WHERE id = ? AND family_id = ? AND child_id IN (0, ?)").bind(Number(b.task_id), fam.id, user.id).first();
      if (!t) return json({ error: "Not found." }, 404);
      if (t.kind === "story" || t.kind === "academy" || t.kind === "sin") return json({ error: "This one ticks itself when you finish it." }, 400);
      if (b.done) {
        const r = await env.DB.prepare("INSERT OR IGNORE INTO family_done (task_id, user_id) VALUES (?, ?)").bind(t.id, user.id).run();
        if (r.meta?.changes && fam.role === "child") {
          await notify(env, (await parentsOf(env, user.id)).map((p) => p.id), { kind: "result", from: user.id, link: "/family", title: `${user.name} finished “${t.title}”`, body: "Material you shared · ✅ marked done" });
        }
      } else await env.DB.prepare("DELETE FROM family_done WHERE task_id = ? AND user_id = ?").bind(t.id, user.id).run();
      return json({ ok: true });
    }),

    // A parent sends praise or a gentle reminder to a child (shows in the child's bell).
    "POST /api/family/cheer": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can do that." }, 403);
      const b = await body(request);
      const kid = await env.DB.prepare("SELECT 1 FROM family_members WHERE family_id = ? AND user_id = ? AND role = 'child'").bind(fam.id, Number(b.child_id)).first();
      if (!kid) return json({ error: "Pick one of your children." }, 400);
      const text = clean(b.text, 200);
      if (!text) return json({ error: "Write a message first." }, 400);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM notifications WHERE from_id = ? AND kind IN ('cheer', 'nudge') AND created_at > datetime('now', '-1 day')").bind(user.id).first();
      if (n.n >= 30) return json({ error: "That's a lot of messages today. Try again tomorrow." }, 429);
      const nudge = b.kind === "nudge";
      await notify(env, [Number(b.child_id)], { kind: nudge ? "nudge" : "cheer", from: user.id, link: "/family", title: `${user.name}: ${text}` });
      return json({ ok: true });
    }),

    "POST /api/family/codes": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can do that." }, 403);
      await env.DB.prepare("UPDATE families SET child_code = ?, parent_code = ? WHERE id = ?")
        .bind(await newCode(env, "families", "child_code"), await newCode(env, "families", "parent_code"), fam.id).run();
      return json({ ok: true });
    }),

    "POST /api/family/goal": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can set goals." }, 403);
      const b = await body(request);
      const child = await env.DB.prepare("SELECT 1 FROM family_members WHERE family_id = ? AND user_id = ? AND role = 'child'").bind(fam.id, Number(b.child_id)).first();
      if (!child) return json({ error: "Pick one of your children." }, 400);
      if (!GOAL_KINDS[b.kind]) return json({ error: "Pick what the goal is about." }, 400);
      const target = Math.round(Number(b.target));
      const days = Math.round(Number(b.days));
      if (!(target >= 1 && target <= 1000)) return json({ error: "The goal should be between 1 and 1000." }, 400);
      if (!(days >= 1 && days <= 60)) return json({ error: "Pick 1 to 60 days." }, 400);
      const reward = clean(b.reward, 80);
      if (!reward) return json({ error: "Write the reward you'll give." }, 400);
      const open = await env.DB.prepare("SELECT COUNT(*) AS n FROM family_goals WHERE family_id = ? AND given_at IS NULL").bind(fam.id).first();
      if (open.n >= 15) return json({ error: "That's a lot of goals at once. Finish or remove some first." }, 400);
      const start = userDay(request);
      await env.DB.prepare("INSERT INTO family_goals (family_id, child_id, kind, target, start_day, end_day, reward, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(fam.id, Number(b.child_id), b.kind, target, start, addDays(start, days - 1), reward, user.id).run();
      await notify(env, [Number(b.child_id)], { kind: "goal", from: user.id, link: "/family", title: `New goal from ${user.name}: ${target} ${GOAL_KINDS[b.kind].label} in ${days} day${days === 1 ? "" : "s"}`, body: `Reward: ${reward}` });
      return json({ ok: true });
    }),

    "POST /api/family/goal/update": need(async (request, env, user) => {
      const fam = await myFamily(env, user.id);
      if (fam?.role !== "parent") return json({ error: "Only a parent can do that." }, 403);
      const b = await body(request);
      const g = await env.DB.prepare("SELECT * FROM family_goals WHERE id = ? AND family_id = ?").bind(Number(b.id), fam.id).first();
      if (!g) return json({ error: "That goal has gone." }, 404);
      if (b.action === "delete") await env.DB.prepare("DELETE FROM family_goals WHERE id = ?").bind(g.id).run();
      else if (b.action === "remind") {
        const left = Math.max(0, daysBetween(userDay(request), g.end_day) + 1);
        await notify(env, [g.child_id], { kind: "nudge", from: user.id, link: "/family", title: `Reminder from ${user.name}: ${g.target} ${GOAL_KINDS[g.kind].label}`, body: `${left} day${left === 1 ? "" : "s"} left · Reward: ${g.reward}` });
      } else {
        await env.DB.prepare("UPDATE family_goals SET given_at = CURRENT_TIMESTAMP WHERE id = ?").bind(g.id).run();
        await notify(env, [g.child_id], { kind: "goal", from: user.id, link: "/family", title: `${user.name} gave you your reward: ${g.reward}`, body: "MashaAllah, well done!" });
      }
      return json({ ok: true });
    }),
  };

  // ================= CLASSES =================
  const TASK_KINDS = new Set(["story", "academy", "surah", "text", "exam", "sin"]);
  // Check a task / shared item; exams only in classes.
  function checkTask(b, examOk) {
    const kind = String(b.kind || "");
    if (!TASK_KINDS.has(kind) || (kind === "exam" && !examOk)) return { error: "Pick a kind of task." };
    const title = clean(b.title, 90);
    if (!title) return { error: "Give it a title." };
    let ref = clean(b.ref, 60);
    if (kind === "story" && !/^[a-z]{2,20}:\d{1,2}$/.test(ref)) return { error: "Pick a story and chapter." };
    if (kind === "academy" && !/^[a-z0-9-]{2,30}:[a-z0-9-]{1,40}$/.test(ref)) return { error: "Pick a lesson." };
    if (kind === "sin" && !findSin(ref)) return { error: "Pick a Sins lesson." };
    if (kind === "surah") { const n = Number(ref); if (!(n >= 1 && n <= 114)) return { error: "Pick a surah." }; ref = String(n); }
    if (kind === "text" || kind === "exam") ref = "";
    const link = cleanLink(b.link);
    if (link === null) return { error: "The link must start with https://" };
    let quiz = "";
    if (kind === "exam") {
      const q = cleanExam(b.questions);
      if (!q) return { error: "Every question needs its text, at least 2 answers, and the right answer picked." };
      quiz = JSON.stringify(q);
    }
    const due = DAY_RE.test(String(b.due_day || "")) ? b.due_day : "";
    return { kind, ref, title, note: cleanText(b.note, 600), link, due, quiz };
  }
  async function classFor(env, id, user) {
    const c = await env.DB.prepare("SELECT * FROM classes WHERE id = ?").bind(Number(id)).first();
    if (!c) return null;
    const teacher = c.teacher_id === user.id;
    const member = teacher ? true : !!(await env.DB.prepare("SELECT 1 FROM class_members WHERE class_id = ? AND user_id = ?").bind(c.id, user.id).first());
    return member ? { ...c, teacher } : null;
  }
  // Which tasks each person has done. Story and Academy tasks are checked
  // against real progress; Quran and free tasks are ticked by the student.
  async function doneMap(env, tasks, userIds, tickTable = "class_done") {
    const done = new Set();
    if (!tasks.length || !userIds.length) return done;
    const qs = userIds.map(() => "?").join(",");
    const tq = tasks.map(() => "?").join(",");
    const [ticks, stories, lessons, sins, exams] = await Promise.all([
      env.DB.prepare(`SELECT task_id, user_id FROM ${tickTable} WHERE task_id IN (${tq})`).bind(...tasks.map((t) => t.id)).all(),
      tasks.some((t) => t.kind === "story") ? env.DB.prepare(`SELECT user_id, story, chapter FROM story_progress WHERE user_id IN (${qs})`).bind(...userIds).all() : { results: [] },
      tasks.some((t) => t.kind === "academy") ? env.DB.prepare(`SELECT user_id, course, lesson FROM academy_progress WHERE user_id IN (${qs})`).bind(...userIds).all() : { results: [] },
      tasks.some((t) => t.kind === "sin") ? env.DB.prepare(`SELECT user_id, sin FROM sin_done WHERE user_id IN (${qs})`).bind(...userIds).all() : { results: [] },
      tickTable === "class_done" && tasks.some((t) => t.kind === "exam") ? env.DB.prepare(`SELECT task_id, user_id FROM class_exam_results WHERE task_id IN (${tq})`).bind(...tasks.map((t) => t.id)).all() : { results: [] },
    ]);
    for (const r of exams.results) ticks.results.push(r);
    const sp = new Set(stories.results.map((r) => `${r.user_id}|${r.story}:${r.chapter}`));
    const ap = new Set(lessons.results.map((r) => `${r.user_id}|${r.course}:${r.lesson}`));
    const sn = new Set(sins.results.map((r) => `${r.user_id}|${r.sin}`));
    const tk = new Set(ticks.results.map((r) => `${r.user_id}|${r.task_id}`));
    for (const t of tasks) {
      for (const u of userIds) {
        const ok = t.kind === "story" ? sp.has(`${u}|${t.ref}`) : t.kind === "academy" ? ap.has(`${u}|${t.ref}`) : t.kind === "sin" ? sn.has(`${u}|${t.ref}`) : tk.has(`${u}|${t.id}`);
        if (ok) done.add(`${u}|${t.id}`);
      }
    }
    return done;
  }

  // Class XP: points that live only inside one class and its own leaderboard.
  // They are NEVER added to anyone's world XP (users.xp), so a teacher can't
  // farm XP with easy quizzes, and the teacher never earns any from their own.
  //   - exam: CLASS_XP.examRight per right answer
  //   - any other task done: CLASS_XP.task
  //   - live quiz made for this class: 1 per CLASS_XP.livePoints points (10 to 20 a right answer)
  async function classXpBoard(env, c, tasks, ids, done) {
    const members = ids.filter((id) => id !== c.teacher_id);
    const xp = new Map(members.map((id) => [id, 0]));
    if (!members.length) return [];
    const exams = new Set(tasks.filter((t) => t.kind === "exam").map((t) => t.id));
    for (const t of tasks) if (!exams.has(t.id)) for (const u of members) if (done.has(`${u}|${t.id}`)) xp.set(u, xp.get(u) + CLASS_XP.task);
    const [ex, live] = await env.DB.batch([
      env.DB.prepare("SELECT r.user_id, r.score FROM class_exam_results r JOIN class_tasks t ON t.id = r.task_id WHERE t.class_id = ?").bind(c.id),
      env.DB.prepare(
        "SELECT a.user_id, SUM(a.points) AS pts FROM live_quiz_answers a JOIN live_quizzes z ON z.id = a.quiz_id WHERE z.class_id = ? AND z.teacher_id = ? GROUP BY a.user_id"
      ).bind(c.id, c.teacher_id),
    ]);
    for (const r of ex.results) if (xp.has(r.user_id)) xp.set(r.user_id, xp.get(r.user_id) + r.score * CLASS_XP.examRight);
    for (const r of live.results) if (xp.has(r.user_id)) xp.set(r.user_id, xp.get(r.user_id) + Math.round((r.pts || 0) / CLASS_XP.livePoints));
    return [...xp.entries()].map(([id, n]) => ({ id, xp: n })).sort((a, b) => b.xp - a.xp);
  }

  const classes = {
    "GET /api/classes": need(async (request, env, user) => {
      const { results } = await env.DB.prepare(
        `SELECT c.id, c.name, c.code, c.teacher_id, c.program, u.name AS teacher_name,
                (SELECT COUNT(*) FROM class_members m WHERE m.class_id = c.id) AS students,
                (SELECT COUNT(*) FROM class_tasks t WHERE t.class_id = c.id) AS tasks
           FROM classes c JOIN users u ON u.id = c.teacher_id
          WHERE c.teacher_id = ? OR c.id IN (SELECT class_id FROM class_members WHERE user_id = ?)
          ORDER BY c.id DESC LIMIT 40`
      ).bind(user.id, user.id).all();
      return json({ classes: results.map((c) => ({ ...c, teacher: c.teacher_id === user.id, code: c.teacher_id === user.id ? c.code : undefined })) });
    }),

    "GET /api/classes/one": need(async (request, env, user) => {
      const c = await classFor(env, new URL(request.url).searchParams.get("id"), user);
      if (!c) return json({ error: "Class not found, or you're not in it." }, 404);
      const day = userDay(request);
      const { results: tasks } = await env.DB.prepare("SELECT * FROM class_tasks WHERE class_id = ? ORDER BY id DESC").bind(c.id).all();
      const teacher = await env.DB.prepare("SELECT name FROM users WHERE id = ?").bind(c.teacher_id).first();
      if (!c.teacher) {
        const { results: mates } = await env.DB.prepare(
          "SELECT u.id, u.name FROM class_members m JOIN users u ON u.id = m.user_id WHERE m.class_id = ?"
        ).bind(c.id).all();
        const mateIds = mates.map((m) => m.id);
        const allDone = await doneMap(env, tasks, mateIds);
        const done = allDone;
        const names = new Map(mates.map((m) => [m.id, m.name]));
        const xpBoard = (await classXpBoard(env, c, tasks, mateIds, allDone)).map((r, i) => ({ rank: i + 1, name: names.get(r.id), xp: r.xp, me: r.id === user.id }));
        const myXp = xpBoard.find((r) => r.me) || null;
        const { results: mine } = await env.DB.prepare(
          "SELECT r.task_id, r.score, r.total, r.answers FROM class_exam_results r JOIN class_tasks t ON t.id = r.task_id WHERE t.class_id = ? AND r.user_id = ?"
        ).bind(c.id, user.id).all();
        const res = new Map(mine.map((r) => [r.task_id, r]));
        const prog = c.program ? (await programTotals(env, [user.id])).get(user.id)[c.program] || 0 : null;
        // Students see a friendly ranking of program days done (names + count only).
        let board = [];
        if (c.program) {
          const { results } = await env.DB.prepare(
            `SELECT u.id, u.name, (SELECT COUNT(*) FROM program_progress p WHERE p.user_id = u.id AND p.program = ? AND p.done = 1) AS n
               FROM class_members m JOIN users u ON u.id = m.user_id WHERE m.class_id = ? ORDER BY n DESC, u.name LIMIT 10`
          ).bind(c.program, c.id).all();
          board = results.map((r) => ({ name: r.name, n: r.n, me: r.id === user.id }));
        }
        return json({
          class: { id: c.id, name: c.name, teacher: false, teacher_name: teacher?.name || "", program: c.program },
          tasks: tasks.map(({ quiz_json, ...t }) => {
            if (t.kind !== "exam") return { ...t, done: done.has(`${user.id}|${t.id}`) };
            const qs = JSON.parse(quiz_json || "[]");
            const r = res.get(t.id);
            let picked = [];
            try { picked = r ? JSON.parse(r.answers) : []; } catch { /* ignore */ }
            return {
              ...t, done: !!r,
              // Before the try: questions only. After: the right answers too.
              questions: qs.map((q, i) => ({ q: q.q, options: q.options, ...(r ? { answer: q.answer, picked: picked[i] } : {}) })),
              ...(r ? { score: r.score, total: r.total } : {}),
            };
          }),
          program_done: prog,
          board,
          class_xp: { top: xpBoard.slice(0, 10), me: myXp, rules: CLASS_XP },
        });
      }
      const { results: students } = await env.DB.prepare(
        "SELECT u.id, u.name FROM class_members m JOIN users u ON u.id = m.user_id WHERE m.class_id = ? ORDER BY u.name"
      ).bind(c.id).all();
      const ids = students.map((s) => s.id);
      const [done, act, progs, learn, managed, scores] = await Promise.all([
        doneMap(env, tasks, ids), activity(env, ids, day), programTotals(env, ids), learning(env, ids), managedBy(env, user.id, ids),
        env.DB.prepare("SELECT r.task_id, r.user_id, r.score, r.total FROM class_exam_results r JOIN class_tasks t ON t.id = r.task_id WHERE t.class_id = ?").bind(c.id).all(),
      ]);
      const score = new Map(scores.results.map((r) => [`${r.user_id}|${r.task_id}`, r]));
      const cxp = new Map((await classXpBoard(env, c, tasks, ids, done)).map((r) => [r.id, r.xp]));
      return json({
        class_xp_rules: CLASS_XP,
        class: { id: c.id, name: c.name, code: c.code, teacher: true, teacher_name: teacher?.name || "", program: c.program },
        invites: await pendingFor(env, "class", c.id),
        tasks: tasks.map(({ quiz_json, ...t }) => {
          const out = { ...t, done_count: ids.filter((u) => done.has(`${u}|${t.id}`)).length };
          if (t.kind === "exam") {
            const qs = JSON.parse(quiz_json || "[]");
            const got = ids.map((u) => score.get(`${u}|${t.id}`)).filter(Boolean);
            out.questions = qs;
            out.avg = got.length ? Math.round((got.reduce((n, r) => n + r.score / r.total, 0) / got.length) * 100) : null;
          }
          return out;
        }),
        students: students.map((s) => {
          const a = act.get(s.id);
          return {
            id: s.id, name: s.name, deen_id: deenId(s.id),
            streak: a.streak, week_xp: a.week_xp, class_xp: cxp.get(s.id) || 0,
            prayers_week: a.days.reduce((n, d) => n + d.prayers.length, 0),
            quran_week: a.days.reduce((n, d) => n + d.quran, 0),
            program_done: c.program ? progs.get(s.id)[c.program] || 0 : null,
            done: tasks.filter((t) => done.has(`${s.id}|${t.id}`)).map((t) => t.id),
            chapters: learn.get(s.id).chapters,
            lessons: learn.get(s.id).lessons,
            scores: Object.fromEntries(tasks.filter((t) => score.has(`${s.id}|${t.id}`)).map((t) => { const r = score.get(`${s.id}|${t.id}`); return [t.id, `${r.score}/${r.total}`]; })),
            ...(managed.has(s.id) ? { username: managed.get(s.id) } : {}),
          };
        }),
      });
    }),

    "POST /api/classes/create": need(async (request, env, user) => {
      const locked = await needPlan(env, user, "teacher");
      if (locked) return json({ error: locked, need_plan: "teacher" }, 403);
      const b = await body(request);
      const name = clean(b.name, 50);
      if (!name) return json({ error: "Give your class a name." }, 400);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM classes WHERE teacher_id = ?").bind(user.id).first();
      if (n.n >= 10) return json({ error: "You can run up to 10 classes." }, 400);
      const r = await env.DB.prepare("INSERT INTO classes (name, code, teacher_id) VALUES (?, ?, ?)").bind(name, await newCode(env, "classes", "code"), user.id).run();
      return json({ ok: true, id: r.meta.last_row_id });
    }),

    "POST /api/classes/join": need(async (request, env, user) => {
      const code = clean((await body(request)).code, 10).toUpperCase().replace(/[^A-Z0-9]/g, "");
      const c = await env.DB.prepare("SELECT id, teacher_id FROM classes WHERE code = ?").bind(code).first();
      if (!c) return json({ error: "That class code wasn't found. Check it with your teacher." }, 404);
      if (c.teacher_id === user.id) return json({ error: "That's your own class." }, 400);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM class_members WHERE class_id = ?").bind(c.id).first();
      if (n.n >= 80) return json({ error: "This class is full (80 students)." }, 400);
      await env.DB.prepare("INSERT OR IGNORE INTO class_members (class_id, user_id) VALUES (?, ?)").bind(c.id, user.id).run();
      await env.DB.prepare("DELETE FROM space_invites WHERE kind = 'class' AND space_id = ? AND user_id = ?").bind(c.id, user.id).run();
      return json({ ok: true, id: c.id });
    }),

    "POST /api/classes/leave": need(async (request, env, user) => {
      const b = await body(request);
      const c = await env.DB.prepare("SELECT * FROM classes WHERE id = ?").bind(Number(b.id)).first();
      if (!c) return json({ ok: true });
      if (c.teacher_id === user.id) {
        // The teacher closes the class.
        const { results } = await env.DB.prepare("SELECT id FROM class_tasks WHERE class_id = ?").bind(c.id).all();
        await env.DB.batch([
          ...results.map((t) => env.DB.prepare("DELETE FROM class_done WHERE task_id = ?").bind(t.id)),
          ...results.map((t) => env.DB.prepare("DELETE FROM class_exam_results WHERE task_id = ?").bind(t.id)),
          env.DB.prepare("DELETE FROM class_tasks WHERE class_id = ?").bind(c.id),
          env.DB.prepare("DELETE FROM class_members WHERE class_id = ?").bind(c.id),
          env.DB.prepare("DELETE FROM classes WHERE id = ?").bind(c.id),
          env.DB.prepare("DELETE FROM space_invites WHERE kind = 'class' AND space_id = ?").bind(c.id),
        ]);
      } else {
        await env.DB.prepare("DELETE FROM class_members WHERE class_id = ? AND user_id = ?").bind(c.id, user.id).run();
      }
      return json({ ok: true });
    }),

    "POST /api/classes/update": need(async (request, env, user) => {
      const b = await body(request);
      const c = await classFor(env, b.id, user);
      if (!c?.teacher) return json({ error: "Only the teacher can do that." }, 403);
      if (b.action === "remove") {
        await env.DB.prepare("DELETE FROM class_members WHERE class_id = ? AND user_id = ?").bind(c.id, Number(b.user_id)).run();
      } else if (b.action === "program") {
        const p = b.program ? findProgram(String(b.program)) : null;
        await env.DB.prepare("UPDATE classes SET program = ? WHERE id = ?").bind(p ? p.id : "", c.id).run();
      } else if (b.action === "code") {
        await env.DB.prepare("UPDATE classes SET code = ? WHERE id = ?").bind(await newCode(env, "classes", "code"), c.id).run();
      } else if (b.action === "rename") {
        const name = clean(b.name, 50);
        if (name) await env.DB.prepare("UPDATE classes SET name = ? WHERE id = ?").bind(name, c.id).run();
      }
      return json({ ok: true });
    }),

    "POST /api/classes/task": need(async (request, env, user) => {
      const b = await body(request);
      const c = await classFor(env, b.class_id, user);
      if (!c?.teacher) return json({ error: "Only the teacher can add tasks." }, 403);
      if (b.delete) {
        await env.DB.batch([
          env.DB.prepare("DELETE FROM class_done WHERE task_id = ? AND task_id IN (SELECT id FROM class_tasks WHERE class_id = ?)").bind(Number(b.delete), c.id),
          env.DB.prepare("DELETE FROM class_exam_results WHERE task_id = ? AND task_id IN (SELECT id FROM class_tasks WHERE class_id = ?)").bind(Number(b.delete), c.id),
          env.DB.prepare("DELETE FROM class_tasks WHERE id = ? AND class_id = ?").bind(Number(b.delete), c.id),
        ]);
        return json({ ok: true });
      }
      const t = checkTask(b, true);
      if (t.error) return json({ error: t.error }, 400);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM class_tasks WHERE class_id = ?").bind(c.id).first();
      if (n.n >= 60) return json({ error: "This class has 60 tasks. Delete some old ones first." }, 400);
      await env.DB.prepare("INSERT INTO class_tasks (class_id, kind, ref, title, note, due_day, link, quiz_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(c.id, t.kind, t.ref, t.title, t.note, t.due, t.link, t.quiz).run();
      const { results: st } = await env.DB.prepare("SELECT user_id FROM class_members WHERE class_id = ?").bind(c.id).all();
      await notify(env, st.map((r) => r.user_id), { kind: "shared", from: user.id, link: `/classes/${c.id}`, title: `New ${t.kind === "exam" ? "exam" : "task"} in ${c.name}: “${t.title}”`, body: t.due ? `Due ${t.due}` : t.note });
      return json({ ok: true });
    }),

    "POST /api/classes/tick": need(async (request, env, user) => {
      const b = await body(request);
      const t = await env.DB.prepare("SELECT * FROM class_tasks WHERE id = ?").bind(Number(b.task_id)).first();
      if (!t || !(await classFor(env, t.class_id, user))) return json({ error: "Task not found." }, 404);
      if (t.kind === "story" || t.kind === "academy" || t.kind === "exam") return json({ error: "This one ticks itself when you finish it." }, 400);
      if (b.done) {
        const r = await env.DB.prepare("INSERT OR IGNORE INTO class_done (task_id, user_id) VALUES (?, ?)").bind(t.id, user.id).run();
        const c = await env.DB.prepare("SELECT id, name, teacher_id FROM classes WHERE id = ?").bind(t.class_id).first();
        if (r.meta?.changes && c && c.teacher_id !== user.id) await notify(env, [c.teacher_id], { kind: "result", from: user.id, link: `/classes/${c.id}`, title: `${user.name} finished “${t.title}”`, body: `${c.name} · ✅ marked done` });
      } else await env.DB.prepare("DELETE FROM class_done WHERE task_id = ? AND user_id = ?").bind(t.id, user.id).run();
      return json({ ok: true });
    }),
  };

  Object.assign(classes, {
    // The teacher invites an existing student account (by Deen ID or email); the student accepts.
    "POST /api/classes/invite": need(async (request, env, user) => {
      const b = await body(request);
      const c = await classFor(env, b.class_id, user);
      if (!c?.teacher) return json({ error: "Only the teacher can add students." }, 403);
      const p = await findPerson(env, b.who);
      if (p && await env.DB.prepare("SELECT 1 FROM class_members WHERE class_id = ? AND user_id = ?").bind(c.id, p.id).first()) return json({ error: `${p.name} is already in this class.` }, 400);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM class_members WHERE class_id = ?").bind(c.id).first();
      if (n.n >= 80) return json({ error: "This class is full (80 students)." }, 400);
      const r = await invite(env, user, "class", c.id, b.who, "student");
      return r.error ? json({ error: r.error }, 400) : json(r);
    }),

    "POST /api/classes/student-password": need(async (request, env, user) => {
      const b = await body(request);
      const id = Number(b.user_id);
      const ok = await env.DB.prepare(
        "SELECT 1 FROM managed_accounts a JOIN class_members m ON m.user_id = a.user_id JOIN classes c ON c.id = m.class_id WHERE a.user_id = ? AND a.manager_id = ? AND c.teacher_id = ? LIMIT 1"
      ).bind(id, user.id, user.id).first();
      if (!ok) return json({ error: "You can only change passwords for logins you made." }, 403);
      const err = await setPassword(env, id, String(b.password ?? ""));
      return err ? json({ error: err }, 400) : json({ ok: true });
    }),

    // A student hands in an exam. One try; scored here, so answers never need to reach the app first.
    "POST /api/classes/exam": need(async (request, env, user) => {
      const b = await body(request);
      const t = await env.DB.prepare("SELECT * FROM class_tasks WHERE id = ? AND kind = 'exam'").bind(Number(b.task_id)).first();
      const c = t && await classFor(env, t.class_id, user);
      if (!c || c.teacher) return json({ error: "Exam not found." }, 404);
      if (await env.DB.prepare("SELECT 1 FROM class_exam_results WHERE task_id = ? AND user_id = ?").bind(t.id, user.id).first()) {
        return json({ error: "You've already done this exam." }, 409);
      }
      const qs = parseExam(t);
      const picked = qs.map((_, i) => { const v = Math.round(Number(b.answers?.[i])); return v >= 0 && v < 4 ? v : -1; });
      const score = qs.reduce((n, q, i) => n + (picked[i] === q.answer ? 1 : 0), 0);
      await env.DB.prepare("INSERT OR IGNORE INTO class_exam_results (task_id, user_id, score, total, answers) VALUES (?, ?, ?, ?, ?)")
        .bind(t.id, user.id, score, qs.length, JSON.stringify(picked)).run();
      await notify(env, [c.teacher_id], { kind: "result", from: user.id, link: `/classes/${c.id}`, title: `${user.name} scored ${score}/${qs.length} on “${t.title}”`, body: `${c.name} · exam` });
      await notify(env, (await parentsOf(env, user.id)).map((p) => p.id), { kind: "result", from: user.id, link: "/family", title: `${user.name} scored ${score}/${qs.length} on a class exam`, body: `“${t.title}” in ${c.name}` });
      return json({ ok: true, score, total: qs.length });
    }),
  });

  // ================= PROGRAMS =================
  const programs = {
    "GET /api/programs": need(async (request, env, user) => {
      const [starts, rows] = await Promise.all([
        env.DB.prepare("SELECT program, start_day FROM program_starts WHERE user_id = ?").bind(user.id).all(),
        env.DB.prepare("SELECT program, day, ticks, done FROM program_progress WHERE user_id = ?").bind(user.id).all(),
      ]);
      const out = {};
      for (const s of starts.results) out[s.program] = { start_day: s.start_day, days: {} };
      for (const r of rows.results) {
        if (!out[r.program]) continue;
        let ticks = [];
        try { ticks = JSON.parse(r.ticks); } catch { /* ignore */ }
        out[r.program].days[r.day] = { ticks, done: !!r.done };
      }
      return json({ day: userDay(request), programs: out });
    }),

    "POST /api/programs/start": need(async (request, env, user) => {
      const b = await body(request);
      const p = findProgram(String(b.program || ""));
      if (!p) return json({ error: "Unknown program." }, 400);
      const day = userDay(request);
      if (b.restart) await env.DB.prepare("DELETE FROM program_progress WHERE user_id = ? AND program = ?").bind(user.id, p.id).run();
      await env.DB.prepare("INSERT INTO program_starts (user_id, program, start_day) VALUES (?, ?, ?) ON CONFLICT(user_id, program) DO UPDATE SET start_day = excluded.start_day")
        .bind(user.id, p.id, day).run();
      return json({ ok: true });
    }),

    "POST /api/programs/tick": need(async (request, env, user) => {
      const b = await body(request);
      const p = findProgram(String(b.program || ""));
      if (!p) return json({ error: "Unknown program." }, 400);
      const s = await env.DB.prepare("SELECT start_day FROM program_starts WHERE user_id = ? AND program = ?").bind(user.id, p.id).first();
      if (!s) return json({ error: "Start the program first." }, 400);
      const n = Math.round(Number(b.day));
      const d = p.days[n - 1];
      if (!d) return json({ error: "Unknown day." }, 400);
      // One new day opens each day.
      if (n > daysBetween(s.start_day, userDay(request)) + 1) return json({ error: "This day hasn't opened yet. One new day opens each day." }, 400);
      const count = d.tasks.length;
      const ticks = [...new Set((Array.isArray(b.ticks) ? b.ticks : []).map(Number).filter((i) => i >= 0 && i < count))].sort();
      const done = ticks.length === count ? 1 : 0;
      await env.DB.prepare(
        `INSERT INTO program_progress (user_id, program, day, ticks, done, updated_at) VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
         ON CONFLICT(user_id, program, day) DO UPDATE SET ticks = excluded.ticks, done = excluded.done, updated_at = CURRENT_TIMESTAMP`
      ).bind(user.id, p.id, n, JSON.stringify(ticks), done).run();
      return json({ ok: true, done: !!done });
    }),
  };

  // ================= MENTOR (New Muslim journey) =================
  const NM = "newmuslim";
  const mentor = {
    "GET /api/mentor": need(async (request, env, user) => {
      const link = await env.DB.prepare("SELECT l.*, u.name AS mentor_name FROM mentor_links l JOIN users u ON u.id = l.mentor_id WHERE l.user_id = ?").bind(user.id).first();
      const { results: mentees } = await env.DB.prepare(
        `SELECT l.user_id AS id, l.status, u.name, s.start_day,
                (SELECT COUNT(*) FROM program_progress p WHERE p.user_id = l.user_id AND p.program = ? AND p.done = 1) AS days_done,
                (SELECT MAX(created_at) FROM mentor_checkins c WHERE c.user_id = l.user_id AND c.author_id = l.user_id) AS last_checkin
           FROM mentor_links l JOIN users u ON u.id = l.user_id
           LEFT JOIN program_starts s ON s.user_id = l.user_id AND s.program = ?
          WHERE l.mentor_id = ? ORDER BY l.status DESC, u.name`
      ).bind(NM, NM, user.id).all();
      let checkins = [];
      if (link?.status === "active") {
        ({ results: checkins } = await env.DB.prepare(
          "SELECT c.id, c.mood, c.body, c.created_at, c.author_id, u.name FROM mentor_checkins c JOIN users u ON u.id = c.author_id WHERE c.user_id = ? ORDER BY c.id DESC LIMIT 50"
        ).bind(user.id).all());
      }
      return json({
        mentor: link ? { id: link.mentor_id, name: link.mentor_name, status: link.status, deen_id: deenId(link.mentor_id) } : null,
        checkins: checkins.map((c) => ({ ...c, mine: c.author_id === user.id })),
        mentees: mentees.map((m) => ({ ...m, deen_id: deenId(m.id) })),
      });
    }),

    // A mentor opens one mentee's check-ins.
    "GET /api/mentor/mentee": need(async (request, env, user) => {
      const id = Number(new URL(request.url).searchParams.get("id"));
      const link = await env.DB.prepare("SELECT 1 FROM mentor_links WHERE user_id = ? AND mentor_id = ? AND status = 'active'").bind(id, user.id).first();
      if (!link) return json({ error: "You're not this person's mentor." }, 403);
      const { results } = await env.DB.prepare(
        "SELECT c.id, c.mood, c.body, c.created_at, c.author_id, u.name FROM mentor_checkins c JOIN users u ON u.id = c.author_id WHERE c.user_id = ? ORDER BY c.id DESC LIMIT 50"
      ).bind(id).all();
      return json({ checkins: results.map((c) => ({ ...c, mine: c.author_id === user.id })) });
    }),

    "POST /api/mentor/request": need(async (request, env, user) => {
      const b = await body(request);
      const m = String(b.deen_id || "").toUpperCase().match(/(\d{1,7})\s*$/);
      const id = m ? Number(m[1]) : 0;
      if (!id || id === user.id) return json({ error: "Type your mentor's Deen ID, like DH-00042." }, 400);
      const u = await env.DB.prepare("SELECT id, name FROM users WHERE id = ? AND COALESCE(is_locked, 0) = 0").bind(id).first();
      if (!u) return json({ error: "No one has that Deen ID." }, 404);
      await env.DB.prepare("INSERT INTO mentor_links (user_id, mentor_id, status) VALUES (?, ?, 'pending') ON CONFLICT(user_id) DO UPDATE SET mentor_id = excluded.mentor_id, status = 'pending', created_at = CURRENT_TIMESTAMP")
        .bind(user.id, id).run();
      return json({ ok: true, name: u.name });
    }),

    // No mentor yet: ask the DeenNest team through the help desk.
    "POST /api/mentor/ask-team": need(async (request, env, user) => {
      const b = await body(request);
      const recent = await env.DB.prepare("SELECT 1 FROM tickets WHERE user_id = ? AND title = 'New Muslim: please find me a mentor' AND created_at > datetime('now', '-7 days')").bind(user.id).first();
      if (recent) return json({ ok: true, already: true });
      const note = cleanText(b.note, 600);
      await env.DB.prepare("INSERT INTO tickets (user_id, guest_name, guest_email, title, content, status) VALUES (?, ?, ?, ?, ?, 'high')")
        .bind(user.id, user.name, user.email, "New Muslim: please find me a mentor", `${user.name} (${deenId(user.id)}) started the New Muslim journey and would like a mentor.${note ? "\n\nTheir note: " + note : ""}\n\nA mentor gives them their Deen ID; they type it in on /programs/newmuslim.`).run();
      return json({ ok: true });
    }),

    "POST /api/mentor/respond": need(async (request, env, user) => {
      const b = await body(request);
      const id = Number(b.user_id);
      if (b.accept) await env.DB.prepare("UPDATE mentor_links SET status = 'active' WHERE user_id = ? AND mentor_id = ?").bind(id, user.id).run();
      else await env.DB.prepare("DELETE FROM mentor_links WHERE user_id = ? AND mentor_id = ?").bind(id, user.id).run();
      return json({ ok: true });
    }),

    "POST /api/mentor/end": need(async (request, env, user) => {
      await env.DB.prepare("DELETE FROM mentor_links WHERE user_id = ?").bind(user.id).run();
      return json({ ok: true });
    }),

    // A check-in from the new Muslim, or a reply from their mentor.
    "POST /api/mentor/checkin": need(async (request, env, user) => {
      const b = await body(request);
      const text = cleanText(b.body, 1500);
      if (!text) return json({ error: "Write a few words first." }, 400);
      let mentee = user.id;
      if (b.user_id && Number(b.user_id) !== user.id) {
        mentee = Number(b.user_id);
        const ok = await env.DB.prepare("SELECT 1 FROM mentor_links WHERE user_id = ? AND mentor_id = ? AND status = 'active'").bind(mentee, user.id).first();
        if (!ok) return json({ error: "You're not this person's mentor." }, 403);
      } else {
        const ok = await env.DB.prepare("SELECT 1 FROM mentor_links WHERE user_id = ? AND status = 'active'").bind(user.id).first();
        if (!ok) return json({ error: "Your mentor hasn't accepted yet." }, 400);
      }
      const today = await env.DB.prepare("SELECT COUNT(*) AS n FROM mentor_checkins WHERE author_id = ? AND created_at > datetime('now', '-1 day')").bind(user.id).first();
      if (today.n >= 30) return json({ error: "That's a lot of messages today. Try again tomorrow." }, 429);
      const mood = ["great", "good", "okay", "hard"].includes(b.mood) ? b.mood : "";
      await env.DB.prepare("INSERT INTO mentor_checkins (user_id, author_id, mood, body) VALUES (?, ?, ?, ?)").bind(mentee, user.id, mood, text).run();
      return json({ ok: true });
    }),
  };

  // ================= COURSES (made by an admin) =================
  const parseCourse = (c) => {
    let lessons = [], quiz = [];
    try { lessons = JSON.parse(c.lessons_json); } catch { /* ignore */ }
    try { quiz = JSON.parse(c.quiz_json); } catch { /* ignore */ }
    return { id: c.id, title: c.title, teacher: c.teacher, blurb: c.blurb, published: !!c.published, lessons, quiz, updated_at: c.updated_at };
  };
  const admin = (fn) => need(async (request, env, user) => (user.role === "admin" ? fn(request, env, user) : json({ error: "Admins only." }, 403)));

  const courses = {
    "GET /api/courses": need(async (request, env, user) => {
      const [{ results }, { results: mine }] = await Promise.all([
        env.DB.prepare("SELECT * FROM custom_courses WHERE published = 1 ORDER BY id DESC").all(),
        env.DB.prepare("SELECT course_id, lessons, pct FROM custom_course_progress WHERE user_id = ?").bind(user.id).all(),
      ]);
      const prog = new Map(mine.map((r) => [r.course_id, r]));
      return json({
        courses: results.map((r) => {
          const c = parseCourse(r);
          const p = prog.get(c.id);
          let read = [];
          try { read = JSON.parse(p?.lessons || "[]"); } catch { /* ignore */ }
          return { id: c.id, title: c.title, teacher: c.teacher, blurb: c.blurb, lessons: c.lessons.length, questions: c.quiz.length, read: read.length, pct: p?.pct ?? null };
        }),
      });
    }),

    "GET /api/courses/one": need(async (request, env, user) => {
      const id = Number(new URL(request.url).searchParams.get("id"));
      const r = await env.DB.prepare("SELECT * FROM custom_courses WHERE id = ?").bind(id).first();
      if (!r || (!r.published && user.role !== "admin")) return json({ error: "Course not found." }, 404);
      const c = parseCourse(r);
      const p = await env.DB.prepare("SELECT * FROM custom_course_progress WHERE user_id = ? AND course_id = ?").bind(user.id, id).first();
      let read = [];
      try { read = JSON.parse(p?.lessons || "[]"); } catch { /* ignore */ }
      const wait = p?.exam_at && p.pct < CERT_PCT ? Math.max(0, Date.parse(p.exam_at.replace(" ", "T") + "Z") + RETAKE_HOURS * 3600e3 - Date.now()) : 0;
      return json({
        course: { ...c, quiz: c.quiz.map((q) => ({ q: q.q, a: q.a })) }, // the right answers stay on the server
        read,
        exam: p?.exam_at ? { score: p.score, total: p.total, pct: p.pct, at: p.exam_at, retake_in_ms: wait } : null,
        cert_pct: CERT_PCT,
      });
    }),

    "POST /api/courses/read": need(async (request, env, user) => {
      const b = await body(request);
      const r = await env.DB.prepare("SELECT lessons_json FROM custom_courses WHERE id = ? AND published = 1").bind(Number(b.id)).first();
      if (!r) return json({ error: "Course not found." }, 404);
      const n = JSON.parse(r.lessons_json || "[]").length;
      const i = Math.round(Number(b.lesson));
      if (!(i >= 0 && i < n)) return json({ error: "Unknown lesson." }, 400);
      const p = await env.DB.prepare("SELECT lessons FROM custom_course_progress WHERE user_id = ? AND course_id = ?").bind(user.id, Number(b.id)).first();
      let read = [];
      try { read = JSON.parse(p?.lessons || "[]"); } catch { /* ignore */ }
      if (!read.includes(i)) read.push(i);
      await env.DB.prepare("INSERT INTO custom_course_progress (user_id, course_id, lessons) VALUES (?, ?, ?) ON CONFLICT(user_id, course_id) DO UPDATE SET lessons = excluded.lessons")
        .bind(user.id, Number(b.id), JSON.stringify(read.sort((a, z) => a - z))).run();
      return json({ ok: true, read });
    }),

    "POST /api/courses/exam": need(async (request, env, user) => {
      const b = await body(request);
      const r = await env.DB.prepare("SELECT * FROM custom_courses WHERE id = ? AND published = 1").bind(Number(b.id)).first();
      if (!r) return json({ error: "Course not found." }, 404);
      const c = parseCourse(r);
      if (!c.quiz.length) return json({ error: "This course has no final quiz yet." }, 400);
      const p = await env.DB.prepare("SELECT * FROM custom_course_progress WHERE user_id = ? AND course_id = ?").bind(user.id, c.id).first();
      let read = [];
      try { read = JSON.parse(p?.lessons || "[]"); } catch { /* ignore */ }
      if (read.length < c.lessons.length) return json({ error: "Read every lesson first." }, 400);
      if (p?.pct >= CERT_PCT) return json({ error: "You've already passed this course." }, 400);
      if (p?.exam_at && Date.parse(p.exam_at.replace(" ", "T") + "Z") + RETAKE_HOURS * 3600e3 > Date.now()) return json({ error: "You can try again 24 hours after your last try." }, 429);
      const answers = Array.isArray(b.answers) ? b.answers : [];
      const marks = c.quiz.map((q, i) => Number(answers[i]) === q.right);
      const score = marks.filter(Boolean).length;
      const total = c.quiz.length;
      const pct = Math.round((score / total) * 100);
      await env.DB.prepare("UPDATE custom_course_progress SET score = ?, total = ?, pct = ?, exam_at = CURRENT_TIMESTAMP WHERE user_id = ? AND course_id = ?")
        .bind(score, total, pct, user.id, c.id).run();
      let certificate = false;
      if (pct >= CERT_PCT) {
        const had = await env.DB.prepare("SELECT 1 FROM certificates WHERE user_id = ? AND kind = 'course' AND title = ?").bind(user.id, c.title).first();
        if (!had) {
          const code = "DC-" + Array.from(crypto.getRandomValues(new Uint8Array(8)), (x) => ABC[x % ABC.length]).join("");
          await env.DB.prepare("INSERT INTO certificates (user_id, kind, title, detail, rank, code) VALUES (?, 'course', ?, ?, NULL, ?)")
            .bind(user.id, c.title, c.teacher ? `Taught by ${c.teacher}` : "DeenNest Courses", code).run();
          certificate = true;
        }
      }
      // Admin-made course passed: world XP, once per course (like the Academy final exam).
      // Teacher-made quizzes and exams never give world XP, only Class XP.
      let xp = 0;
      if (pct >= CERT_PCT) {
        const ins = await env.DB.prepare("INSERT OR IGNORE INTO xp_log (user_id, day, action, xp) VALUES (?, 'once', ?, ?)")
          .bind(user.id, `course:${c.id}`, COURSE_PASS_XP).run();
        if (ins.meta.changes) {
          xp = COURSE_PASS_XP;
          await env.DB.prepare("UPDATE users SET xp = xp + ? WHERE id = ?").bind(xp, user.id).run();
        }
      }
      return json({ score, total, pct, passed: pct >= CERT_PCT, certificate, marks, xp });
    }),

    // ----- admin -----
    "GET /api/admin/courses": admin(async (request, env) => {
      const { results } = await env.DB.prepare(
        `SELECT c.*, (SELECT COUNT(*) FROM custom_course_progress p WHERE p.course_id = c.id) AS learners,
                (SELECT COUNT(*) FROM custom_course_progress p WHERE p.course_id = c.id AND p.pct >= ${CERT_PCT}) AS passed
           FROM custom_courses c ORDER BY c.id DESC`
      ).all();
      return json({ courses: results.map((r) => ({ ...parseCourse(r), learners: r.learners, passed: r.passed })) });
    }),

    "POST /api/admin/courses": admin(async (request, env) => {
      const b = await body(request);
      if (b.delete) {
        await env.DB.batch([
          env.DB.prepare("DELETE FROM custom_course_progress WHERE course_id = ?").bind(Number(b.delete)),
          env.DB.prepare("DELETE FROM custom_courses WHERE id = ?").bind(Number(b.delete)),
        ]);
        return json({ ok: true });
      }
      const title = clean(b.title, 80);
      if (!title) return json({ error: "Give the course a title." }, 400);
      const lessons = (Array.isArray(b.lessons) ? b.lessons : []).slice(0, 40)
        .map((l) => ({ title: clean(l?.title, 90), body: cleanText(l?.body, 8000) }))
        .filter((l) => l.title && l.body);
      const quiz = [];
      for (const q of (Array.isArray(b.quiz) ? b.quiz : []).slice(0, 40)) {
        const a = (Array.isArray(q?.a) ? q.a : []).map((x) => clean(x, 160)).filter(Boolean).slice(0, 4);
        const right = Math.round(Number(q?.right));
        if (!clean(q?.q, 300) || a.length < 2 || !(right >= 0 && right < a.length)) continue;
        quiz.push({ q: clean(q.q, 300), a, right });
      }
      const published = b.published ? 1 : 0;
      if (published && !lessons.length) return json({ error: "Add at least one lesson before publishing." }, 400);
      if (published && quiz.length < 3) return json({ error: "Add at least 3 complete quiz questions before publishing." }, 400);
      const vals = [title, clean(b.teacher, 80), cleanText(b.blurb, 400), JSON.stringify(lessons), JSON.stringify(quiz), published];
      if (JSON.stringify(vals).length > 400000) return json({ error: "That course is too big. Split it into two." }, 413);
      if (b.id) {
        await env.DB.prepare("UPDATE custom_courses SET title = ?, teacher = ?, blurb = ?, lessons_json = ?, quiz_json = ?, published = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
          .bind(...vals, Number(b.id)).run();
        return json({ ok: true, id: Number(b.id) });
      }
      const r = await env.DB.prepare("INSERT INTO custom_courses (title, teacher, blurb, lessons_json, quiz_json, published) VALUES (?, ?, ?, ?, ?, ?)").bind(...vals).run();
      return json({ ok: true, id: r.meta.last_row_id });
    }),
  };

  const invites = {
    // Invites waiting for me to accept.
    "GET /api/invites": need(async (request, env, user) => {
      const { results } = await env.DB.prepare(
        `SELECT i.id, i.kind, i.role, i.space_id, u.name AS from_name,
                COALESCE(f.name, c.name) AS space_name
           FROM space_invites i JOIN users u ON u.id = i.invited_by
           LEFT JOIN families f ON i.kind = 'family' AND f.id = i.space_id
           LEFT JOIN classes c ON i.kind = 'class' AND c.id = i.space_id
          WHERE i.user_id = ? ORDER BY i.id`
      ).bind(user.id).all();
      return json({ invites: results.filter((r) => r.space_name), birth_date: user.birth_date || null });
    }),

    "POST /api/invites/answer": need(async (request, env, user) => {
      const b = await body(request);
      const inv = await env.DB.prepare("SELECT * FROM space_invites WHERE id = ? AND user_id = ?").bind(Number(b.id), user.id).first();
      if (!inv) return json({ error: "That invite has gone." }, 404);
      const where = inv.kind === "family" ? "your family" : "your class";
      if (!b.accept) {
        await env.DB.prepare("DELETE FROM space_invites WHERE id = ?").bind(inv.id).run();
        await notify(env, [inv.invited_by], { kind: "request", from: user.id, link: inv.kind === "family" ? "/family" : `/classes/${inv.space_id}`, title: `${user.name} declined the invite to ${where}` });
        return json({ ok: true });
      }
      if (inv.kind === "family") {
        if (!(await env.DB.prepare("SELECT 1 FROM families WHERE id = ?").bind(inv.space_id).first())) return json({ error: "That family has closed." }, 404);
        const err = await familyCheck(env, user.id, await ageNow(env, user, b), inv.space_id, inv.role);
        if (err) return json({ error: err, need_birth: err === NEED_BIRTH }, 400);
        await env.DB.batch([
          env.DB.prepare("INSERT INTO family_members (family_id, user_id, role) VALUES (?, ?, ?)").bind(inv.space_id, user.id, inv.role),
          env.DB.prepare("DELETE FROM space_invites WHERE kind = 'family' AND user_id = ?").bind(user.id),
          env.DB.prepare("DELETE FROM family_requests WHERE user_id = ?").bind(user.id),
        ]);
        await notify(env, [inv.invited_by], { kind: "request", from: user.id, link: "/family", title: `${user.name} joined ${where}` });
        return json({ ok: true, to: "/family" });
      }
      const c = await env.DB.prepare("SELECT id, teacher_id FROM classes WHERE id = ?").bind(inv.space_id).first();
      if (!c) return json({ error: "That class has closed." }, 404);
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM class_members WHERE class_id = ?").bind(c.id).first();
      if (n.n >= 80) return json({ error: "This class is full (80 students)." }, 400);
      await env.DB.batch([
        env.DB.prepare("INSERT OR IGNORE INTO class_members (class_id, user_id) VALUES (?, ?)").bind(c.id, user.id),
        env.DB.prepare("DELETE FROM space_invites WHERE id = ?").bind(inv.id),
      ]);
      await notify(env, [inv.invited_by], { kind: "request", from: user.id, link: `/classes/${c.id}`, title: `${user.name} joined ${where}` });
      return json({ ok: true, to: `/classes/${c.id}` });
    }),

    // The parent or teacher who sent an invite takes it back.
    "POST /api/invites/cancel": need(async (request, env, user) => {
      await env.DB.prepare("DELETE FROM space_invites WHERE id = ? AND invited_by = ?").bind(Number((await body(request)).id), user.id).run();
      return json({ ok: true });
    }),

    // The free week starts only when the person presses "Start my free week" (once).
    "POST /api/me/start-trial": need(async (request, env, user) => {
      if (user.trial_started_at) return json({ error: "Your free week has already been used." }, 400);
      await env.DB.prepare("UPDATE users SET trial_started_at = CURRENT_TIMESTAMP WHERE id = ? AND trial_started_at IS NULL").bind(user.id).run();
      return json({ ok: true });
    }),

    // Add a date of birth to an account that has none (older accounts). Set once.
    "POST /api/me/birth-date": need(async (request, env, user) => {
      if (user.birth_date) return json({ error: "Your date of birth is already saved. Ask the help desk to change it." }, 400);
      const birth = validBirth((await body(request)).birth_date);
      if (!birth) return json({ error: "Please enter a real date of birth." }, 400);
      await env.DB.prepare("UPDATE users SET birth_date = ? WHERE id = ? AND birth_date IS NULL").bind(birth, user.id).run();
      return json({ ok: true, birth_date: birth });
    }),
  };

  return { ...family, ...classes, ...programs, ...mentor, ...courses, ...invites };
}

export { PROGRAMS };
