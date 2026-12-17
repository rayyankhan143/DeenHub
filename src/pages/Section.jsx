import { Link } from "react-router-dom";
import PlanBadge from "../components/PlanBadge.jsx";
import PageHero from "../components/PageHero.jsx";
import "../tools/tools.css";

// The page each main tab opens: a short banner and the list of what is inside.
export default function Section({ section }) {
  return (
    <section className="th sec">
      <PageHero title={section.label} arabic={section.arabic}>
        <p>{section.blurb}</p>
      </PageHero>
      {section.groups.map((g, gi) => (
        <div key={gi} className="sec-group">
          {g.title && <h2 className="sec-title">{g.title}</h2>}
          <div className="th-grid">
            {g.items.map((t, i) => {
              const Icon = t.icon;
              return (
                <Link key={t.path} to={t.path} className="card th-item anim-up" style={{ "--d": `${(gi * 4 + i) * 40}ms` }}>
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
