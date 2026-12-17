import { Link } from "react-router-dom";
import PlanBadge from "../components/PlanBadge.jsx";
import { TOOLS } from "../tabs.js";
import { spotlight } from "../components/Motion.jsx";
import "./tools.css";

// The tools area's front page: every tool, grouped, as a calm bento grid.
const GROUPS = [
  { title: "Prayer", note: "Alerts, direction and places", paths: ["/reminders", "/qibla", "/mosques"] },
  { title: "Catch up & give", note: "Missed prayers, fasts and zakat", paths: ["/qada", "/fasts", "/zakat"] },
  { title: "Ramadan & the Quran", note: "Plan, read and learn", paths: ["/ramadan", "/khatm", "/names"] },
  { title: "Everyday", note: "Dates and food", paths: ["/calendar", "/halal"] },
];
const byPath = Object.fromEntries(TOOLS.map((t) => [t.path, t]));

export default function ToolsHub() {
  let n = 0;
  return (
    <section className="th">
      <header className="th-head anim-up">
        <p className="th-kicker">Everyday helpers</p>
        <h1>Tools</h1>
        <p className="muted">Small, careful tools for the practical side of your deen. Everything stays on your device.</p>
      </header>
      {GROUPS.map((g) => (
        <div key={g.title} className="th-group">
          <div className="th-group-head"><h2>{g.title}</h2><span className="muted small">{g.note}</span></div>
          <div className="th-grid">
            {g.paths.map((p) => byPath[p]).filter(Boolean).map((t) => {
              const Icon = t.icon;
              return (
                <Link key={t.path} to={t.path} onPointerMove={spotlight} className="card spot th-item anim-up" style={{ "--d": `${n++ * 40}ms` }}>
                  <span className="th-ar arabic" lang="ar" aria-hidden="true">{t.arabic}</span>
                  <span className="th-icon"><Icon /></span>
                  <span className="th-text"><b>{t.label} <PlanBadge path={t.path} /></b><small className="muted">{t.blurb}</small></span>
                  <span className="th-go" aria-hidden="true">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
