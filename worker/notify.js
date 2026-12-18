// The notification bell (🔔 in the app bar, src/notify/Bell.jsx).
//
//   notifications   one row per message for one person: material shared, a result
//                   of shared material, a request accepted, praise from a parent…
//   quiz_attempts   EVERY quiz try (passed or not), so a parent or teacher sees a
//                   3/5 too, not only passes (academy_progress keeps passes only)
//   app_time        minutes in the app per day (the bell's poll counts a minute
//                   only while the page is open on screen)
//   family_requests someone typed a family code: a parent of that family must accept
//   notify_daily    the day a parent's "missed yesterday" alerts were last made
//
// Requests (friend requests, family/class invites, family join requests) are not
// stored here: the bell reads them live from their own tables, so accepting one
// anywhere makes it disappear everywhere.

export const NOTIFY_TABLES = [
  `CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL DEFAULT '',
    link TEXT NOT NULL DEFAULT '',
    from_id INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    read_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS notifications_user ON notifications (user_id, id)`,
  `CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    ref TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    passed INTEGER NOT NULL DEFAULT 0,
    day TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE INDEX IF NOT EXISTS quiz_attempts_user ON quiz_attempts (user_id, day)`,
  `CREATE TABLE IF NOT EXISTS app_time (
    user_id INTEGER NOT NULL,
    day TEXT NOT NULL,
    minutes INTEGER NOT NULL DEFAULT 0,
    last_at INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, day)
  )`,
  `CREATE TABLE IF NOT EXISTS family_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    family_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL UNIQUE,
    role TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS notify_daily (
    user_id INTEGER PRIMARY KEY,
    day TEXT NOT NULL
  )`,
];

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const clean = (s, max) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const addDays = (day, n) => new Date(Date.parse(day + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const today = () => new Date().toISOString().slice(0, 10);
const KEEP = 80; // newest notifications kept per person

// Send one notification to each of these people.
export async function notify(env, userIds, { kind, title, body = "", link = "", from = 0 }) {
  const ids = [...new Set(userIds.map(Number).filter(Boolean))];
  if (!ids.length) return;
  await env.DB.batch(ids.map((id) => env.DB.prepare(
    "INSERT INTO notifications (user_id, kind, title, body, link, from_id) VALUES (?, ?, ?, ?, ?, ?)"
  ).bind(id, kind, clean(title, 160), clean(body, 400), String(link).slice(0, 200), from)));
}

// The parents in this child's family (empty if the person is not a child in a family).
export async function parentsOf(env, childId) {
  const { results } = await env.DB.prepare(
    `SELECT p.user_id AS id, f.id AS family_id FROM family_members c
       JOIN family_members p ON p.family_id = c.family_id AND p.role = 'parent'
       JOIN families f ON f.id = c.family_id
      WHERE c.user_id = ? AND c.role = 'child'`
  ).bind(childId).all();
  return results;
}

// ---------- after a quiz is handed in (called from worker/index.js) ----------
// Reads the request the app sent and the answer the server gave, so the Academy
// and Stories code stay as they are. Logs the try and tells the parent or
// teacher when it was material they shared.
const QUIZ_ROUTES = {
  "/api/academy/lesson": (b) => ({ kind: "academy", ref: `${b.course}:${b.lesson}` }),
  "/api/academy/exam": (b) => ({ kind: "academy-exam", ref: String(b.course || "") }),
  "/api/academy/unit": (b) => ({ kind: "academy-unit", ref: `${b.course}:${b.unit}` }),
  "/api/stories/chapter": (b) => ({ kind: "story", ref: `${b.story}:${Number(b.chapter)}` }),
  "/api/stories/boss/submit": () => null, // logged by story only: the boss has its own table
  "/api/courses/exam": (b) => ({ kind: "course", ref: String(b.id || b.course_id || "") }),
};
export const isQuizRoute = (path) => !!QUIZ_ROUTES[path];

export async function afterQuiz(env, user, path, sent, res) {
  const what = QUIZ_ROUTES[path]?.(sent || {});
  if (!what || !user || typeof res?.score !== "number" || typeof res?.total !== "number") return;
  if (!/^[\w:-]{1,80}$/.test(what.ref)) return;
  const passed = res.passed ? 1 : 0;
  const day = DAY_RE.test(sent?.day || "") ? sent.day : today();
  await env.DB.prepare("INSERT INTO quiz_attempts (user_id, kind, ref, score, total, passed, day) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(user.id, what.kind, what.ref, res.score, res.total, passed, day).run();
  await sharedResult(env, user, what.kind, what.ref, `${res.score}/${res.total}`, passed);
}

// Story / Academy material shared by a parent or teacher: tell them the result.
async function sharedResult(env, user, kind, ref, score, passed) {
  if (kind !== "academy" && kind !== "story") return;
  const mark = passed ? "✅ passed" : "not passed yet";
  const parents = await parentsOf(env, user.id);
  if (parents.length) {
    const t = await env.DB.prepare(
      "SELECT id, title FROM family_tasks WHERE family_id = ? AND kind = ? AND ref = ? AND child_id IN (0, ?) ORDER BY id DESC LIMIT 1"
    ).bind(parents[0].family_id, kind, ref, user.id).first();
    if (t) {
      await notify(env, parents.map((p) => p.id), {
        kind: "result", from: user.id, link: "/family",
        title: `${user.name} scored ${score} on “${t.title}”`, body: `Material you shared · ${mark}`,
      });
    }
  }
  const { results: cls } = await env.DB.prepare(
    `SELECT t.title, c.teacher_id, c.id AS class_id, c.name FROM class_tasks t JOIN classes c ON c.id = t.class_id
       JOIN class_members m ON m.class_id = c.id AND m.user_id = ?
      WHERE t.kind = ? AND t.ref = ?`
  ).bind(user.id, kind, ref).all();
  for (const c of cls) {
    await notify(env, [c.teacher_id], {
      kind: "result", from: user.id, link: `/classes/${c.class_id}`,
      title: `${user.name} scored ${score} on “${c.title}”`, body: `${c.name} · ${mark}`,
    });
  }
}

// ---------- time in the app ----------
async function countMinute(env, uid, day) {
  const now = Date.now();
  // One minute per poll, only if the last one was at least 50 seconds ago.
  await env.DB.prepare(
    `INSERT INTO app_time (user_id, day, minutes, last_at) VALUES (?, ?, 1, ?)
     ON CONFLICT (user_id, day) DO UPDATE SET minutes = MIN(minutes + 1, 1440), last_at = excluded.last_at
     WHERE app_time.last_at < ?`
  ).bind(uid, day, now, now - 50000).run();
}

// ---------- a parent's daily "yesterday" alerts ----------
// Made once a day, on the parent's first poll: a child who ticked no prayer
// yesterday, a streak that just broke, shared material past its due day.
async function dailyAlerts(env, user, day) {
  const seen = await env.DB.prepare("SELECT day FROM notify_daily WHERE user_id = ?").bind(user.id).first();
  if (seen?.day === day) return;
  await env.DB.prepare("INSERT OR REPLACE INTO notify_daily (user_id, day) VALUES (?, ?)").bind(user.id, day).run();
  if (!seen) return; // first time: start tomorrow, so nobody gets a pile of old alerts
  const fam = await env.DB.prepare("SELECT family_id FROM family_members WHERE user_id = ? AND role = 'parent'").bind(user.id).first();
  if (!fam) return;
  const { results: kids } = await env.DB.prepare(
    "SELECT u.id, u.name, m.joined_at FROM family_members m JOIN users u ON u.id = m.user_id WHERE m.family_id = ? AND m.role = 'child'"
  ).bind(fam.family_id).all();
  const y = addDays(day, -1);
  for (const k of kids) {
    if (String(k.joined_at || "").slice(0, 10) >= y) continue; // joined too recently
    const [pr, before] = await env.DB.batch([
      env.DB.prepare("SELECT COUNT(*) AS n FROM xp_log WHERE user_id = ? AND day = ? AND action LIKE 'prayer:%'").bind(k.id, y),
      env.DB.prepare("SELECT COUNT(*) AS n FROM xp_log WHERE user_id = ? AND day = ? AND action LIKE 'prayer:%'").bind(k.id, addDays(day, -2)),
    ]);
    const n = pr.results[0].n;
    if (n === 0) {
      await notify(env, [user.id], {
        kind: "alert", from: k.id, link: "/family",
        title: `${k.name} ticked no prayers yesterday`,
        body: before.results[0].n ? "Their streak has ended. A kind word today can help." : "Maybe they forgot to tick. A gentle reminder can help.",
      });
    } else if (n < 5) {
      await notify(env, [user.id], { kind: "alert", from: k.id, link: "/family", title: `${k.name} ticked ${n} of 5 prayers yesterday` });
    }
  }
  const { results: late } = await env.DB.prepare(
    "SELECT id, title, child_id, kind, ref FROM family_tasks WHERE family_id = ? AND due_day = ?"
  ).bind(fam.family_id, y).all();
  for (const t of late) {
    const forKids = t.child_id ? kids.filter((k) => k.id === t.child_id) : kids;
    for (const k of forKids) {
      let done;
      if (t.kind === "story") { const [s, c] = t.ref.split(":"); done = await env.DB.prepare("SELECT 1 FROM story_progress WHERE user_id = ? AND story = ? AND chapter = ?").bind(k.id, s, Number(c)).first(); }
      else if (t.kind === "academy") { const [c, l] = t.ref.split(":"); done = await env.DB.prepare("SELECT 1 FROM academy_progress WHERE user_id = ? AND course = ? AND lesson = ?").bind(k.id, c, l).first(); }
      else done = await env.DB.prepare("SELECT 1 FROM family_done WHERE task_id = ? AND user_id = ?").bind(t.id, k.id).first();
      if (!done) await notify(env, [user.id], { kind: "alert", from: k.id, link: "/family", title: `${k.name} hasn't finished “${t.title}”`, body: "It was due yesterday." });
    }
  }
}

export function notifyRoutes({ json, readJson, currentUser }) {
  const need = (fn) => async (request, env) => {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    return fn(request, env, user);
  };

  // Everything the bell shows. The app calls this every minute (and when the
  // bell is opened); active = the page is on screen, which counts app time.
  async function poll(request, env, user) {
    const b = (await readJson(request)) || {};
    const day = DAY_RE.test(b.day || "") && Math.abs(Date.parse(b.day + "T12:00:00Z") - Date.now()) < 1.6 * 864e5 ? b.day : today();
    if (b.active) await countMinute(env, user.id, day);
    await dailyAlerts(env, user, day);
    const [friends, invites, joins, list, unread] = await env.DB.batch([
      env.DB.prepare("SELECT u.id, u.name FROM friendships f JOIN users u ON u.id = f.user_id WHERE f.friend_id = ? AND f.status = 'pending' ORDER BY f.created_at DESC LIMIT 20").bind(user.id),
      env.DB.prepare(
        `SELECT i.id, i.kind, i.role, u.name AS from_name, COALESCE(f.name, c.name) AS space_name
           FROM space_invites i JOIN users u ON u.id = i.invited_by
           LEFT JOIN families f ON i.kind = 'family' AND f.id = i.space_id
           LEFT JOIN classes c ON i.kind = 'class' AND c.id = i.space_id
          WHERE i.user_id = ? ORDER BY i.id`
      ).bind(user.id),
      env.DB.prepare(
        `SELECT r.id, r.role, u.name, u.birth_date FROM family_requests r JOIN users u ON u.id = r.user_id
          WHERE r.family_id = (SELECT family_id FROM family_members WHERE user_id = ? AND role = 'parent') ORDER BY r.id`
      ).bind(user.id),
      env.DB.prepare("SELECT id, kind, title, body, link, created_at, read_at FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 40").bind(user.id),
      env.DB.prepare("SELECT COUNT(*) AS n FROM notifications WHERE user_id = ? AND read_at IS NULL").bind(user.id),
    ]);
    const requests = {
      friends: friends.results,
      invites: invites.results.filter((r) => r.space_name),
      joins: joins.results.map(({ birth_date, ...r }) => r),
    };
    const waiting = requests.friends.length + requests.invites.length + requests.joins.length;
    return json({ requests, notifications: list.results, unread: unread.results[0].n, count: unread.results[0].n + waiting, birth_date: user.birth_date || null });
  }

  return {
    "POST /api/notifications/poll": need(poll),
    "POST /api/notifications/read": need(async (request, env, user) => {
      const b = (await readJson(request)) || {};
      if (b.id) await env.DB.prepare("UPDATE notifications SET read_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?").bind(Number(b.id), user.id).run();
      else await env.DB.prepare("UPDATE notifications SET read_at = CURRENT_TIMESTAMP WHERE user_id = ? AND read_at IS NULL").bind(user.id).run();
      // Keep only the newest ones.
      await env.DB.prepare(`DELETE FROM notifications WHERE user_id = ? AND id NOT IN (SELECT id FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT ${KEEP})`).bind(user.id, user.id).run();
      return json({ ok: true });
    }),
    "POST /api/notifications/clear": need(async (request, env, user) => {
      await env.DB.prepare("DELETE FROM notifications WHERE user_id = ?").bind(user.id).run();
      return json({ ok: true });
    }),
  };
}
