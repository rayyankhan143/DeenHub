// Level rewards: what someone has picked (frame, colour, title, background,
// Arabic name), the 25,000 XP certificate, the Legends wall, and the admin's
// list of people who reached 50,000 XP (for a personal congratulation call).
// The levels themselves live in src/state/levels.js (shared with the app).
import { giveLegendPrize } from "./rewards.js";
import { ARABIC_NAME_RE, BACKGROUNDS, COLORS, FRAMES, LEVELS, TITLES, levelOf, unlocksOf } from "../src/state/levels.js";

export const LEVEL_TABLES = [
  `CREATE TABLE IF NOT EXISTS user_cosmetics (
    user_id INTEGER PRIMARY KEY,
    frame TEXT,
    color TEXT,
    title TEXT,
    background TEXT,
    arabic_name TEXT,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  // People who reached 50,000 XP, and whether the admin has called them yet.
  `CREATE TABLE IF NOT EXISTS level_calls (
    user_id INTEGER PRIMARY KEY,
    reached_at TEXT DEFAULT CURRENT_TIMESTAMP,
    called_at TEXT,
    note TEXT NOT NULL DEFAULT ''
  )`,
];

const LEGEND_XP = LEVELS.at(-1).xp;
const CALL_XP = LEVELS.find((l) => l.unlock.call).xp;
const CERT_XP = LEVELS.find((l) => l.unlock.certificate).xp;

const clean = (c) => ({
  frame: c?.frame || null, color: c?.color || null, title: c?.title || null,
  background: c?.background || null, arabic_name: c?.arabic_name || null,
});

// Can `viewer` see `owner`'s XP? Uses the profile privacy setting when it
// exists (Public / Friends only / Private; family always can).
async function canSee(env, viewer, ownerId) {
  if (viewer.id === ownerId || viewer.role === "admin") return true;
  let vis = "public";
  try {
    const r = await env.DB.prepare("SELECT profile_visibility AS v FROM users WHERE id = ?").bind(ownerId).first();
    vis = r?.v || "public";
  } catch { /* column not there yet: everyone is public */ }
  if (vis === "public") return true;
  try {
    const fam = await env.DB.prepare("SELECT 1 FROM family_links WHERE user_id = ? AND member_id = ?").bind(ownerId, viewer.id).first();
    if (fam) return true;
  } catch { /* no family table yet */ }
  if (vis !== "friends") return false;
  const f = await env.DB.prepare("SELECT 1 FROM friendships WHERE status = 'accepted' AND ((user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?))")
    .bind(viewer.id, ownerId, ownerId, viewer.id).first();
  return !!f;
}

export function levelRoutes({ json, readJson, currentUser, randomHex }) {
  async function mine(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const xp = user.xp || 0;
    // Note reaching 50,000 so the admin sees it (once).
    if (xp >= CALL_XP) await env.DB.prepare("INSERT OR IGNORE INTO level_calls (user_id) VALUES (?)").bind(user.id).run();
    // Highest level: 1 year of Plus free (kept in plan_rewards, used once payments start).
    if (xp >= LEGEND_XP) await giveLegendPrize(env, user.id).catch(() => {});
    const [c, cert, legends] = await env.DB.batch([
      env.DB.prepare("SELECT * FROM user_cosmetics WHERE user_id = ?").bind(user.id),
      env.DB.prepare("SELECT id FROM certificates WHERE user_id = ? AND kind = 'level'").bind(user.id),
      env.DB.prepare("SELECT id, name, xp FROM users WHERE xp >= ? AND COALESCE(is_locked, 0) = 0 ORDER BY xp DESC LIMIT 200").bind(LEGEND_XP),
    ]);
    return json({
      xp, level: levelOf(xp).level, unlocks: unlocksOf(xp), cosmetics: clean(c.results[0]),
      certificate: cert.results.length > 0,
      legends: legends.results,
    });
  }

  async function save(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const b = await readJson(request);
    const u = unlocksOf(user.xp || 0);
    const cur = clean(await env.DB.prepare("SELECT * FROM user_cosmetics WHERE user_id = ?").bind(user.id).first());
    const next = { ...cur };
    const bad = (m) => json({ error: m }, 400);
    if ("frame" in b) {
      if (b.frame !== null && !(FRAMES[b.frame] && u.frames.includes(b.frame))) return bad("You haven't unlocked that frame yet.");
      next.frame = b.frame;
    }
    if ("color" in b) {
      if (b.color !== null && !(u.colors && COLORS[b.color])) return bad("Profile colours unlock at 100 XP.");
      next.color = b.color;
    }
    if ("title" in b) {
      if (b.title !== null && !(u.titles && TITLES.includes(b.title))) return bad("Titles unlock at 400 XP.");
      next.title = b.title;
    }
    if ("background" in b) {
      if (b.background !== null && !(u.backgrounds && BACKGROUNDS[b.background])) return bad("Backgrounds unlock at 1,700 XP.");
      next.background = b.background;
    }
    if ("arabic_name" in b) {
      const a = b.arabic_name === null ? null : String(b.arabic_name).trim().replace(/\s+/g, " ");
      if (a && !(u.arabic && ARABIC_NAME_RE.test(a))) return bad(u.arabic ? "Please use Arabic letters only (up to 30)." : "The Arabic name unlocks at 3,000 XP.");
      next.arabic_name = a || null;
    }
    await env.DB.prepare(
      `INSERT INTO user_cosmetics (user_id, frame, color, title, background, arabic_name, updated_at) VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(user_id) DO UPDATE SET frame = excluded.frame, color = excluded.color, title = excluded.title,
         background = excluded.background, arabic_name = excluded.arabic_name, updated_at = CURRENT_TIMESTAMP`
    ).bind(user.id, next.frame, next.color, next.title, next.background, next.arabic_name).run();
    return json({ ok: true, cosmetics: next });
  }

  // Someone's level look for profiles, leaderboards and chat.
  // XP/level are left out if their privacy setting hides them from you.
  async function of(request, env) {
    const viewer = await currentUser(request, env);
    if (!viewer) return json({ error: "Please log in." }, 401);
    const id = Number(new URL(request.url).searchParams.get("id"));
    const owner = await env.DB.prepare("SELECT id, xp FROM users WHERE id = ? AND COALESCE(is_locked, 0) = 0").bind(id).first();
    if (!owner) return json({ error: "Not found." }, 404);
    const c = clean(await env.DB.prepare("SELECT * FROM user_cosmetics WHERE user_id = ?").bind(id).first());
    if (!(await canSee(env, viewer, id))) return json({ id, hidden: true, xp: 0, level: 0, cosmetics: {} });
    return json({ id, xp: owner.xp || 0, level: levelOf(owner.xp).level, cosmetics: c });
  }

  // The 25,000 XP certificate, made once, then found under Certificates.
  async function certificate(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    if ((user.xp || 0) < CERT_XP) return json({ error: "This certificate unlocks at 25,000 XP." }, 403);
    const had = await env.DB.prepare("SELECT id FROM certificates WHERE user_id = ? AND kind = 'level'").bind(user.id).first();
    if (!had) {
      const day = new Date().toISOString().slice(0, 10);
      await env.DB.prepare("INSERT INTO certificates (user_id, kind, title, detail, rank, code) VALUES (?, 'level', ?, ?, NULL, ?)")
        .bind(user.id, "25,000 XP on DeenNest", `Level 12 · Master · ${day}`, "DH-" + randomHex(5).toUpperCase()).run();
    }
    return json({ ok: true });
  }

  // Admin: everyone at 50,000+ XP, so the owner can call to congratulate them.
  async function adminCalls(request, env) {
    const user = await currentUser(request, env);
    if (!user || user.role !== "admin") return json({ error: "Admins only." }, 403);
    // Catch anyone who got there without opening the rewards page.
    await env.DB.prepare("INSERT OR IGNORE INTO level_calls (user_id) SELECT id FROM users WHERE xp >= ?").bind(CALL_XP).run();
    const { results } = await env.DB.prepare(
      `SELECT c.user_id, c.reached_at, c.called_at, c.note, u.name, u.email, u.xp FROM level_calls c JOIN users u ON u.id = c.user_id
        ORDER BY (c.called_at IS NOT NULL), c.reached_at`
    ).all();
    return json({ calls: results });
  }
  async function adminCalled(request, env) {
    const user = await currentUser(request, env);
    if (!user || user.role !== "admin") return json({ error: "Admins only." }, 403);
    const b = await readJson(request);
    await env.DB.prepare("UPDATE level_calls SET called_at = ?, note = ? WHERE user_id = ?")
      .bind(b?.undo ? null : new Date().toISOString(), String(b?.note ?? "").slice(0, 300), Number(b?.user_id)).run();
    return json({ ok: true });
  }

  return {
    "GET /api/rewards": mine,
    "POST /api/rewards": save,
    "GET /api/rewards/of": of,
    "POST /api/rewards/certificate": certificate,
    "GET /api/admin/level-calls": adminCalls,
    "POST /api/admin/level-calls": adminCalled,
  };
}
