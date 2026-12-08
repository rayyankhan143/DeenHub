import { useEffect, useState } from "react";
import { api } from "./api.js";
import { LEVEL_EMOJIS } from "../state/levels.js";

// No-cost prizes for the top 15% of a competition. They last one season.
// The kinds come from PRIZE_TYPES in worker/competitions.js; their look is here.
export const PERK_LOOK = {
  gold_frame: { icon: "👑", label: "Gold frame" },
  chat_emoji: { icon: "✨", label: "Exclusive chat emojis" },
  hall_of_fame: { icon: "🏛️", label: "Wall of Fame" },
};

// Exclusive animated emojis. Sent as :dh-name: and only holders can send them.
export const EXCLUSIVE_EMOJIS = [
  { code: "dh-crescent", char: "🌙", anim: "sway" },
  { code: "dh-star", char: "🌟", anim: "spin" },
  { code: "dh-kaaba", char: "🕋", anim: "glow" },
  { code: "dh-mosque", char: "🕌", anim: "glow" },
  { code: "dh-quran", char: "📖", anim: "bounce" },
  { code: "dh-trophy", char: "🏆", anim: "bounce" },
  { code: "dh-fire", char: "🔥", anim: "pulse" },
  { code: "dh-heart", char: "💚", anim: "pulse" },
];
const BY_CODE = Object.fromEntries([...EXCLUSIVE_EMOJIS, ...LEVEL_EMOJIS.lv, ...LEVEL_EMOJIS.lg].map((e) => [e.code, e]));

let cache = null;
export function refreshPerks() { cache = null; }

// { [userId]: [{ kind, detail, expires_at }] }
export function usePerks() {
  const [map, setMap] = useState({});
  useEffect(() => {
    let alive = true;
    cache = cache || api("/api/perks").catch(() => ({ perks: [] }));
    cache.then((d) => {
      if (!alive) return;
      const m = {};
      for (const p of d.perks || []) (m[p.user_id] = m[p.user_id] || []).push(p);
      setMap(m);
    });
    return () => { alive = false; };
  }, []);
  return map;
}

export const hasPerk = (map, userId, kind) => !!map[userId]?.some((p) => p.kind === kind);

// A name with a gold frame if that person holds one.
export function PerkName({ map, userId, children }) {
  const gold = map[userId]?.find((p) => p.kind === "gold_frame");
  if (!gold) return children;
  return <span className="gold-name" title={gold.detail}>{children}<span className="gold-crown" aria-label="Gold frame">👑</span></span>;
}

// Chat text with :dh-...: codes turned into animated emojis.
export function ChatText({ text }) {
  const parts = String(text).split(/(:(?:dh|lv|lg)-[a-z]+:)/g);
  return parts.map((p, i) => {
    const e = BY_CODE[p.slice(1, -1)];
    return e ? <span key={i} className={"dh-emoji " + e.anim} role="img" aria-label={e.code}>{e.char}</span> : p;
  });
}

// Wall of Fame: the top 1% of every competition, kept for life.
export function HallOfFame() {
  const [list, setList] = useState(null);
  useEffect(() => {
    cache = cache || api("/api/perks").catch(() => ({ perks: [] }));
    cache.then((d) => setList((d.perks || []).filter((p) => p.kind === "hall_of_fame")));
  }, []);
  if (!list || list.length === 0) return null;
  return (
    <div className="card hof anim-up">
      <h2>🏛️ Wall of Fame</h2>
      <p className="muted small">The top 1% of a competition. A place here is for life.</p>
      <div className="hof-wall">
        {list.map((p, i) => (
          <div key={i} className="hof-plaque" style={{ "--d": `${i * 60}ms` }}>
            <strong>{p.name}</strong>
            <span className="small">{p.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
