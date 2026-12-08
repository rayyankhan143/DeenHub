// Daily points (XP). Each action can earn points once per day: the server keeps
// a log with one row per user, day and action, so ticking twice never pays twice
// and nothing can be unticked to farm points.

export const XP_TABLES = [
  `CREATE TABLE IF NOT EXISTS xp_log (
    user_id INTEGER NOT NULL,
    day TEXT NOT NULL,
    action TEXT NOT NULL,
    xp INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, day, action)
  )`,
];

const PRAYERS = "fajr|dhuhr|asr|maghrib|isha";
// What each kind of action is worth.
const RULES = [
  { re: new RegExp(`^prayer:(${PRAYERS})$`), xp: 10 },
  { re: /^sunnah:[a-z0-9-]{1,40}$/, xp: 5 },
  { re: /^jumuah:[a-z0-9-]{1,40}$/, xp: 5, friday: true },
  { re: new RegExp(`^salah:(${PRAYERS}):[a-z0-9-]{1,40}$`), xp: 5 },
];
const DAILY_CAP = 600;

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
// The user's own calendar day must be within a day of the server's (time zones).
function dayOk(day) {
  if (!DAY_RE.test(day)) return false;
  const diff = Math.abs(Date.parse(day + "T12:00:00Z") - Date.now());
  return diff < 1.6 * 864e5;
}

export function xpRoutes({ json, readJson, currentUser }) {
  async function today(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const day = new URL(request.url).searchParams.get("day") || "";
    if (!DAY_RE.test(day)) return json({ error: "Bad day." }, 400);
    const { results } = await env.DB.prepare("SELECT action, xp FROM xp_log WHERE user_id = ? AND day = ?").bind(user.id, day).all();
    return json({ day, actions: results.map((r) => r.action), earned: results.reduce((a, r) => a + r.xp, 0), xp: user.xp || 0 });
  }

  async function claim(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const body = await readJson(request);
    const day = String(body?.day ?? "");
    const action = String(body?.action ?? "");
    if (!dayOk(day)) return json({ error: "Your device date looks wrong." }, 400);
    const rule = RULES.find((r) => r.re.test(action));
    if (!rule) return json({ error: "Unknown action." }, 400);
    if (rule.friday && new Date(day + "T12:00:00Z").getUTCDay() !== 5) return json({ error: "Jumu'ah items are for Fridays." }, 400);

    const sum = await env.DB.prepare("SELECT COALESCE(SUM(xp), 0) AS n FROM xp_log WHERE user_id = ? AND day = ?").bind(user.id, day).first();
    if (sum.n + rule.xp > DAILY_CAP) return json({ error: "You've reached today's points limit. MashaAllah!" }, 429);

    const ins = await env.DB.prepare("INSERT OR IGNORE INTO xp_log (user_id, day, action, xp) VALUES (?, ?, ?, ?)")
      .bind(user.id, day, action, rule.xp)
      .run();
    const added = ins.meta.changes ? rule.xp : 0;
    if (added) await env.DB.prepare("UPDATE users SET xp = xp + ? WHERE id = ?").bind(added, user.id).run();
    return json({ added, xp: (user.xp || 0) + added });
  }

  return { "GET /api/xp/today": today, "POST /api/xp/claim": claim };
}

// ---------- bookmarks (hearts on ayat and hadith), saved to the account ----------
export const BOOKMARK_TABLES = [
  `CREATE TABLE IF NOT EXISTS bookmarks (
    user_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    ref TEXT NOT NULL,
    label TEXT NOT NULL DEFAULT '',
    link TEXT NOT NULL DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, kind, ref)
  )`,
];

export function bookmarkRoutes({ json, readJson, currentUser }) {
  async function list(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const { results } = await env.DB.prepare("SELECT kind, ref, label, link, created_at FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC LIMIT 1000").bind(user.id).all();
    return json({ bookmarks: results });
  }
  async function toggle(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const b = await readJson(request);
    const kind = b?.kind === "hadith" ? "hadith" : b?.kind === "ayah" ? "ayah" : null;
    const ref = String(b?.ref ?? "");
    const label = String(b?.label ?? "").slice(0, 200);
    const link = String(b?.link ?? "");
    if (!kind || !/^[a-z0-9:-]{1,80}$/i.test(ref)) return json({ error: "Bad bookmark." }, 400);
    if (!/^\/(quran|hadith)\/[A-Za-z0-9/#:-]{1,120}$/.test(link)) return json({ error: "Bad link." }, 400);
    const del = await env.DB.prepare("DELETE FROM bookmarks WHERE user_id = ? AND kind = ? AND ref = ?").bind(user.id, kind, ref).run();
    if (del.meta.changes) return json({ saved: false });
    await env.DB.prepare("INSERT INTO bookmarks (user_id, kind, ref, label, link) VALUES (?, ?, ?, ?, ?)").bind(user.id, kind, ref, label, link).run();
    return json({ saved: true });
  }
  return { "GET /api/bookmarks": list, "POST /api/bookmarks/toggle": toggle };
}
