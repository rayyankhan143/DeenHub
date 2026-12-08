// Shared parts for the story games: a start screen with "how to play", a
// score bar, star ratings, a saved best score per game, and a small canvas
// engine for the action games. The games are meant for teens: they get
// faster, punish mistakes and reward streaks.
import { useCallback, useEffect, useRef, useState } from "react";

export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* ---------- best score, kept on this device ---------- */
const KEY = "deenhub_game_best";
function readBest() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } }
export function useBest(id, lowerIsBetter = false) {
  const [best, setBest] = useState(() => readBest()[id] ?? null);
  const submit = useCallback((score) => {
    const all = readBest();
    const old = all[id];
    const better = old == null || (lowerIsBetter ? score < old : score > old);
    if (better) { all[id] = score; try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* ignore */ } setBest(score); }
    return better && old != null;
  }, [id, lowerIsBetter]);
  return [best, submit];
}

// Stars from a score and three thresholds (or, lower is better, from a time).
export function starsFor(score, [a, b, c], lowerIsBetter = false) {
  if (lowerIsBetter) return score <= c ? 3 : score <= b ? 2 : score <= a ? 1 : 0;
  return score >= c ? 3 : score >= b ? 2 : score >= a ? 1 : 0;
}

export function Stars({ n }) {
  return <span className="gk-stars" aria-label={`${n} of 3 stars`}>{[0, 1, 2].map((i) => <i key={i} className={i < n ? "on" : ""} style={{ animationDelay: `${0.25 + i * 0.25}s` }}>★</i>)}</span>;
}

/* ---------- start and end screens ---------- */
export function Intro({ title, sub, how = [], onStart, best, unit = "", children }) {
  return (
    <div className="gk-intro">
      <p className="gm-title">{title}</p>
      {sub && <p className="gm-sub">{sub}</p>}
      {how.length > 0 && <ul className="gk-how">{how.map((h) => <li key={h}>{h}</li>)}</ul>}
      {children}
      <div className="gk-start-row">
        <button type="button" className="btn btn-gold gk-go" onClick={onStart}>▶ Start</button>
        {best != null && <span className="gk-best">Your best: <b>{best}{unit}</b></span>}
      </div>
    </div>
  );
}

export function Over({ title, line, score, unit = "", stars, best, newBest, onRetry, onDone, children }) {
  return (
    <div className="gk-over">
      <Stars n={stars} />
      <p className="gm-big">{title}</p>
      {line && <p className="gm-sub">{line}</p>}
      <p className="gk-score">{score}{unit}{newBest && <span className="gk-new">New best!</span>}</p>
      {best != null && !newBest && <p className="gk-best">Your best: <b>{best}{unit}</b></p>}
      {children}
      <div className="gm-row">
        <button type="button" className="btn btn-ghost gk-ghost" onClick={onRetry}>↻ Try again</button>
        <button type="button" className="btn btn-gold" onClick={onDone}>Continue →</button>
      </div>
    </div>
  );
}

export function Hud({ items }) {
  return <div className="gk-hud">{items.filter(Boolean).map(([k, v, cls]) => <span key={k} className={cls || ""}><small>{k}</small><b>{v}</b></span>)}</div>;
}

/* ---------- a countdown for turn-based games ---------- */
export function useCountdown(seconds, running, onEnd) {
  const [left, setLeftState] = useState(seconds);
  const leftRef = useRef(seconds);
  const end = useRef(onEnd); end.current = onEnd;
  // set(n) or set((l) => n): also works while the clock runs (e.g. a penalty)
  const setLeft = useCallback((v) => { leftRef.current = typeof v === "function" ? v(leftRef.current) : v; setLeftState(leftRef.current); }, []);
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const id = setInterval(() => {
      const t = performance.now();
      leftRef.current = Math.max(0, leftRef.current - (t - last) / 1000); last = t;
      setLeftState(leftRef.current);
      if (leftRef.current <= 0) { clearInterval(id); end.current?.(); }
    }, 100);
    return () => clearInterval(id);
  }, [running]);
  return [left, setLeft];
}

/* ---------- canvas engine for the action games ---------- */
// step(dt, ctx, w, h, input) is called every frame while running. The canvas
// is sized to its box (sharp on retina). Input: pointer x/y (0..1), down,
// and keys held.
export function useCanvasGame({ running, step, aspect = 16 / 10 }) {
  const canvas = useRef(null);
  const input = useRef({ x: 0.5, y: 0.5, down: false, keys: new Set(), moved: false });
  const stepRef = useRef(step); stepRef.current = step;
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let raf = 0, last = performance.now(), w = 0, h = 0;
    const size = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.width / aspect;
      c.style.height = `${h}px`;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(c);
    const frame = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      stepRef.current(running ? dt : 0, ctx, w, h, input.current);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [running, aspect]);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const pos = (e) => { const r = c.getBoundingClientRect(); input.current.x = (e.clientX - r.left) / r.width; input.current.y = (e.clientY - r.top) / r.height; input.current.moved = true; };
    const down = (e) => { pos(e); input.current.down = true; c.setPointerCapture?.(e.pointerId); };
    const up = () => { input.current.down = false; };
    const kd = (e) => { if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "a", "d", "w", "s"].includes(e.key)) { e.preventDefault(); e.stopPropagation(); } input.current.keys.add(e.key); };
    const ku = (e) => input.current.keys.delete(e.key);
    c.addEventListener("pointermove", pos); c.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    window.addEventListener("keydown", kd, true); window.addEventListener("keyup", ku, true);
    return () => {
      c.removeEventListener("pointermove", pos); c.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
      window.removeEventListener("keydown", kd, true); window.removeEventListener("keyup", ku, true);
    };
  }, []);
  return { canvas, input };
}

// Little bursts of light and floating "+10" texts, drawn on a canvas.
export function makeFx() {
  const parts = [], texts = [];
  return {
    burst(x, y, color, n = 14, speed = 160) {
      for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = speed * (0.4 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.7 + Math.random() * 0.4, t: 0, color, r: 2 + Math.random() * 3 }); }
    },
    text(x, y, s, color = "#f3d58e", size = 18) { texts.push({ x, y, s, color, size, t: 0 }); },
    draw(ctx, dt) {
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 220 * dt;
        if (p.t > p.life) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = 1 - p.t / p.life; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
      for (let i = texts.length - 1; i >= 0; i--) {
        const t = texts[i]; t.t += dt;
        if (t.t > 0.9) { texts.splice(i, 1); continue; }
        ctx.globalAlpha = 1 - t.t / 0.9; ctx.fillStyle = t.color; ctx.font = `800 ${t.size}px "Plus Jakarta Sans", system-ui, sans-serif`; ctx.textAlign = "center";
        ctx.fillText(t.s, t.x, t.y - t.t * 50);
      }
      ctx.globalAlpha = 1;
    },
    clear() { parts.length = 0; texts.length = 0; },
  };
}
