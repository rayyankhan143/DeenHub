// Moving pieces for the Surprise videos, drawn in JavaScript from the time
// into the shot (the player's clock stops on pause), with the same engine as
// the Sins videos: people step on planted feet (src/sins/People.jsx), things
// fall and roll with gravity, animals move their legs with the ground they
// cover. Rules kept: people of the stories have a soft light where the face
// would be; prophets and companions are never drawn as people, only as a
// gentle light (Soul); the Prophet ﷺ only as Presence (Kit.jsx).
import { Figure, solve } from "../sins/People.jsx";
import { camera } from "../sins/Scenes.jsx";
import { clamp, ease, easeIn, easeOut, frac, lerp, num, smooth, span, travel } from "../anim/motion.js";

export { camera };

// Work out a cast at time t. Each entry: { k: look, x, y: floor, s, go, ... }
// (the same fields as the Sins cast, see People.jsx solve).
export const cast = (list, t) => list.map((c) => solve({ s: 0.62, ...c }, t, { floor: c.y ?? 820 }));
// Draw them back to front.
export const Folk = ({ list }) => <>{[...list].sort((a, b) => a.ctxFloor - b.ctxFloor).map((a, i) => <Figure key={i} s={a} />)}</>;

// A prophet or a companion: never a person, only a soft upright light.
// lie: lying down (Yunus on the shore). Breathes slowly with t.
export function Soul({ x, y, s = 1, t = 0, o = 1, lie = false, warm = false }) {
  const b = 0.92 + Math.sin(t * 1.3) * 0.08;
  const c = warm ? "#ffe9c0" : "#fff6dc";
  return (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${s})${lie ? " rotate(-84)" : ""}`} opacity={o}>
      <ellipse cx="0" cy="-130" rx={90 * b} ry={170 * b} fill="url(#sv-glow)" opacity=".85" />
      <ellipse cx="0" cy="-122" rx="24" ry="104" fill={c} opacity={0.5 * b} filter="url(#sv-soft)" />
      <ellipse cx="0" cy="-200" rx="18" ry="20" fill={c} opacity={0.7 * b} filter="url(#sv-soft)" />
      {!lie && <ellipse cx="0" cy="2" rx="56" ry="7" fill={c} opacity=".22" />}
    </g>
  );
}

// Legs that step with the distance covered: returns each leg's angle (deg).
// u = how far along (px), stride px, legs = phases (0..1) for each leg.
export function legAngles(dist, stride, phases, speed = 1, reach = 22) {
  return phases.map((ph) => {
    const u = frac(dist / stride + ph);
    // stance (foot on the ground, sweeping back at body speed), then a quick swing forward
    const a = u < 0.62 ? lerp(reach, -reach, u / 0.62) : lerp(-reach, reach, smooth((u - 0.62) / 0.38));
    return a * clamp(speed * 2.5);
  });
}

// A camel that walks: x0 -> go, legs pace (both legs on one side together).
export function Camel({ x, y, s = 1, t = 0, go, flip = false, color = "#6b4a2b", speed = 120 }) {
  const mv = go ? travel(x, go, t, speed) : { x, dist: 0, v: 0, dir: flip ? -1 : 1 };
  const sp = clamp(Math.abs(mv.v) / speed);
  const dir = mv.dir ? mv.dir : flip ? -1 : 1;
  const a = legAngles(mv.dist / s, 150, [0, 0.5, 0, 0.5], sp, 20);
  const bob = Math.sin((mv.dist / s / 150) * Math.PI * 4) * 3 * sp;
  const leg = (lx, ang, back) => <path key={lx} transform={`rotate(${num(ang)} ${lx} -56)`} d={`M${lx - 5} -58 L${lx + 5} -58 L${lx + 4} 0 L${lx - 6} 0 Z`} fill={color} opacity={back ? 0.72 : 1} />;
  return (
    <g transform={`translate(${num(mv.x)} ${y}) scale(${dir * s} ${s})`}>
      <ellipse cx="0" cy="2" rx="90" ry="8" fill="#000" opacity=".25" />
      {leg(-46, a[1], true)}{leg(28, a[3], true)}
      <g transform={`translate(0 ${num(bob)})`}>
        <path d="M-90 -70 C-94 -100 -70 -120 -46 -112 C-30 -150 10 -150 20 -112 C30 -120 50 -116 58 -100 L70 -130 C74 -150 96 -156 104 -140 L112 -128 C114 -120 104 -118 98 -122 L84 -80 C80 -66 70 -60 60 -60 L56 -56 L-76 -56 C-84 -60 -90 -64 -90 -70 Z" fill={color} />
        <path d="M-90 -70 C-94 -100 -70 -120 -46 -112 C-30 -150 10 -150 20 -112 C30 -120 50 -116 58 -100 L70 -130 C74 -150 96 -156 104 -140 L112 -128 C114 -120 104 -118 98 -122 L84 -80 C80 -66 70 -60 60 -60 L56 -56 L-76 -56 C-84 -60 -90 -64 -90 -70 Z" fill="url(#sv-shade-v)" />
      </g>
      {leg(-64, a[0])}{leg(48, a[2])}
    </g>
  );
}

// A sheep: trots (diagonal legs together) when it moves, grazes when still.
export function Sheep({ x, y, s = 1, t = 0, go, color = "#e8e0cf", speed = 120, seed = 0 }) {
  const mv = go ? travel(x, go, t, speed) : { x, dist: 0, v: 0, dir: 1 };
  const sp = clamp(Math.abs(mv.v) / speed);
  const a = legAngles(mv.dist / s, 70, [0, 0.5, 0.5, 0], sp, 24);
  const graze = sp < 0.1 ? Math.max(0, Math.sin(t * 0.9 + seed * 2.1)) : 0;
  const dir = mv.dir || 1;
  const leg = (lx, ang) => <path key={lx} transform={`rotate(${num(ang)} ${lx} -22)`} d={`M${lx} -22 L${lx} 0`} stroke="#3a2c20" strokeWidth="6" strokeLinecap="round" />;
  return (
    <g transform={`translate(${num(mv.x)} ${y}) scale(${dir * s} ${s})`}>
      <ellipse cx="0" cy="2" rx="40" ry="6" fill="#000" opacity=".2" />
      {leg(-28, a[0])}{leg(-20, a[1])}{leg(20, a[2])}{leg(28, a[3])}
      <ellipse cx="0" cy="-34" rx="42" ry="26" fill={color} />
      <ellipse cx="0" cy="-34" rx="42" ry="26" fill="url(#sv-shade-v)" />
      <g transform={`rotate(${num(graze * 38)} 34 -40)`}><ellipse cx="44" cy="-44" rx="14" ry="11" fill="#3a2c20" /></g>
    </g>
  );
}

// A horse pulling a chariot: legs gallop, the wheel turns with the distance.
export function Chariot({ x, y, s = 1, t = 0, go, speed = 260 }) {
  const mv = go ? travel(x, go, t, speed, 0.8) : { x, dist: 0, v: 0 };
  const sp = clamp(Math.abs(mv.v) / speed);
  const d = mv.dist / s;
  const a = legAngles(d, 120, [0, 0.1, 0.5, 0.6], sp, 30);
  const bob = Math.abs(Math.sin((d / 120) * Math.PI)) * -6 * sp;
  const spin = (d / 26) * (180 / Math.PI);
  const leg = (lx, ang) => <path key={lx} transform={`rotate(${num(ang)} ${lx} -52)`} d={`M${lx - 4} -54 L${lx + 4} -54 L${lx + 3} 0 L${lx - 5} 0 Z`} />;
  return (
    <g transform={`translate(${num(mv.x)} ${y}) scale(${s})`} fill="#1a0e08">
      {leg(30, a[0])}{leg(40, a[1])}
      <g transform={`translate(0 ${num(bob)})`}>
        <path d="M20 -70 C30 -96 70 -100 100 -92 L128 -128 C134 -138 150 -136 152 -124 L150 -100 C150 -90 140 -86 132 -88 L124 -76 C118 -62 108 -58 96 -58 L90 -52 L36 -52 L22 -56 C16 -58 16 -64 20 -70 Z" />
      </g>
      {leg(82, a[2])}{leg(92, a[3])}
      <path d="M-70 -60 L10 -60 L10 -54 L-70 -54 Z" />
      <path d="M-80 -110 L-20 -110 L-14 -40 L-80 -40 Z" />
      <circle cx="-56" cy="-112" r="12" />
      <g transform={`rotate(${num(spin)} -46 -24)`}>
        <circle cx="-46" cy="-24" r="26" fill="none" stroke="#1a0e08" strokeWidth="7" />
        <path d="M-46 -50 L-46 2 M-72 -24 L-20 -24" stroke="#1a0e08" strokeWidth="4" />
      </g>
    </g>
  );
}

// A boulder rolling along a path [[t, x, y], ...]: it turns by the distance
// it rolls (no skidding), and settles with a small rock back at the end.
export function Boulder({ path, t, r = 190, color = "#5a4e46" }) {
  let x = path[0][1], y = path[0][2], dist = 0, settle = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const [t0, x0, y0] = path[i], [t1, x1, y1] = path[i + 1];
    const seg = Math.hypot(x1 - x0, y1 - y0) * Math.sign(x1 - x0 || 1);
    if (t >= t1) { x = x1; y = y1; dist += seg; continue; }
    if (t > t0) { const k = path[i + 1][3] === "out" ? easeOut((t - t0) / (t1 - t0)) : easeIn((t - t0) / (t1 - t0)); x = lerp(x0, x1, k); y = lerp(y0, y1, k); dist += seg * k; }
    break;
  }
  const end = path[path.length - 1][0];
  if (t > end) settle = Math.sin((t - end) * 9) * Math.exp(-(t - end) * 4) * 4;
  const rot = (dist / r) * (180 / Math.PI) + settle;
  return (
    <g transform={`translate(${num(x)} ${num(y)})`}>
      <ellipse cx="0" cy={r - 4} rx={r * 0.9} ry="16" fill="#000" opacity=".35" />
      <g transform={`rotate(${num(rot)})`}>
        <circle r={r} fill={color} />
        <path d={`M${-r * 0.47} ${-r * 0.32} L${-r * 0.21} ${-r * 0.1} M${r * 0.21} ${r * 0.32} L${r * 0.47} ${r * 0.1} M${-r * 0.1} ${r * 0.47} L${r * 0.1} ${r * 0.63}`} stroke="#2a221e" strokeWidth="8" />
      </g>
      <circle r={r} fill="url(#sv-shade)" />
    </g>
  );
}

// Dust kicked up at time t0 at (x, y): grains fly out and fall back.
export function Dust({ t, t0, x, y, n = 14, color = "#8a7a6a", spread = 260 }) {
  const u = t - t0;
  if (u < 0 || u > 1.6) return null;
  return (
    <g opacity={num(1 - u / 1.6)}>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n - 0.5) * 2.4, v = 160 + ((i * 53) % 90);
        const px = x + Math.sin(a) * spread * (u < 1 ? easeOut(u) : 1);
        const py = y - Math.cos(a) * v * u + 0.5 * 900 * u * u * 0.6;
        return <circle key={i} cx={num(px)} cy={num(Math.min(y + 10, py))} r={3 + (i % 3)} fill={color} />;
      })}
    </g>
  );
}

// Drops of water falling with gravity from (x, y), one after another.
export function Drips({ t, x, y, until = 900, n = 6, every = 0.22, t0 = 0, color = "#cfe9f6" }) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const u = ((t - t0 - i * every) % (n * every) + n * every) % (n * every);
    if (t - t0 < i * every) continue;
    const yy = y + 0.5 * 2600 * u * u;
    if (yy < until) out.push(<ellipse key={i} cx={x} cy={num(yy)} rx="3.5" ry="6" fill={color} opacity=".9" />);
  }
  return <g>{out}</g>;
}

// The sky moving from one kind to another (e.g. night to dawn) as k goes 0..1.
export const fade = (t, t0, d) => smooth(span(t, t0, d));
export { clamp, ease, easeIn, easeOut, lerp, num, smooth, span, travel };
