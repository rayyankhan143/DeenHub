// Which plan an account has right now, worked out on the server.
// Rules live in src/plans.js (userPlan / canStart); this adds the plan a
// parent or teacher shares: everyone in a family whose parent has Family,
// and every student in a class whose teacher has Teacher, gets Plus.
import { PLAN_IDS, canStart, userPlan } from "../src/plans.js";

export async function sharedPlan(env, userId) {
  try {
    const fam = await env.DB.prepare(
      `SELECT 1 FROM family_members a JOIN family_members b ON b.family_id = a.family_id JOIN users u ON u.id = b.user_id
        WHERE a.user_id = ? AND b.role = 'parent' AND u.plan = 'family' LIMIT 1`
    ).bind(userId).first();
    if (fam) return "family";
    const cls = await env.DB.prepare(
      `SELECT 1 FROM class_members m JOIN classes c ON c.id = m.class_id JOIN users u ON u.id = c.teacher_id
        WHERE m.user_id = ? AND u.plan = 'teacher' LIMIT 1`
    ).bind(userId).first();
    if (cls) return "class";
  } catch { /* tables not made yet */ }
  return null;
}

export async function planOf(env, user) {
  if (!user) return "free";
  const shared_plan = user.role === "admin" || (PLAN_IDS.includes(user.plan) && user.plan !== "free") ? null : await sharedPlan(env, user.id);
  return userPlan({ ...user, shared_plan });
}

// For create endpoints: null if allowed, else an error message.
export async function needPlan(env, user, kind) {
  if (canStart(kind, await planOf(env, user))) return null;
  return kind === "family"
    ? "Starting a family needs the Family plan. Ask DeenNest support to turn it on for you."
    : "Starting a class or a live quiz needs the Teacher plan. Ask DeenNest support to turn it on for you.";
}
