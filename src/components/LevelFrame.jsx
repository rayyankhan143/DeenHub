// How levels look: frames around avatars, titles under names, the level bar,
// and the popup when someone reaches a new level.
// Use <LevelFrame xp={..} cosmetics={..}><Avatar/></LevelFrame> anywhere a person is shown.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BACKGROUNDS, COLORS, FRAMES, LEVELS, bestFrame, levelOf, unlocksOf } from "../state/levels.js";
import "./levels.css";

// Which frame to draw: the one they picked if they still have it, else their best.
export function frameFor(xp, cosmetics) {
  const owned = unlocksOf(xp).frames;
  const pick = cosmetics?.frame;
  return pick && owned.includes(pick) ? pick : bestFrame(xp);
}

export function LevelFrame({ xp = 0, cosmetics, children, size }) {
  const frame = frameFor(xp, cosmetics);
  const color = cosmetics?.color && COLORS[cosmetics.color];
  const { level } = levelOf(xp);
  return (
    <span className={"lf lf-" + frame} style={{ ...(color ? { "--lf-color": color } : {}), ...(size ? { "--lf-size": size + "px" } : {}) }}
      title={level ? `Level ${level} · ${FRAMES[frame]} frame` : undefined}>
      {children}
    </span>
  );
}

// Small line under a name: chosen title, else the level name.
export function LevelTitle({ xp = 0, cosmetics, className = "" }) {
  const lv = levelOf(xp);
  if (!lv.level) return null;
  const t = unlocksOf(xp).titles && cosmetics?.title ? cosmetics.title : lv.name;
  return <span className={"lt " + className}>{lv.icon} {t}</span>;
}

// Arabic calligraphy name (level 3,000), if they set one.
export function ArabicName({ xp = 0, cosmetics }) {
  if (!unlocksOf(xp).arabic || !cosmetics?.arabic_name) return null;
  return <span className="arabic lf-arabic" lang="ar">{cosmetics.arabic_name}</span>;
}

// Animated profile background (level 1,700) as a class name.
export const backgroundClass = (xp, cosmetics) =>
  unlocksOf(xp).backgrounds && BACKGROUNDS[cosmetics?.background] ? "lbg lbg-" + cosmetics.background : "";

// Someone else's level look, for profiles: { xp, level, cosmetics } or null if hidden.
const cache = new Map();
export function useLevelOf(userId) {
  const [d, setD] = useState(() => cache.get(userId) || null);
  useEffect(() => {
    if (!userId) return;
    let alive = true;
    fetch(`/api/rewards/of?id=${userId}`, { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((x) => { if (x && alive) { cache.set(userId, x); setD(x); } })
      .catch(() => {});
    return () => { alive = false; };
  }, [userId]);
  return d;
}

// Level and bar, for the account menu and sidebar.
export function LevelBar({ xp = 0, compact }) {
  const lv = levelOf(xp);
  const pct = lv.max ? 100 : Math.round((lv.into / lv.need) * 100);
  return (
    <Link to="/rewards" className={"lvl" + (compact ? " lvl-compact" : "")} title={lv.max ? "Top level reached" : `${lv.toNext.toLocaleString("en")} XP to ${lv.next.name}`}>
      <div className="lvl-top">
        <span className="lvl-badge">{lv.icon} {lv.level ? `Lv ${lv.level} · ${lv.name}` : "Newcomer"}</span>
        <span className="small muted">{(xp || 0).toLocaleString("en")} XP</span>
      </div>
      <div className="lvl-bar"><span style={{ width: `${pct}%` }} /></div>
      {!compact && <small className="muted">{lv.max ? "Legend: the top level, MashaAllah" : `${lv.toNext.toLocaleString("en")} XP to unlock: ${lv.next.reward.toLowerCase()}`}</small>}
    </Link>
  );
}

// "Level up!" popup. Remembers the last level it showed per account, so it
// appears once per new level and not on the first visit.
export function LevelUpPopup({ xp, userId }) {
  const [show, setShow] = useState(null);
  useEffect(() => {
    if (!userId || xp == null) return;
    const key = `deenhub_level_seen_${userId}`;
    const { level } = levelOf(xp);
    const seen = localStorage.getItem(key);
    if (seen == null) { localStorage.setItem(key, String(level)); return; }
    if (level > Number(seen)) {
      localStorage.setItem(key, String(level));
      setShow(LEVELS[level - 1]);
    }
  }, [xp, userId]);
  if (!show) return null;
  return (
    <div className="lu-back" role="dialog" aria-modal="true" aria-label="New level" onClick={() => setShow(null)}>
      <div className="lu-card" onClick={(e) => e.stopPropagation()}>
        <div className="lu-burst" aria-hidden="true">{show.icon}</div>
        <p className="lu-kicker">Level {LEVELS.indexOf(show) + 1} reached</p>
        <h2>{show.name}</h2>
        <p>You unlocked: <strong>{show.reward}</strong></p>
        <p className="muted small">{show.xp.toLocaleString("en")} XP, MashaAllah. Keep going for the sake of Allah, the rewards here are just a bonus.</p>
        <div className="lu-actions">
          <Link to="/rewards" className="btn btn-primary" onClick={() => setShow(null)}>See my rewards</Link>
          <button type="button" className="btn btn-light" onClick={() => setShow(null)}>Close</button>
        </div>
      </div>
    </div>
  );
}
