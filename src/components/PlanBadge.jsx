import { findPlan, planFor, canUse, canStart } from "../plans.js";
import { usePlan } from "./PlanGate.jsx";

// A small "Plus" / "Family" / "Teacher" tag on paid pages (with a lock when
// this account can't open it yet). Nothing on free ones.
export default function PlanBadge({ path, plan }) {
  const mine = usePlan();
  const id = plan || planFor(path);
  if (id === "free" || id === "admin") return null;
  const p = findPlan(id);
  const locked = path ? !canUse(path, mine) : !canStart(id, mine);
  return (
    <span className={`plan-badge plan-${id}${locked ? " plan-locked" : ""}`} title={locked ? `Part of ${p.name}` : `Part of ${p.name}: open for you`}>
      {p.name}
    </span>
  );
}
