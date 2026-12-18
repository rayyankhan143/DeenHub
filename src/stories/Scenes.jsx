// Animated scenes for the stories, drawn with SVG and CSS (no video, no images).
// People are shown only as faceless silhouettes; angels only as light;
// Iblis only as fire and smoke.
import { useMemo } from "react";
import { StillCtx } from "../anim/clock.js";
import { Walk, Throw, Fall, useGait, robePath, Feet, walkFrom, paceList, NarrowCtx, syncNarrow } from "./Live.jsx";
import { MORE } from "./ScenesMore.jsx";
import { PROPHET_SCENES } from "./ScenesProphets.jsx";
import { FAMILY_SCENES } from "./ScenesFamily.jsx";
import { EGYPT_SCENES } from "./ScenesEgypt.jsx";
import { MUSA_SCENES } from "./ScenesMusa.jsx";
import { KING_SCENES } from "./ScenesKings.jsx";
import { SEA_SCENES } from "./ScenesSea.jsx";
import { MARYAM_SCENES } from "./ScenesMaryam.jsx";
import { MUHAMMAD_SCENES } from "./ScenesMuhammad.jsx";

const W = 1600, H = 900;

// On tall phone screens only the middle of the 16:9 scene is visible, so the
// "actors" are pulled towards the centre and made a little smaller.
let NARROW = false;
const X = (x) => (NARROW ? 800 + (x - 800) * 0.34 : x);
const S = (s) => (NARROW ? s * 0.62 : s);
syncNarrow((n) => { NARROW = n; });

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Defs() {
  return (
    <defs>
      <radialGradient id="st-glow"><stop offset="0" stopColor="#fff8dc" /><stop offset=".35" stopColor="#f3d58e" stopOpacity=".7" /><stop offset="1" stopColor="#f3d58e" stopOpacity="0" /></radialGradient>
      <radialGradient id="st-orb"><stop offset="0" stopColor="#ffffff" /><stop offset=".3" stopColor="#d9f3ff" stopOpacity=".9" /><stop offset="1" stopColor="#9fd8ff" stopOpacity="0" /></radialGradient>
      <radialGradient id="st-fire"><stop offset="0" stopColor="#fff1b8" /><stop offset=".35" stopColor="#ff9a3c" /><stop offset=".75" stopColor="#c2321b" stopOpacity=".8" /><stop offset="1" stopColor="#5a0b06" stopOpacity="0" /></radialGradient>
      <linearGradient id="st-figure" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf3d6" /><stop offset="1" stopColor="#e9c98a" /></linearGradient>
      <linearGradient id="st-clay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9875a" /><stop offset="1" stopColor="#5d3b22" /></linearGradient>
      <linearGradient id="st-dark-figure" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2a24" /><stop offset="1" stopColor="#0b1411" /></linearGradient>
      <linearGradient id="st-stone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a8f98" /><stop offset="1" stopColor="#3f434a" /></linearGradient>
      <filter id="st-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
      <filter id="st-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
      <filter id="st-haze" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
      <filter id="st-cloudf" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="22" /></filter>
      {/* Volume: light from the upper left, shadow on the right */}
      <linearGradient id="st-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".38" stopColor="#fff" stopOpacity="0" /><stop offset=".62" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".42" /></linearGradient>
      <linearGradient id="st-shade-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".12" /><stop offset=".5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
      <radialGradient id="st-leaf-shade" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#d8ffd0" stopOpacity=".35" /><stop offset=".5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".38" /></radialGradient>
      <radialGradient id="st-vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".6" /></radialGradient>
      <radialGradient id="st-leak" cx=".15" cy="0" r=".9"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".22" /><stop offset=".6" stopColor="#ffb070" stopOpacity="0" /></radialGradient>
      <radialGradient id="st-bokeh"><stop offset="0" stopColor="#fff6dc" stopOpacity=".55" /><stop offset=".6" stopColor="#fff6dc" stopOpacity=".18" /><stop offset="1" stopColor="#fff6dc" stopOpacity="0" /></radialGradient>
      <linearGradient id="st-sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff3d6" stopOpacity="0" /><stop offset=".5" stopColor="#fff3d6" stopOpacity=".09" /><stop offset="1" stopColor="#fff3d6" stopOpacity="0" /></linearGradient>
      <filter id="st-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.4 -.45" /></filter>
    </defs>
  );
}

function Stars({ n = 140, seed = 1, h = H }) {
  const stars = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: n }, () => ({ x: r() * W, y: r() * h, s: r() * 2.2 + 0.4, d: r() * 5 }));
  }, [n, seed, h]);
  return (
    <g className="pz-far">
      {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 7 === 0 ? "#ffe9c4" : i % 5 === 0 ? "#cfe0ff" : "#fff"} className="st-tw" style={{ animationDelay: `${s.d}s` }} />)}
      {stars.filter((_, i) => i % 23 === 0).map((s, i) => (
        <g key={`g${i}`} className="st-tw" style={{ animationDelay: `${s.d + 1}s` }} opacity=".8">
          <circle cx={s.x} cy={s.y} r="10" fill="url(#st-orb)" />
          <path d={`M${s.x - 14} ${s.y} L${s.x + 14} ${s.y} M${s.x} ${s.y - 14} L${s.x} ${s.y + 14}`} stroke="#fff" strokeWidth="1" strokeOpacity=".7" />
        </g>
      ))}
    </g>
  );
}

// A faceless figure in a robe and head-cloth. Origin is at the feet.
// pose: stand | kneel | bow. Shaded for volume, with a soft rim of light.
const ROBE = "M-20 -226 C-50 -222 -68 -204 -72 -168 C-76 -124 -82 -64 -98 0 L98 0 C84 -64 78 -124 74 -168 C70 -204 50 -222 20 -226 Z";
const CLOTH = "M0 -294 C-25 -294 -36 -274 -36 -252 C-37 -236 -46 -222 -66 -208 C-40 -214 -20 -216 0 -216 C20 -216 40 -214 66 -208 C46 -222 37 -236 36 -252 C36 -274 25 -294 0 -294 Z";
const KNEEL = "M-14 -150 C-46 -146 -60 -120 -62 -84 C-64 -50 -84 -24 -96 0 L84 0 C76 -26 62 -44 58 -80 C56 -118 42 -146 22 -150 Z";
const KCLOTH = "M6 -212 C-18 -212 -28 -194 -28 -174 C-29 -160 -38 -150 -56 -138 C-30 -143 -12 -144 6 -144 C24 -144 42 -143 64 -138 C48 -150 40 -160 40 -174 C40 -194 30 -212 6 -212 Z";
const BOW = "M-88 0 C-92 -56 -60 -104 -2 -102 C46 -100 76 -84 84 -60 C90 -40 82 -18 70 0 Z";
const BCLOTH = "M66 -96 C44 -96 34 -80 36 -62 C38 -44 58 -26 92 -14 C104 -26 108 -50 100 -70 C94 -86 82 -96 66 -96 Z";
// Motion classes that used to slide a figure with CSS are now real walking
// (see Live.jsx): st-walk = walks in to its place, st-run-lr = runs back and
// forth, st-pushback = steps back. d = delay (s), from = start offset (px).
const MOVES = /\b(st-walk|st-run-lr|st-pushback)\b/;
export function Figure(props) {
  const { className = "", d = 0, from, dir } = props;
  const m = className.match(MOVES);
  if (m) {
    const rest = className.replace(MOVES, "").trim();
    const me = <FigureBody {...props} className={rest} />;
    const v = 190 * S(props.s ?? 1);
    if (m[1] === "st-pushback") return <Walk go={[[0.4 + d, NARROW ? -30 : -60]]} speed={v * 0.45} back fade={false}>{me}</Walk>;
    if (m[1] === "st-run-lr") return <Walk go={paceList(NARROW ? 120 : 260, 0.3 + d)} speed={v} run fade={false}>{me}</Walk>;
    const f = from ?? walkFrom(props.x, dir);
    return <Walk from={NARROW ? f * 0.45 : f} delay={0.3 + d} speed={v}>{me}</Walk>;
  }
  return <FigureBody {...props} />;
}
function FigureBody({ x, y, s = 1, pose = "stand", fill = "url(#st-figure)", className = "", glow = true }) {
  x = X(x); s = S(s);
  const gait = useGait(s);
  const walking = gait && pose === "stand";
  const light = typeof fill === "string" && fill.includes("st-figure");
  const hb = walking ? Math.min(gait.feet[0].x, gait.feet[1].x, 0) * 0.35 : 0;
  const hf = walking ? Math.max(gait.feet[0].x, gait.feet[1].x, 0) * 0.35 : 0;
  const body = pose === "kneel" ? KNEEL : pose === "bow" ? BOW : walking ? robePath(hb, hf) : ROBE;
  const cloth = pose === "kneel" ? KCLOTH : pose === "bow" ? BCLOTH : CLOTH;
  return (
    <g className="pz-near"><g className={className}><g transform={`translate(${x} ${y}) scale(${walking && gait.dir < 0 ? -s : s} ${s})`}>
      <ellipse cx="0" cy="2" rx={pose === "bow" ? 110 : 100} ry="12" fill="#000" opacity=".35" filter="url(#st-soft)" />
      {glow && <ellipse cx="0" cy={pose === "stand" ? -140 : -80} rx="130" ry="180" fill="url(#st-glow)" opacity=".35" />}
      {walking && !light && <Feet g={gait} fill={fill} />}
      <g className={walking ? "" : "st-breathe"} transform={walking ? `translate(0 ${Math.round(gait.dip * 10) / 10}) rotate(${Math.round(gait.lean * 10) / 10} 0 0)` : undefined}>
        <path d={body} fill={fill} />
        <path d={body} fill="url(#st-shade)" />
        <path d={body} fill="url(#st-shade-v)" />
        {pose === "stand" && (
          <>
            <path d="M-30 -196 C-38 -130 -46 -62 -56 0 M14 -200 C18 -130 26 -60 34 0 M-6 -206 C-8 -140 -6 -70 -2 0" stroke="#000" strokeOpacity=".16" strokeWidth="5" fill="none" />
            <path d="M-58 -170 C-64 -120 -70 -70 -80 -8 L-64 -8 C-56 -70 -50 -122 -46 -170 Z" fill="#fff" opacity=".1" />
          </>
        )}
        {pose === "kneel" && <path d="M-40 -124 C-62 -152 -60 -192 -40 -206 M50 -124 C70 -152 68 -192 50 -206" stroke={fill} strokeWidth="16" strokeLinecap="round" fill="none" />}
        <path d={cloth} fill={fill} />
        <path d={cloth} fill="url(#st-shade)" />
        <path d={cloth} fill="#000" opacity=".08" />
        <path d={body} fill="none" stroke="#fff6dc" strokeOpacity={glow ? ".45" : ".14"} strokeWidth="3" strokeDasharray="0 0" style={{ clipPath: "inset(0 55% 0 0)" }} />
      </g>
    </g></g></g>
  );
}

