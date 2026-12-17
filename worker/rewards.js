// Plan rewards: prizes that will turn into free or cheaper Plus months once
// payments exist. Nothing is charged or redeemed yet; they are simply kept.
//   - Arena competitions: COMPETITION_PRIZES in src/plans.js (added on "Release rewards")
//   - Highest XP level: LEGEND_PRIZE (added the first time the levels page sees it)
import { COMPETITION_PRIZES, LEGEND_PRIZE } from "../src/plans.js";
import { LEVELS } from "../src/state/levels.js";

const LEGEND_XP = LEVELS.at(-1).xp;

export const REWARD_TABLES = [
  `CREATE TABLE IF NOT EXISTS plan_rewards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    source TEXT NOT NULL,
    source_id INTEGER NOT NULL DEFAULT 0,
    percent INTEGER NOT NULL,
    months INTEGER NOT NULL,
    label TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    used_at TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, source, source_id)
  )`,
];

// Added after launch: when a prize was claimed, and how long the account has Plus.
export const REWARD_COLUMNS = [
  "ALTER TABLE plan_rewards ADD COLUMN claimed_at TEXT",
  "ALTER TABLE users ADD COLUMN plus_until TEXT",
];

// "YYYY-MM-DD HH:MM:SS" (UTC), the way SQLite's CURRENT_TIMESTAMP writes it.
const sqlTime = (ms) => new Date(ms).toISOString().slice(0, 19).replace("T", " ");
const parseSql = (t) => (t ? Date.parse(String(t).replace(" ", "T") + (String(t).endsWith("Z") ? "" : "Z")) || 0 : 0);

export const rewardStmt = (env, userId, source, sourceId, prize, detail) =>
  env.DB.prepare("INSERT OR IGNORE INTO plan_rewards (user_id, source, source_id, percent, months, label, detail) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(userId, source, sourceId, prize.percent, prize.months, prize.label, String(detail || "").slice(0, 200));

export const giveLegendPrize = (env, userId) => rewardStmt(env, userId, "legend", 0, LEGEND_PRIZE, "Reached the highest level, Legend").run();

export function rewardRoutes({ json, currentUser }) {
  return {
    "GET /api/me/rewards": async (request, env) => {
      const user = await currentUser(request, env);
      if (!user) return json({ error: "Please log in." }, 401);
      if ((user.xp || 0) >= LEGEND_XP) await giveLegendPrize(env, user.id).catch(() => {});
      const { results } = await env.DB.prepare(
        "SELECT id, source, percent, months, label, detail, used_at, claimed_at, created_at FROM plan_rewards WHERE user_id = ? ORDER BY created_at DESC, id DESC"
      ).bind(user.id).all();
      return json({ rewards: results, tiers: COMPETITION_PRIZES, legend: LEGEND_PRIZE, plus_until: user.plus_until || null });
    },

    // Claim a prize. A free prize (100%) turns Plus on right away, adding its
    // months to any Plus time already there. A discount is kept, marked claimed,
    // and taken off the first payment once paid plans start.
    "POST /api/me/rewards/claim": async (request, env) => {
      const user = await currentUser(request, env);
      if (!user) return json({ error: "Please log in." }, 401);
      let id = 0;
      try { id = Number((await request.json()).id) || 0; } catch { /* no body */ }
      const r = await env.DB.prepare("SELECT id, percent, months, label, claimed_at, used_at FROM plan_rewards WHERE id = ? AND user_id = ?").bind(id, user.id).first();
      if (!r) return json({ error: "That prize wasn't found." }, 404);
      if (r.claimed_at || r.used_at) return json({ error: "You've already claimed this prize." }, 400);
      const now = Date.now();
      if (r.percent >= 100) {
        const from = Math.max(now, parseSql(user.plus_until));
        const until = sqlTime(from + r.months * 30 * 864e5);
        // Only the first claim wins, even if the button is pressed twice.
        const done = await env.DB.prepare("UPDATE plan_rewards SET claimed_at = ?, used_at = ? WHERE id = ? AND claimed_at IS NULL").bind(sqlTime(now), sqlTime(now), r.id).run();
        if (!done.meta?.changes) return json({ error: "You've already claimed this prize." }, 400);
        await env.DB.prepare("UPDATE users SET plus_until = ? WHERE id = ?").bind(until, user.id).run();
        return json({ ok: true, plus_until: until, text: `Plus is on until ${until.slice(0, 10)}.` });
      }
      await env.DB.prepare("UPDATE plan_rewards SET claimed_at = ? WHERE id = ? AND claimed_at IS NULL").bind(sqlTime(now), r.id).run();
      return json({ ok: true, text: `Claimed. ${r.percent}% off will be taken off your first Plus month when paid plans start.` });
    },
  };
}
