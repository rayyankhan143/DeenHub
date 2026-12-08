import { Link } from "react-router-dom";
import { TOOLS } from "../tabs.js";
import "./tools.css";

// The tools area's front page: one clean list of every tool.
export default function ToolsHub() {
  return (
    <section className="th">
      <header className="th-head anim-up">
        <h1>Tools</h1>
        <p className="muted">Everyday helpers. Pick one to open it.</p>
      </header>
      <div className="th-grid">
        {TOOLS.map((t, i) => {
          const Icon = t.icon;
          return (
            <Link key={t.path} to={t.path} className="card th-item anim-up" style={{ "--d": `${i * 40}ms` }}>
              <span className="th-icon"><Icon /></span>
              <span className="th-text"><b>{t.label}</b><small className="muted">{t.blurb}</small></span>
              <span className="th-go" aria-hidden="true">→</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