function Orb({ x, y, r = 30, d = 0, className = "st-float" }) {
  x = X(x); r = S(r);
  return (
    <g className={className} style={{ animationDelay: `${d}s` }}>
      <circle cx={x} cy={y} r={r * 2.6} fill="url(#st-orb)" opacity=".5" />
      <circle cx={x} cy={y} r={r * 0.5} fill="#fff" />
    </g>
  );
}

function Flame({ x, y, s = 1, className = "" }) {
  x = X(x); s = S(s);
  return (
    <g className={className}><g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-120" rx="140" ry="190" fill="url(#st-fire)" opacity=".55" filter="url(#st-blur)" />
      <path className="st-flicker" d="M0 -300 C40 -240 90 -200 80 -120 C74 -60 40 -20 0 0 C-40 -20 -74 -60 -80 -120 C-88 -190 -30 -220 0 -300 Z" fill="url(#st-fire)" />
      <path className="st-flicker2" d="M0 -200 C20 -160 46 -140 40 -90 C36 -50 20 -24 0 -10 C-20 -24 -36 -50 -40 -90 C-44 -130 -14 -150 0 -200 Z" fill="#ffd27a" opacity=".8" />
    </g></g>
  );
}

function Ground({ color = "#0c1f18", y = 760 }) {
  const d = `M0 ${y} C300 ${y - 40} 600 ${y + 20} 900 ${y - 10} C1200 ${y - 40} 1400 ${y} ${W} ${y - 20} L${W} ${H} L0 ${H} Z`;
  return (
    <g>
      <path d={`M0 ${y - 120} C160 ${y - 190} 330 ${y - 150} 470 ${y - 210} C640 ${y - 270} 760 ${y - 160} 960 ${y - 200} C1140 ${y - 240} 1300 ${y - 150} 1460 ${y - 190} C1530 ${y - 205} 1570 ${y - 180} ${W} ${y - 170} L${W} ${y + 40} L0 ${y + 40} Z`} fill={color} opacity=".38" filter="url(#st-haze)" />
      <path d={`M0 ${y - 50} C220 ${y - 110} 420 ${y - 60} 620 ${y - 100} C820 ${y - 140} 1000 ${y - 70} 1200 ${y - 105} C1380 ${y - 130} 1500 ${y - 80} ${W} ${y - 90} L${W} ${y + 40} L0 ${y + 40} Z`} fill={color} opacity=".62" />
      <path d={d} fill={color} />
      <path d={d} fill="url(#st-shade-v)" />
      <path d={`M0 ${y} C300 ${y - 40} 600 ${y + 20} 900 ${y - 10} C1200 ${y - 40} 1400 ${y} ${W} ${y - 20}`} fill="none" stroke="#fff3d0" strokeOpacity=".16" strokeWidth="3" />
    </g>
  );
}

function Tree({ x, y, s = 1, glow = false, className = "" }) {
  x = X(x); s = S(s);
  return (
    <g className={className}><g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow && <circle cx="0" cy="-230" r="260" fill="url(#st-glow)" opacity=".45" className="st-pulse" />}
      <ellipse cx="0" cy="4" rx="130" ry="16" fill="#000" opacity=".3" filter="url(#st-soft)" />
      <path d="M-14 0 C-10 -80 -18 -140 -6 -200 L6 -200 C18 -140 10 -80 14 0 Z" fill="#3a2516" />
      <path d="M-14 0 C-10 -80 -18 -140 -6 -200 L6 -200 C18 -140 10 -80 14 0 Z" fill="url(#st-shade)" />
      <path d="M-4 -150 C-50 -170 -80 -200 -100 -230 M4 -170 C50 -190 80 -220 96 -250" stroke="#3a2516" strokeWidth="10" fill="none" strokeLinecap="round" />
      <g className="st-sway">
        <circle cx="-90" cy="-260" r="80" fill="#1f6f50" />
        <circle cx="70" cy="-280" r="90" fill="#22805c" />
        <circle cx="-10" cy="-330" r="100" fill="#2a9468" />
        <circle cx="-40" cy="-220" r="70" fill="#1b5e44" />
        <circle cx="60" cy="-210" r="66" fill="#1f6f50" />
        {[[-90, -260, 80], [70, -280, 90], [-10, -330, 100], [-40, -220, 70], [60, -210, 66]].map(([cx, cy, r], i) => <circle key={`s${i}`} cx={cx} cy={cy} r={r} fill="url(#st-leaf-shade)" />)}
        {[[-60, -280], [40, -310], [0, -240], [90, -250], [-100, -230]].map(([fx, fy], i) => (
          <circle key={i} cx={fx} cy={fy} r="11" fill={glow ? "#ffd27a" : "#f3a45b"} className="st-tw" style={{ animationDelay: `${i * 0.4}s` }} />
        ))}
      </g>
    </g></g>
  );
}

function Rays({ x = W / 2, y = -50, n = 9, color = "#f3d58e", o = 0.14 }) {
  return (
    <g className="st-rays" style={{ transformOrigin: `${x}px ${y}px` }}>
      {Array.from({ length: n }, (_, i) => {
        const a = (-60 + (120 / (n - 1)) * i) * (Math.PI / 180);
        const len = 1300;
        return <path key={i} d={`M${x} ${y} L${x + Math.sin(a - 0.03) * len} ${y + Math.cos(a - 0.03) * len} L${x + Math.sin(a + 0.03) * len} ${y + Math.cos(a + 0.03) * len} Z`} fill={color} opacity={o} />;
      })}
    </g>
  );
}

function Smoke({ from, to, d = 0, dark = true }) {
  from = [X(from[0]), from[1]]; to = [X(to[0]), to[1]];
  return (
    <path d={`M${from[0]} ${from[1]} C${(from[0] + to[0]) / 2 + 120} ${from[1] - 80} ${(from[0] + to[0]) / 2 - 120} ${to[1] + 80} ${to[0]} ${to[1]}`}
      stroke={dark ? "#2b0f0a" : "#7c2a18"} strokeWidth="26" strokeLinecap="round" fill="none" opacity=".75" className="st-smoke" style={{ animationDelay: `${d}s` }} filter="url(#st-soft)" />
  );
}

