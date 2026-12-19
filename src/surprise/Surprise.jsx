// The Home card ("Today's Surprise") and the /surprise page.
// Everyone in the world gets the same video each day; it changes at
// midnight Makkah time: video N on day N of the month, a bonus replay on
// the 31st. /surprise/1 ... /surprise/30 open a given video.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useParams } from "react-router-dom";
import SurprisePlayer, { primeAudio, untilNext } from "./Player.jsx";
import { VIDEOS, isBonusDay, todaysIndex } from "./videos.js";
import { hasPlus } from "../plans.js";
import { usePlan } from "../components/PlanGate.jsx";
import "./surprise.css";

function useTick(ms = 30000) {
  const [, set] = useState(0);
  useEffect(() => { const id = setInterval(() => set((n) => n + 1), ms); return () => clearInterval(id); }, [ms]);
}

// A video over the page (also used for the level reward "tomorrow's video early").
export function VideoOverlay({ video, onClose }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  return createPortal(
    <div className="sv-overlay" role="dialog" aria-modal="true" aria-label={video.title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <SurprisePlayer key={video.id} video={video} autoplay onClose={onClose} />
    </div>,
    document.body,
  );
}

export function SurpriseCard() {
  useTick();
  const plan = usePlan();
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
  // The daily video is part of Plus: free accounts see what it is and how to get it.
  if (!hasPlus(plan)) {
    return (
      <div className="sv-wrap">
        <Link to="/plan" className="sv-card anim-up">
          <span className="sv-thumb" aria-hidden="true"><span className="sv-ribbon v" /><span className="sv-ribbon h" /><span className="sv-gift">🎁</span></span>
          <span>
            <small>Today's Surprise · part of Plus</small>
            <b>🔒 A new animated video every day</b>
            <span className="sv-meta">Try a free week to unwrap it →</span>
          </span>
        </Link>
      </div>
    );
  }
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
    </div>
  );
}

// Admin dashboard: every Surprise video, today's marked.
export function SurpriseList() {
  const [open, setOpen] = useState(null);
  const today = todaysIndex();
  return (
    <>
      <div className="admin-vids">
        {VIDEOS.map((v, i) => (
          <button type="button" key={v.id} className="admin-vid" onClick={() => { primeAudio(); setOpen(v); }}>
            <span className="n">{i + 1}</span>
            <span><b>{v.title}</b><small>{v.kind}{i === today ? " · today's video" : ` · day ${i + 1} of the month`}</small></span>
          </button>
        ))}
      </div>
      {open && <VideoOverlay video={open} onClose={() => setOpen(null)} />}
    </>
  );
}

// /surprise and /surprise/N (admins only, for testing one video directly).
export default function SurprisePage() {
  const { n } = useParams();
  const idx = n ? Math.min(VIDEOS.length, Math.max(1, Number(n) || 1)) - 1 : todaysIndex();
  const video = VIDEOS[idx];
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="sv-overlay sv-inline" style={{ position: "static", background: "transparent", padding: 0 }}>
        <SurprisePlayer key={video.id} video={video} />
      </div>
      <nav aria-label="All surprise videos" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {VIDEOS.map((v, i) => <Link key={v.id} className="sv-btn" style={{ background: i === idx ? "#f3d58e" : undefined, color: i === idx ? "#1a1030" : "var(--fg)", border: "1px solid var(--line, #ccc)" }} to={`/surprise/${i + 1}`}>{i + 1}. {v.title}</Link>)}
      </nav>
    </div>
  );
}
