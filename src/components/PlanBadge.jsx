import { findPlan, planFor, TRIAL_ALL_UNLOCKED } from "../plans.js";

// A small "Plus" / "Family" / "Teacher" tag on paid pages. Nothing on free ones.
export default function PlanBadge({ path, plan }) {
  const id = plan || planFor(path);
  if (id === "free") return null;
  const p = findPlan(id);
  return (
    <span className={`plan-badge plan-${id}`} title={TRIAL_ALL_UNLOCKED ? `Part of ${p.name}. Open to everyone during the free trial.` : `Part of ${p.name}`}>
      {p.name}
    </span>
  );
}