const SKIES = {
  night: ["#020617", "#0b1a33"],
  dawn: ["#0b1a33", "#3b2a4a"],
  garden: ["#0d3b2c", "#79c7a3"],
  fire: ["#12050a", "#3a0d0b"],
  gold: ["#1a1406", "#4a3712"],
  earth: ["#1b2b4a", "#e8a35b"],
  storm: ["#0a0f16", "#2c3a48"],
  dusk: ["#1a1030", "#7a3b2a"],
  desert: ["#2a1208", "#c2703a"],
  day: ["#2b5f8f", "#f0c98a"],
  dust: ["#3a200e", "#a8642e"],
  green: ["#14324a", "#9fc8a0"],
};

// Mix two #rrggbb colours (t = 0 gives a, 1 gives b).
function mix(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
const DARK_SKIES = new Set(["night", "fire", "storm"]);
function Sky({ kind = "night" }) {
  const [a, b] = SKIES[kind] || SKIES.night;
  const glow = mix(b, "#ffe2b0", DARK_SKIES.has(kind) ? 0.12 : 0.35);
  return (
    <g className="pz-far">
      <linearGradient id={`st-sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={mix(a, "#000000", 0.25)} /><stop offset=".45" stopColor={a} /><stop offset=".82" stopColor={b} /><stop offset="1" stopColor={glow} />
      </linearGradient>
      <rect x="-200" y="-200" width={W + 400} height={H + 400} fill={`url(#st-sky-${kind})`} />
      <ellipse cx={W / 2} cy={H * 0.86} rx={W * 0.75} ry={H * 0.28} fill={glow} opacity={DARK_SKIES.has(kind) ? 0.16 : 0.3} filter="url(#st-cloudf)" />
      {kind === "night" && <path d="M-100 620 C300 420 700 380 1000 260 C1250 160 1450 120 1700 60" stroke="#9fb4ff" strokeOpacity=".08" strokeWidth="160" fill="none" filter="url(#st-cloudf)" />}
      <g className="st-cloudbank" opacity={DARK_SKIES.has(kind) ? 0.06 : 0.16}>
        <ellipse cx="300" cy="190" rx="360" ry="34" fill={mix(b, "#ffffff", 0.55)} filter="url(#st-cloudf)" />
        <ellipse cx="1180" cy="130" rx="420" ry="30" fill={mix(b, "#ffffff", 0.5)} filter="url(#st-cloudf)" />
        <ellipse cx="820" cy="300" rx="300" ry="22" fill={mix(b, "#ffffff", 0.45)} filter="url(#st-cloudf)" />
      </g>
    </g>
  );
}

const NAME_ICONS = [["☀️", "Sun"], ["🌙", "Moon"], ["⛰️", "Mountain"], ["🌊", "Sea"], ["🌳", "Tree"], ["🐦", "Bird"], ["⭐", "Star"], ["💧", "Water"]];

function Art({ art }) {
  switch (art) {
    case "cosmos":
      return (
        <>
          <Sky kind="night" />
          <Stars n={220} seed={3} />
          <g className="st-spin-slow" style={{ transformOrigin: "800px 450px" }}>
            <ellipse cx="800" cy="450" rx="520" ry="160" fill="#4b3b8f" opacity=".25" filter="url(#st-blur)" />
            <ellipse cx="800" cy="450" rx="300" ry="90" fill="#9b7bd8" opacity=".25" filter="url(#st-blur)" />
            <ellipse cx="800" cy="450" rx="120" ry="40" fill="#fff4d6" opacity=".55" filter="url(#st-blur)" />
          </g>
          <circle cx="800" cy="450" r="40" fill="url(#st-glow)" className="st-pulse" />
          <Rays y={-80} o={0.06} />
        </>
      );
    case "angels":
    case "humble":
      return (
        <>
          <Sky kind="night" />
          <Stars n={120} seed={7} />
          <Rays y={-80} o={0.1} />
          {Array.from({ length: 3 }, (_, row) => Array.from({ length: 7 }, (_, i) => (
            <Orb key={`${row}-${i}`} x={260 + i * 180 + (row % 2) * 90} y={330 + row * 150} r={22 - row * 3} d={(i + row) * 0.35} className={art === "humble" ? "st-float st-dimmed" : "st-float"} />
          )))}
        </>
      );
    case "clay":
      return (
        <>
          <Sky kind="dawn" />
          <Stars n={60} seed={9} h={400} />
          <Ground color="#3a2414" y={700} />
          {Array.from({ length: 70 }, (_, i) => {
            const r = rng(i + 11);
            const sx = r() * W, sy = 700 + r() * 200;
            return <circle key={i} cx={sx} cy={sy} r={4 + r() * 8} fill={["#8a5a35", "#b07a4a", "#5d3b22", "#d2a06b"][i % 4]} className="st-gather" style={{ "--tx": `${800 - sx}px`, "--ty": `${560 - sy}px`, animationDelay: `${r() * 1.5}s` }} />;
          })}
          <Figure x={800} y={720} s={1.25} fill="url(#st-clay)" glow={false} className="st-form" />
        </>
      );
    case "spirit":
      return (
        <>
          <Sky kind="night" />
          <Stars n={140} seed={12} />
          <Rays y={-80} n={11} o={0.12} />
          <circle cx="800" cy="440" r="330" fill="none" stroke="#f3d58e" strokeOpacity=".25" strokeWidth="2" className="st-ripple" />
          <circle cx="800" cy="440" r="330" fill="none" stroke="#f3d58e" strokeOpacity=".25" strokeWidth="2" className="st-ripple" style={{ animationDelay: "1.2s" }} />
          <Ground color="#0c1712" y={740} />
          <Figure x={800} y={740} s={1.3} fill="url(#st-clay)" glow={false} />
          <Figure x={800} y={740} s={1.3} className="st-awaken" />
        </>
      );
    case "salam":
      return (
        <>
          <Sky kind="night" />
          <Stars n={120} seed={14} />
          <Ground color="#0c1712" y={760} />
          <Figure x={420} y={760} s={1.1} />
          {[[1040, 380], [1180, 330], [1320, 400], [1110, 500], [1260, 520], [1400, 300]].map(([x, y], i) => <Orb key={i} x={x} y={y} r={22} d={i * 0.3} />)}
          <text x={X(760)} y="430" textAnchor="middle" className="st-salam" fontSize={NARROW ? 50 : 76} fill="#f3d58e" fontFamily="Amiri Quran, Amiri, serif">السَّلَامُ عَلَيْكُمْ</text>
          {!NARROW && <path d="M520 470 C700 420 860 420 1000 450" stroke="#f3d58e" strokeOpacity=".5" strokeWidth="3" fill="none" strokeDasharray="10 14" className="st-dash" />}
        </>
      );
    case "names":
    case "knowledge":
      return (
        <>
          <Sky kind={art === "knowledge" ? "gold" : "night"} />
          <Stars n={120} seed={16} />
          <Ground color="#0c1712" y={790} />
          <Figure x={800} y={790} s={1} />
          <g className="st-orbit" style={{ transformOrigin: "800px 520px" }}>
            {NAME_ICONS.map(([e, label], i) => {
              const a = (i / NAME_ICONS.length) * Math.PI * 2;
              const x = 800 + Math.cos(a) * (NARROW ? 175 : 420), y = 520 + Math.sin(a) * (NARROW ? 260 : 230);
              return (
                <g key={label} transform={`translate(${x} ${y}) scale(${NARROW ? 0.7 : 1})`}>
                  <g className="st-counter" style={{ transformOrigin: "0 0" }}>
                    <circle r="54" fill="#ffffff" fillOpacity=".08" stroke="#f3d58e" strokeOpacity=".4" />
                    <text y="16" textAnchor="middle" fontSize="48">{e}</text>
                    {art === "knowledge" && <text y="92" textAnchor="middle" fontSize="28" fill="#f3d58e" className="st-appear" style={{ animationDelay: `${i * 0.35}s` }} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">{label}</text>}
                  </g>
                </g>
              );
            })}
          </g>
        </>
      );
    case "prostration":
      return (
        <>
          <Sky kind="night" />
          <Stars n={120} seed={18} />
          <Rays y={-80} o={0.08} />
          <Ground color="#0c1712" y={780} />
          <Figure x={800} y={780} s={0.9} />
          {Array.from({ length: 10 }, (_, i) => <Orb key={i} x={180 + i * 135 + (i >= 5 ? 90 : 0)} y={420} r={20} d={i * 0.1} className="st-bowdown" />)}
          <Flame x={1440} y={780} s={0.55} className="st-apart" />
        </>
      );
    case "pride":
      return (
        <>
          <Sky kind="fire" />
          <Stars n={50} seed={20} />
          <Ground color="#1a0705" y={800} />
          <Figure x={360} y={800} s={0.8} />
          <Flame x={1000} y={800} s={1.5} className="st-grow" />
          {Array.from({ length: 30 }, (_, i) => { const r = rng(i + 40); return <circle key={i} cx={850 + r() * 300} cy={800 - r() * 100} r={3 + r() * 4} fill="#ffb347" className="st-ember" style={{ animationDelay: `${r() * 3}s` }} />; })}
        </>
      );
    case "expelled":
      return (
        <>
          <Sky kind="fire" />
          <Rays y={-80} o={0.05} color="#ffffff" />
          <g className="st-fall-down"><Flame x={800} y={420} s={0.9} /></g>
          <path d="M800 120 L800 300" stroke="#3a0d0b" strokeWidth="80" strokeLinecap="round" opacity=".6" filter="url(#st-blur)" className="st-fall-down" />
        </>
      );
    case "vow":
      return (
        <>
          <Sky kind="fire" />
          <Ground color="#0f0504" y={790} />
          <Figure x={800} y={790} s={0.8} glow />
          <Smoke from={[80, 200]} to={[720, 560]} d={0} />
          <Smoke from={[1520, 180]} to={[880, 560]} d={0.6} />
          <Smoke from={[120, 860]} to={[700, 700]} d={1.2} />
          <Smoke from={[1500, 880]} to={[900, 700]} d={1.8} />
          {[["front", 800, 150], ["behind", 800, 880], ["right", 1460, 470], ["left", 140, 470]].map(([t, x, y]) => <text key={t} x={X(x)} y={y} textAnchor="middle" fill="#ff9a7a" fontSize="30" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" className="st-appear">{t}</text>)}
        </>
      );
    case "garden":
      return (
        <>
          <Sky kind="garden" />
          <circle cx="1250" cy="160" r="90" fill="url(#st-glow)" className="st-pulse" />
          <path d="M0 600 C300 520 600 620 900 560 C1200 500 1400 560 1600 520 L1600 900 L0 900 Z" fill="#2a8a62" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#1f6f50" />
          <path d="M-20 780 C300 740 520 820 820 780 C1120 740 1300 820 1620 770" stroke="#2f8fb0" strokeWidth="44" fill="none" opacity=".9" />
          <path d="M-20 780 C300 740 520 820 820 780 C1120 740 1300 820 1620 770" stroke="#8fe0ff" strokeWidth="22" fill="none" opacity=".55" />
          <path d="M-20 776 C300 736 520 816 820 776 C1120 736 1300 816 1620 766" stroke="#eafcff" strokeWidth="3" fill="none" strokeDasharray="60 90" className="st-river" opacity=".8" />
          <Tree x={240} y={640} s={0.9} />
          <Tree x={520} y={620} s={0.7} />
          <Tree x={1180} y={610} s={0.8} />
          <Tree x={1420} y={650} s={1} />
          <Figure x={780} y={730} s={0.55} />
          <Figure x={860} y={730} s={0.5} />
          {Array.from({ length: 18 }, (_, i) => { const r = rng(i + 70); return <circle key={i} cx={r() * W} cy={300 + r() * 300} r={4} fill="#fff7c2" className="st-firefly" style={{ animationDelay: `${r() * 4}s` }} />; })}
        </>
      );
    case "tree":
      return (
        <>
          <Sky kind="garden" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#1f6f50" />
          <ellipse cx="800" cy="700" rx={NARROW ? 150 : 330} ry="60" fill="none" stroke="#f3d58e" strokeWidth="4" strokeDasharray="14 16" className="st-dash" />
          <Tree x={800} y={700} s={1.3} glow />
          <Figure x={300} y={760} s={0.55} />
          <Figure x={380} y={760} s={0.5} />
        </>
      );
    case "whisper":
      return (
        <>
          <Sky kind="garden" />
          <rect width={W} height={H} fill="#000" opacity=".35" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#164f3a" />
          <Tree x={1100} y={690} s={1.2} glow />
          <Figure x={640} y={760} s={0.6} />
          <Figure x={720} y={760} s={0.55} />
          <Smoke from={[100, 200]} to={[640, 560]} d={0} />
          <Smoke from={[200, 880]} to={[700, 640]} d={0.8} />
          <Smoke from={[1500, 120]} to={[760, 540]} d={1.6} />
        </>
      );
    case "fall":
      return (
        <>
          <Sky kind="dawn" />
          <rect width={W} height={H} fill="#000" opacity=".3" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#103a2b" />
          <Figure x={740} y={760} s={0.75} pose="bow" glow={false} fill="#5b7f6f" />
          <Figure x={880} y={760} s={0.7} pose="bow" glow={false} fill="#5b7f6f" />
          {Array.from({ length: 26 }, (_, i) => { const r = rng(i + 90); return <g key={i} transform={`translate(${r() * W} -40)`}><path d="M0 0 C12 -14 30 -14 40 0 C30 14 12 14 0 0 Z" fill={["#2a9468", "#1f6f50", "#4fb386"][i % 3]} className="st-leaf" style={{ animationDelay: `${r() * 5}s`, "--dx": `${(r() - 0.5) * 300}px` }} /></g>; })}
        </>
      );
    case "repent":
      return (
        <>
          <Sky kind="night" />
          <Stars n={160} seed={22} />
          <Ground color="#0a1511" y={780} />
          <path d="M760 -20 L840 -20 L960 780 L640 780 Z" fill="#f3d58e" opacity=".12" className="st-beam" />
          <Figure x={740} y={780} s={0.8} pose="kneel" />
          <Figure x={870} y={780} s={0.75} pose="kneel" />
          {Array.from({ length: 30 }, (_, i) => { const r = rng(i + 120); return <circle key={i} cx={660 + r() * 280} cy={-20} r={2 + r() * 3} fill="#fff4c2" className="st-lightrain" style={{ animationDelay: `${r() * 4}s` }} />; })}
        </>
      );
    case "accepted":
      return (
        <>
          <Sky kind="gold" />
          <Stars n={80} seed={24} />
          <Rays y={-60} n={13} o={0.16} />
          <circle cx="800" cy="460" r="200" fill="url(#st-glow)" className="st-pulse" />
          <circle cx="800" cy="460" r="250" fill="none" stroke="#f3d58e" strokeOpacity=".3" strokeWidth="2" className="st-ripple" />
          <Ground color="#1a1406" y={790} />
          <Figure x={740} y={790} s={0.8} />
          <Figure x={860} y={790} s={0.75} />
        </>
      );
    case "descent":
      return (
        <>
          <Sky kind="earth" />
          <Stars n={80} seed={26} h={350} />
          <g className="st-approach" style={{ transformOrigin: "800px 1400px" }}>
            <circle cx="800" cy="1500" r="820" fill="#1b4d7a" />
            <path d="M200 900 C400 760 560 820 700 740 C860 660 1020 760 1200 700 C1300 670 1380 740 1420 820" fill="#2a7a4f" />
            <circle cx="800" cy="1500" r="820" fill="none" stroke="#9fd8ff" strokeOpacity=".5" strokeWidth="18" filter="url(#st-soft)" />
          </g>
          {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={(i * 260) % W} cy={150 + (i % 4) * 110} rx="180" ry="36" fill="#fff" opacity=".18" className="st-cloud" style={{ animationDelay: `${i * 0.7}s` }} />)}
          <circle cx="800" cy="300" r="6" fill="#fff" className="st-pulse" />
          <circle cx="830" cy="310" r="5" fill="#fff" className="st-pulse" />
        </>
      );
    case "earth":
      return (
        <>
          <Sky kind="earth" />
          <circle cx="800" cy="620" r="150" fill="#ffd89a" className="st-sunrise" />
          <path d="M0 640 C300 560 600 660 900 600 C1200 540 1400 620 1600 580 L1600 900 L0 900 Z" fill="#20362c" />
          <path d="M0 740 C300 690 600 760 900 720 C1200 680 1400 740 1600 700 L1600 900 L0 900 Z" fill="#14241d" />
          <Figure x={800} y={610} s={0.6} />
          {Array.from({ length: 60 }, (_, i) => { const r = rng(i + 140); return <circle key={i} cx={r() * W} cy={700 + r() * 190} r={2.5} fill="#ffe9a8" className="st-spread" style={{ animationDelay: `${1 + r() * 4}s` }} />; })}
        </>
      );
    case "lesson":
      return (
        <>
          <Sky kind="night" />
          <Stars n={160} seed={28} />
          <g opacity=".9"><Flame x={420} y={760} s={0.6} className="st-fade-down" /></g>
          <Ground color="#0a1511" y={760} />
          <Figure x={1180} y={760} s={0.9} pose="kneel" />
          <path d={`M${X(1150)} -20 L${X(1210)} -20 L${X(1300)} 760 L${X(1060)} 760 Z`} fill="#f3d58e" opacity=".12" className="st-beam" />
          <text x={X(420)} y="300" textAnchor="middle" fill="#ff9a7a" fontSize="30" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">pride</text>
          <text x={X(1180)} y="300" textAnchor="middle" fill="#f3d58e" fontSize="30" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">repentance</text>
        </>
      );
    case "next":
      return (
        <>
          <Sky kind="night" />
          <Stars n={240} seed={30} />
          <circle cx="800" cy="420" r="8" fill="#fff" className="st-rise-star" />
          <circle cx="800" cy="420" r="120" fill="url(#st-glow)" className="st-rise-star" />
          <path d="M0 760 C400 700 800 780 1200 720 C1400 690 1500 740 1600 720 L1600 900 L0 900 Z" fill="#071019" />
        </>
      );
    case "lightborn":
      return (
        <>
          <Sky kind="night" />
          <Stars n={160} seed={31} />
          <Rays y={-80} n={13} o={0.1} />
          <circle cx="800" cy="300" r="140" fill="url(#st-glow)" className="st-pulse" />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return <Orb key={i} x={800 + Math.cos(a) * 520} y={450 + Math.sin(a) * 260} r={16} d={i * 0.2} className="st-burst" />;
          })}
          <g opacity=".85"><Flame x={X(260) === 260 ? 260 : 600} y={860} s={0.35} /></g>
          <Figure x={NARROW ? 1000 : 1340} y={860} s={0.45} fill="url(#st-clay)" glow={false} className="st-appear" />
          {!NARROW && [["light", 800, 130, "#fff4d6"], ["fire", 260, 560, "#ff9a7a"], ["clay", 1340, 560, "#d2a06b"]].map(([t, x, y, c]) => (
            <text key={t} x={x} y={y} textAnchor="middle" fill={c} fontSize="30" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" className="st-appear" style={{ animationDelay: "1.2s" }}>{t}</text>
          ))}
        </>
      );
    case "worship":
      return (
        <>
          <Sky kind="night" />
          <Stars n={200} seed={33} />
          {[0, 1, 2].map((ring) => (
            <g key={ring} className={ring % 2 ? "st-orbit-rev" : "st-orbit"} style={{ transformOrigin: "800px 450px", animationDuration: `${40 + ring * 20}s` }}>
              {Array.from({ length: 10 + ring * 4 }, (_, i) => {
                const n = 10 + ring * 4, a = (i / n) * Math.PI * 2, rx = (NARROW ? 160 : 260) + ring * (NARROW ? 70 : 140), ry = 110 + ring * 70;
                return <circle key={i} cx={800 + Math.cos(a) * rx} cy={450 + Math.sin(a) * ry} r={7 - ring} fill="#fff4d6" className="st-tw" style={{ animationDelay: `${i * 0.2}s` }} />;
              })}
            </g>
          ))}
          <circle cx="800" cy="450" r="90" fill="url(#st-glow)" className="st-pulse" />
        </>
      );
    case "fireworld":
      return (
        <>
          <Sky kind="fire" />
          <Ground color="#120403" y={780} />
          <Flame x={400} y={800} s={0.9} />
          <Flame x={800} y={800} s={1.3} className="st-grow" />
          <Flame x={1200} y={800} s={0.8} />
          {Array.from({ length: 50 }, (_, i) => { const r = rng(i + 200); return <circle key={i} cx={X(200 + r() * 1200)} cy={820 - r() * 80} r={2 + r() * 4} fill="#ffb347" className="st-ember" style={{ animationDelay: `${r() * 3}s` }} />; })}
        </>
      );
    case "wait":
      return (
        <>
          <Sky kind="dawn" />
          <Stars n={140} seed={35} h={500} />
          <Ground color="#24170d" y={760} />
          <ellipse cx="800" cy="760" rx={S(320)} ry="40" fill="url(#st-glow)" opacity=".5" className="st-pulse" />
          {Array.from({ length: 9 }, (_, i) => <Orb key={i} x={300 + i * 125} y={260 + (i % 2) * 50} r={14} d={i * 0.3} />)}
          <circle cx="800" cy="760" r="6" fill="#fff4d6" className="st-rise-star" />
        </>
      );
    case "handful":
      return (
        <>
          <Sky kind="earth" />
          <path d="M0 620 C200 560 400 640 560 600 L560 900 L0 900 Z" fill="#e8d3a0" />
          <path d="M520 640 C700 580 900 660 1080 620 L1080 900 L520 900 Z" fill="#7a4a2a" />
          <path d="M1040 600 C1240 560 1400 640 1600 590 L1600 900 L1040 900 Z" fill="#2b1a10" />
          {Array.from({ length: 90 }, (_, i) => {
            const r = rng(i + 300); const zone = i % 3;
            const sx = zone * 533 + r() * 533, sy = 680 + r() * 200;
            return <circle key={i} cx={sx} cy={sy} r={4 + r() * 6} fill={["#f1e0b0", "#b07a4a", "#3d2616"][zone]} className="st-lift" style={{ "--tx": `${800 - sx}px`, "--ty": `${330 - sy}px`, animationDelay: `${r() * 2}s` }} />;
          })}
          <circle cx="800" cy="320" r="110" fill="url(#st-glow)" opacity=".7" className="st-pulse" />
        </>
      );
    case "dust":
      return (
        <>
          <Sky kind="dawn" />
          <Stars n={80} seed={37} h={400} />
          <Ground color="#3a2414" y={720} />
          {Array.from({ length: 120 }, (_, i) => { const r = rng(i + 340); return <circle key={i} cx={X(400 + r() * 800)} cy={720 - r() * 260} r={1.5 + r() * 3} fill="#d9b483" opacity=".8" className="st-drift" style={{ animationDelay: `${r() * 5}s`, "--dx": `${(r() - 0.5) * 120}px` }} />; })}
          <text x="800" y="300" textAnchor="middle" fill="#f3d58e" fontSize={NARROW ? 70 : 110} fontFamily="Amiri Quran, Amiri, serif" className="st-salam">كُن</text>
        </>
      );
    case "mud":
    case "pottery":
      return (
        <>
          <Sky kind={art === "mud" ? "dawn" : "earth"} />
          {art === "pottery" && <circle cx="1250" cy="200" r="90" fill="#ffd89a" className="st-pulse" />}
          <Ground color={art === "mud" ? "#2a1a0e" : "#5a3a1e"} y={740} />
          {art === "mud" && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={X(560 + i * 36)} cy={750 + (i % 3) * 12} r={10} fill="#4a2f1a" className="st-bubble" style={{ animationDelay: `${i * 0.35}s` }} />)}
          <Figure x={800} y={740} s={1.15} fill={art === "mud" ? "#3d2616" : "url(#st-clay)"} glow={false} className={art === "mud" ? "st-form" : ""} />
          {art === "pottery" && [0, 1, 2].map((i) => <circle key={i} cx="800" cy="500" r="200" fill="none" stroke="#ffe0a8" strokeWidth="3" className="st-ripple" style={{ animationDelay: `${i * 1.2}s` }} />)}
        </>
      );
    case "roam":
      return (
        <>
          <Sky kind="dawn" />
          <rect width={W} height={H} fill="#000" opacity=".3" />
          <Ground color="#1e130a" y={760} />
          <Figure x={800} y={760} s={1.05} fill="url(#st-clay)" glow={false} />
          <ellipse cx="800" cy="760" rx={S(330)} ry="60" fill="none" stroke="#c2321b" strokeOpacity=".5" strokeWidth="3" strokeDasharray="12 18" className="st-dash" />
          <g className="st-circle-around" style={{ transformOrigin: "800px 760px" }}><Flame x={800 + 330} y={760} s={0.3} /></g>
        </>
      );
    case "awaken":
      return (
        <>
          <Sky kind="dawn" />
          <Stars n={100} seed={39} h={450} />
          <circle cx="800" cy="900" r="420" fill="url(#st-glow)" opacity=".5" className="st-sunrise" />
          <Ground color="#0f1a14" y={770} />
          <Figure x={800} y={770} s={1.1} fill="url(#st-clay)" glow={false} />
          <Figure x={800} y={770} s={1.1} className="st-awaken" />
          {[0, 1].map((i) => <circle key={i} cx="800" cy="480" r="160" fill="none" stroke="#fff4d6" strokeWidth="3" className="st-ripple" style={{ animationDelay: `${2 + i * 1.5}s` }} />)}
        </>
      );
    case "sneeze":
      return (
        <>
          <Sky kind="gold" />
          <Stars n={80} seed={41} />
          <Ground color="#1a1406" y={780} />
          <Figure x={800} y={780} s={1} />
          {[0, 1, 2].map((i) => <circle key={i} cx={X(800)} cy="480" r="120" fill="none" stroke="#f3d58e" strokeWidth="3" className="st-ripple" style={{ animationDelay: `${i * 0.9}s` }} />)}
          <text x={X(800)} y="230" textAnchor="middle" fill="#f3d58e" fontSize={NARROW ? 56 : 80} fontFamily="Amiri Quran, Amiri, serif" className="st-salam">الْحَمْدُ لِلَّهِ</text>
          {Array.from({ length: 24 }, (_, i) => { const r = rng(i + 380); return <circle key={i} cx={X(500 + r() * 600)} cy={-20} r={2 + r() * 3} fill="#fff4c2" className="st-lightrain" style={{ animationDelay: `${1.5 + r() * 4}s` }} />; })}
        </>
      );
    case "tall":
      return (
        <>
          <Sky kind="earth" />
          <Ground color="#20362c" y={820} />
          <Tree x={380} y={820} s={0.9} />
          <Tree x={1250} y={820} s={0.8} />
          <Figure x={800} y={820} s={2.6} className="st-rise-tall" />
          {!NARROW && <>
            <path d="M1060 820 L1060 120" stroke="#f3d58e" strokeWidth="3" strokeDasharray="10 10" className="st-dash" />
            <text x="1080" y="470" fill="#f3d58e" fontSize="30" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" className="st-appear" style={{ animationDelay: "2s" }}>60 cubits</text>
          </>}
        </>
      );
    case "friday":
      return (
        <>
          <Sky kind="earth" />
          <circle cx="800" cy="640" r="170" fill="#ffd89a" className="st-sunrise" />
          <Rays x={800} y={620} n={15} o={0.12} color="#ffe0a8" />
          <path d="M0 660 C300 600 600 690 900 640 C1200 590 1400 650 1600 620 L1600 900 L0 900 Z" fill="#20362c" />
          <text x="800" y="230" textAnchor="middle" fill="#fff4d6" fontSize={NARROW ? 64 : 96} fontFamily="Amiri Quran, Amiri, serif" className="st-salam">الجُمُعَة</text>
          <Figure x={800} y={660} s={0.5} />
        </>
      );
    case "honour":
      return (
        <>
          <Sky kind="night" />
          <Stars n={160} seed={43} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={X(800) - S(260 - i * 45)} y={760 - i * 70} width={S((260 - i * 45) * 2)} height="70" fill="#1f6f50" opacity={0.35 + i * 0.12} className="st-appear" style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
          <Figure x={800} y={410} s={0.55} className="st-appear" />
          <circle cx="800" cy="300" r="120" fill="url(#st-glow)" className="st-pulse" />
        </>
      );
    case "rebel":
      return (
        <>
          <Sky kind="night" />
          <Stars n={120} seed={45} />
          {Array.from({ length: 8 }, (_, i) => <Orb key={i} x={240 + i * 150} y={360} r={18} d={i * 0.2} className="st-bowdown" />)}
          <Ground color="#0c0606" y={780} />
          <Flame x={1360} y={780} s={0.75} className="st-tremble" />
          <circle cx={X(1360)} cy="600" r="210" fill="none" stroke="#c2321b" strokeWidth="3" strokeDasharray="8 12" className="st-dash" />
        </>
      );
    case "hourglass":
      return (
        <>
          <Sky kind="fire" />
          <Stars n={60} seed={47} />
          <g transform={`translate(800 450) scale(${NARROW ? 0.8 : 1})`}>
            <path d="M-150 -260 L150 -260 L20 0 L150 260 L-150 260 L-20 0 Z" fill="#ffffff" fillOpacity=".05" stroke="#f3d58e" strokeOpacity=".7" strokeWidth="5" />
            <rect x="-170" y="-280" width="340" height="22" rx="8" fill="#5a3a1e" />
            <rect x="-170" y="258" width="340" height="22" rx="8" fill="#5a3a1e" />
            <path d="M-120 -230 L120 -230 L20 -20 L-20 -20 Z" fill="#e8a35b" className="st-sand-top" />
            <path d="M-130 250 L130 250 L0 120 Z" fill="#e8a35b" className="st-sand-bottom" />
            <line x1="0" y1="-10" x2="0" y2="240" stroke="#e8a35b" strokeWidth="4" strokeDasharray="6 8" className="st-dash" />
          </g>
          <g opacity=".7"><Flame x={X(1350) === 1350 ? 1350 : 1150} y={800} s={0.4} /></g>
        </>
      );
    case "shield":
      return (
        <>
          <Sky kind="night" />
          <Stars n={140} seed={49} />
          <Ground color="#0a1511" y={780} />
          <Figure x={760} y={780} s={0.75} pose="kneel" />
          <Figure x={880} y={780} s={0.7} />
          <path d={`M${X(820)} 210 C${X(1180)} 240 ${X(1180)} 760 ${X(1180)} 780 L${X(460)} 780 C${X(460)} 760 ${X(460)} 240 ${X(820)} 210 Z`} fill="#9fd8ff" fillOpacity=".08" stroke="#9fd8ff" strokeOpacity=".6" strokeWidth="4" className="st-pulse" />
          <Smoke from={[60, 200]} to={[440, 520]} d={0} />
          <Smoke from={[1540, 200]} to={[1200, 520]} d={0.8} />
          {[[440, 520], [1200, 520]].map(([x, y], i) => <circle key={i} cx={X(x)} cy={y} r="40" fill="#9fd8ff" opacity=".4" className="st-ripple" style={{ animationDelay: `${i * 0.8 + 2}s` }} />)}
        </>
      );
    case "pair":
      return (
        <>
          <Sky kind="garden" />
          <circle cx="800" cy="380" r="220" fill="url(#st-glow)" opacity=".6" className="st-pulse" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#1f6f50" />
          <Figure x={720} y={760} s={0.8} />
          <Figure x={880} y={760} s={0.72} className="st-appear" />
          {Array.from({ length: 16 }, (_, i) => { const r = rng(i + 420); return <circle key={i} cx={X(500 + r() * 600)} cy={300 + r() * 300} r={4} fill="#fff7c2" className="st-firefly" style={{ animationDelay: `${r() * 4}s` }} />; })}
        </>
      );
    case "bliss":
      return (
        <>
          <Sky kind="garden" />
          <circle cx="1250" cy="160" r="90" fill="url(#st-glow)" />
          <path d="M0 620 C300 560 600 650 900 600 C1200 550 1400 610 1600 570 L1600 900 L0 900 Z" fill="#2a8a62" />
          <path d="M-20 780 C300 740 520 820 820 780 C1120 740 1300 820 1620 770" stroke="#8fe0ff" strokeWidth="30" fill="none" strokeDasharray="40 30" className="st-river" opacity=".9" />
          <Tree x={300} y={640} s={1} />
          <Tree x={1000} y={630} s={0.8} />
          <Tree x={1380} y={660} s={1.05} />
          {Array.from({ length: 22 }, (_, i) => { const r = rng(i + 440); return <circle key={i} cx={r() * W} cy={250 + r() * 380} r={4} fill="#fff7c2" className="st-firefly" style={{ animationDelay: `${r() * 4}s` }} />; })}
        </>
      );
    case "warning":
      return (
        <>
          <Sky kind="garden" />
          <rect width={W} height={H} fill="#000" opacity=".2" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#1a5c43" />
          <Figure x={700} y={760} s={0.62} />
          <Figure x={790} y={760} s={0.56} />
          <circle cx={X(750)} cy="560" r="230" fill="none" stroke="#f3d58e" strokeWidth="3" className="st-ripple" />
          <g opacity=".5"><Flame x={1400} y={300} s={0.25} className="st-tremble" /></g>
          <Smoke from={[1500, 260]} to={[1100, 400]} d={0} dark={false} />
        </>
      );
    case "oath":
      return (
        <>
          <Sky kind="garden" />
          <rect width={W} height={H} fill="#000" opacity=".45" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#123d2e" />
          <Tree x={1120} y={690} s={1.1} glow />
          <Figure x={620} y={760} s={0.6} />
          <Figure x={700} y={760} s={0.55} />
          {!NARROW && ["“I am a sincere adviser”", "“live forever”", "“become angels”"].map((t, i) => (
            <text key={t} x={260 + i * 30} y={200 + i * 90} fill="#ff9a7a" fontSize="30" fontStyle="italic" fontFamily="Plus Jakarta Sans, sans-serif" className="st-whisper-text" style={{ animationDelay: `${i * 1.3}s` }}>{t}</text>
          ))}
          <Smoke from={[80, 250]} to={[620, 560]} d={0.4} />
          <Smoke from={[300, 880]} to={[700, 640]} d={1.4} />
        </>
      );
    case "forget":
      return (
        <>
          <Sky kind="garden" />
          <rect width={W} height={H} fill="#000" opacity=".4" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#123d2e" />
          <Figure x={760} y={760} s={0.7} />
          <text x={X(780)} y="300" textAnchor="middle" fill="#f3d58e" fontSize={NARROW ? 40 : 60} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" className="st-fade">the promise</text>
          {Array.from({ length: 20 }, (_, i) => { const r = rng(i + 460); return <circle key={i} cx={X(560 + r() * 440)} cy={260 + r() * 80} r={3} fill="#f3d58e" className="st-drift" style={{ animationDelay: `${1 + r() * 3}s`, "--dx": `${(r() - 0.5) * 300}px` }} />; })}
        </>
      );
    case "call":
      return (
        <>
          <Sky kind="night" />
          <Stars n={100} seed={51} />
          <rect width={W} height={H} fill="#000" opacity=".25" />
          <path d="M0 700 C300 640 600 720 900 680 C1200 640 1400 700 1600 660 L1600 900 L0 900 Z" fill="#0d2a20" />
          <Tree x={1250} y={690} s={0.9} />
          <Figure x={740} y={760} s={0.7} pose="bow" glow={false} fill="#5b7f6f" />
          <Figure x={860} y={760} s={0.66} pose="bow" glow={false} fill="#5b7f6f" />
          {[0, 1, 2].map((i) => <circle key={i} cx="800" cy="-40" r="300" fill="none" stroke="#f3d58e" strokeWidth="4" className="st-wave-down" style={{ animationDelay: `${i * 1.3}s` }} />)}
        </>
      );
    case "livedie":
      return (
        <>
          <Sky kind="earth" />
          <circle cx="800" cy="560" r="130" fill="#ffd89a" className="st-daycycle" style={{ transformOrigin: "800px 1100px" }} />
          <path d="M0 640 C300 570 600 660 900 610 C1200 560 1400 620 1600 590 L1600 900 L0 900 Z" fill="#20362c" />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} className="st-cycle" style={{ animationDelay: `${i * 0.8}s` }}><Figure x={320 + i * 160} y={690} s={0.3} glow={false} /></g>
          ))}
          <path d="M0 760 C300 720 600 790 900 750 C1200 710 1400 770 1600 740 L1600 900 L0 900 Z" fill="#14241d" />
        </>
      );
    case "guidance":
      return (
        <>
          <Sky kind="night" />
          <Stars n={220} seed={53} />
          <path d={`M${X(800)} 900 C${X(780)} 700 ${X(860)} 560 ${X(800)} 300`} stroke="#f3d58e" strokeWidth="10" fill="none" strokeDasharray="1 26" strokeLinecap="round" className="st-dash" />
          <circle cx={X(800)} cy="260" r="20" fill="#fff" />
          <circle cx={X(800)} cy="260" r="160" fill="url(#st-glow)" className="st-pulse" />
          <Ground color="#071019" y={820} />
          <Figure x={800} y={840} s={0.5} />
        </>
      );
    case "chosen":
      return (
        <>
          <Sky kind="gold" />
          <Stars n={100} seed={55} />
          <Rays y={-80} n={15} o={0.18} />
          <path d={`M${X(740)} -20 L${X(860)} -20 L${X(960)} 790 L${X(640)} 790 Z`} fill="#fff4d6" opacity=".18" className="st-beam" />
          <Ground color="#1a1406" y={790} />
          <Figure x={800} y={790} s={0.95} />
          {[0, 1].map((i) => <circle key={i} cx={X(800)} cy="560" r="200" fill="none" stroke="#f3d58e" strokeWidth="3" className="st-ripple" style={{ animationDelay: `${i * 1.8}s` }} />)}
        </>
      );
    case "covenant":
      return (
        <>
          <Sky kind="night" />
          <Stars n={140} seed={57} />
          <circle cx="800" cy="200" r="120" fill="url(#st-glow)" className="st-pulse" />
          {Array.from({ length: 120 }, (_, i) => {
            const r = rng(i + 500);
            const row = Math.floor(i / 20), col = i % 20;
            return <circle key={i} cx={X(120 + col * 72 + (row % 2) * 36)} cy={420 + row * 70} r={6 - row * 0.5} fill="#fff4d6" className="st-appear" style={{ animationDelay: `${r() * 2.5}s` }} />;
          })}
          <text x="800" y="350" textAnchor="middle" fill="#f3d58e" fontSize={NARROW ? 40 : 56} fontFamily="Amiri Quran, Amiri, serif" className="st-salam">بَلَىٰ</text>
        </>
      );
    case "offering":
      return (
        <>
          <Sky kind="dawn" />
          <Stars n={80} seed={59} h={400} />
          <Ground color="#1c140c" y={780} />
          <rect x={X(500) - S(70)} y={720} width={S(140)} height="60" fill="#5a3a1e" />
          <rect x={X(1100) - S(70)} y={720} width={S(140)} height="60" fill="#5a3a1e" />
          <path d={`M${X(500) - 60} -20 L${X(500) + 60} -20 L${X(500) + 90} 720 L${X(500) - 90} 720 Z`} fill="#fff4d6" opacity=".2" className="st-beam" />
          <circle cx={X(500)} cy="690" r="70" fill="url(#st-glow)" className="st-pulse" />
          <Figure x={380} y={780} s={0.6} pose="kneel" />
          <Figure x={1220} y={780} s={0.6} fill="url(#st-dark-figure)" glow={false} />
          <text x={X(500)} y="230" textAnchor="middle" fill="#f3d58e" fontSize="28" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" className="st-appear" style={{ animationDelay: "1.5s" }}>{NARROW ? "" : "accepted"}</text>
        </>
      );
    case "brothers":
      return (
        <>
          <Sky kind="dawn" />
          <rect width={W} height={H} fill="#000" opacity=".25" />
          <Ground color="#1c140c" y={780} />
          <circle cx={X(1300)} cy="560" r="260" fill="#c2321b" opacity=".25" filter="url(#st-blur)" className="st-pulse" />
          <Figure x={300} y={780} s={0.85} />
          <Figure x={1300} y={780} s={0.85} fill="#4a2e2a" glow={false} className="st-tremble" />
          <path d={`M${X(800)} 120 L${X(800)} 780`} stroke="#f3d58e" strokeOpacity=".4" strokeWidth="3" strokeDasharray="10 12" className="st-dash" />
          <circle cx={X(300)} cy="560" r="200" fill="none" stroke="#9fd8ff" strokeOpacity=".6" strokeWidth="3" className="st-ripple" />
        </>
      );
    case "dark":
      return (
        <>
          <Sky kind="fire" />
          <rect width={W} height={H} fill="#000" opacity=".55" className="st-darken" />
          <Ground color="#080303" y={780} />
          <circle cx={X(1300)} cy="600" r="240" fill="#c2321b" opacity=".3" filter="url(#st-blur)" />
          <Figure x={1300} y={780} s={0.85} fill="#3a2422" glow={false} />
          <g className="st-fade"><Orb x={320} y={380} r={30} className="" /></g>
          <circle cx={X(320)} cy="380" r="7" fill="#fff" className="st-rise-up" />
        </>
      );
    case "crow":
      return (
        <>
          <Sky kind="dawn" />
          <rect width={W} height={H} fill="#000" opacity=".3" />
          <Ground color="#1c140c" y={780} />
          <circle cx="800" cy="200" r="120" fill="#ffd89a" opacity=".5" filter="url(#st-blur)" />
          <Figure x={300} y={780} s={0.8} pose="kneel" fill="#4a3a34" glow={false} />
          <g className="st-crow-fly"><g transform={`translate(${X(1260)} 420) scale(${S(1.3)})`}>
            <path className="st-wing" d="M0 0 C-40 -50 -110 -60 -150 -30 C-100 -30 -60 -10 -20 10 Z" fill="#0b0b0b" />
            <ellipse cx="0" cy="10" rx="60" ry="26" fill="#111" />
            <circle cx="52" cy="-6" r="18" fill="#111" />
            <path d="M66 -8 L94 0 L66 6 Z" fill="#222" />
            <path d="M-56 10 L-100 30 L-56 26 Z" fill="#111" />
          </g></g>
          {Array.from({ length: 16 }, (_, i) => { const r = rng(i + 540); return <circle key={i} cx={X(1200 + r() * 140)} cy={460} r={4 + r() * 4} fill="#8a5a35" className="st-scratch" style={{ animationDelay: `${r() * 2}s`, "--dx": `${(r() - 0.5) * 120}px` }} />; })}
        </>
      );
    case "lives":
      return (
        <>
          <Sky kind="night" />
          <Stars n={100} seed={61} />
          {Array.from({ length: 60 }, (_, i) => {
            const r = rng(i + 580);
            return <circle key={i} cx={X(800 + (r() - 0.5) * 1300)} cy={300 + r() * 450} r={5} fill="#fff4d6" className="st-spread" style={{ animationDelay: `${0.5 + r() * 3}s` }} />;
          })}
          <circle cx="800" cy="450" r="16" fill="#fff" />
          <circle cx="800" cy="450" r="130" fill="url(#st-glow)" className="st-pulse" />
          {[0, 1, 2].map((i) => <circle key={i} cx="800" cy="450" r="300" fill="none" stroke="#f3d58e" strokeWidth="2" className="st-ripple" style={{ animationDelay: `${i * 1.2}s` }} />)}
        </>
      );
    case "first":
      return (
        <>
          <Sky kind="fire" />
          <rect width={W} height={H} fill="#000" opacity=".45" />
          <Ground color="#080303" y={800} />
          <circle cx="800" cy="300" r="320" fill="#c2321b" opacity=".2" filter="url(#st-blur)" />
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} className="st-appear" style={{ animationDelay: `${i * 0.25}s` }}><Figure x={200 + i * 150} y={420} s={0.42 - i * 0.025} fill="#5a3a36" glow={false} /></g>
          ))}
          <path d={`M${X(200)} 200 L${X(1400)} 200`} stroke="#c2321b" strokeOpacity=".6" strokeWidth="4" strokeDasharray="1400" className="st-draw" />
        </>
      );
    case "chosenline":
      return (
        <>
          <Sky kind="gold" />
          <Stars n={140} seed={63} />
          <path d={`M${X(160)} 400 C${X(500)} 300 ${X(1100)} 300 ${X(1440)} 400`} stroke="#f3d58e" strokeWidth="4" fill="none" strokeDasharray="1600" className="st-draw" />
          {[["Adam", 160], ["Nuh", 560], ["Ibrahim", 1040], ["'Imran", 1440]].map(([n, x], i) => (
            <g key={n} className="st-appear" style={{ animationDelay: `${0.5 + i * 0.8}s` }}>
              <circle cx={X(x)} cy={x === 160 || x === 1440 ? 400 : 332} r="18" fill="#fff4d6" />
              <circle cx={X(x)} cy={x === 160 || x === 1440 ? 400 : 332} r="80" fill="url(#st-glow)" />
              <text x={X(x)} y={x === 160 || x === 1440 ? 470 : 402} textAnchor="middle" fill="#fff4d6" fontSize={NARROW ? 22 : 32} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">{n}</text>
            </g>
          ))}
        </>
      );
    case "heaven":
      return (
        <>
          <Sky kind="night" />
          <Stars n={260} seed={65} />
          <Rays y={-80} n={13} o={0.1} />
          <path d={`M${X(800)} 900 L${X(800)} 100`} stroke="#fff4d6" strokeWidth="6" strokeDasharray="1 20" strokeLinecap="round" className="st-dash" />
          <Figure x={800} y={560} s={0.6} />
          {Array.from({ length: 10 }, (_, i) => <circle key={`r${i}`} cx={X(1060 + (i % 5) * 70)} cy={380 + Math.floor(i / 5) * 80} r="10" fill="#fff4d6" className="st-float" style={{ animationDelay: `${i * 0.3}s` }} />)}
          {Array.from({ length: 10 }, (_, i) => <circle key={`l${i}`} cx={X(260 + (i % 5) * 70)} cy={380 + Math.floor(i / 5) * 80} r="10" fill="#3a2a2a" stroke="#6a4a4a" className="st-float" style={{ animationDelay: `${i * 0.3}s` }} />)}
        </>
      );
    default:
      return MORE[art] ? MORE[art](HELP) : PROPHET_SCENES[art] ? PROPHET_SCENES[art](HELP) : FAMILY_SCENES[art] ? FAMILY_SCENES[art](HELP) : EGYPT_SCENES[art] ? EGYPT_SCENES[art](HELP) : MUSA_SCENES[art] ? MUSA_SCENES[art](HELP) : KING_SCENES[art] ? KING_SCENES[art](HELP) : SEA_SCENES[art] ? SEA_SCENES[art](HELP) : MARYAM_SCENES[art] ? MARYAM_SCENES[art](HELP) : MUHAMMAD_SCENES[art] ? MUHAMMAD_SCENES[art](HELP) : <Sky kind="night" />;
  }
}

