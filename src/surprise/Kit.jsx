// Drawing kit for the Surprise videos: skies, land, cities, people, animals.
// Everything is SVG in a 1600 x 900 frame, moved by the CSS classes in
// surprise.css (each shot sets --T, its length, so motions fit the shot).
//
// People: robes, head-cloths and hands, but where the face would be there is
// only a soft, warm light. The Prophet ﷺ is never drawn as a person: he is
// only a gentle column of light (Presence). Angels are only light.
import { useMemo } from "react";

export const W = 1600, H = 900;

export function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const px = (n) => (typeof n === "number" ? `${n}px` : n);
const sec = (n) => (typeof n === "number" ? `${n}s` : n);

/* ---------- motion wrappers ---------- */
// Move from (fx, fy) to (tx, ty) over d seconds (default: the whole shot).
export const Mv = ({ fx = 0, fy = 0, tx = 0, ty = 0, d, dl = 0, ease, children, className = "" }) => (
  <g className={`a-move ${className}`} style={{ "--fx": px(fx), "--fy": px(fy), "--tx": px(tx), "--ty": px(ty), "--d": d ? sec(d) : "var(--T)", "--dl": sec(dl), ...(ease ? { "--ease": ease } : {}) }}>{children}</g>
);
export const In = ({ dl = 0, d = 1.2, children }) => <g className="a-in" style={{ "--dl": sec(dl), "--d": sec(d) }}>{children}</g>;
export const Out = ({ dl = 0, d = 1.2, children }) => <g className="a-out" style={{ "--dl": sec(dl), "--d": sec(d) }}>{children}</g>;
// Turn from r0 to r1 degrees around a point given as a % of the drawing's box.
export const Rot = ({ r0 = 0, r1 = 0, o = "50% 100%", d, dl = 0, children }) => (
  <g className="a-rot" style={{ "--r0": `${r0}deg`, "--r1": `${r1}deg`, "--o": o, "--d": d ? sec(d) : "var(--T)", "--dl": sec(dl) }}>{children}</g>
);
export const Grow = ({ o = "50% 100%", d = 1.6, dl = 0, children }) => (
  <g className="a-grow" style={{ "--o": o, "--d": sec(d), "--dl": sec(dl) }}>{children}</g>
);

/* ---------- shared gradients ---------- */
export function Defs() {
  return (
    <defs>
      <radialGradient id="sv-glow"><stop offset="0" stopColor="#fff8e1" /><stop offset=".35" stopColor="#f3d58e" stopOpacity=".55" /><stop offset="1" stopColor="#f3d58e" stopOpacity="0" /></radialGradient>
      <radialGradient id="sv-white"><stop offset="0" stopColor="#ffffff" /><stop offset=".3" stopColor="#eaf6ff" stopOpacity=".8" /><stop offset="1" stopColor="#bfe3ff" stopOpacity="0" /></radialGradient>
      <radialGradient id="sv-face"><stop offset="0" stopColor="#fffdf6" /><stop offset=".55" stopColor="#fff1cf" stopOpacity=".92" /><stop offset="1" stopColor="#f6dc9c" stopOpacity=".55" /></radialGradient>
      <radialGradient id="sv-halo"><stop offset="0" stopColor="#fff4d8" stopOpacity=".55" /><stop offset=".6" stopColor="#ffe6a8" stopOpacity=".16" /><stop offset="1" stopColor="#ffe6a8" stopOpacity="0" /></radialGradient>
      <radialGradient id="sv-lamp"><stop offset="0" stopColor="#ffe9b0" stopOpacity=".9" /><stop offset=".4" stopColor="#ffb54d" stopOpacity=".35" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient>
      <radialGradient id="sv-sun"><stop offset="0" stopColor="#fffbe8" /><stop offset=".25" stopColor="#ffe3a0" /><stop offset=".6" stopColor="#ffb45c" stopOpacity=".35" /><stop offset="1" stopColor="#ff8a3c" stopOpacity="0" /></radialGradient>
      <radialGradient id="sv-vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".62" /></radialGradient>
      <linearGradient id="sv-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset=".4" stopColor="#fff" stopOpacity="0" /><stop offset=".6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".4" /></linearGradient>
      <linearGradient id="sv-shade-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".1" /><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".38" /></linearGradient>
      <linearGradient id="sv-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a6f8f" /><stop offset="1" stopColor="#06202e" /></linearGradient>
      <linearGradient id="sv-wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7fc4dc" stopOpacity=".95" /><stop offset=".5" stopColor="#1d5f7c" /><stop offset="1" stopColor="#0b3247" /></linearGradient>
      <linearGradient id="sv-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6dc" stopOpacity=".55" /><stop offset="1" stopColor="#fff6dc" stopOpacity="0" /></linearGradient>
      <linearGradient id="sv-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset=".5" stopColor="#e8c071" /><stop offset="1" stopColor="#9a6c1c" /></linearGradient>
      <filter id="sv-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
      <filter id="sv-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
    </defs>
  );
}

