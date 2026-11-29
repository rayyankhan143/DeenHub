import { Link } from "react-router-dom";

// Placeholder for a pillar that hasn't been built yet.
export default function ComingSoon({ pillar }) {
  const Icon = pillar.icon;
  return (
    <section className="coming">
      <div className="coming-head">
        <span className="pillar-icon big"><Icon width={30} height={30} /></span>
        <div>
          <h1>{pillar.label}</h1>
          <p className="arabic coming-ar" lang="ar">{pillar.arabic}</p>
        </div>
      </div>
      <p className="lead">{pillar.blurb}</p>

      <div className="card">
        <span className="badge">Coming soon, in shaa Allah</span>
        <h2 className="coming-title">What you’ll find here</h2>
        <ul className="ticks">
          {pillar.coming.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <Link to="/" className="btn btn-ghost">← Back home</Link>
    </section>
  );
}
