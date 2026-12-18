// The Home card ("Today's Surprise") and the /surprise page.
// Everyone in the world gets the same video each day; it changes at
// midnight Makkah time: video N on day N of the month, a bonus replay on
// the 31st. /surprise/1 ... /surprise/30 open a given video.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useParams } from "react-router-dom";
import SurprisePlayer, { primeAudio, untilNext } from "./Player.jsx";
import { VIDEOS, isBonusDay, todaysIndex } from "./videos.js";
import { TRIAL_ALL_UNLOCKED } from "../plans.js";
import "./surprise.css";

function useTick(ms = 30000) {
  const [, set] = useState(0);
  useEffect(() => { const id = setInterval(() => set((n) => n + 1), ms); return () => clearInterval(id); }, [ms]);
}

export function SurpriseCard() {
  useTick();
  const [open, setOpen] = useState(false);
  const video = VIDEOS[todaysIndex()];
  let seen = false;
  try { seen = localStorage.getItem("deenhub_surprise_seen") === video.id; } catch { /* ignore */ }
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);
  return (
    <div className="sv-wrap">
      <button type="button" className="sv-card anim-up" onClick={() => { primeAudio(); setOpen(true); }}>
        <span className="sv-thumb" aria-hidden="true">
          <span className="sv-ribbon v" /><span className="sv-ribbon h" />
          <span className="sv-gift">🎁</span>
        </span>
        <span>
          <small>{isBonusDay() ? "Bonus day · a favourite again" : `Today's Surprise · video ${todaysIndex() + 1} of ${VIDEOS.length}`}</small>
          <b>{seen ? video.title : "Tap to unwrap today's video"}</b>
          <span className="sv-meta">{seen ? `${video.kind} · watched ✓ · ` : "The same surprise for the whole Ummah · "}new one in {untilNext()}</span>
        </span>
        <span className="sv-play" aria-hidden="true">▶</span>
      </button>
      {open && createPortal(
        <div className="sv-overlay" role="dialog" aria-modal="true" aria-label="Today's Surprise video" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <SurprisePlayer video={video} autoplay onClose={() => setOpen(false)} />
        </div>,
        document.body,
      )}
      {/* While everything is unlocked, every video is open, not just today's. */}
      {TRIAL_ALL_UNLOCKED && <Link className="sv-all" to="/surprise">🎬 Watch all {VIDEOS.length} surprise videos →</Link>}
    </div>
  );
}

export default function SurprisePage() {
  const { n } = useParams();
  const idx = n ? Math.min(VIDEOS.length, Math.max(1, Number(n) || 1)) - 1 : todaysIndex();
  const video = VIDEOS[idx];
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="sv-overlay" style={{ position: "static", background: "transparent", padding: 0 }}>
        <SurprisePlayer key={video.id} video={video} />
      </div>
      <nav aria-label="All surprise videos" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {VIDEOS.map((v, i) => <Link key={v.id} className="sv-btn" style={{ background: i === idx ? "#f3d58e" : undefined, color: i === idx ? "#1a1030" : undefined, border: "1px solid var(--line, #ccc)" }} to={`/surprise/${i + 1}`}>{i + 1}. {v.title}</Link>)}
      </nav>
    </div>
  );
}
