// The wall in front of paid pages. Free accounts see what the page is part of
// and how to open it; admins always see everything (rules in src/plans.js).
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";
import { PLANS, canUse, planFor, trialDaysLeft, userPlan } from "../plans.js";

export function usePlan() {
  const { user } = useAuth();
  return userPlan(user);
}

export default function PlanGate({ children }) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const plan = userPlan(user);
  if (canUse(pathname, plan)) return children;
  // Admin-only pages (all Gift and Surprise videos) simply aren't there for others.
  if (planFor(pathname) === "admin") return <Navigate to="/home" replace />;
  const p = PLANS.find((x) => x.id === "plus");
  const weekUsed = !!user?.trial_started_at && trialDaysLeft(user) === 0;
  return (
    <section className="card plan-wall anim-up">
      <p className="plan-wall-lock" aria-hidden="true">🔒</p>
      <h2>This is part of {p.name}</h2>
      <p className="muted">Your account has the Free plan: the Quran, Hadith and Duas &amp; Azkar, free forever.</p>
      <ul className="plan-wall-list">
        {p.features.slice(0, 5).map((f) => <li key={f}>✓ {f}</li>)}
      </ul>
      <div className="plan-wall-actions">
        <Link to="/plan" className="btn btn-primary">{weekUsed ? "See the plans" : "Try a free week"}</Link>
        <Link to="/home" className="btn btn-ghost">Back to Home</Link>
      </div>
    </section>
  );
}
