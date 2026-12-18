// Movement for the story scenes, worked out in JavaScript from the time since
// the scene opened (src/anim/clock.js), the same way as the Sins videos:
//   - Walk moves what is inside it with a smooth start and stop, and tells
//     the figures inside how far they have walked, so their feet step on the
//     ground instead of gliding (feet stay planted while the body passes).
//   - camels and other animals move their legs from the distance walked.
//   - Throw / Fall use real gravity, so stones arc and land, and stay landed.
// Silhouettes stay silhouettes: feet are drawn in the robe's own colour, and
// figures drawn in light (url(#st-figure)) get no feet at all, only the
// sway and rhythm of walking under a long robe.
import { createContext, useContext } from "react";
import { clamp, frac, lerp, smooth, steps, travel } from "../anim/motion.js";
import { useTime } from "../anim/clock.js";

export const WalkCtx = createContext(null);

// Scenes.jsx keeps "is this a phone-shaped scene" in a module variable while
// it draws. A Walk re-draws on its own each frame, so it puts that value
// back first (from this context), before its figures work out where they are.
export const NarrowCtx = createContext(false);
let onNarrow = () => {};
export const syncNarrow = (f) => { onNarrow = f; };

// How far in from the side a figure walks when a scene only says "st-walk".
export const walkFrom = (x, dir) => ((dir ?? (x > 800 ? -1 : 1)) > 0 ? -300 : 300);

// Back and forth between 0 and rx, for a long time (st-run-lr).
export function paceList(rx, delay = 0, n = 24, rest = 0.6) {
  const go = [];
  let t = delay;
  for (let i = 0; i < n; i++) { go.push([t, i % 2 === 0 ? rx : 0]); t += Math.abs(rx) / 260 + rest; }
  return go;
}

// Moves its children: x0 = start offset (px), go = [[time, offset], ...].
// speed in px/s. fade: fade in at the start (a figure arriving).
export function Walk({ x0 = 0, go, from, delay = 0, speed = 150, run = false, fade = true, back = false, children }) {
  const t = useTime();
  onNarrow(useContext(NarrowCtx));
  const list = go || [[delay, 0]];
  const start = go ? x0 : from ?? 0;
  const vmax = run ? speed * 2.1 : speed;
  const ta = run ? 0.5 : 0.45;
  const mv = travel(start, list, t, vmax, ta);
  const dir0 = Math.sign((list[0]?.[1] ?? 0) - start) || 1;
  const bodyAt = (tt) => { const m = travel(start, list, tt, vmax, ta); return { x: m.x, v: Math.abs(m.v), dir: m.dir || dir0 }; };
  const first = list[0]?.[0] ?? 0;
  const op = fade && from != null ? clamp((t - Math.max(0, first - 0.4)) / 0.5) : 1;
  return (
    <g transform={`translate(${Math.round(mv.x * 10) / 10} 0)`} opacity={op < 1 ? op : undefined}>
      <WalkCtx.Provider value={{ t, mv, bodyAt, run, back, vmax, dir0 }}>{children}</WalkCtx.Provider>
    </g>
  );
}

// For a silhouette of scale s (robe ~300 units tall): where its two feet are
// (local units, relative to the body), how much the body dips and leans.
export function useGait(s) {
  const w = useContext(WalkCtx);
  if (!w) return null;
  const Hp = 300 * s;
  const step = Hp * (w.run ? 0.36 : 0.27);
  const ft = steps(w.bodyAt, w.t, { H: Hp, step, swing: w.run ? 0.17 : 0.3, lift: Hp * (w.run ? 0.1 : 0.045) });
  const md = w.mv.dir || w.dir0;
  const dir = w.back ? -md : md;
  const feet = ft.map((f) => ({ x: ((f.x - w.mv.x) / s) * dir, up: f.up / s, pitch: f.pitch }));
  const spread = Math.abs(feet[0].x - feet[1].x);
  const speed = clamp(Math.abs(w.mv.v) / w.vmax);
  const swingUp = Math.max(feet[0].up, feet[1].up);
  return {
    feet, dir, speed, run: w.run,
    dip: spread * 0.07 - swingUp * 0.12,
    lean: (w.back ? -3 : w.run ? 9 : 3) * speed,
  };
}

// A long robe whose hem follows the feet: hb / hf move the back and front
// corners of the hem (local units).
export function robePath(hb = 0, hf = 0) {
  return `M-20 -226 C-50 -222 -68 -204 -72 -168 C-76 -124 ${-82 + hb * 0.3} -64 ${-98 + hb} 0 Q0 ${8 + Math.abs(hf - hb) * 0.04} ${98 + hf} 0 C${84 + hf * 0.3} -64 78 -124 74 -168 C70 -204 50 -222 20 -226 Z`;
}

