import { useEffect, useState } from "react";
import { api } from "./api.js";
import "./arena.css";
import { BRAND } from "../brand.js";
import PageHero from "../components/PageHero.jsx";

// Certificate Vault: every certificate the user has earned.
export default function Certificates() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/api/me/certificates").then(setData).catch((e) => setError(e.message));
  }, []);
  return (
    <section className="arena">
      <PageHero kicker="Certificate Vault" title="Your certificates">
        Earned by taking part fairly in a competition, placing in its top 3, or passing the Fiqh Academy exam. Tap Print to save one as a PDF.
      </PageHero>
      {error && <div className="notice" role="alert">{error}</div>}
      {data && data.certificates.length === 0 && <div className="card center"><p className="arena-empty-icon">📜</p><p className="muted">No certificates yet. Win a competition in the Arena or pass the Fiqh Academy exam to earn one.</p></div>}
      <div className="certs">
        {data?.certificates.map((c, i) => (
          <article key={c.id} className="cert anim-up" style={{ "--d": `${i * 80}ms` }}>
            <div className="cert-inner">
              <p className="cert-kicker">{c.kind === "participation" ? "Certificate of Participation" : c.kind === "competition" ? "Winner’s Certificate" : "Certificate of Achievement"}</p>
              <p className="cert-medal">{c.kind === "participation" ? "🎖️" : ["🥇", "🥈", "🥉"][c.rank - 1] || "🏅"}</p>
              <p className="muted small">This is awarded to</p>
              <h2 className="cert-name">{data.name}</h2>
              <p>for <strong>{c.title}</strong></p>
              <p className="muted small">{c.detail}</p>
              <p className="cert-code">{BRAND} · {c.code} · {new Date(c.issued_at.replace(" ", "T") + "Z").toLocaleDateString()}</p>
            </div>
            <button type="button" className="btn btn-ghost btn-sm no-print" onClick={() => window.print()}>Print</button>
          </article>
        ))}
      </div>
    </section>
  );
}
