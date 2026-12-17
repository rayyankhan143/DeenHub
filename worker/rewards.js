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
        "SELECT id, source, percent, months, label, detail, used_at, created_at FROM plan_rewards WHERE user_id = ? ORDER BY created_at DESC, id DESC"
      ).bind(user.id).all();
      return json({ rewards: results, tiers: COMPETITION_PRIZES, legend: LEGEND_PRIZE });
    },
  };
}
