// The maths behind the Sins videos. Every frame is worked out from the time
// into the shot (t, in seconds), so walking, throwing, falling and the camera
// all stay in step with each other, and pause/replay simply stop the clock.
//
// Walking: the body moves with a smooth start and stop, and the legs are
// placed by inverse kinematics on feet that stay planted on the floor while
// the body passes over them (no gliding, no walking on the spot).

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
export const ease = (k) => { k = clamp(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
export const easeOut = (k) => 1 - Math.pow(1 - clamp(k), 3);
export const easeIn = (k) => Math.pow(clamp(k), 2.2);
export const backOut = (k) => { k = clamp(k); const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
export const span = (t, t0, d) => clamp((t - t0) / d);
export const frac = (v) => v - Math.floor(v);
export const rad = (d) => (d * Math.PI) / 180;
export const num = (n) => Math.round(n * 10) / 10;

// A move from x0 through the targets in go ([[start, x], ...]): each leg
// starts at its time (or when the last one ends), speeds up, cruises at vmax
// and slows to a stop. Returns where the body is, how far it has walked in
// total (drives the step cycle), its speed and the way it faces.
export function travel(x0, go = [], t, vmax, ta = 0.42) {
  let x = x0, dist = 0, end = -1e9, dir = 0, v = 0, face = null;
  const a = vmax / ta;
  for (const seg of go) {
    const [ts, xt, after] = seg;
    const start = Math.max(ts, end);
    const D = Math.abs(xt - x), sg = Math.sign(xt - x) || 1;
    if (D < 1) continue;
    let vp = vmax, t1 = ta, T;
    if (D < vmax * ta) { vp = Math.sqrt(D * a); t1 = vp / a; T = 2 * t1; } else T = D / vmax + ta;
    if (t < start) break;
    dir = sg;
    if (t >= start + T) { x = xt; dist += D; end = start + T; face = after ?? null; continue; }
    const tau = t - start;
    let s;
    if (tau < t1) { s = 0.5 * a * tau * tau; v = a * tau; }
    else if (tau < T - t1) { s = 0.5 * a * t1 * t1 + vp * (tau - t1); v = vp; }
    else { const r = T - tau; s = D - 0.5 * a * r * r; v = a * r; }
    face = null;
    return { x: x + sg * s, dist: dist + s, v, dir, face, moving: true };
  }
  return { x, dist, v: 0, dir, face, moving: false };
}

// The legs of a move with their start and end times and direction.
export function plan(x0, go = [], vmax, ta = 0.42) {
  let x = x0, end = -1e9;
  const a = vmax / ta, out = [];
  for (const [ts, xt, after] of go) {
    const D = Math.abs(xt - x);
    if (D < 1) continue;
    const T = D < vmax * ta ? 2 * Math.sqrt(D / a) : D / vmax + ta;
    const start = Math.max(ts, end);
    end = start + T;
    out.push({ start, end, dir: Math.sign(xt - x), after, x: xt });
    x = xt;
  }
  return out;
}

// When each leg of a move ends (for timing things after someone arrives).
export function arrival(x0, go = [], vmax, ta = 0.42) {
  let x = x0, end = -1e9;
  const a = vmax / ta;
  for (const [ts, xt] of go) {
    const D = Math.abs(xt - x);
    if (D < 1) continue;
    const T = D < vmax * ta ? 2 * Math.sqrt(D / a) : D / vmax + ta;
    end = Math.max(ts, end) + T; x = xt;
  }
  return end;
}

// Where the two feet are, relative to the hip, for a walk of dist pixels.
// Leg A (the far one) and leg B are half a cycle apart. w fades the stride
// in and out with the speed, so standing still has the feet together.
export function gait(dist, w, step, lift) {
  const S = 2 * step;
  const leg = (p) => {
    const u = frac(p);
    if (u < 0.5) return { rel: (S / 4 - u * S) * w, up: 0, pitch: 0 };
    const k = (u - 0.5) / 0.5;
    return { rel: (-S / 4 + smooth(k) * (S / 2)) * w, up: Math.sin(Math.PI * k) * lift * w, pitch: -Math.sin(Math.PI * k) * 14 * w };
  };
  const p = dist / S;
  return { a: leg(p), b: leg(p + 0.5), phase: p };
}

// Feet that really step: each foot stays exactly where it was put down
// until the body has moved half a step past it, then swings to a spot half a
// step ahead of where the body will be when it lands. When the body stops,
// a last small step brings the feet together. Worked out by stepping through
// the shot from the start, so every frame agrees with the one before.
// bodyAt(t) -> { x, v, dir }. Returns [far foot, near foot] as world x,
// lift and toe pitch.
export function steps(bodyAt, t, { H, step, swing, lift, kid }) {
  const dt = 1 / 60, off = 0.02 * H;
  const b0 = bodyAt(0);
  const feet = [{ x: b0.x - off * b0.dir, sw: null, land: -1 }, { x: b0.x + off * b0.dir, sw: null, land: -1 }];
  let last = -1;
  const n = Math.max(0, Math.ceil(t / dt));
  for (let i = 0; i <= n; i++) {
    const tau = Math.min(t, i * dt);
    const b = bodyAt(tau);
    for (const f of feet) if (f.sw && tau >= f.sw.t1) { f.x = f.sw.to; f.sw = null; f.land = tau; last = tau; }
    if (!feet[0].sw && !feet[1].sw && tau - last > (b.v > 5 ? 0.04 : 0.12)) {
      const rest = (j, x, d) => x + d * (j ? off : -off);
      let pick = -1, best = 0;
      const behinds = feet.map((f, j) => (rest(j, b.x, b.dir) - f.x) * b.dir);
      const avg = (behinds[0] + behinds[1]) / 2;
      feet.forEach((f, j) => {
        const r = rest(j, b.x, b.dir);
        const behind = behinds[j];
        if (b.v > 5 ? (behind > step / 2 || (avg > step * 0.12 && behind >= behinds[1 - j])) && behind > best : Math.abs(r - f.x) > 0.035 * H && Math.abs(r - f.x) > best) { pick = j; best = b.v > 5 ? behind : Math.abs(r - f.x); }
      });
      if (pick >= 0) {
        const fu = bodyAt(tau + swing);
        let to = rest(pick, fu.x, fu.dir) + (fu.v > 5 ? fu.dir * step / 2 : 0);
        const f = feet[pick];
        if (Math.abs(to - f.x) > step * 3) to = f.x + Math.sign(to - f.x) * step * 3;
        f.sw = { from: f.x, to, t0: tau, t1: tau + swing * (Math.abs(to - f.x) < step * 0.4 ? 0.7 : 1) };
      }
    }
    if (tau >= t) break;
  }
  return feet.map((f) => {
    if (!f.sw) return { x: f.x, up: 0, pitch: 0 };
    const k = clamp((t - f.sw.t0) / (f.sw.t1 - f.sw.t0));
    const h = Math.min(1, Math.abs(f.sw.to - f.sw.from) / (step * 0.6));
    return { x: lerp(f.sw.from, f.sw.to, smooth(k)), up: Math.sin(Math.PI * k) * lift * h, pitch: -Math.sin(Math.PI * k) * 16 * h };
  });
}

// Two-bone inverse kinematics: the knee (or elbow) between a hip and a foot,
// bending towards +x when fwd = 1. Returns [kneeX, kneeY, footX, footY].
export function ik(hx, hy, fx, fy, L1, L2, fwd = 1, axis = "x") {
  const dx = fx - hx, dy = fy - hy;
  const d = Math.hypot(dx, dy) || 1e-6;
  const dd = clamp(d, Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  const ux = dx / d, uy = dy / d;
  const a = (L1 * L1 - L2 * L2 + dd * dd) / (2 * dd);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const px = hx + ux * a, py = hy + uy * a;
  let kx = px - uy * h, ky = py + ux * h;
  const k2x = px + uy * h, k2y = py - ux * h;
  if (axis === "x" ? (k2x - kx) * fwd > 0 : (k2y - ky) * fwd > 0) { kx = k2x; ky = k2y; }
  return [kx, ky, hx + ux * dd, hy + uy * dd];
}

// Something thrown: it flies between the points [[t, x, y], ...] on real
// parabolas (one gravity for the whole film), so bounces look right.
export const G = 2600;
export function arcs(points, t, g = G) {
  if (!points.length) return { x: 0, y: 0, vx: 0 };
  if (t <= points[0][0]) return { x: points[0][1], y: points[0][2], vx: 0, i: -1 };
  for (let i = 0; i < points.length - 1; i++) {
    const [t0, x0, y0] = points[i], [t1, x1, y1] = points[i + 1];
    if (t < t1) {
      const T = t1 - t0, tau = t - t0;
      if (points[i + 1][3] === "roll") return { x: lerp(x0, x1, easeOut(tau / T)), y: lerp(y0, y1, tau / T), vx: (x1 - x0) / T, i };
      const vy0 = (y1 - y0 - 0.5 * g * T * T) / T;
      return { x: lerp(x0, x1, tau / T), y: y0 + vy0 * tau + 0.5 * g * tau * tau, vx: (x1 - x0) / T, i };
    }
  }
  const l = points[points.length - 1];
  return { x: l[1], y: l[2], vx: 0, i: points.length - 1 };
}

// A value that changes at times: [[t, value], ...] with eased blends of d s.
export function timeline(list, t, d = 0.5) {
  let prev = list[0][1], cur = list[0][1], since = 1e9;
  for (let i = 1; i < list.length; i++) {
    if (t >= list[i][0]) { prev = cur; cur = list[i][1]; since = t - list[i][0]; }
  }
  return { prev, cur, k: since >= d ? 1 : ease(since / d) };
}

// Keyframes [[t, x, y, rot?], ...] eased between.
export function keys(list, t) {
  if (t <= list[0][0]) return list[0].slice(1);
  for (let i = 0; i < list.length - 1; i++) {
    const a = list[i], b = list[i + 1];
    if (t < b[0]) { const k = ease((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => lerp(v, b[j + 1] ?? v, k)); }
  }
  return list[list.length - 1].slice(1);
}

// A tiny fixed noise, so idle movement differs from person to person.
export const wobble = (t, seed, f = 0.3) => Math.sin(t * f * 6.283 + seed * 1.7) * 0.6 + Math.sin(t * f * 2.7 * 6.283 + seed * 3.1) * 0.4;