// The shared pieces handed to the scenes in ScenesMore.jsx.
const HELP = { W, H, X, S, rng, Figure, Walk, Throw, Fall, Orb, Flame, Ground, Tree, Rays, Smoke, Stars, Sky, get narrow() { return NARROW; } };

// The same finishing layer on every scene: drifting dust in the light, a warm
// light leak, a vignette and a fine film grain.
function Finish() {
  const dust = useMemo(() => {
    const r = rng(404);
    return Array.from({ length: 9 }, () => ({ x: r() * W, y: 120 + r() * 640, r: 14 + r() * 34, d: r() * 8, t: 10 + r() * 8 }));
  }, []);
  return (
    <g pointerEvents="none">
      <rect width={W} height={H} fill="url(#st-leak)" className="st-leak" style={{ mixBlendMode: "screen" }} />
      {dust.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="url(#st-bokeh)" className="st-bokeh" style={{ animationDelay: `${b.d}s`, animationDuration: `${b.t}s` }} />)}
      <rect x="-600" y="-100" width="500" height={H + 200} fill="url(#st-sweep)" className="st-sweep" style={{ mixBlendMode: "screen" }} />
      <rect width={W} height={H} fill="url(#st-vig)" />
      <rect width={W} height={H} filter="url(#st-grain)" opacity=".07" style={{ mixBlendMode: "overlay" }} />
    </g>
  );
}

export default function Scene({ art, narrow }) {
  NARROW = narrow ?? (typeof window !== "undefined" && window.innerWidth < 700);
  // The scene is drawn twice: the back layer shows only the sky and stars,
  // the front layer everything else. Each layer is its own GPU layer, so the
  // camera can glide them at different speeds smoothly (parallax).
  return (
    <NarrowCtx.Provider value={NARROW}>
    <div className="st-scene">
      <svg className="st-svg st-far-layer" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Defs />
        <StillCtx.Provider value><g className="st-cam"><Art art={art} /></g></StillCtx.Provider>
      </svg>
      <svg className="st-svg st-main-layer" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Defs />
        <g className="st-cam"><Art art={art} /></g>
      </svg>
      <svg className="st-svg st-finish" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Defs />
        <Finish />
      </svg>
    </div>
    </NarrowCtx.Provider>
  );
}