// Two feet poking out from under the hem, in the silhouette's own fill.
export function Feet({ g, fill }) {
  return (
    <g>
      {g.feet.map((f, i) => (
        <g key={i} transform={`translate(${Math.round(f.x * 1.15)} ${Math.round(-f.up)}) rotate(${Math.round(f.pitch)})`}>
          <path d="M-16 -2 C-16 -16 4 -18 22 -12 C34 -8 36 2 30 4 L-16 4 Z" fill={fill} />
          <path d="M-16 -2 C-16 -16 4 -18 22 -12 C34 -8 36 2 30 4 L-16 4 Z" fill="#000" opacity={i === 0 ? 0.35 : 0.15} />
        </g>
      ))}
    </g>
  );
}

// Four legs that step with the distance walked (camels, sheep, rams).
// legs: [[x, hipY, length], ...] in local units; pace = the two legs on one
// side move together (camels); otherwise diagonal pairs (trot).
export function useLegs(s, legs, { pace = true, stride = 110 } = {}) {
  const w = useContext(WalkCtx);
  if (!w) return null;
  const dist = Math.abs(w.mv.x - (w.bodyAt(0).x)) / s;
  const speed = clamp(Math.abs(w.mv.v) / w.vmax);
  const D = stride * 0.3;
  const out = legs.map(([lx, hy, L], i) => {
    const off = pace ? (i % 2 ? 0.5 : 0) : (i === 0 || i === 3 ? 0 : 0.5);
    const u = frac(dist / stride + off + (i > 1 ? 0.25 : 0));
    let fx, up = 0;
    if (u < 0.62) fx = D - (u / 0.62) * 2 * D;
    else { const k = (u - 0.62) / 0.38; fx = -D + smooth(k) * 2 * D; up = Math.sin(Math.PI * k) * L * 0.14; }
    // slowing down: the stride shrinks, standing still the legs are straight
    const w8 = Math.min(1, speed * 3);
    fx = lerp(0, fx, w8); up *= w8;
    const ang = (Math.asin(clamp(fx / L, -0.9, 0.9)) * 180) / Math.PI;
    return { x: lx, y: hy, L, ang: -ang, up };
  });
  return { legs: out, bob: Math.sin((dist / stride) * Math.PI * 4) * 2.5 * speed, dir: w.mv.dir || w.dir0, moved: true };
}

// Something thrown from (0,0) to (tx, ty) on a real arc with gravity, once,
// after delay; it stays where it lands (a small bounce first).
export function Throw({ tx, ty, delay = 0, T = 1, peak = 140, spin = 0, drop, ox = 0, oy = 0, children }) {
  const t = useTime();
  const k = clamp((t - delay) / T);
  // the gravity and launch speed that rise `peak` px and land ty px lower
  const q = (Math.sqrt(2 * peak) + Math.sqrt(Math.max(0, 2 * peak + 2 * ty))) / T;
  const g = q * q, vy = -Math.sqrt(2 * g * peak);
  const tau = k * T;
  let x = tx * k, y = vy * tau + 0.5 * g * tau * tau;
  const b = t - delay - T;
  if (b > 0 && drop != null) { // it hit something in the air: it drops to the ground
    const vx = tx / T * 0.15;
    const yy = ty + 0.5 * 2600 * b * b;
    x = tx - vx * Math.min(b, Math.sqrt((2 * Math.max(1, drop - ty)) / 2600));
    y = Math.min(drop, yy);
  } else if (b > 0) { y = ty - (b < 0.36 ? Math.sin((b / 0.36) * Math.PI) * 12 : 0); x = tx; }
  const show = t >= delay;
  return <g transform={`translate(${Math.round(x)} ${Math.round(y)}) rotate(${Math.round(spin * k * 360)} ${ox} ${oy})`} opacity={show ? 1 : 0}>{children}</g>;
}

// Falls straight down under gravity from rest, once, then lies still.
export function Fall({ dy = 400, delay = 0, children }) {
  const t = useTime();
  const T = Math.sqrt((2 * dy) / 2600);
  const u = Math.max(0, t - delay);
  const y = u < T ? 0.5 * 2600 * u * u : dy;
  return <g transform={`translate(0 ${Math.round(y)})`}>{children}</g>;
}
