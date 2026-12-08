// Daily points (XP). Each action can earn points once per day: the server keeps
// a log with one row per user, day and action, so ticking twice never pays twice.
// There is no daily limit (Rayyan's rule): farming is stopped per action instead.
//   - after-salah adhkar pay once per prayer (5 a day at most)
//   - a sunnah can be unticked, but that takes its XP back plus 5 ("please be honest")
//   - a Quran page pays 1 XP once a day, at most one page every 15 seconds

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
  // All after-salah adhkar of one prayer done: once per prayer.
  { re: new RegExp(`^salah:(${PRAYERS})$`), xp: 5 },
  // One dua of the morning, evening or sleep adhkar finished.
  { re: /^dua:(morning|evening|sleep):[a-z0-9-]{1,40}$/, xp: 1 },
  // One page of the Madinah mushaf (1-604) read.
  { re: /^quran:([1-9]\d{0,2})$/, xp: 1, page: true, gapSec: 15 },
  // Ramadan challenge (only in Ramadan, see ramadanYear).
  { re: /^ramadan:(fast|taraweeh|juz|charity)$/, xp: 10, ramadan: true },
];
// Undoing a sunnah tick costs its XP back plus this.
export const HONESTY_PENALTY = 5;
// Fasting every day of Ramadan (29+ fasts ticked) pays this once per Ramadan.
export const RAMADAN_BONUS = 250;

// Hijri year if `day` (YYYY-MM-DD) falls in Ramadan, else null. Umm al-Qura calendar.
export function ramadanYear(day) {
  try {
    const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { month: "numeric", year: "numeric", timeZone: "UTC" })
      .formatToParts(new Date(day + "T12:00:00Z"));
    const m = Number(parts.find((p) => p.type === "month")?.value);
    const y = parseInt(parts.find((p) => p.type === "year")?.value, 10);
    return m === 9 && y ? y : null;
  } catch {
    return null;
  }
}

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

    if (rule.page && Number(rule.re.exec(action)[1]) > 604) return json({ error: "Unknown page." }, 400);
    if (rule.gapSec) {
      // Reading takes time: one page at a time, not a burst of them.
      const last = await env.DB.prepare(
        "SELECT MAX(created_at) AS t FROM xp_log WHERE user_id = ? AND action LIKE 'quran:%' AND created_at > datetime('now', ?)"
      ).bind(user.id, `-${rule.gapSec} seconds`).first();
      if (last?.t) return json({ added: 0, xp: user.xp || 0, wait: true });
    }
    const ry = rule.ramadan ? ramadanYear(day) : null;
    if (rule.ramadan && !ry) return json({ error: "The Ramadan challenge opens when Ramadan begins." }, 400);

    const ins = await env.DB.prepare("INSERT OR IGNORE INTO xp_log (user_id, day, action, xp) VALUES (?, ?, ?, ?)")
      .bind(user.id, day, action, rule.xp)
      .run();
    const added = ins.meta.changes ? rule.xp : 0;
    let bonus = 0;
    if (added && action === "ramadan:fast") {
      // Every fast of this Ramadan ticked? A one-time bonus.
      const fasts = await env.DB.prepare("SELECT day FROM xp_log WHERE user_id = ? AND action = 'ramadan:fast'").bind(user.id).all();
      const n = fasts.results.filter((r) => ramadanYear(r.day) === ry).length;
      if (n >= 29) {
        const b = await env.DB.prepare("INSERT OR IGNORE INTO xp_log (user_id, day, action, xp) VALUES (?, ?, ?, ?)")
          .bind(user.id, `${ry}-09-30`, `ramadan_done:${ry}`, RAMADAN_BONUS).run();
        if (b.meta.changes) bonus = RAMADAN_BONUS;
      }
    }
    if (added + bonus) await env.DB.prepare("UPDATE users SET xp = xp + ? WHERE id = ?").bind(added + bonus, user.id).run();
    return json({ added: added + bonus, bonus, xp: (user.xp || 0) + added + bonus });
  }

  // Untick a sunnah: its XP comes back off, plus the honesty penalty.
  // XP never goes below zero.
  async function undo(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const body = await readJson(request);
    const day = String(body?.day ?? "");
    const action = String(body?.action ?? "");
    if (!dayOk(day)) return json({ error: "Your device date looks wrong." }, 400);
    if (!/^sunnah:[a-z0-9-]{1,40}$/.test(action)) return json({ error: "Only sunnah ticks can be undone." }, 400);
    const row = await env.DB.prepare("SELECT xp FROM xp_log WHERE user_id = ? AND day = ? AND action = ?").bind(user.id, day, action).first();
    if (!row) return json({ removed: 0, xp: user.xp || 0 });
    const removed = row.xp + HONESTY_PENALTY;
    await env.DB.batch([
      env.DB.prepare("DELETE FROM xp_log WHERE user_id = ? AND day = ? AND action = ?").bind(user.id, day, action),
      env.DB.prepare("UPDATE users SET xp = MAX(0, xp - ?) WHERE id = ?").bind(removed, user.id),
    ]);
    return json({ removed, xp: Math.max(0, (user.xp || 0) - removed) });
  }

  // Which Ramadan challenge days are done this Ramadan (for the tracker).
  async function ramadan(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const day = new URL(request.url).searchParams.get("day") || "";
    if (!DAY_RE.test(day)) return json({ error: "Bad day." }, 400);
    const ry = ramadanYear(day);
    if (!ry) return json({ open: false, bonus: RAMADAN_BONUS });
    const { results } = await env.DB.prepare(
      "SELECT day, action FROM xp_log WHERE user_id = ? AND (action LIKE 'ramadan:%' OR action = ?) AND day > date(?, '-40 days')"
    ).bind(user.id, `ramadan_done:${ry}`, day).all();
    const mine = results.filter((r) => r.action.startsWith("ramadan_done") || ramadanYear(r.day) === ry);
    return json({
      open: true, year: ry, bonus: RAMADAN_BONUS,
      fasts: mine.filter((r) => r.action === "ramadan:fast").length,
      done: mine.some((r) => r.action.startsWith("ramadan_done")),
      xp: mine.filter((r) => r.action.startsWith("ramadan:")).length * 10,
    });
  }

  return { "GET /api/xp/today": today, "POST /api/xp/claim": claim, "POST /api/xp/undo": undo, "GET /api/xp/ramadan": ramadan };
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