/* ---------- sky ---------- */
const SKY = {
  night: ["#01040d", "#0a1a33", "#1b2a4a"],
  deep: ["#000000", "#020611", "#061226"],
  predawn: ["#060b1c", "#1f2547", "#6a4a6a"],
  dawn: ["#14204a", "#7a5a7a", "#f2b07a"],
  day: ["#3a78b0", "#86b8d8", "#f3d9a8"],
  heat: ["#c76a2a", "#f0a050", "#ffe3a8"],
  dusk: ["#1c1236", "#7a3b4a", "#f09a5a"],
  storm: ["#05080d", "#16212c", "#2c3a48"],
  gold: ["#1a1206", "#4a3512", "#c99a4a"],
  sea: ["#04121c", "#0c3048", "#2a6f8f"],
};
export function Sky({ kind = "night", stars = 0, seed = 1 }) {
  const [a, b, c] = SKY[kind] || SKY.night;
  return (
    <g>
      <linearGradient id={`sv-sky-${kind}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset=".6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
      <rect x="-300" y="-300" width={W + 600} height={H + 600} fill={`url(#sv-sky-${kind})`} />
      {stars > 0 && <Stars n={stars} seed={seed} />}
    </g>
  );
}
export function Stars({ n = 120, seed = 1, h = 560 }) {
  const list = useMemo(() => { const r = rng(seed); return Array.from({ length: n }, () => [r() * W, r() * h, r() * 1.9 + 0.4, r() * 5]); }, [n, seed, h]);
  return <g>{list.map(([x, y, s, d], i) => <circle key={i} cx={x} cy={y} r={s} fill={i % 6 ? "#fff" : "#ffe9c4"} className="a-tw" style={{ animationDelay: `${d}s` }} />)}</g>;
}
export function Moon({ x = 1260, y = 150, r = 46 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 3.4} fill="url(#sv-glow)" opacity=".3" />
      <path d={`M${x} ${y - r} A${r} ${r} 0 1 0 ${x} ${y + r} A${r * 0.55} ${r} 0 0 1 ${x} ${y - r} Z`} fill="#fff3d0" transform={`rotate(-25 ${x} ${y})`} />
    </g>
  );
}
export function Sun({ x = 800, y = 700, r = 90 }) {
  return <g><circle cx={x} cy={y} r={r * 4} fill="url(#sv-sun)" opacity=".8" /><circle cx={x} cy={y} r={r} fill="#fff2c8" /></g>;
}
export function Rays({ x = 800, y = -60, n = 9, o = 0.12, spread = 120, len = 1300 }) {
  return (
    <g className="a-rays" style={{ transformOrigin: `${x}px ${y}px` }}>
      {Array.from({ length: n }, (_, i) => {
        const a = (-spread / 2 + (spread / (n - 1)) * i) * (Math.PI / 180);
        return <path key={i} d={`M${x} ${y} L${x + Math.sin(a - 0.03) * len} ${y + Math.cos(a - 0.03) * len} L${x + Math.sin(a + 0.03) * len} ${y + Math.cos(a + 0.03) * len} Z`} fill="#fff1cc" opacity={o} />;
      })}
    </g>
  );
}
export const Glow = ({ x, y, r = 120, o = 0.8, cls = "a-pulse", fill = "url(#sv-glow)" }) => <circle cx={x} cy={y} r={r} fill={fill} opacity={o} className={cls} />;

/* ---------- land ---------- */
export function Ridge({ y = 600, amp = 120, seed = 1, color = "#14100c", o = 1, jag = 9, peak }) {
  const d = useMemo(() => {
    const r = rng(seed);
    let p = `M-200 ${H + 50} L-200 ${y}`;
    for (let i = 0; i <= jag; i++) {
      const x = -200 + (i * (W + 400)) / jag;
      let h = y - r() * amp;
      if (peak && Math.abs(x - peak[0]) < (W + 400) / jag / 1.5) h = peak[1];
      p += ` L${x + (r() - 0.5) * 60} ${h}`;
    }
    return p + ` L${W + 200} ${H + 50} Z`;
  }, [y, amp, seed, jag, peak]);
  return <g opacity={o}><path d={d} fill={color} /><path d={d} fill="url(#sv-shade-v)" /></g>;
}
export function Dunes({ y = 680, color = "#a8642e", seed = 3 }) {
  const r = rng(seed);
  const mk = (yy, a) => `M-100 ${H + 40} L-100 ${yy} C200 ${yy - a} 500 ${yy + a * 0.4} 800 ${yy - a * 0.5} C1100 ${yy - a * 1.1} 1350 ${yy + a * 0.3} ${W + 100} ${yy - a * 0.4} L${W + 100} ${H + 40} Z`;
  return (
    <g>
      <path d={mk(y - 90, 40 + r() * 30)} fill={color} opacity=".45" />
      <path d={mk(y - 30, 50 + r() * 30)} fill={color} opacity=".75" />
      <path d={mk(y + 40, 40)} fill={color} />
      <path d={mk(y + 40, 40)} fill="url(#sv-shade-v)" />
    </g>
  );
}
export function Ground({ y = 760, color = "#2a1a0e" }) {
  return <g><path d={`M-100 ${y} C300 ${y - 30} 700 ${y + 16} 1000 ${y - 8} C1300 ${y - 30} 1500 ${y} ${W + 100} ${y - 14} L${W + 100} ${H + 40} L-100 ${H + 40} Z`} fill={color} /><path d={`M-100 ${y} C300 ${y - 30} 700 ${y + 16} 1000 ${y - 8} C1300 ${y - 30} 1500 ${y} ${W + 100} ${y - 14} L${W + 100} ${H + 40} L-100 ${H + 40} Z`} fill="url(#sv-shade-v)" /></g>;
}
export function Palm({ x, y, s = 1, color = "#0f1d14" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-8 0 C-4 -80 -14 -170 6 -260 L16 -258 C2 -170 10 -80 10 0 Z" fill={color} />
      <g className="a-sway" style={{ "--sw": "2.5deg" }}>
        {[-150, -120, -80, -40, -10, 20, 60, 100, 140].map((a, i) => (
          <path key={i} transform={`translate(10 -258) rotate(${a})`} d="M0 0 C40 -10 90 -4 130 26 C90 8 40 8 0 6 Z" fill={color} />
        ))}
      </g>
    </g>
  );
}
// A low town of flat-roofed houses, two rows deep, with a few lit windows.
export function Town({ y = 700, seed = 5, n = 16, color = "#1d1610", lit = 0.35, x0 = 0, x1 = W, scale = 1, gap }) {
  const houses = useMemo(() => {
    const r = rng(seed);
    const row = (k, yy, sc, cnt) => Array.from({ length: cnt }, (_, i) => {
      const w = (90 + r() * 90) * sc, h = (36 + r() * 60) * sc;
      const x = x0 + ((x1 - x0) * i) / cnt + (r() - 0.5) * 40;
      return { k, x, w, h, y: yy + r() * 14 * sc, lit: r() < lit, dl: r() * 3, door: r() < 0.4 };
    }).filter((hh) => !gap || hh.x + hh.w < gap[0] || hh.x > gap[1]);
    return [...row(0, y - 40 * scale, scale * 0.8, Math.round(n * 0.8)), ...row(1, y, scale, n)];
  }, [y, seed, n, lit, x0, x1, scale, gap]);
  return (
    <g>
      {houses.map((hh, i) => (
        <g key={i} opacity={hh.k === 0 ? 0.75 : 1}>
          <rect x={hh.x} y={hh.y - hh.h} width={hh.w} height={hh.h + 260} fill={color} />
          <rect x={hh.x + hh.w * 0.62} y={hh.y - hh.h} width={hh.w * 0.38} height={hh.h + 260} fill="#000" opacity=".22" />
          <rect x={hh.x} y={hh.y - hh.h - 2} width={hh.w} height="3" fill="#fff3d6" opacity=".12" />
          {hh.lit && <rect x={hh.x + hh.w * 0.25} y={hh.y - hh.h * 0.62} width={9 * scale} height={12 * scale} rx="3" fill="#ffcf7a" className="a-flick" style={{ animationDelay: `${hh.dl}s` }} />}
          {hh.door && hh.k === 1 && <path d={`M${hh.x + hh.w * 0.5} ${hh.y + 4} v-${22 * scale} a${8 * scale} ${8 * scale} 0 0 1 ${16 * scale} 0 v${22 * scale} Z`} fill="#000" opacity=".5" />}
        </g>
      ))}
    </g>
  );
}
export function Kaaba({ x = 800, y = 720, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-30" r="120" fill="url(#sv-glow)" opacity=".25" />
      <path d="M-40 0 L-40 -64 L0 -78 L40 -64 L40 0 Z" fill="#050505" />
      <path d="M0 -78 L40 -64 L40 0 L0 0 Z" fill="#000" opacity=".5" />
      <path d="M-40 -48 L0 -60 L40 -48" stroke="#d6b25a" strokeWidth="4" fill="none" />
    </g>
  );
}
export function Particles({ n = 40, seed = 9, color = "#ffe6b0", cls = "a-drift", r0 = 1.5, r1 = 4, y0 = 0, y1 = H }) {
  const list = useMemo(() => { const r = rng(seed); return Array.from({ length: n }, () => [r() * W, y0 + r() * (y1 - y0), r0 + r() * (r1 - r0), r() * 6, 5 + r() * 6]); }, [n, seed, r0, r1, y0, y1]);
  return <g>{list.map(([x, y, s, d, t], i) => <circle key={i} cx={x} cy={y} r={s} fill={color} className={cls} style={{ animationDelay: `-${d}s`, animationDuration: `${t}s` }} />)}</g>;
}

/* ---------- water ---------- */
export function Sea({ y = 640, dark = false, rough = false }) {
  const wave = (yy, a, l) => `M-400 ${yy} ${Array.from({ length: 14 }, (_, i) => `q${l / 2} ${-a} ${l} 0`).join(" ")} L${W + 400} ${H + 60} L-400 ${H + 60} Z`;
  return (
    <g>
      <rect x="-300" y={y} width={W + 600} height={H} fill="url(#sv-water)" />
      <g className={rough ? "a-wave-fast" : "a-wave"}><path d={wave(y, rough ? 40 : 14, 200)} fill={dark ? "#0b2a3b" : "#1d5674"} opacity=".9" /></g>
      <g className={rough ? "a-wave-fast r" : "a-wave r"}><path d={wave(y + 40, rough ? 50 : 18, 240)} fill={dark ? "#071c28" : "#134560"} /></g>
      <g className={rough ? "a-wave-fast" : "a-wave"}><path d={wave(y + 100, rough ? 60 : 20, 280)} fill={dark ? "#03111a" : "#0a2f44"} /></g>
    </g>
  );
}

/* ---------- people ---------- */
const ROBE = "M-38 -230 C-56 -229 -64 -214 -64 -196 L-72 -8 C-36 -1 36 -1 72 -8 L64 -196 C64 -214 56 -229 38 -230 Z";
const CLOAK_L = "M-40 -230 C-66 -228 -78 -208 -80 -188 L-94 -6 L-56 -4 L-30 -196 Z";
const CLOAK_R = "M40 -230 C66 -228 78 -208 80 -188 L94 -6 L56 -4 L30 -196 Z";
const SIT = "M-38 -150 C-56 -149 -64 -134 -64 -116 L-68 -44 C-112 -36 -120 -8 -102 0 L102 0 C120 -8 112 -36 68 -44 L64 -116 C64 -134 56 -149 38 -150 Z";
const GHUTRA = "M0 -298 C-29 -298 -40 -277 -40 -256 C-41 -238 -50 -226 -66 -214 L-40 -224 C-28 -232 28 -232 40 -224 L66 -214 C50 -226 41 -238 40 -256 C40 -277 29 -298 0 -298 Z";
const KHIMAR = "M0 -300 C-33 -300 -44 -276 -44 -254 C-45 -228 -72 -214 -88 -166 L-80 -146 C-52 -186 52 -186 80 -146 L88 -166 C72 -214 45 -228 44 -254 C44 -276 33 -300 0 -300 Z";
const UPPER = "M-13 0 C-15 30 -14 55 -11 78 L11 78 C14 55 15 30 13 0 C8 -7 -8 -7 -13 0 Z";
const FORE = "M-11 0 L-9 62 L9 62 L11 0 Z";
const POSES = {
  stand: [[8, 0], [-8, 0]],
  dua: [[12, 148], [-12, -148]],
  carry: [[-4, -70], [4, 70]],
  raise: [[8, 0], [-160, -10]],
  reach: [[8, 0], [-70, -10]],
  staff: [[8, 0], [-35, -60]],
  cover: [[-18, -96], [18, 96]],
  give: [[8, 0], [-55, -25]],
};
// One person. (x, y) is where the feet touch the ground.
//   pose: stand | dua | carry | raise | reach | staff | cover | give | sit | lie
//   robe / cloak / cloth: colours, woman: long khimar and abaya,
//   walk: arms swing and the body bobs, flip: faces left.
export function Person({ x, y, s = 1, pose = "stand", arms, robe = "#d9c7a4", cloak, cloth = "#efe6d2", woman = false, walk = false, flip = false, hold, faceGlow = 1 }) {
  const sit = pose === "sit";
  const dy = sit ? 80 : 0;
  const [L, R] = POSES[arms || pose] || (sit ? [[-4, -60], [4, 60]] : POSES.stand);
  const skin = "#b9875e";
  const arm = (side, [a1, a2]) => (
    <g transform={`translate(${side * 56} ${-212 + dy})`}>
      <g className={walk ? (side < 0 ? "a-swingL" : "a-swingR") : ""}>
        <g transform={`rotate(${a1})`}>
          <path d={UPPER} fill={cloak || robe} /><path d={UPPER} fill="url(#sv-shade)" />
          <g transform={`translate(0 74) rotate(${a2})`}>
            <path d={FORE} fill={cloak || robe} /><path d={FORE} fill="url(#sv-shade)" />
            <circle cx="0" cy="68" r="10" fill={skin} />
            {side > 0 && hold}
          </g>
        </g>
      </g>
    </g>
  );
  const body = (
    <g className={walk ? "a-bob" : "a-breathe"}>
      <ellipse cx="0" cy="2" rx={sit ? 120 : 86} ry="11" fill="#000" opacity=".35" />
      {!sit && <><path d="M-36 -10 l-16 10 h26 z M36 -10 l16 10 h-26 z" fill="#3b2a1a" /></>}
      {sit ? <><path d={SIT} fill={robe} /><path d={SIT} fill="url(#sv-shade)" /><path d={SIT} fill="url(#sv-shade-v)" /></> : (
        <>
          <path d={ROBE} fill={robe} /><path d={ROBE} fill="url(#sv-shade)" /><path d={ROBE} fill="url(#sv-shade-v)" />
          <path d="M-20 -200 C-24 -130 -30 -60 -36 -6 M18 -204 C22 -130 26 -60 30 -6" stroke="#000" strokeOpacity=".12" strokeWidth="5" fill="none" />
          {(cloak || woman) && <><path d={CLOAK_L} fill={cloak || robe} /><path d={CLOAK_R} fill={cloak || robe} /><path d={CLOAK_R} fill="#000" opacity=".25" /></>}
        </>
      )}
      {arm(-1, L)}
      {arm(1, R)}
      <g transform={`translate(0 ${dy})`}>
        <path d={woman ? KHIMAR : GHUTRA} fill={cloth} />
        <path d={woman ? KHIMAR : GHUTRA} fill="url(#sv-shade)" />
        {!woman && <path d="M-34 -282 C-20 -290 20 -290 34 -282" stroke="#1a1410" strokeWidth="6" fill="none" />}
        {/* the face: only light */}
        <ellipse cx="0" cy="-256" rx="22" ry="26" fill="#1e140c" opacity=".7" />
        <ellipse cx="0" cy="-258" rx="54" ry="58" fill="url(#sv-halo)" opacity={faceGlow} />
        <ellipse cx="0" cy="-257" rx="18" ry="22" fill="url(#sv-face)" opacity={0.95 * faceGlow} className="a-face" />
      </g>
      <path d={sit ? SIT : ROBE} fill="none" stroke="#fff3d6" strokeOpacity=".28" strokeWidth="3" style={{ clipPath: "inset(0 60% 0 0)" }} />
    </g>
  );
  const lie = pose === "lie";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${lie ? " rotate(-90) translate(72 0)" : ""}`}>{body}</g>
  );
}

// The Prophet ﷺ is never drawn: a calm column of light marks where he is.
export function Presence({ x, y, s = 1, o = 0.9 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx="0" cy="-150" rx="110" ry="210" fill="url(#sv-glow)" className="a-pulse" />
      <ellipse cx="0" cy="-150" rx="34" ry="130" fill="#fff6dc" opacity=".55" filter="url(#sv-soft)" />
      <ellipse cx="0" cy="0" rx="70" ry="8" fill="#fff1cc" opacity=".25" />
    </g>
  );
}
// Angels: only light.
export function AngelLight({ x = 800, y = 300, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="520" fill="url(#sv-white)" opacity=".55" className="a-pulse" />
      <circle r="200" fill="url(#sv-white)" opacity=".9" />
      <g className="a-spin-slow">{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M0 0 L-10 -700 L10 -700 Z" fill="#ffffff" opacity=".07" />)}</g>
    </g>
  );
}
// Small lights for angels around a moment.
export function Orbs({ list, r = 14 }) {
  return <g>{list.map(([x, y], i) => <g key={i} className="a-float" style={{ animationDelay: `${i * 0.35}s` }}><circle cx={x} cy={y} r={r * 2.8} fill="url(#sv-white)" opacity=".5" /><circle cx={x} cy={y} r={r * 0.45} fill="#fff" /></g>)}</g>;
}

/* ---------- animals and things ---------- */
export function Dog({ x, y, s = 1, flip = false, pant = true, drink = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="2" rx="80" ry="8" fill="#000" opacity=".3" />
      <g className="a-breathe-fast">
        <path d="M-70 -50 C-72 -72 -50 -84 -20 -84 L40 -86 C56 -86 62 -94 66 -104 L72 -118 C76 -124 84 -122 86 -114 L90 -100 C104 -96 112 -88 112 -78 C112 -68 102 -64 92 -64 L76 -64 C70 -56 64 -50 58 -48 L58 0 L46 0 L44 -40 L-46 -40 L-50 0 L-62 0 L-60 -40 C-66 -42 -70 -46 -70 -50 Z" fill="#8a6a48" />
        <path d="M-70 -50 C-72 -72 -50 -84 -20 -84 L40 -86 C56 -86 62 -94 66 -104 L72 -118 C76 -124 84 -122 86 -114 L90 -100 C104 -96 112 -88 112 -78 C112 -68 102 -64 92 -64 L76 -64 C70 -56 64 -50 58 -48 L58 0 L46 0 L44 -40 L-46 -40 L-50 0 L-62 0 L-60 -40 C-66 -42 -70 -46 -70 -50 Z" fill="url(#sv-shade-v)" />
        <path d="M-40 -40 L-36 0 L-26 0 L-28 -40 Z M30 -42 L28 0 L38 0 L40 -42 Z" fill="#6e5236" />
        <circle cx="88" cy="-92" r="3" fill="#1a120a" />
        {pant && !drink && <path d="M96 -66 C98 -54 104 -50 108 -56 C106 -60 104 -64 102 -66 Z" fill="#d46a6a" className="a-pant" />}
        <g className="a-sway" style={{ "--sw": "14deg", transformOrigin: "-68px -56px" }}><path d="M-68 -56 C-90 -70 -98 -90 -92 -104" stroke="#8a6a48" strokeWidth="9" fill="none" strokeLinecap="round" /></g>
      </g>
    </g>
  );
}
export function Camel({ x, y, s = 1, flip = false, color = "#6b4a2b" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-90 -70 C-94 -100 -70 -120 -46 -112 C-30 -150 10 -150 20 -112 C30 -120 50 -116 58 -100 L70 -130 C74 -150 96 -156 104 -140 L112 -128 C114 -120 104 -118 98 -122 L84 -80 C80 -66 70 -60 60 -60 L56 0 L46 0 L42 -56 L-58 -56 L-62 0 L-72 0 L-76 -58 C-84 -60 -90 -64 -90 -70 Z" fill={color} />
      <path d="M-50 -56 L-46 0 L-38 0 L-40 -56 Z M24 -56 L22 0 L30 0 L34 -56 Z" fill={color} opacity=".75" />
    </g>
  );
}
export function Sheep({ x, y, s = 1, color = "#e8e0cf" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 -20 L-28 0 M20 -20 L22 0" stroke="#3a2c20" strokeWidth="6" />
      <ellipse cx="0" cy="-34" rx="42" ry="26" fill={color} />
      <ellipse cx="44" cy="-44" rx="14" ry="11" fill="#3a2c20" />
    </g>
  );
}
export function Lamp({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-26" r="160" fill="url(#sv-lamp)" className="a-flick" />
      <path d="M-26 0 C-26 -14 26 -14 26 0 C18 8 -18 8 -26 0 Z M24 -4 L40 -10" fill="#7a4a1e" stroke="#7a4a1e" strokeWidth="3" />
      <path d="M40 -12 C34 -24 40 -36 44 -44 C48 -36 54 -24 46 -12 Z" fill="#ffd27a" className="a-flick" />
    </g>
  );
}
export function Bowl({ x = 0, y = 0, milk = true }) {
  return <g transform={`translate(${x} ${y})`}><path d="M-20 0 C-20 16 20 16 20 0 Z" fill="#8a5a30" />{milk && <ellipse cx="0" cy="0" rx="20" ry="4" fill="#f6f1e6" />}</g>;
}
