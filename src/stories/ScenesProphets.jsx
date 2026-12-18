// Animated scenes for Hud, Salih, Ibrahim, Lut and Isma'il. Same rules as
// Scenes.jsx: people only as faceless silhouettes, angels only as light, and
// the Prophet Muhammad ﷺ is never drawn at all (his scenes show only places
// and words). The shared pieces arrive as `k`.
import { useLegs } from "./Live.jsx";
import { Label, Glyph, Crowd, Statue, House, Book, Sea, Rain, Clouds, Mountain, SunMoon, Rings, Animals } from "./ScenesMore.jsx";

/* ---------------- Building blocks ---------------- */
const rnd = (k, seed) => k.rng(seed);

// Sky + stars + sun/moon + ground in one call.
function B(k, sky = "night", { stars = 0, seed = 1, sun, moon, ground, gy = 790, rays } = {}) {
  return (
    <>
      <k.Sky kind={sky} />
      {stars > 0 && <k.Stars n={stars} seed={seed} />}
      {rays && <k.Rays y={-80} n={11} o={rays} />}
      {sun && <SunMoon k={k} x={sun[0]} y={sun[1]} r={sun[2] || 70} />}
      {moon && <SunMoon k={k} x={moon[0]} y={moon[1]} moon r={moon[2] || 60} />}
      {ground === "dunes" ? <Dunes k={k} y={gy} /> : ground ? <k.Ground color={ground} y={gy} /> : null}
    </>
  );
}

function Dunes({ k, y = 760, tint = 0 }) {
  const c = [["#8a4b22", "#6b3618", "#4a240f"], ["#5a3a26", "#43291a", "#2c1a10"]][tint];
  return (
    <g>
      <path d={`M0 ${y - 60} C250 ${y - 160} 500 ${y - 20} 800 ${y - 90} C1100 ${y - 170} 1350 ${y - 40} 1600 ${y - 110} L1600 900 L0 900 Z`} fill={c[0]} />
      <path d={`M0 ${y} C300 ${y - 80} 650 ${y + 20} 950 ${y - 50} C1200 ${y - 100} 1400 ${y - 10} 1600 ${y - 30} L1600 900 L0 900 Z`} fill={c[1]} />
      <path d={`M0 ${y + 70} C400 ${y + 20} 800 ${y + 90} 1600 ${y + 40} L1600 900 L0 900 Z`} fill={c[2]} />
      <path d={`M0 ${y - 60} C250 ${y - 160} 500 ${y - 20} 800 ${y - 90} C1100 ${y - 170} 1350 ${y - 40} 1600 ${y - 110}`} fill="none" stroke="#ffd9a8" strokeOpacity=".22" strokeWidth="3" />
      <path d={`M0 ${y} C300 ${y - 80} 650 ${y + 20} 950 ${y - 50} C1200 ${y - 100} 1400 ${y - 10} 1600 ${y - 30}`} fill="none" stroke="#ffd9a8" strokeOpacity=".16" strokeWidth="3" />
      <path d={`M0 ${y - 60} C250 ${y - 160} 500 ${y - 20} 800 ${y - 90} C1100 ${y - 170} 1350 ${y - 40} 1600 ${y - 110} L1600 900 L0 900 Z`} fill="url(#st-shade-v)" />
    </g>
  );
}

const P = (k, x = 800, o = {}) => <k.Figure x={x} y={o.y ?? 790} s={o.s ?? 0.95} pose={o.pose || "stand"} className={o.cls || ""} from={o.from} d={o.d} />;
const Dark = (k, x, o = {}) => <k.Figure x={x} y={o.y ?? 790} s={o.s ?? 0.9} pose={o.pose || "stand"} fill="url(#st-dark-figure)" glow={false} className={o.cls || ""} from={o.from} d={o.d} />;
const People = (k, x, n = 5, o = {}) => <Crowd k={k} x={x} n={n} y={o.y ?? 790} s={o.s ?? 0.55} gap={o.gap ?? 90} fill={o.fill || "#2a2422"} pose={o.pose} className={o.cls || ""} d={o.d ?? 0} from={o.from} />;
const T = (k, text, o = {}) => <Label k={k} x={o.x ?? 800} y={o.y ?? 150} size={o.size ?? 34} fill={o.fill ?? "#f3d58e"} d={o.d ?? 1}>{text}</Label>;
// Long lines shrink so they fit, most of all on phones.
const AR = (k, text, o = {}) => <Glyph k={k} text={text} y={o.y ?? 300} size={(o.size ?? 100) * Math.max(k.narrow ? 0.5 : 0.6, Math.min(1, (k.narrow ? 13 : 30) / text.replace(/[\u064B-\u0652\u0670]/g, "").length))} fill={o.fill} d={o.d} />;
const Angel = (k, x, y, r = 34, d = 0) => <k.Orb x={x} y={y} r={r} d={d} />;
const Glow = (k, x, y, r = 200, cls = "st-pulse") => <circle cx={k.X(x)} cy={y} r={k.narrow ? r * 0.7 : r} fill="url(#st-glow)" className={cls} />;

function Pillar({ k, x, y = 790, h = 520, w = 56, d = 0, cls = "st-rise-tall" }) {
  x = k.X(x); w = k.narrow ? w * 0.7 : w;
  return (
    <g className={cls} style={{ animationDelay: `${d}s` }}>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill="#c9925a" />
      {[-0.25, 0, 0.25].map((f) => <path key={f} d={`M${x + f * w} ${y - h + 20} L${x + f * w} ${y - 20}`} stroke="#9a6a3e" strokeWidth="3" />)}
      <rect x={x - w * 0.8} y={y - h - 24} width={w * 1.6} height={26} fill="#e0b27a" />
      <rect x={x - w * 0.75} y={y - 22} width={w * 1.5} height={22} fill="#a8743f" />
    </g>
  );
}
const Pillars = (k, xs, o = {}) => xs.map((x, i) => <Pillar key={i} k={k} x={x} h={(o.h ?? 480) + ((i * 53) % 140)} y={o.y ?? 790} d={i * 0.15} cls={o.cls} />);

function Tower({ k, x, y = 600, h = 300, d = 0, glow = false }) {
  x = k.X(x);
  return (
    <g className="st-rise-tall" style={{ animationDelay: `${d}s` }}>
      {glow && <circle cx={x} cy={y - h} r="60" fill="url(#st-glow)" className="st-pulse" />}
      <path d={`M${x - 40} ${y} L${x - 22} ${y - h} L${x + 22} ${y - h} L${x + 40} ${y} Z`} fill="#b27b48" />
      <path d={`M${x - 30} ${y - h} L${x} ${y - h - 50} L${x + 30} ${y - h} Z`} fill="#d9a86a" />
      {[0.3, 0.55, 0.8].map((f) => <rect key={f} x={x - 7} y={y - h * f} width="14" height="22" fill="#3a2414" />)}
    </g>
  );
}

function Hill({ k, x, y = 900, w = 600, h = 300, color = "#5a3a22" }) {
  x = k.X(x); w = k.narrow ? w * 0.6 : w;
  const d = `M${x - w / 2} ${y} C${x - w / 4} ${y - h} ${x + w / 4} ${y - h} ${x + w / 2} ${y} Z`;
  return <g><path d={d} fill={color} /><path d={d} fill="url(#st-shade)" /><path d={d} fill="url(#st-shade-v)" /></g>;
}

function Palm({ k, x, y = 790, s = 1, fallen = false, d = 0 }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className={fallen ? "st-topple" : ""} style={{ animationDelay: `${d}s` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-10 0 C-4 -120 6 -220 20 -320 L34 -318 C22 -220 12 -120 12 0 Z" fill="#6b4a2a" />
        {!fallen && <g className="st-sway">{[[-150, -250], [-120, -360], [20, -420], [160, -370], [170, -260], [-30, -250]].map(([fx, fy], i) => <path key={i} d={`M27 -320 Q${(27 + fx) / 2} ${fy - 60} ${fx} ${fy}`} stroke="#2f7a4a" strokeWidth="16" fill="none" strokeLinecap="round" />)}</g>}
        {fallen && [[-60, -330], [110, -330]].map(([fx, fy], i) => <path key={i} d={`M27 -320 Q${fx / 2} ${fy - 20} ${fx} ${fy + 20}`} stroke="#5a4a2a" strokeWidth="12" fill="none" />)}
      </g>
    </g>
  );
}
const Palms = (k, xs, o = {}) => xs.map((x, i) => <Palm key={i} k={k} x={x} y={o.y ?? 790} s={(o.s ?? 0.9) * (0.85 + (i % 3) * 0.1)} fallen={o.fallen} d={i * 0.2} />);

function Wind({ k, n = 26, seed = 5, color = "#e8c9a0", o = 0.5 }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const r = rnd(k, i + seed * 50);
        const y = 80 + r() * 760, len = 120 + r() * 260;
        return <path key={i} d={`M${-400 + r() * 300} ${y} q${len / 2} ${-20 + r() * 40} ${len} 0`} stroke={color} strokeOpacity={o} strokeWidth={2 + r() * 4} fill="none" strokeLinecap="round" className="st-wind" style={{ animationDelay: `${r() * 2.6}s`, animationDuration: `${1.4 + r() * 1.4}s` }} />;
      })}
    </g>
  );
}

function StormCloud({ k, y = 260, approach = true }) {
  return (
    <g className={approach ? "st-approach" : ""} style={{ transformOrigin: "800px 900px" }}>
      {[[200, 40, 160], [450, 0, 200], [750, -20, 230], [1050, 10, 210], [1350, 40, 170], [600, 90, 170], [950, 100, 180]].map(([x, dy, r], i) => <circle key={i} cx={x} cy={y + dy} r={r} fill={i > 4 ? "#2a1c14" : "#3a2a20"} opacity=".95" />)}
      <rect x="0" y={y + 60} width="1600" height="400" fill="#2a1c14" opacity=".55" filter="url(#st-blur)" />
    </g>
  );
}

// Rock cliff with carved house fronts, like the tombs of al-Hijr.
function Cliff({ k, x = 800, y = 800, w = 1100, h = 460, doors = 4, color = "#b5683a", lit = false }) {
  x = k.X(x); w = k.narrow ? w * 0.6 : w;
  const left = x - w / 2;
  return (
    <g>
      <path d={`M${left} ${y} L${left + 40} ${y - h + 60} C${left + w * 0.3} ${y - h - 30} ${left + w * 0.7} ${y - h + 20} ${left + w - 30} ${y - h + 80} L${left + w} ${y} Z`} fill={color} />
      <path d={`M${left + 60} ${y - h + 90} C${left + w * 0.4} ${y - h + 40} ${left + w * 0.6} ${y - h + 70} ${left + w - 60} ${y - h + 120}`} stroke="#8a4a26" strokeWidth="6" fill="none" opacity=".6" />
      {Array.from({ length: doors }, (_, i) => {
        const dx = left + w * ((i + 0.75) / (doors + 0.5)), fw = k.narrow ? 70 : 110, fy = y - 300;
        return (
          <g key={i} className="st-appear" style={{ animationDelay: `${0.3 + i * 0.25}s` }}>
            <rect x={dx - fw / 2} y={fy} width={fw} height={250} fill="#c97a48" stroke="#8a4a26" strokeWidth="3" />
            {[0, 1, 2].map((s) => <rect key={s} x={dx - fw / 2 + 6 + s * 10} y={fy - 18 - s * 16} width={fw - 12 - s * 20} height="18" fill="#c97a48" stroke="#8a4a26" strokeWidth="2" />)}
            <rect x={dx - fw / 5} y={fy + 120} width={fw / 2.5} height="130" fill={lit ? "#ffd27a" : "#2a140a"} className={lit ? "st-tw" : ""} />
          </g>
        );
      })}
    </g>
  );
}

// A camel. With cls "st-walk" it walks in on four legs that really step
// (the two legs on one side together, the way camels pace).
const CAMEL_LEGS = [[-80, -125, 125], [55, -125, 125], [-55, -125, 125], [80, -125, 125]];
function Camel(props) {
  const { k, cls = "", dir = 1, s = 1, x = 800 } = props;
  if (/\bst-walk\b/.test(cls)) {
    const f = (dir > 0 ? -1 : 1) * (k.narrow ? 140 : 320);
    return <k.Walk from={f} delay={0.3} speed={150 * k.S(s)}><CamelBody {...props} cls={cls.replace("st-walk", "").trim()} /></k.Walk>;
  }
  return <CamelBody {...props} x={x} />;
}
function CamelBody({ k, x = 800, y = 790, s = 1, glow = false, cls = "", dir = 1, fill = "#e9c98a" }) {
  x = k.X(x); s = k.S(s);
  const g = useLegs(s, CAMEL_LEGS, { stride: 120 });
  const legs = g ? g.legs : CAMEL_LEGS.map(([lx, hy, L]) => ({ x: lx, y: hy, L, ang: 0, up: 0 }));
  return (
    <g className={cls}>
      <g transform={`translate(${x} ${y}) scale(${s * (g && g.moved ? g.dir : dir)} ${s})`}>
        {glow && <ellipse cx="0" cy="-170" rx="300" ry="240" fill="url(#st-glow)" opacity=".6" className="st-pulse" />}
        {legs.map((l, i) => <rect key={i} x={l.x - 7} y="-125" width="14" height="125" rx="6" fill={fill} opacity={i < 2 ? 0.8 : 1} transform={l.ang || l.up ? `translate(0 ${Math.round(-l.up)}) rotate(${Math.round(l.ang * 10) / 10} ${l.x} -125)` : undefined} />)}
        <g transform={g ? `translate(0 ${Math.round(g.bob * 10) / 10})` : undefined}>
        <ellipse cx="0" cy="-150" rx="115" ry="50" fill={fill} />
        <path d="M-70 -170 C-50 -260 30 -260 55 -170 Z" fill={fill} />
        <path d="M85 -165 C120 -175 128 -230 138 -262 L166 -260 C160 -222 150 -170 112 -128 Z" fill={fill} />
        <ellipse cx="166" cy="-262" rx="30" ry="15" fill={fill} />
        <path d="M-112 -150 C-130 -130 -132 -100 -126 -86" stroke={fill} strokeWidth="7" fill="none" />
        </g>
      </g>
    </g>
  );
}

function Ram({ k, x = 800, y = 790, s = 1, cls = "" }) {
  x = k.X(x); s = k.S(s);
  const f = "#f6ecd8";
  return (
    <g className={cls}><g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-160" rx="240" ry="200" fill="url(#st-glow)" opacity=".55" className="st-pulse" />
      {[-50, -28, 28, 50].map((lx) => <rect key={lx} x={lx - 6} y="-80" width="12" height="80" rx="5" fill={f} />)}
      <ellipse cx="0" cy="-110" rx="80" ry="44" fill={f} />
      {[-50, -20, 10, 40].map((cx) => <circle key={cx} cx={cx} cy="-140" r="22" fill={f} />)}
      <ellipse cx="92" cy="-138" rx="26" ry="20" fill={f} />
      <path d="M86 -152 C60 -190 120 -200 116 -160 C114 -144 98 -146 100 -158" stroke="#c9a46a" strokeWidth="9" fill="none" strokeLinecap="round" />
    </g></g>
  );
}

function Kaaba({ k, x = 800, y = 790, s = 1, h = 1, cls = "", glow = true }) {
  x = k.X(x); s = k.S(s);
  const H = 300 * h;
  return (
    <g className={cls}><g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow && h >= 1 && <circle cx="0" cy="-160" r="420" fill="url(#st-glow)" opacity=".5" className="st-pulse" />}
      {h < 1 ? (
        <>
          {Array.from({ length: Math.max(1, Math.round(h * 8)) }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}-${c}`} x={-150 + c * 50 + (r % 2) * 10} y={-38 - r * 38} width="46" height="34" rx="4" fill={r % 2 ? "#6b5a48" : "#7a6854"} className="st-appear" style={{ animationDelay: `${r * 0.35 + c * 0.05}s` }} />))}
        </>
      ) : (
        <>
          <path d={`M-150 0 L-150 ${-H} L120 ${-H - 20} L120 -14 Z`} fill="#141414" />
          <path d={`M120 -14 L120 ${-H - 20} L190 ${-H - 4} L190 4 Z`} fill="#0a0a0a" />
          <path d={`M-150 ${-H + 70} L120 ${-H + 52} L190 ${-H + 64} L190 ${-H + 92} L120 ${-H + 80} L-150 ${-H + 98} Z`} fill="#d4a94c" />
          <rect x="-40" y="-150" width="60" height="110" fill="#c9a04a" opacity=".85" />
        </>
      )}
    </g></g>
  );
}

function Fire({ k, x = 800, y = 800, n = 7, w = 900, cool = false, cls = "" }) {
  return (
    <g className={cls}>
      {!cool && <ellipse cx={k.X(x)} cy={y - 140} rx={k.narrow ? 380 : w * 0.65} ry="300" fill="#ff7a2a" opacity=".22" filter="url(#st-blur)" />}
      {Array.from({ length: n }, (_, i) => {
        const fx = x - w / 2 + (w / (n - 1)) * i, s = 0.7 + ((i * 37) % 5) * 0.12;
        return cool
          ? <g key={i} transform={`translate(${k.X(fx)} ${y})`}><circle cx="0" cy="-30" r={22 * s} fill={["#f3d58e", "#9fe0b8", "#fff4d6"][i % 3]} className="st-float" style={{ animationDelay: `${i * 0.3}s` }} /><path d={`M0 0 L0 -${60 * s}`} stroke="#3f8f5a" strokeWidth="6" /></g>
          : <k.Flame key={i} x={fx} y={y} s={s * 0.9} />;
      })}
    </g>
  );
}

function City({ k, x = 800, y = 790, w = 1000, n = 9, lit = true, cls = "", dark = false }) {
  const r = rnd(k, 900 + n);
  return (
    <g className={cls}>
      {Array.from({ length: n }, (_, i) => {
        const bx = x - w / 2 + (w / n) * i, bh = 120 + r() * 200, bw = (w / n) * 0.8;
        return (
          <g key={i}>
            <rect x={k.X(bx)} y={y - bh} width={k.narrow ? bw * 0.4 : bw} height={bh} fill={dark ? "#1a1412" : "#3a2a1e"} />
            <rect x={k.X(bx)} y={y - bh} width={k.narrow ? bw * 0.4 : bw} height={bh} fill="url(#st-shade)" />
            <rect x={k.X(bx) - 4} y={y - bh - 8} width={(k.narrow ? bw * 0.4 : bw) + 8} height="10" fill={dark ? "#2a201c" : "#5a4230"} />
            {lit && [0.3, 0.6].map((f) => <rect key={f} x={k.X(bx) + (k.narrow ? 6 : 16)} y={y - bh * f - 20} width="16" height="18" fill="#ffd27a" opacity=".8" className="st-tw" style={{ animationDelay: `${r() * 3}s` }} />)}
          </g>
        );
      })}
    </g>
  );
}

function Stones({ k, n = 40, seed = 3 }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const r = rnd(k, i + seed * 70);
        return <circle key={i} cx={r() * 1700} cy={-200 + r() * 200} r={6 + r() * 10} fill="#8a5a35" stroke="#ffb36a" strokeWidth="2" className="st-rain" style={{ animationDelay: `${r() * 1.4}s`, animationDuration: `${1 + r() * 0.6}s` }} />;
      })}
    </g>
  );
}

function Birds({ k, n = 5, x = 800, y = 300, circle = false, seed = 9 }) {
  return (
    <g className={circle ? "st-circle-around" : ""} style={circle ? { transformOrigin: `${k.X(x)}px ${y + 80}px` } : undefined}>
      {Array.from({ length: n }, (_, i) => {
        const r = rnd(k, i + seed * 30);
        const bx = k.X(x + (r() - 0.5) * 500), by = y + (r() - 0.5) * 160;
        return <path key={i} d={`M${bx - 22} ${by} Q${bx - 10} ${by - 16} ${bx} ${by} Q${bx + 10} ${by - 16} ${bx + 22} ${by}`} stroke="#fff4d6" strokeWidth="4" fill="none" className="st-float" style={{ animationDelay: `${r() * 3}s` }} />;
      })}
    </g>
  );
}

function Spring({ k, x = 800, y = 800, big = true }) {
  x = k.X(x);
  return (
    <g>
      <circle cx={x} cy={y - 40} r={big ? 200 : 120} fill="url(#st-orb)" opacity=".6" className="st-pulse" />
      <ellipse cx={x} cy={y} rx={big ? 120 : 70} ry="22" fill="#4fa3d1" />
      <path d={`M${x - 16} ${y} C${x - 10} ${y - 80} ${x + 10} ${y - 80} ${x + 16} ${y} Z`} fill="#bfe3ff" className="st-gush" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={x} cy={y - 70} r="7" fill="#d9f3ff" className="st-splash" style={{ "--dx": `${(i - 4.5) * 22}px`, animationDelay: `${i * 0.13}s` }} />)}
    </g>
  );
}

function Door({ k, x = 800, y = 790, s = 1, open = true }) {
  x = k.X(x); s = k.S(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-150" y="-380" width="300" height="380" fill="#3a2414" />
      <rect x="-110" y="-320" width="220" height="320" fill={open ? "#ffd27a" : "#1a0f08"} opacity={open ? 0.85 : 1} />
      <rect x="-170" y="-14" width="340" height="24" fill="#c9a04a" className="st-pulse" />
    </g>
  );
}

function Crown({ k, x, y }) {
  x = k.X(x);
  return <path d={`M${x - 30} ${y} L${x - 34} ${y - 40} L${x - 14} ${y - 20} L${x} ${y - 46} L${x + 14} ${y - 20} L${x + 34} ${y - 40} L${x + 30} ${y} Z`} fill="#d4a94c" />;
}

function Idols({ k, y = 790, big = true, broken = false, xs = [300, 500, 1100, 1300] }) {
  return (
    <g>
      {xs.map((x, i) => (broken
        ? <g key={i}>{[0, 1, 2].map((p) => <rect key={p} x={k.X(x) - 40 + p * 30} y={y - 30 - (p % 2) * 18} width="34" height="28" rx="4" fill="url(#st-stone)" transform={`rotate(${(p - 1) * 25} ${k.X(x)} ${y})`} />)}</g>
        : <Statue key={i} k={k} x={x} y={y} s={0.7} d={i * 0.2} />))}
      {big && <Statue k={k} x={800} y={y} s={1.25} />}
    </g>
  );
}

function Bow({ k, x = 1100, y = 600 }) {
  x = k.X(x);
  return (
    <g className="st-appear">
      <path d={`M${x} ${y - 160} C${x + 90} ${y - 80} ${x + 90} ${y + 80} ${x} ${y + 160}`} stroke="#c9a46a" strokeWidth="10" fill="none" />
      <path d={`M${x} ${y - 160} L${x} ${y + 160}`} stroke="#fff4d6" strokeWidth="2" />
      <path d={`M${x - 120} ${y} L${x + 160} ${y}`} stroke="#fff4d6" strokeWidth="4" className="st-draw" strokeDasharray="1600" />
    </g>
  );
}

function Scroll({ k, x = 800, y = 500, text }) {
  return (
    <g className="st-appear">
      <rect x={k.X(x) - (k.narrow ? 160 : 260)} y={y - 70} width={k.narrow ? 320 : 520} height="140" rx="16" fill="#f6ead0" opacity=".95" />
      <Label k={k} x={x} y={y + 12} size={34} fill="#5a3a1a" d={0.4}>{text}</Label>
    </g>
  );
}

function Quake({ children }) {
  return <g className="st-tremble">{children}</g>;
}

const Flash = () => <rect width="1600" height="900" fill="#fff4d6" className="st-flash" />;
const Dim = (o = 0.4) => <rect width="1600" height="900" fill="#000" opacity={o} />;

/* ---------------- The scenes ---------------- */
export const PROPHET_SCENES = {
  /* ===== Hud ===== */
  "hd-after": (k) => <>{B(k, "desert", { stars: 60, seed: 301, sun: [1280, 230, 80] })}<Dunes k={k} />{People(k, 900, 7, { y: 760, s: 0.4, gap: 70, d: 0.6 })}{T(k, "al-Ahqaf", { y: 160, d: 1.5 })}</>,
  "hd-successors": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Dunes k={k} />{Array.from({ length: 5 }, (_, i) => <g key={i} className="st-rise-tall" style={{ animationDelay: `${i * 0.25}s` }}><k.Figure x={400 + i * 200} y={790} s={1.15 + (i % 2) * 0.15} fill="#5a3a26" glow={false} /></g>)}</>,
  "hd-iram": (k) => <>{B(k, "dusk", { stars: 40, seed: 302, moon: [1350, 170] })}<Dunes k={k} />{Pillars(k, [260, 420, 580, 1020, 1180, 1340], { h: 440 })}<Pillar k={k} x={800} h={620} w={80} />{T(k, "Iram of the pillars", { y: 120, d: 1.6 })}</>,
  "hd-gardens": (k) => <>{B(k, "day", { sun: [1300, 200], ground: "#2f6a3a", gy: 760 })}{Palms(k, [180, 360, 1240, 1420], { s: 0.9 })}<path d="M600 900 C700 820 760 780 900 760 C1000 745 1100 760 1200 740" stroke="#7fc4e8" strokeWidth="26" fill="none" strokeLinecap="round" className="st-river" strokeDasharray="30 20" /><Animals k={k} items={["🐪", "🐑", "🐄", "🐐"]} y={820} fromX={1500} toX={760} /></>,
  "hd-strong": (k) => <>{B(k, "dust", { sun: [1320, 220] })}<Dunes k={k} />{Array.from({ length: 4 }, (_, i) => <k.Figure key={i} x={500 + i * 200} y={790} s={1.35} fill="#4a2a18" glow={false} />)}<Wind k={k} n={10} seed={31} o={0.3} /></>,
  "hd-forgot": (k) => <>{B(k, "dusk", { stars: 60, seed: 303 })}<Dunes k={k} tint={1} /><Idols k={k} big={false} xs={[560, 800, 1040]} />{People(k, 800, 6, { pose: "kneel", y: 830, s: 0.5, gap: 130 })}</>,
  "hd-towers": (k) => <>{B(k, "desert", { sun: [1350, 200] })}<Hill k={k} x={300} y={900} w={600} h={330} color="#6b3618" /><Hill k={k} x={1250} y={900} w={700} h={380} color="#5a2c14" /><Hill k={k} x={800} y={900} w={500} h={240} color="#7a4220" /><Tower k={k} x={300} y={640} h={260} /><Tower k={k} x={1250} y={600} h={320} d={0.4} /><Tower k={k} x={800} y={700} h={200} d={0.8} />{T(k, "for show", { y: 120, d: 2 })}</>,
  "hd-fortress": (k) => <>{B(k, "dusk", { stars: 40, seed: 304 })}<Dunes k={k} />{[300, 560, 1040, 1300].map((x, i) => <g key={x} className="st-rise-tall" style={{ animationDelay: `${i * 0.3}s` }}><rect x={k.X(x) - 90} y={420} width={180} height={340} fill="#9a6034" /><path d={`M${k.X(x) - 90} 420 l0 -30 l30 0 l0 30 l30 0 l0 -30 l30 0 l0 30 l30 0 l0 -30 l30 0 l0 30 l30 0 l0 -30 l30 0 l0 30`} fill="#9a6034" /><rect x={k.X(x) - 20} y={640} width="40" height="120" fill="#ffd27a" opacity=".7" /></g>)}{T(k, "\"forever\"", { y: 140, d: 2 })}</>,
  "hd-tyrants": (k) => <>{B(k, "fire", { ground: "#1a0a06" })}<k.Figure x={1000} y={790} s={1.4} fill="#4a1a10" glow={false} />{People(k, 420, 4, { s: 0.45, pose: "kneel", fill: "#3a3330" })}<Wind k={k} n={8} seed={32} color="#ff9a6a" o={0.3} /></>,
  "hd-whogreater": (k) => <>{B(k, "dusk", { stars: 30, seed: 305 })}<Dunes k={k} />{Array.from({ length: 5 }, (_, i) => <k.Figure key={i} x={400 + i * 200} y={790} s={1.3} fill="#4a2a18" glow={false} />)}{T(k, "\"Who is greater than us in strength?\"", { y: 180, size: 40, fill: "#ff9a7a" })}</>,
  "hd-allahgreater": (k) => <>{B(k, "night", { stars: 260, seed: 306, rays: 0.1 })}<Dunes k={k} tint={1} />{Array.from({ length: 5 }, (_, i) => <k.Figure key={i} x={400 + i * 200} y={820} s={0.35} fill="#2a1a12" glow={false} />)}{AR(k, "اللَّهُ أَكْبَرُ", { y: 330, size: 130 })}</>,
  "hd-tyrant": (k) => <>{B(k, "fire", { ground: "#140806" })}<k.Figure x={800} y={790} s={1.5} fill="#5a2a1e" glow={false} /><Crown k={k} x={800} y={k.narrow ? 610 : 380} />{People(k, 800, 8, { y: 840, s: 0.4, gap: 150, pose: "bow" })}</>,
  "hd-sent": (k) => <>{B(k, "dawn", { stars: 80, seed: 307, rays: 0.1 })}<Dunes k={k} />{P(k, 800, { s: 1.05 })}{People(k, 300, 3, { s: 0.6 })}{People(k, 1300, 3, { s: 0.6 })}</>,
  "hd-trusty": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Dunes k={k} />{P(k, 600)}{People(k, 1150, 5, { s: 0.6 })}{T(k, "trustworthy", { x: 600, y: 230, d: 1.2 })}</>,
  "hd-noreward": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Dunes k={k} />{P(k, 800)}{[560, 1040].map((x, i) => <g key={x} className="st-pushback"><circle cx={k.X(x)} cy={720} r="40" fill="#d4a94c" /><circle cx={k.X(x) + 50} cy={740} r="30" fill="#e0bf6a" /></g>)}{T(k, "My reward is from Allah", { y: 160, d: 1.4 })}</>,
  "hd-istighfar": (k) => <>{B(k, "storm", { ground: "#2f5a3a", gy: 790 })}<Clouds k={k} dark={false} y={110} /><Rain k={k} n={70} seed={41} />{P(k, 800, { pose: "kneel" })}{AR(k, "اسْتَغْفِرُوا رَبَّكُمْ", { y: 380, size: 90 })}</>,
  "hd-remember": (k) => <>{B(k, "night", { stars: 200, seed: 308 })}<Dunes k={k} tint={1} />{["🌴", "🐪", "💧", "🌾", "👶"].map((e, i) => <text key={e} x={k.X(360 + i * 220)} y={420} fontSize={k.narrow ? 48 : 70} textAnchor="middle" className="st-burst" style={{ animationDelay: `${i * 0.35}s` }}>{e}</text>)}{P(k, 800, { s: 0.7, y: 800 })}</>,
  "hd-fear": (k) => <>{B(k, "storm")}<Clouds k={k} y={120} /><Dunes k={k} tint={1} />{P(k, 800)}{People(k, 1200, 4, { s: 0.55, cls: "st-dimmed" })}</>,
  "hd-chiefs": (k) => <>{B(k, "dusk", { stars: 20, seed: 309 })}<Dunes k={k} />{P(k, 400)}{[950, 1150, 1350].map((x) => <k.Figure key={x} x={x} y={790} s={1.25} fill="#4a2a18" glow={false} />)}{T(k, "\"foolish\"", { x: 1150, y: 250, fill: "#ff9a7a" })}</>,
  "hd-calm": (k) => <>{B(k, "dusk", { stars: 30, seed: 310 })}<Dunes k={k} />{P(k, 500)}{Glow(k, 500, 560, 220)}{[1000, 1200, 1400].map((x) => <k.Figure key={x} x={x} y={790} s={1.2} fill="#4a2a18" glow={false} />)}{T(k, "a sincere adviser", { x: 500, y: 230 })}</>,
  "hd-noproof": (k) => <>{B(k, "dusk")}<Dunes k={k} /><Idols k={k} xs={[1150, 1350]} big={false} />{People(k, 1000, 4, { s: 0.6 })}{P(k, 350)}{T(k, "\"we won't leave our gods\"", { x: 1050, y: 200, fill: "#ff9a7a", size: 30 })}</>,
  "hd-possessed": (k) => <>{B(k, "fire", { ground: "#1a0a06" })}<Statue k={k} x={1100} s={1.3} />{P(k, 450)}<k.Smoke from={[1100, 500]} to={[600, 400]} /></>,
  "hd-fathers": (k) => <>{B(k, "dusk", { stars: 40, seed: 311 })}<Dunes k={k} tint={1} />{[0, 1, 2, 3].map((i) => <g key={i} opacity={0.25 + i * 0.25}><k.Figure x={400 + i * 260} y={790} s={0.55 + i * 0.12} fill="#4a2a18" glow={false} /></g>)}<Statue k={k} x={1380} s={0.8} /></>,
  "hd-names": (k) => <>{B(k, "night", { stars: 120, seed: 312 })}<Dunes k={k} tint={1} />{[["name?", 400], ["name?", 800], ["name?", 1200]].map(([t, x], i) => <g key={x}><Statue k={k} x={x} s={0.8} d={i * 0.2} />{T(k, t, { x, y: 470, size: 26, fill: "#cfd4dc", d: 1 + i * 0.3 })}</g>)}</>,
  "hd-witness": (k) => <>{B(k, "dusk", { stars: 30, seed: 313 })}<Dunes k={k} />{P(k, 800, { s: 1 })}{Glow(k, 800, 540, 260)}{People(k, 300, 5, { s: 0.75, gap: 70, fill: "#3a2418" })}{People(k, 1300, 5, { s: 0.75, gap: 70, fill: "#3a2418" })}</>,
  "hd-plot": (k) => <>{B(k, "fire", { ground: "#1a0a06" })}{P(k, 800)}{Glow(k, 800, 560, 240)}{Array.from({ length: 10 }, (_, i) => <k.Figure key={i} x={150 + i * 145 + (i > 4 ? 80 : -80)} y={810} s={1.1} fill="#50241a" glow={false} />)}</>,
  "hd-tawakkul": (k) => <>{B(k, "night", { stars: 220, seed: 314, rays: 0.12 })}<Dunes k={k} tint={1} />{P(k, 800, { pose: "kneel" })}{AR(k, "تَوَكَّلْتُ عَلَى اللَّهِ", { y: 300, size: 100 })}</>,
  "hd-unharmed": (k) => <>{B(k, "dusk", { rays: 0.08 })}<Dunes k={k} />{P(k, 800)}<Rings x={k.X(800)} y={560} />{Array.from({ length: 8 }, (_, i) => <g key={i} className="st-pushback"><k.Figure x={i < 4 ? 200 + i * 110 : 1060 + (i - 4) * 110} y={800} s={1} fill="#50241a" glow={false} /></g>)}</>,
  "hd-conveyed": (k) => <>{B(k, "dusk", { stars: 50, seed: 315 })}<Dunes k={k} />{P(k, 1100, { cls: "st-turn" })}{People(k, 450, 5, { s: 0.7 })}<Scroll k={k} x={800} y={220} text="message delivered" /></>,
  "hd-same": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Dunes k={k} />{People(k, 800, 7, { s: 0.75, gap: 140, fill: "#3a2418" })}{T(k, "\"it's all the same to us\"", { y: 200, fill: "#ff9a7a" })}</>,
  "hd-bringit": (k) => <>{B(k, "fire", { ground: "#1a0a06" })}{[500, 700, 900, 1100].map((x) => <k.Figure key={x} x={x} y={790} s={1.25} fill="#5a2a1e" glow={false} />)}{T(k, "\"Bring it on!\"", { y: 220, size: 52, fill: "#ff9a7a" })}</>,
  "hd-knowledge": (k) => <>{B(k, "night", { stars: 240, seed: 316, rays: 0.1 })}<Dunes k={k} tint={1} />{P(k, 800)}{AR(k, "إِنَّمَا الْعِلْمُ عِندَ اللَّهِ", { y: 280, size: 90 })}</>,
  "hd-anger": (k) => <>{B(k, "storm")}<Clouds k={k} y={100} /><Dunes k={k} tint={1} />{P(k, 400)}{People(k, 1100, 5, { s: 0.7 })}</>,
  "hd-drought": (k) => <>{B(k, "desert", { sun: [800, 230, 110] })}<Dunes k={k} />{Palms(k, [300, 1300], { s: 0.8 })}{[500, 800, 1100].map((x) => <path key={x} d={`M${k.X(x) - 80} 830 l40 -20 l30 25 l40 -30 l50 20`} stroke="#2a140a" strokeWidth="4" fill="none" />)}</>,
  "hd-waiting": (k) => <>{B(k, "desert", { sun: [1300, 230] })}<Dunes k={k} /><Idols k={k} big={false} xs={[1250]} />{People(k, 700, 5, { s: 0.7, gap: 110 })}</>,
  "hd-cloud": (k) => <>{B(k, "desert", { sun: [1400, 160] })}<StormCloud k={k} y={240} /><Dunes k={k} />{People(k, 800, 6, { s: 0.7, gap: 130, cls: "st-hop" })}{T(k, "\"Rain is coming!\"", { y: 560, fill: "#fff4d6" })}</>,
  "hd-notrain": (k) => <>{B(k, "storm")}<StormCloud k={k} y={200} approach={false} /><Wind k={k} n={40} seed={33} /><Dunes k={k} tint={1} /></>,
  "hd-wind": (k) => <>{B(k, "dust")}<Wind k={k} n={60} seed={34} o={0.65} /><Dunes k={k} tint={1} />{Pillars(k, [400, 700, 1000, 1300], { h: 380, cls: "" })}</>,
  "hd-sevennights": (k) => <>{B(k, "storm", { stars: 40, seed: 317 })}<Wind k={k} n={50} seed={35} /><Dunes k={k} tint={1} />{Array.from({ length: 15 }, (_, i) => <text key={i} x={k.X(170 + i * 90)} y={140} fontSize={k.narrow ? 22 : 34} textAnchor="middle" className="st-appear" style={{ animationDelay: `${i * 0.25}s` }}>{i % 2 ? "☀️" : "🌙"}</text>)}{T(k, "7 nights · 8 days", { y: 230 })}</>,
  "hd-palms": (k) => <>{B(k, "dust")}<Wind k={k} n={30} seed={36} /><Dunes k={k} tint={1} />{Palms(k, [250, 500, 750, 1000, 1250], { fallen: true, s: 0.8 })}</>,
  "hd-dwellings": (k) => <>{B(k, "dawn", { stars: 30, seed: 318 })}<Dunes k={k} tint={1} />{Pillars(k, [350, 600, 1000, 1250], { h: 300, cls: "st-dimmed" })}<Wind k={k} n={8} seed={37} o={0.2} /></>,
  "hd-saved": (k) => <>{B(k, "dawn", { stars: 80, seed: 319, rays: 0.12 })}<Dunes k={k} />{P(k, 700)}{Crowd({ k, x: 1000, n: 4, y: 790, s: 0.6, fill: "url(#st-figure)" })}{Glow(k, 800, 520, 320)}</>,
  "hd-remains": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Dunes k={k} />{Pillars(k, [500, 1100], { h: 120, cls: "st-dimmed" })}{T(k, "…", { y: 450, size: 80 })}</>,
  "hd-hearing": (k) => <>{B(k, "night", { stars: 160, seed: 320 })}<Dunes k={k} tint={1} />{["👂", "👁️", "🤍"].map((e, i) => <text key={e} x={k.X(500 + i * 300)} y={420} fontSize={k.narrow ? 56 : 90} textAnchor="middle" opacity=".55" className="st-fade">{e}</text>)}</>,
  "hd-sabawind": (k) => <>{B(k, "dawn", { stars: 60, seed: 321 })}<Dunes k={k} tint={1} /><Wind k={k} n={16} seed={38} color="#9fd8ff" o={0.35} />{T(k, "the east wind · the west wind", { y: 200, size: 30 })}</>,
  "hd-worry": (k) => <>{B(k, "storm")}<Clouds k={k} y={140} /><k.Ground color="#14110e" y={800} />{AR(k, "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا", { y: 460, size: 70 })}</>,
  "hd-sign": (k) => <>{B(k, "night", { stars: 220, seed: 322 })}<Dunes k={k} tint={1} />{AR(k, "إِنَّ فِي ذَٰلِكَ لَآيَةً", { y: 320 })}</>,
  "hd-thatwasad": (k) => <>{B(k, "dusk", { stars: 60, seed: 323 })}<Dunes k={k} tint={1} />{Pillars(k, [400, 650, 950, 1200], { h: 260, cls: "st-dimmed" })}{T(k, "'Ad", { y: 200, size: 60 })}</>,
  "hd-endmercy": (k) => <>{B(k, "dawn", { stars: 100, seed: 324, rays: 0.12 })}<Dunes k={k} />{P(k, 800)}{Crowd({ k, x: 800, n: 6, y: 830, s: 0.5, gap: 130, fill: "url(#st-figure)" })}</>,
  "hd-dunes": (k) => <>{B(k, "desert", { stars: 30, seed: 325, sun: [1300, 260] })}<Dunes k={k} /><Wind k={k} n={12} seed={39} o={0.25} /></>,
  nextsalih: (k) => <>{B(k, "dusk", { stars: 80, seed: 326, moon: [1350, 160] })}<Cliff k={k} doors={4} lit />{P(k, 800, { s: 0.7, y: 840 })}{T(k, "Thamud", { y: 120 })}</>,

  /* ===== Salih ===== */
  "sl-after": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Cliff k={k} doors={3} /><Dunes k={k} y={860} />{T(k, "al-Hijr", { y: 130 })}</>,
  "sl-carve": (k) => <>{B(k, "day", { sun: [1350, 180] })}<Cliff k={k} doors={4} />{People(k, 800, 4, { y: 840, s: 0.45, gap: 220, fill: "#3a2418" })}</>,
  "sl-secure": (k) => <>{B(k, "night", { stars: 200, seed: 401, moon: [1350, 170] })}<Cliff k={k} doors={4} lit /></>,
  "sl-gardens": (k) => <>{B(k, "day", { sun: [1300, 180], ground: "#2f6a3a", gy: 770 })}{Palms(k, [150, 330, 520, 1080, 1270, 1450], { s: 0.85 })}<Spring k={k} x={800} y={820} big={false} /></>,
  "sl-forever": (k) => <>{B(k, "dusk", { stars: 60, seed: 402 })}<Cliff k={k} doors={3} lit />{People(k, 800, 5, { y: 850, s: 0.45, gap: 120, cls: "st-hop" })}{T(k, "\"forever?\"", { y: 140 })}</>,
  "sl-idols": (k) => <>{B(k, "fire")}<Cliff k={k} doors={2} color="#7a3a1e" /><Idols k={k} big={false} xs={[500, 800, 1100]} y={840} /></>,
  "sl-sent": (k) => <>{B(k, "dawn", { stars: 80, seed: 403, rays: 0.1 })}<Cliff k={k} doors={3} color="#8a4a26" />{P(k, 800, { y: 840 })}</>,
  "sl-earth": (k) => <>{B(k, "earth", { stars: 60, seed: 404 })}<k.Ground color="#5a3a22" y={780} />{P(k, 800)}{AR(k, "إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ", { y: 300, size: 90 })}</>,
  "sl-trusty": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Cliff k={k} doors={2} />{P(k, 500, { y: 840 })}{People(k, 1100, 4, { y: 840, s: 0.6 })}</>,
  "sl-corrupt": (k) => <>{B(k, "fire")}<Cliff k={k} doors={3} color="#6a2a16" />{[1000, 1200, 1400].map((x) => <k.Figure key={x} x={x} y={840} s={1.1} fill="#50241a" glow={false} />)}{P(k, 400, { y: 840 })}</>,
  "sl-twoparties": (k) => <>{B(k, "dusk", { stars: 40, seed: 405 })}<k.Ground color="#3a2418" y={800} />{Crowd({ k, x: 400, n: 3, y: 800, s: 0.65, fill: "url(#st-figure)" })}{People(k, 1150, 8, { s: 0.65, gap: 70 })}<path d={`M${k.X(800)} 400 L${k.X(800)} 880`} stroke="#f3d58e" strokeWidth="3" strokeDasharray="12 12" className="st-dash" /></>,
  "sl-whyhurry": (k) => <>{B(k, "dusk", { stars: 60, seed: 406 })}<k.Ground color="#3a2418" y={800} />{P(k, 800)}{T(k, "good", { x: 450, y: 300, fill: "#9fe0b8" })}{T(k, "evil", { x: 1150, y: 300, fill: "#ff9a7a" })}</>,
  "sl-hopes": (k) => <>{B(k, "dusk", { stars: 40, seed: 407 })}<Cliff k={k} doors={2} />{P(k, 450, { y: 840 })}{People(k, 1100, 4, { y: 840, s: 0.7 })}{T(k, "\"we had hopes in you\"", { x: 1050, y: 200, size: 28 })}</>,
  "sl-clearproof": (k) => <>{B(k, "night", { stars: 200, seed: 408, rays: 0.1 })}<k.Ground color="#2a1a10" y={800} />{P(k, 800)}{Glow(k, 800, 300, 160)}</>,
  "sl-bewitched": (k) => <>{B(k, "fire")}<k.Ground color="#1a0a06" y={800} />{P(k, 400)}{[1000, 1200, 1400].map((x) => <k.Figure key={x} x={x} y={800} s={1.1} fill="#50241a" glow={false} />)}{T(k, "\"bewitched\"", { x: 1200, y: 240, fill: "#ff9a7a" })}</>,
  "sl-oneman": (k) => <>{B(k, "dusk")}<k.Ground color="#2a1a10" y={800} />{P(k, 800, { s: 0.85 })}{People(k, 300, 4, { s: 0.75, gap: 80 })}{People(k, 1300, 4, { s: 0.75, gap: 80 })}{T(k, "\"just one man?\"", { y: 180, fill: "#ff9a7a" })}</>,
  "sl-omen": (k) => <>{B(k, "night", { stars: 160, seed: 409 })}<k.Ground color="#1a120c" y={800} />{P(k, 500)}<Birds k={k} n={3} x={1100} y={280} seed={41} />{T(k, "your omen is with Allah", { x: 800, y: 140 })}</>,
  "sl-asksign": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Hill k={k} x={800} y={900} w={1600} h={180} color="#6b3a1e" />{People(k, 1100, 5, { y: 820, s: 0.65 })}{P(k, 450, { y: 820 })}{T(k, "\"bring us a sign\"", { x: 1100, y: 220, fill: "#ff9a7a" })}</>,
  "sl-rock": (k) => <>{B(k, "dusk", { stars: 100, seed: 410, rays: 0.1 })}<k.Ground color="#3a2418" y={800} /><g style={{ "--sx": "-60px" }} className="st-split"><path d={`M${k.X(560)} 800 L${k.X(600)} 460 L${k.X(800)} 400 L${k.X(800)} 800 Z`} fill="#7a5a44" /></g><g style={{ "--sx": "60px" }} className="st-split"><path d={`M${k.X(800)} 400 L${k.X(1000)} 470 L${k.X(1040)} 800 L${k.X(800)} 800 Z`} fill="#6a4a36" /></g>{Glow(k, 800, 600, 260)}</>,
  "sl-camel": (k) => <>{B(k, "dusk", { stars: 120, seed: 411, rays: 0.1 })}<k.Ground color="#3a2418" y={800} /><Camel k={k} x={820} y={800} s={1.35} glow cls="st-appear" />{T(k, "the she-camel of Allah", { y: 130 })}</>,
  "sl-visible": (k) => <>{B(k, "day", { sun: [1300, 200] })}<Cliff k={k} doors={3} /><Camel k={k} x={800} y={850} s={0.9} glow />{People(k, 300, 3, { y: 860, s: 0.5 })}{People(k, 1300, 3, { y: 860, s: 0.5 })}</>,
  "sl-trial": (k) => <>{B(k, "night", { stars: 220, seed: 412 })}<k.Ground color="#1a120c" y={800} /><Camel k={k} x={1050} y={800} s={1} glow />{P(k, 450, { pose: "kneel" })}{T(k, "watch them, and be patient", { y: 150 })}</>,
  "sl-somebelieve": (k) => <>{B(k, "dusk")}<k.Ground color="#2a1a10" y={800} />{Crowd({ k, x: 350, n: 3, y: 800, s: 0.6, fill: "url(#st-figure)" })}{[950, 1150, 1350].map((x) => <k.Figure key={x} x={x} y={800} s={1.15} fill="#5a2a1e" glow={false} />)}</>,
  "sl-water": (k) => <>{B(k, "day", { sun: [1300, 200], ground: "#5a3a22", gy: 800 })}<Spring k={k} x={800} y={820} big={false} /><Camel k={k} x={500} y={820} s={0.8} />{People(k, 1150, 3, { y: 820, s: 0.55 })}{T(k, "a day each", { y: 150 })}</>,
  "sl-turns": (k) => <>{B(k, "night", { stars: 150, seed: 413, moon: [1300, 160] })}<k.Ground color="#2a1a10" y={800} />{["🐪", "👥", "🐪", "👥", "🐪", "👥"].map((e, i) => <text key={i} x={k.X(300 + i * 200)} y={500} fontSize={k.narrow ? 40 : 64} textAnchor="middle" className="st-appear" style={{ animationDelay: `${i * 0.4}s` }}>{e}</text>)}</>,
  "sl-noharm": (k) => <>{B(k, "dusk", { stars: 60, seed: 414 })}<k.Ground color="#2a1a10" y={800} /><Camel k={k} x={800} y={800} s={1.1} glow /><Rings x={k.X(800)} y={600} /></>,
  "sl-grazing": (k) => <>{B(k, "day", { sun: [1300, 200] })}<Cliff k={k} doors={3} /><Camel k={k} x={500} y={860} s={0.7} glow cls="st-walk" dir={-1} /></>,
  "sl-resent": (k) => <>{B(k, "fire")}<Cliff k={k} doors={2} color="#6a2a16" /><Camel k={k} x={500} y={860} s={0.6} glow />{[1050, 1250].map((x) => <k.Figure key={x} x={x} y={860} s={1} fill="#50241a" glow={false} />)}</>,
  "sl-nine": (k) => <>{B(k, "night", { stars: 100, seed: 415 })}<k.Ground color="#140a06" y={800} />{Array.from({ length: 9 }, (_, i) => <k.Figure key={i} x={240 + i * 140} y={800} s={0.75} fill="#50241a" glow={false} />)}{T(k, "nine", { y: 180, fill: "#ff9a7a" })}</>,
  "sl-sentforth": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} /><k.Figure x={800} y={800} s={1.5} fill="#4a1e14" glow={false} className="st-approach" />{People(k, 800, 8, { s: 0.4, gap: 170, y: 830, fill: "#50241a" })}</>,
  "sl-mighty": (k) => <>{B(k, "night", { stars: 140, seed: 416 })}<k.Ground color="#140a06" y={800} />{AR(k, "إِذِ انبَعَثَ أَشْقَاهَا", { y: 320 })}</>,
  "sl-warned": (k) => <>{B(k, "dusk", { stars: 50, seed: 417 })}<k.Ground color="#2a1a10" y={800} />{P(k, 400)}<Camel k={k} x={1050} y={800} s={0.9} glow />{AR(k, "نَاقَةَ اللَّهِ وَسُقْيَاهَا", { y: 230, size: 80 })}</>,
  "sl-dared": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} />{Dim(0.35)}<Camel k={k} x={900} y={800} s={1} cls="st-fade-down" fill="#6a4a36" />{People(k, 450, 4, { s: 0.7, fill: "#4a1e14" })}</>,
  "sl-allofthem": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} />{People(k, 800, 12, { s: 0.55, gap: 110, fill: "#4a1e14" })}{T(k, "all of them", { y: 200, fill: "#ff9a7a" })}</>,
  "sl-bringit": (k) => <>{B(k, "fire")}<Cliff k={k} doors={2} color="#6a2a16" />{[1000, 1200, 1400].map((x) => <k.Figure key={x} x={x} y={860} s={1.05} fill="#4a1e14" glow={false} />)}{P(k, 400, { y: 860 })}</>,
  "sl-threedays": (k) => <>{B(k, "dusk", { stars: 80, seed: 418 })}<Cliff k={k} doors={4} lit />{["1", "2", "3"].map((t, i) => T(k, t, { x: 600 + i * 200, y: 180, size: 70, d: 0.5 + i * 0.8 }))}</>,
  "sl-oath": (k) => <>{B(k, "night", { stars: 60, seed: 419 })}<k.Ground color="#0c0806" y={800} />{Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return <k.Figure key={i} x={800 + Math.cos(a) * 320} y={760 + Math.sin(a) * 40} s={0.6} fill="#4a1e14" glow={false} />; })}<House k={k} x={1380} y={800} s={0.7} /></>,
  "sl-plans": (k) => <>{B(k, "night", { stars: 260, seed: 420, rays: 0.1 })}<k.Ground color="#0c0806" y={800} />{People(k, 800, 9, { s: 0.35, gap: 70, y: 820, fill: "#4a1e14" })}{AR(k, "وَمَكَرْنَا مَكْرًا", { y: 280 })}</>,
  "sl-regret": (k) => <>{B(k, "dawn", { stars: 40, seed: 421 })}<Cliff k={k} doors={3} color="#7a4a2e" />{People(k, 800, 6, { y: 860, s: 0.5, gap: 150, pose: "kneel", fill: "#4a1e14" })}</>,
  "sl-shriek": (k) => <><Quake>{B(k, "storm")}<Cliff k={k} doors={4} color="#5a3220" /></Quake><Rings x={k.X(800)} y={200} c="#fff4d6" n={4} /><Flash /></>,
  "sl-saved": (k) => <>{B(k, "dawn", { stars: 80, seed: 422, rays: 0.12 })}<Dunes k={k} />{P(k, 650)}{Crowd({ k, x: 950, n: 4, y: 790, s: 0.6, fill: "url(#st-figure)" })}</>,
  "sl-turnedaway": (k) => <>{B(k, "dawn", { stars: 50, seed: 423 })}<Cliff k={k} x={500} w={700} doors={2} color="#6a3a22" />{P(k, 1200, { cls: "st-turn" })}</>,
  "sl-empty": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Cliff k={k} doors={4} /><Wind k={k} n={8} seed={42} o={0.2} /></>,
  "sl-tabuk": (k) => <>{B(k, "desert", { sun: [1350, 200] })}<Cliff k={k} doors={3} /><path d={`M${k.X(780)} 860 a40 20 0 1 0 80 0 a40 20 0 1 0 -80 0`} fill="#2a140a" stroke="#c97a48" strokeWidth="6" /><Animals k={k} items={["🐪", "🐪", "🐪"]} y={880} fromX={1600} toX={1250} /></>,
  "sl-weeping": (k) => <>{B(k, "dusk", { stars: 60, seed: 424 })}<Cliff k={k} doors={3} color="#8a4a26" />{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={k.X(300 + i * 80)} cy={300} r="5" fill="#bfe3ff" className="st-rain" style={{ animationDelay: `${i * 0.3}s`, animationDuration: "3s" }} />)}</>,
  "sl-carved": (k) => <>{B(k, "day", { sun: [1300, 180] })}<Cliff k={k} doors={5} /></>,
  "sl-equal": (k) => <>{B(k, "storm")}<Cliff k={k} doors={4} color="#4a2a1a" />{Dim(0.3)}</>,
  "sl-signforall": (k) => <>{B(k, "night", { stars: 220, seed: 425 })}<Cliff k={k} doors={3} color="#4a2a1a" />{AR(k, "إِنَّ فِي ذَٰلِكَ لَآيَةً", { y: 200 })}</>,
  "sl-rockend": (k) => <>{B(k, "dusk", { stars: 120, seed: 426, rays: 0.1 })}<k.Ground color="#2a1a10" y={800} /><Camel k={k} x={800} y={800} s={1} glow cls="st-float" /></>,
  nextibrahim: (k) => <>{B(k, "night", { stars: 220, seed: 427 })}<k.Ground color="#0c1712" y={800} /><Idols k={k} big={false} xs={[350, 550, 1050, 1250]} />{P(k, 800, { s: 0.85 })}{T(k, "Ibrahim", { y: 140 })}</>,

  /* ===== Ibrahim ===== */
  "ib-iraq": (k) => <>{B(k, "night", { stars: 200, seed: 501, moon: [1300, 160] })}<City k={k} x={800} n={10} /><Statue k={k} x={800} s={1.2} y={790} /></>,
  "ib-truth": (k) => <>{B(k, "dawn", { stars: 120, seed: 502, rays: 0.12 })}<k.Ground color="#0c1712" y={800} />{P(k, 800, { s: 0.85 })}{T(k, "a man of truth", { y: 180 })}</>,
  "ib-judgement": (k) => <>{B(k, "night", { stars: 220, seed: 503 })}<k.Ground color="#0c1712" y={800} />{P(k, 800, { s: 0.85 })}{Glow(k, 800, 520, 160)}<Book k={k} x={800} y={360} s={0.4} /></>,
  "ib-azar": (k) => <>{B(k, "fire")}<k.Ground color="#1a0a06" y={800} />{Dark(k, 1050, { s: 1.05 })}<Statue k={k} x={1300} s={0.8} /><Statue k={k} x={1450} s={0.6} />{P(k, 450, { s: 0.85 })}</>,
  "ib-statues": (k) => <>{B(k, "fire")}<k.Ground color="#1a0a06" y={800} /><Idols k={k} />{People(k, 800, 7, { pose: "kneel", y: 860, s: 0.45, gap: 160 })}</>,
  "ib-dotheyhear": (k) => <>{B(k, "night", { stars: 100, seed: 504 })}<k.Ground color="#140a06" y={800} /><Statue k={k} x={1100} s={1.2} />{P(k, 500, { s: 0.85 })}{T(k, "do they hear you?", { x: 800, y: 160 })}</>,
  "ib-soundheart": (k) => <>{B(k, "night", { stars: 220, seed: 505, rays: 0.12 })}<k.Ground color="#0c1712" y={800} />{P(k, 800, { pose: "kneel" })}<text x={k.X(800)} y={300} fontSize={k.narrow ? 70 : 110} textAnchor="middle" className="st-pulse">🤍</text></>,
  "ib-realm": (k) => <>{B(k, "night", { stars: 320, seed: 506 })}<g className="st-spin-slow" style={{ transformOrigin: "800px 450px" }}><ellipse cx="800" cy="450" rx="500" ry="140" fill="#4b3b8f" opacity=".25" filter="url(#st-blur)" /></g><k.Ground color="#0c1712" y={820} />{P(k, 800, { s: 0.6, y: 820 })}</>,
  "ib-star": (k) => <>{B(k, "night", { stars: 100, seed: 507 })}<g className="st-fade"><circle cx={k.X(1100)} cy={220} r="14" fill="#fff" /><circle cx={k.X(1100)} cy={220} r="80" fill="url(#st-orb)" /></g><k.Ground color="#0c1712" y={800} />{P(k, 600, { s: 0.85 })}</>,
  "ib-moon": (k) => <>{B(k, "night", { stars: 120, seed: 508 })}<g className="st-sunrise"><SunMoon k={k} x={1100} y={330} moon r={70} /></g><k.Ground color="#0c1712" y={800} />{P(k, 600, { s: 0.85 })}</>,
  "ib-sun": (k) => <>{B(k, "dawn")}<g className="st-sunrise"><SunMoon k={k} x={1100} y={360} r={100} /></g><k.Ground color="#2a2014" y={800} />{P(k, 600, { s: 0.85 })}</>,
  "ib-face": (k) => <>{B(k, "night", { stars: 300, seed: 509, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "bow", y: 820 })}{AR(k, "وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ", { y: 260, size: 64 })}</>,
  "ib-argument": (k) => <>{B(k, "gold", { stars: 100, seed: 510 })}<k.Ground color="#1a1406" y={800} />{P(k, 500)}{People(k, 1150, 5, { s: 0.6, cls: "st-dimmed" })}<Glyph k={k} text="✦" y={260} size={90} /></>,
  "ib-father": (k) => <>{B(k, "dusk", { stars: 60, seed: 511 })}<k.Ground color="#1a120c" y={800} />{Dark(k, 1000, { s: 1.05 })}{P(k, 650, { s: 0.85 })}<Statue k={k} x={1300} s={0.7} />{T(k, "O my father", { y: 180 })}</>,
  "ib-follow": (k) => <>{B(k, "dawn", { stars: 80, seed: 512 })}<k.Ground color="#1a120c" y={800} /><g>{[0, 1, 2].map((i) => <path key={i} d={`M${k.X(600)} 800 L${k.X(800 + i * 10)} 420`} stroke="#f3d58e" strokeWidth="4" strokeOpacity=".35" />)}</g>{P(k, 600, { s: 0.85 })}{Dark(k, 900, { s: 1 })}</>,
  "ib-fearforyou": (k) => <>{B(k, "night", { stars: 80, seed: 513 })}<k.Ground color="#140a06" y={800} />{P(k, 600, { s: 0.85 })}{Dark(k, 950, { s: 1 })}<k.Smoke from={[1200, 760]} to={[1000, 400]} /></>,
  "ib-threat": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} />{Dark(k, 950, { s: 1.15 })}{P(k, 550, { s: 0.85, cls: "st-pushback" })}<circle cx={k.X(900)} cy={560} r="22" fill="url(#st-stone)" /></>,
  "ib-peace": (k) => <>{B(k, "dusk", { stars: 100, seed: 514, rays: 0.08 })}<k.Ground color="#1a120c" y={800} />{P(k, 550, { s: 0.85 })}{Dark(k, 1000, { s: 1.05 })}{AR(k, "سَلَامٌ عَلَيْكَ", { y: 300 })}</>,
  "ib-leave": (k) => <>{B(k, "dawn", { stars: 60, seed: 515 })}<k.Ground color="#1a120c" y={800} /><City k={k} x={1200} w={600} n={5} />{P(k, 400, { s: 0.85, cls: "st-turn" })}</>,
  "ib-plan": (k) => <>{B(k, "night", { stars: 120, seed: 516 })}<k.Ground color="#140a06" y={800} /><Idols k={k} xs={[400, 1200]} />{P(k, 150, { s: 0.7 })}</>,
  "ib-festival": (k) => <>{B(k, "dusk", { stars: 140, seed: 517 })}<k.Ground color="#140a06" y={800} />{People(k, 1150, 8, { s: 0.5, gap: 70, cls: "st-turn" })}{P(k, 450, { s: 0.85 })}</>,
  "ib-food": (k) => <>{B(k, "fire")}<k.Ground color="#140a06" y={800} /><Idols k={k} xs={[500, 1100]} />{["🍇", "🍞", "🍯", "🍎"].map((e, i) => <text key={e} x={k.X(560 + i * 160)} y={830} fontSize={k.narrow ? 32 : 46} textAnchor="middle">{e}</text>)}{T(k, "won't you eat?", { y: 150 })}</>,
  "ib-strike": (k) => <>{B(k, "fire")}<k.Ground color="#140a06" y={800} /><Idols k={k} xs={[350, 550]} />{P(k, 1050, { s: 0.85 })}<Flash /></>,
  "ib-pieces": (k) => <>{B(k, "fire")}<k.Ground color="#140a06" y={800} /><Idols k={k} broken xs={[300, 500, 1100, 1300]} /></>,
  "ib-whodid": (k) => <>{B(k, "fire")}<k.Ground color="#140a06" y={800} /><Idols k={k} broken />{People(k, 800, 9, { y: 860, s: 0.55, gap: 150, fill: "#4a1e14" })}{T(k, "\"Who did this?\"", { y: 160, fill: "#ff9a7a" })}</>,
  "ib-trial": (k) => <>{B(k, "fire")}<k.Ground color="#140a06" y={800} />{P(k, 800, { s: 0.85 })}{People(k, 300, 5, { s: 0.6, gap: 70, fill: "#4a1e14" })}{People(k, 1300, 5, { s: 0.6, gap: 70, fill: "#4a1e14" })}</>,
  "ib-biggest": (k) => <>{B(k, "fire")}<k.Ground color="#140a06" y={800} /><Statue k={k} x={1050} s={1.4} />{P(k, 450, { s: 0.85 })}{T(k, "ask him!", { x: 1050, y: 200 })}</>,
  "ib-ashamed": (k) => <>{B(k, "dusk")}<k.Ground color="#140a06" y={800} />{People(k, 800, 9, { y: 820, s: 0.55, gap: 150, pose: "bow", fill: "#4a1e14" })}</>,
  "ib-headsdown": (k) => <>{B(k, "night", { stars: 60, seed: 518 })}<k.Ground color="#140a06" y={800} /><Statue k={k} x={800} s={1.2} />{People(k, 800, 8, { y: 860, s: 0.5, gap: 170, pose: "kneel", fill: "#4a1e14" })}{T(k, "they cannot speak", { y: 160 })}</>,
  "ib-uff": (k) => <>{B(k, "night", { stars: 120, seed: 519, rays: 0.1 })}<k.Ground color="#140a06" y={800} />{P(k, 800)}<Idols k={k} broken xs={[400, 1200]} big={false} />{T(k, "will you not use your minds?", { y: 160 })}</>,
  "ib-carve": (k) => <>{B(k, "dusk")}<k.Ground color="#140a06" y={800} /><Statue k={k} x={800} s={1} />{Dark(k, 1050, { pose: "kneel" })}{AR(k, "وَاللَّهُ خَلَقَكُمْ وَمَا تَعْمَلُونَ", { y: 200, size: 70 })}</>,
  "ib-burnhim": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} />{People(k, 800, 11, { y: 820, s: 0.6, gap: 130, fill: "#4a1e14" })}<Fire k={k} x={800} y={600} n={3} w={300} /></>,
  "ib-furnace": (k) => <>{B(k, "fire")}<rect x="0" y="560" width="1600" height="340" fill="#2a0e08" /><Fire k={k} x={800} y={840} n={9} w={1300} /></>,
  "ib-hasbuna": (k) => <>{B(k, "fire")}<Fire k={k} x={800} y={880} n={9} w={1400} />{P(k, 800, { y: 700, s: 0.8 })}{AR(k, "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", { y: 220, size: 80 })}</>,
  "ib-coolness": (k) => <>{B(k, "fire")}<Fire k={k} x={800} y={880} n={9} w={1400} cls="st-hot-out" /><g className="st-cool">{B(k, "green", { rays: 0.12 })}<Fire k={k} x={800} y={880} n={11} w={1400} cool /></g>{P(k, 800, { y: 760, s: 0.85 })}{AR(k, "يَا نَارُ كُونِي بَرْدًا وَسَلَامًا", { y: 220, size: 80, d: 2 })}</>,
  "ib-safe": (k) => <>{B(k, "green", { rays: 0.12 })}<Fire k={k} x={800} y={880} n={13} w={1500} cool />{P(k, 800, { y: 780, pose: "kneel" })}</>,
  "ib-signs": (k) => <>{B(k, "night", { stars: 240, seed: 520, rays: 0.1 })}<k.Ground color="#0c1712" y={800} /><Fire k={k} x={800} y={800} n={9} w={900} cool />{P(k, 800, { s: 0.7 })}</>,
  "ib-king": (k) => <>{B(k, "gold")}<rect x="0" y="0" width="1600" height="900" fill="#000" opacity=".3" /><k.Ground color="#1a1406" y={800} /><rect x={k.X(1050) - 110} y={520} width="220" height="280" fill="#3a2a10" />{Dark(k, 1050, { s: 1.15 })}<Crown k={k} x={1050} y={k.narrow ? 640 : 520} />{P(k, 450, { s: 0.85 })}</>,
  "ib-lifedeath": (k) => <>{B(k, "gold")}<k.Ground color="#1a1406" y={800} />{Dark(k, 1050, { s: 1.15 })}<Crown k={k} x={1050} y={k.narrow ? 640 : 520} />{P(k, 450, { s: 0.85 })}{T(k, "\"I give life and death\"", { x: 1050, y: 200, fill: "#ff9a7a" })}</>,
  "ib-trick": (k) => <>{B(k, "night", { stars: 60, seed: 521 })}<k.Ground color="#140a06" y={800} />{Dark(k, 800, { s: 1.15 })}<Crown k={k} x={800} y={k.narrow ? 640 : 520} />{People(k, 350, 1, { s: 0.6 })}{People(k, 1250, 1, { s: 0.6, cls: "st-dimmed" })}</>,
  "ib-west": (k) => <>{B(k, "dawn")}<g className="st-sunrise"><SunMoon k={k} x={1400} y={380} r={90} /></g><k.Ground color="#1a1406" y={800} />{T(k, "east →", { x: 1350, y: 150 })}{T(k, "← west?", { x: 250, y: 150, fill: "#ff9a7a" })}{P(k, 800, { s: 0.85 })}</>,
  "ib-dumbstruck": (k) => <>{B(k, "gold")}<k.Ground color="#1a1406" y={800} />{Dark(k, 1050, { s: 1.1, cls: "st-dimmed" })}<Crown k={k} x={1050} y={k.narrow ? 650 : 530} />{P(k, 450)}{T(k, "…", { x: 1050, y: 250, size: 80 })}</>,
  "ib-lut": (k) => <>{B(k, "dawn", { stars: 60, seed: 522 })}<k.Ground color="#1a120c" y={800} />{P(k, 650)}{P(k, 900, { s: 0.75 })}<City k={k} x={1350} w={400} n={4} /></>,
  "ib-guide": (k) => <>{B(k, "dawn", { stars: 80, seed: 523, rays: 0.12 })}<k.Ground color="#1a120c" y={800} /><path d={`M${k.X(560)} 900 L${k.X(770)} 430 L${k.X(830)} 430 L${k.X(1040)} 900 Z`} fill="#2b3a33" />{P(k, 800, { s: 0.6, y: 760 })}{Glow(k, 800, 420, 180)}</>,
  "ib-blessed": (k) => <>{B(k, "green", { sun: [1300, 200] })}<Hill k={k} x={400} h={260} color="#3f6a3a" /><Hill k={k} x={1200} h={320} color="#356a3a" />{Palms(k, [700, 900], { s: 0.7 })}{P(k, 600, { s: 0.7 })}{P(k, 760, { s: 0.6 })}</>,
  "ib-showme": (k) => <>{B(k, "night", { stars: 280, seed: 524, rays: 0.12 })}<k.Ground color="#0c1712" y={800} />{P(k, 800, { pose: "kneel" })}{T(k, "so my heart may be at rest", { y: 180 })}</>,
  "ib-birds": (k) => <>{B(k, "day", { sun: [1350, 160] })}{[250, 600, 1000, 1350].map((x, i) => <Hill key={x} k={k} x={x} y={900} w={420} h={200 + (i % 2) * 80} color="#4a5a3a" />)}<Birds k={k} n={4} x={800} y={400} seed={52} />{P(k, 800, { s: 0.7 })}</>,
  "ib-certain": (k) => <>{B(k, "night", { stars: 220, seed: 525 })}<k.Ground color="#0c1712" y={800} />{AR(k, "وَلَٰكِن لِّيَطْمَئِنَّ قَلْبِي", { y: 320 })}</>,
  "ib-guests": (k) => <>{B(k, "dusk", { stars: 60, seed: 526 })}<k.Ground color="#2a2014" y={800} /><House k={k} x={400} y={800} s={1.2} />{P(k, 650, { s: 0.85 })}{Angel(k, 1000, 520)}{Angel(k, 1150, 500, 34, 0.4)}{Angel(k, 1300, 530, 34, 0.8)}</>,
  "ib-calf": (k) => <>{B(k, "dusk", { stars: 60, seed: 527 })}<k.Ground color="#2a2014" y={800} />{P(k, 600, { s: 0.85 })}<ellipse cx={k.X(850)} cy={780} rx="90" ry="22" fill="#c9a04a" /><text x={k.X(850)} y={770} fontSize={k.narrow ? 40 : 60} textAnchor="middle">🍖</text>{Angel(k, 1100, 520)}{Angel(k, 1250, 500, 34, 0.4)}</>,
  "ib-handsnot": (k) => <>{B(k, "night", { stars: 100, seed: 528 })}<k.Ground color="#2a2014" y={800} />{P(k, 550, { s: 0.85 })}<text x={k.X(800)} y={770} fontSize={k.narrow ? 40 : 60} textAnchor="middle">🍖</text>{Angel(k, 1050, 480, 44)}{Angel(k, 1250, 460, 44, 0.4)}{T(k, "do not be afraid", { y: 160 })}</>,
  "ib-sarah": (k) => <>{B(k, "dawn", { stars: 80, seed: 529, rays: 0.1 })}<k.Ground color="#2a2014" y={800} />{P(k, 500, { s: 0.85 })}{P(k, 700, { s: 0.78 })}{Angel(k, 1100, 480)}{Angel(k, 1250, 460, 34, 0.4)}{T(k, "Ishaq · Ya'qub", { y: 180 })}</>,
  "ib-amazed": (k) => <>{B(k, "gold", { stars: 80, seed: 530, rays: 0.1 })}<k.Ground color="#1a1406" y={800} />{P(k, 650, { s: 0.78 })}{AR(k, "رَحْمَتُ اللَّهِ وَبَرَكَاتُهُ", { y: 280 })}</>,
  "ib-pleads": (k) => <>{B(k, "night", { stars: 160, seed: 531 })}<k.Ground color="#1a120c" y={800} />{P(k, 600, { pose: "kneel" })}{Angel(k, 1100, 450, 40)}<City k={k} x={1300} w={400} n={4} dark lit={false} /></>,
  "ib-khalil": (k) => <>{B(k, "night", { stars: 300, seed: 532, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{AR(k, "وَاتَّخَذَ اللَّهُ إِبْرَاهِيمَ خَلِيلًا", { y: 300 })}</>,
  "ib-ummah": (k) => <>{B(k, "gold", { stars: 120, seed: 533 })}<k.Ground color="#1a1406" y={800} />{P(k, 800)}{People(k, 800, 12, { y: 860, s: 0.35, gap: 120, fill: "url(#st-figure)" })}</>,
  "ib-salawat": (k) => <>{B(k, "night", { stars: 240, seed: 534 })}<k.Ground color="#0c1712" y={820} />{AR(k, "كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ", { y: 320, size: 80 })}</>,
  nextlut: (k) => <>{B(k, "dusk", { stars: 80, seed: 535 })}<City k={k} x={1100} w={800} n={8} />{Angel(k, 300, 400)}{Angel(k, 430, 380, 34, 0.4)}{Angel(k, 560, 410, 34, 0.8)}</>,

  /* ===== Lut ===== */
  "lt-believed": (k) => <>{B(k, "dawn", { stars: 80, seed: 601, rays: 0.1 })}<k.Ground color="#1a120c" y={800} />{P(k, 650)}{P(k, 900, { s: 0.75 })}</>,
  "lt-journey": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Dunes k={k} />{P(k, 600, { s: 0.7, cls: "st-meet-l" })}{P(k, 750, { s: 0.6, cls: "st-meet-l" })}<Animals k={k} items={["🐪", "🐑"]} y={800} fromX={200} toX={900} /></>,
  "lt-wisdom": (k) => <>{B(k, "night", { stars: 240, seed: 602, rays: 0.12 })}<k.Ground color="#0c1712" y={800} />{P(k, 800, { s: 0.85 })}<Book k={k} x={800} y={380} s={0.4} /></>,
  "lt-city": (k) => <>{B(k, "day", { sun: [1300, 180] })}<Sea k={k} level={820} color="#3a6a7a" /><City k={k} x={800} w={1100} n={10} />{Palms(k, [180, 1420], { s: 0.7 })}</>,
  "lt-favoured": (k) => <>{B(k, "night", { stars: 260, seed: 603 })}{["Isma'il", "al-Yasa'", "Yunus", "Lut"].map((n, i) => T(k, n, { x: 350 + i * 300, y: 420, size: 34, d: i * 0.4 }))}</>,
  "lt-brother": (k) => <>{B(k, "dusk", { stars: 40, seed: 604 })}<City k={k} x={1200} w={700} n={6} />{P(k, 450)}</>,
  "lt-noreward": (k) => <>{B(k, "dusk", { stars: 40, seed: 605 })}<City k={k} x={1200} w={700} n={6} />{P(k, 450)}{T(k, "my reward is from Allah", { x: 800, y: 160 })}</>,
  "lt-shameful": (k) => <>{B(k, "fire")}<City k={k} x={800} w={1300} n={11} dark />{Dim(0.3)}{T(k, "no one did this before you", { y: 150, fill: "#ff9a7a" })}</>,
  "lt-mates": (k) => <>{B(k, "night", { stars: 100, seed: 606 })}<City k={k} x={800} w={1300} n={11} dark lit={false} />{P(k, 800)}</>,
  "lt-road": (k) => <>{B(k, "dusk")}<path d="M0 820 C400 790 1200 850 1600 800 L1600 900 L0 900 Z" fill="#3a2a1e" /><Animals k={k} items={["🐪", "🐪"]} y={830} fromX={1500} toX={1200} />{[500, 650, 800].map((x) => <k.Figure key={x} x={x} y={830} s={0.8} fill="#4a1e14" glow={false} />)}</>,
  "lt-open": (k) => <>{B(k, "fire")}<City k={k} x={800} w={1300} n={11} />{People(k, 800, 9, { y: 860, s: 0.45, gap: 150, fill: "#4a1e14", cls: "st-hop" })}</>,
  "lt-evict": (k) => <>{B(k, "fire")}<City k={k} x={800} w={1300} n={11} dark />{People(k, 1050, 6, { s: 0.6, gap: 80, fill: "#4a1e14" })}{P(k, 400, { cls: "st-pushback" })}{T(k, "\"drive them out!\"", { y: 160, fill: "#ff9a7a" })}</>,
  "lt-purity": (k) => <>{B(k, "night", { stars: 160, seed: 607 })}<City k={k} x={1150} w={800} n={7} dark lit={false} /><House k={k} x={400} y={800} s={1.1} />{Glow(k, 400, 680, 200)}</>,
  "lt-threat": (k) => <>{B(k, "fire")}<City k={k} x={800} w={1300} n={11} dark />{[900, 1100, 1300].map((x) => <k.Figure key={x} x={x} y={800} s={1.15} fill="#4a1e14" glow={false} />)}{P(k, 450)}</>,
  "lt-hate": (k) => <>{B(k, "dusk", { rays: 0.08 })}<City k={k} x={1150} w={800} n={7} dark />{P(k, 450)}{Glow(k, 450, 560, 220)}</>,
  "lt-bringit": (k) => <>{B(k, "fire")}<City k={k} x={800} w={1300} n={11} dark />{People(k, 1000, 6, { s: 0.7, fill: "#4a1e14" })}{T(k, "\"bring the punishment!\"", { y: 160, fill: "#ff9a7a" })}</>,
  "lt-support": (k) => <>{B(k, "night", { stars: 280, seed: 608, rays: 0.12 })}<City k={k} x={1200} w={700} n={6} dark lit={false} />{P(k, 500, { pose: "kneel" })}{AR(k, "رَبِّ انصُرْنِي", { y: 280 })}</>,
  "lt-atibrahim": (k) => <>{B(k, "dusk", { stars: 60, seed: 609 })}<k.Ground color="#2a2014" y={800} /><House k={k} x={400} s={1.1} />{P(k, 650, { s: 0.85 })}{Angel(k, 1050, 480)}{Angel(k, 1200, 460, 34, 0.4)}{Angel(k, 1350, 490, 34, 0.8)}</>,
  "lt-mission": (k) => <>{B(k, "night", { stars: 120, seed: 610 })}<k.Ground color="#140a06" y={800} />{Angel(k, 600, 400, 44)}{Angel(k, 800, 380, 44, 0.4)}{Angel(k, 1000, 410, 44, 0.8)}{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={k.X(500 + i * 100)} cy={650} r="18" fill="#8a5a35" stroke="#ffb36a" strokeWidth="3" className="st-appear" style={{ animationDelay: `${1 + i * 0.2}s` }} />)}</>,
  "lt-exceptfamily": (k) => <>{B(k, "night", { stars: 160, seed: 611, rays: 0.1 })}<k.Ground color="#140a06" y={800} />{Crowd({ k, x: 700, n: 3, y: 800, s: 0.65, fill: "url(#st-figure)" })}<k.Figure x={1100} y={800} s={0.6} fill="#3a3330" glow={false} className="st-dimmed" /></>,
  "lt-ibrahimpleads": (k) => <>{B(k, "night", { stars: 160, seed: 612 })}<k.Ground color="#1a120c" y={800} />{P(k, 550, { pose: "kneel" })}{Angel(k, 1050, 450, 40)}{T(k, "\"Lut is there!\"", { y: 180 })}</>,
  "lt-decided": (k) => <>{B(k, "storm")}<Clouds k={k} y={120} /><k.Ground color="#140a06" y={800} />{Angel(k, 800, 420, 50)}</>,
  "lt-travel": (k) => <>{B(k, "dusk", { stars: 100, seed: 613 })}<Dunes k={k} tint={1} /><g className="st-walk" style={{ "--fx": "-500px" }}>{Angel(k, 900, 560, 36)}{Angel(k, 1020, 540, 36, 0.4)}{Angel(k, 1140, 570, 36, 0.8)}</g><City k={k} x={1450} w={300} n={3} /></>,
  "lt-arrive": (k) => <>{B(k, "dusk", { stars: 60, seed: 614 })}<k.Ground color="#2a2014" y={800} /><House k={k} x={300} s={1.1} />{P(k, 600, { s: 0.9, cls: "st-tremble" })}{Angel(k, 1000, 500)}{Angel(k, 1150, 480, 34, 0.4)}{T(k, "a hard day", { y: 160 })}</>,
  "lt-unknown": (k) => <>{B(k, "night", { stars: 100, seed: 615 })}<k.Ground color="#2a2014" y={800} />{P(k, 550)}{Angel(k, 950, 500, 40)}{Angel(k, 1150, 480, 40, 0.4)}{T(k, "we come with the truth", { y: 160 })}</>,
  "lt-rushing": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} /><House k={k} x={300} s={1.1} />{People(k, 1050, 9, { s: 0.6, gap: 70, fill: "#4a1e14", cls: "st-walk", from: 400 })}</>,
  "lt-guests": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} /><Door k={k} x={450} s={0.9} />{P(k, 450, { s: 0.85 })}{People(k, 1100, 7, { s: 0.6, gap: 70, fill: "#4a1e14" })}</>,
  "lt-daughters": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} /><Door k={k} x={450} s={0.9} />{P(k, 450, { s: 0.85 })}{People(k, 1100, 7, { s: 0.6, gap: 70, fill: "#4a1e14" })}{T(k, "fear Allah", { y: 160 })}</>,
  "lt-strong": (k) => <>{B(k, "night", { stars: 60, seed: 616 })}<k.Ground color="#140806" y={800} />{P(k, 500, { s: 0.85, pose: "kneel" })}{People(k, 1100, 8, { s: 0.65, gap: 70, fill: "#4a1e14" })}</>,
  "lt-powerful": (k) => <>{B(k, "night", { stars: 260, seed: 617, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{AR(k, "رُكْنٍ شَدِيدٍ", { y: 320, size: 120 })}</>,
  "lt-reveal": (k) => <>{B(k, "night", { stars: 120, seed: 618, rays: 0.12 })}<k.Ground color="#140806" y={800} />{P(k, 500)}{Angel(k, 950, 440, 60)}{Angel(k, 1150, 420, 60, 0.4)}<Rings x={k.X(1050)} y={440} c="#fff4d6" /></>,
  "lt-blinded": (k) => <>{B(k, "fire")}<k.Ground color="#140806" y={800} />{People(k, 1000, 8, { s: 0.6, gap: 80, fill: "#4a1e14", cls: "st-tremble" })}<rect width="1600" height="900" fill="#fff4d6" className="st-flash" /></>,
  "lt-night": (k) => <>{B(k, "night", { stars: 220, seed: 619, moon: [1300, 160] })}<k.Ground color="#0c0a08" y={800} /><City k={k} x={300} w={500} n={4} dark lit={false} />{Crowd({ k, x: 900, n: 3, y: 800, s: 0.6, fill: "url(#st-figure)" })}{Angel(k, 1200, 520, 30)}</>,
  "lt-wife": (k) => <>{B(k, "night", { stars: 80, seed: 620 })}<City k={k} x={800} w={1100} n={9} dark lit={false} /><k.Figure x={800} y={800} s={0.7} fill="#3a3330" glow={false} className="st-dimmed" /></>,
  "lt-morning": (k) => <>{B(k, "dawn", { stars: 60, seed: 621 })}<City k={k} x={800} w={1300} n={11} dark lit={false} />{T(k, "is the morning not near?", { y: 160 })}</>,
  "lt-leaving": (k) => <>{B(k, "night", { stars: 220, seed: 622, moon: [1350, 150] })}<Dunes k={k} tint={1} />{Crowd({ k, x: 1000, n: 3, y: 790, s: 0.6, fill: "url(#st-figure)" })}<City k={k} x={250} w={400} n={4} dark lit={false} /></>,
  "lt-beforedawn": (k) => <>{B(k, "dawn", { stars: 80, seed: 623, rays: 0.1 })}<Dunes k={k} />{Crowd({ k, x: 1100, n: 3, y: 790, s: 0.6, fill: "url(#st-figure)" })}</>,
  "lt-shriek": (k) => <><Quake>{B(k, "dawn")}<City k={k} x={800} w={1300} n={11} dark /></Quake><Rings x={k.X(800)} y={200} c="#fff4d6" n={4} /><Flash /></>,
  "lt-upsidedown": (k) => <>{B(k, "fire")}<City k={k} x={800} w={1200} n={10} dark cls="st-flip" /><Stones k={k} n={50} seed={7} /></>,
  "lt-marked": (k) => <>{B(k, "fire")}<Stones k={k} n={30} seed={8} /><k.Ground color="#140806" y={820} />{T(k, "marked by your Lord", { y: 160 })}</>,
  "lt-onehouse": (k) => <>{B(k, "night", { stars: 140, seed: 624 })}<City k={k} x={800} w={1300} n={11} dark lit={false} /><House k={k} x={800} y={800} s={1} />{Glow(k, 800, 680, 200)}</>,
  "lt-leftasign": (k) => <>{B(k, "desert", { sun: [1300, 220] })}<Sea k={k} level={760} color="#3a5a5a" /><Hill k={k} x={300} h={200} color="#5a3a22" /></>,
  "lt-pass": (k) => <>{B(k, "dusk", { stars: 60, seed: 625 })}<Sea k={k} level={780} color="#2a4a4a" /><Animals k={k} items={["🐪", "🐪", "🐪"]} y={760} fromX={1600} toX={1100} /></>,
  "lt-wifeexample": (k) => <>{B(k, "night", { stars: 100, seed: 626 })}<k.Ground color="#140a06" y={800} /><House k={k} x={600} s={1.1} />{Glow(k, 600, 700, 180)}<k.Figure x={1100} y={800} s={0.7} fill="#3a3330" glow={false} className="st-dimmed" /></>,
  "lt-mercy": (k) => <>{B(k, "dawn", { stars: 120, seed: 627, rays: 0.14 })}<Dunes k={k} />{P(k, 800)}{Glow(k, 800, 520, 320)}</>,
  "lt-remember": (k) => <>{B(k, "night", { stars: 260, seed: 628 })}<Book k={k} x={800} y={640} s={0.9} />{AR(k, "فَهَلْ مِن مُّدَّكِرٍ", { y: 220 })}</>,
  "lt-endsign": (k) => <>{B(k, "dusk", { stars: 80, seed: 629 })}<Sea k={k} level={780} color="#2a4a4a" />{AR(k, "إِنَّ فِي ذَٰلِكَ لَآيَةً", { y: 260 })}</>,
  "lt-endstand": (k) => <>{B(k, "dawn", { stars: 80, seed: 630, rays: 0.12 })}<Dunes k={k} />{P(k, 800, { s: 1 })}{Glow(k, 800, 520, 260)}</>,
  "lt-endbaby": (k) => <>{B(k, "night", { stars: 260, seed: 631, moon: [1300, 160] })}<Hill k={k} x={400} h={260} color="#3a2a1e" /><Hill k={k} x={1200} h={300} color="#3a2a1e" />{Glow(k, 800, 760, 120)}</>,
  nextismail: (k) => <>{B(k, "night", { stars: 260, seed: 632 })}<Hill k={k} x={300} h={300} color="#3a2a1e" /><Hill k={k} x={1300} h={300} color="#3a2a1e" />{P(k, 800, { s: 0.7, pose: "kneel" })}{Glow(k, 860, 760, 80)}</>,

  /* ===== Isma'il ===== */
  "is-dua": (k) => <>{B(k, "night", { stars: 260, seed: 701, rays: 0.12 })}<k.Ground color="#1a120c" y={800} />{P(k, 800, { pose: "kneel" })}{AR(k, "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ", { y: 260, size: 80 })}</>,
  "is-boy": (k) => <>{B(k, "dawn", { stars: 100, seed: 702, rays: 0.12 })}<k.Ground color="#1a120c" y={800} />{P(k, 650)}{P(k, 850, { s: 0.8 })}{Glow(k, 860, 720, 110)}</>,
  "is-journey": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><Animals k={k} items={["🐪"]} y={790} fromX={200} toX={900} />{P(k, 700, { s: 0.7 })}{P(k, 860, { s: 0.65 })}</>,
  "is-empty": (k) => <>{B(k, "desert", { sun: [800, 240, 90] })}<Hill k={k} x={200} h={360} color="#5a3a22" /><Hill k={k} x={1400} h={380} color="#4a2e1a" /><Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" /></>,
  "is-dates": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" /><k.Tree x={500} y={820} s={0.7} />{P(k, 700, { pose: "kneel", s: 0.8 })}<text x={k.X(900)} y={830} fontSize={k.narrow ? 34 : 50} textAnchor="middle">🫙</text><text x={k.X(980)} y={830} fontSize={k.narrow ? 34 : 50} textAnchor="middle">🌴</text></>,
  "is-follows": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" />{P(k, 1150, { s: 0.85, cls: "st-turn" })}{P(k, 600, { s: 0.8, cls: "st-meet-l" })}</>,
  "is-ordered": (k) => <>{B(k, "dusk", { stars: 60, seed: 703 })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#5a3a22" />{P(k, 1050, { s: 0.85 })}{P(k, 650, { s: 0.8 })}{T(k, "\"Has Allah ordered you?\"", { y: 170 })}</>,
  "is-neglect": (k) => <>{B(k, "dusk", { stars: 100, seed: 704, rays: 0.1 })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#5a3a22" />{P(k, 700, { s: 0.8, pose: "kneel" })}{Glow(k, 850, 780, 100)}{AR(k, "إِذَنْ لَا يُضَيِّعُنَا", { y: 270 })}</>,
  "is-thaniya": (k) => <>{B(k, "dusk", { stars: 120, seed: 705 })}<Mountain k={k} x={500} w={900} h={520} color="#3a2a1e" /><Mountain k={k} x={1200} w={800} h={460} color="#2e2218" />{P(k, 800, { s: 0.55, y: 660 })}</>,
  "is-ibdua": (k) => <>{B(k, "night", { stars: 280, seed: 706, rays: 0.12 })}<Mountain k={k} x={800} w={1400} h={380} color="#2e2218" />{P(k, 800, { s: 0.6, y: 560, pose: "kneel" })}{AR(k, "رَبَّنَا إِنِّي أَسْكَنتُ مِن ذُرِّيَّتِي", { y: 200, size: 70 })}</>,
  "is-thirst": (k) => <>{B(k, "desert", { sun: [800, 220, 110] })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" />{P(k, 700, { s: 0.8, pose: "kneel" })}{Glow(k, 880, 790, 90)}<text x={k.X(1000)} y={830} fontSize={k.narrow ? 34 : 48} textAnchor="middle" opacity=".5">🫙</text></>,
  "is-safa": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Hill k={k} x={300} h={420} w={700} color="#5a3a22" /><Hill k={k} x={1350} h={340} w={600} color="#4a2e1a" />{P(k, 300, { s: 0.6, y: 520 })}{T(k, "Safa", { x: 300, y: 600, fill: "#fff4d6" })}{Glow(k, 800, 860, 70)}</>,
  "is-run": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Hill k={k} x={200} h={380} w={500} color="#5a3a22" /><Hill k={k} x={1400} h={380} w={500} color="#4a2e1a" /><k.Walk go={[0.6, 4.6, 8.6, 12.6, 16.6, 20.6, 24.6].map((t, i) => [t, i % 2 ? 0 : k.narrow ? 300 : 800])} speed={170} fade={false}>{P(k, 400, { s: 0.6, y: 860 })}</k.Walk>{T(k, "Safa", { x: 200, y: 640 })}{T(k, "Marwah", { x: 1400, y: 640 })}</>,
  "is-seven": (k) => <>{B(k, "dusk", { stars: 60, seed: 707 })}<Hill k={k} x={200} h={380} w={500} color="#4a2e1a" /><Hill k={k} x={1400} h={380} w={500} color="#4a2e1a" />{Array.from({ length: 7 }, (_, i) => T(k, String(i + 1), { x: 380 + i * 140, y: 300, size: 54, d: i * 0.4 }))}</>,
  "is-symbols": (k) => <>{B(k, "night", { stars: 200, seed: 708 })}<Hill k={k} x={200} h={380} w={500} color="#3a2a1e" /><Hill k={k} x={1400} h={380} w={500} color="#3a2a1e" />{People(k, 800, 9, { s: 0.4, gap: 110, y: 860, fill: "url(#st-figure)" })}{AR(k, "إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ", { y: 220, size: 64 })}</>,
  "is-voice": (k) => <>{B(k, "dusk", { stars: 100, seed: 709 })}<Hill k={k} x={1300} h={380} w={600} color="#4a2e1a" />{P(k, 1300, { s: 0.6, y: 520 })}<Rings x={k.X(700)} y={760} c="#fff4d6" /></>,
  "is-angel": (k) => <>{B(k, "night", { stars: 200, seed: 710, rays: 0.12 })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#4a2e1a" />{Angel(k, 800, 640, 60)}<Spring k={k} x={800} y={840} /></>,
  "is-basin": (k) => <>{B(k, "dawn", { stars: 60, seed: 711 })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#4a2e1a" /><Spring k={k} x={850} y={830} />{P(k, 600, { s: 0.8, pose: "kneel" })}</>,
  "is-stream": (k) => <>{B(k, "day", { sun: [1300, 200] })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" /><path d="M0 860 C400 820 1000 880 1600 830" stroke="#7fc4e8" strokeWidth="30" fill="none" strokeDasharray="30 20" className="st-river" opacity=".5" /><Spring k={k} x={800} y={830} /></>,
  "is-promise": (k) => <>{B(k, "night", { stars: 240, seed: 712, rays: 0.12 })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#3a2a1e" /><Spring k={k} x={600} y={830} big={false} /><Kaaba k={k} x={1100} y={840} s={0.5} h={0.4} />{Angel(k, 1000, 420, 40)}</>,
  "is-bird": (k) => <>{B(k, "day", { sun: [1350, 180] })}<Dunes k={k} /><Birds k={k} n={4} x={800} y={260} circle seed={71} /><Animals k={k} items={["🐪", "🐪", "🐪", "🐪"]} y={800} fromX={1600} toX={1150} /></>,
  "is-surprised": (k) => <>{B(k, "day", { sun: [1350, 180] })}<Dunes k={k} /><Birds k={k} n={3} x={500} y={260} circle seed={72} />{People(k, 1150, 4, { s: 0.6 })}{T(k, "\"water, here?\"", { x: 1150, y: 200 })}</>,
  "is-permission": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" /><Spring k={k} x={800} y={830} big={false} />{P(k, 550, { s: 0.8 })}{People(k, 1150, 4, { s: 0.6 })}</>,
  "is-settle": (k) => <>{B(k, "dusk", { stars: 60, seed: 713 })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#5a3a22" />{[300, 520, 1080, 1300].map((x, i) => <path key={x} d={`M${k.X(x) - 90} 830 L${k.X(x)} 700 L${k.X(x) + 90} 830 Z`} fill={i % 2 ? "#6b4426" : "#7a5030"} className="st-appear" style={{ animationDelay: `${i * 0.3}s` }} />)}<Spring k={k} x={800} y={830} big={false} /></>,
  "is-grows": (k) => <>{B(k, "day", { sun: [1300, 200] })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" />{P(k, 800, { s: 0.9 })}{People(k, 400, 3, { s: 0.55 })}{People(k, 1200, 3, { s: 0.55 })}{T(k, "العربية", { y: 200, size: 50 })}</>,
  "is-answered": (k) => <>{B(k, "gold", { stars: 100, seed: 714 })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#4a3712" />{People(k, 800, 10, { s: 0.4, gap: 120, y: 850, fill: "url(#st-figure)" })}<text x={k.X(800)} y={300} fontSize={k.narrow ? 60 : 90} textAnchor="middle" className="st-pulse">🤍</text></>,
  "is-youth": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" />{P(k, 650)}{P(k, 900, { s: 0.82 })}</>,
  "is-dream": (k) => <>{B(k, "night", { stars: 300, seed: 715, moon: [1300, 160] })}<k.Ground color="#0c0a08" y={820} />{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 300, 200)}</>,
  "is-doit": (k) => <>{B(k, "dawn", { stars: 120, seed: 716, rays: 0.12 })}<k.Ground color="#1a120c" y={800} />{P(k, 600)}{P(k, 900, { s: 0.85 })}{AR(k, "افْعَلْ مَا تُؤْمَرُ", { y: 260 })}</>,
  "is-submit": (k) => <>{B(k, "dawn", { stars: 80, seed: 717, rays: 0.16 })}<k.Ground color="#1a120c" y={800} />{Glow(k, 800, 600, 360)}<Rings x={k.X(800)} y={600} /></>,
  "is-called": (k) => <>{B(k, "gold", { stars: 160, seed: 718, rays: 0.16 })}<k.Ground color="#1a1406" y={800} />{AR(k, "يَا إِبْرَاهِيمُ", { y: 260, size: 120 })}{Glow(k, 800, 640, 260)}</>,
  "is-ram": (k) => <>{B(k, "dawn", { stars: 80, seed: 719, rays: 0.14 })}<k.Ground color="#1a120c" y={800} /><Ram k={k} x={800} y={800} s={1.2} cls="st-appear" />{T(k, "a great sacrifice", { y: 170, d: 1.6 })}</>,
  "is-married": (k) => <>{B(k, "dusk", { stars: 60, seed: 720 })}<k.Ground color="#2a2014" y={800} /><Door k={k} x={500} s={0.9} open={false} />{P(k, 1000, { s: 0.85 })}</>,
  "is-complain": (k) => <>{B(k, "storm")}<k.Ground color="#2a2014" y={800} /><Door k={k} x={500} s={0.9} open={false} />{P(k, 1000, { s: 0.85 })}<Clouds k={k} y={120} /></>,
  "is-change": (k) => <>{B(k, "dusk", { stars: 60, seed: 721 })}<k.Ground color="#2a2014" y={800} /><Door k={k} x={800} s={1} open={false} />{T(k, "change the threshold", { y: 170 })}</>,
  "is-grateful": (k) => <>{B(k, "gold", { sun: [1300, 200] })}<k.Ground color="#2a2014" y={800} /><Door k={k} x={500} s={0.9} />{P(k, 1000, { s: 0.85 })}{T(k, "al-hamdu lillah", { x: 500, y: 300 })}</>,
  "is-bless": (k) => <>{B(k, "gold", { stars: 80, seed: 722, rays: 0.12 })}<k.Ground color="#2a2014" y={800} />{["🍖", "💧"].map((e, i) => <text key={e} x={k.X(650 + i * 300)} y={600} fontSize={k.narrow ? 60 : 90} textAnchor="middle" className="st-burst" style={{ animationDelay: `${i * 0.5}s` }}>{e}</text>)}{AR(k, "اللَّهُمَّ بَارِكْ لَهُمْ", { y: 260 })}</>,
  "is-keep": (k) => <>{B(k, "gold", { sun: [1300, 200] })}<k.Ground color="#2a2014" y={800} /><Door k={k} x={800} s={1} />{T(k, "keep the threshold", { y: 170 })}</>,
  "is-arrows": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Hill k={k} x={800} y={900} w={1600} h={90} color="#6b4a2a" /><k.Tree x={350} y={820} s={0.8} />{P(k, 550, { s: 0.85 })}{P(k, 1050, { s: 0.9 })}<Spring k={k} x={800} y={840} big={false} /></>,
  "is-help": (k) => <>{B(k, "dawn", { stars: 60, seed: 723, rays: 0.1 })}<Hill k={k} x={800} y={900} w={1000} h={140} color="#6b4a2a" />{P(k, 500)}{P(k, 1100, { s: 0.88 })}{Glow(k, 800, 760, 120)}</>,
  "is-build": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#6b4a2a" y={820} /><Kaaba k={k} x={800} y={820} s={0.9} h={0.6} />{P(k, 1150, { s: 0.75 })}{P(k, 450, { s: 0.7 })}</>,
  "is-taqabbal": (k) => <>{B(k, "gold", { stars: 100, seed: 724, rays: 0.14 })}<k.Ground color="#2a2014" y={820} /><Kaaba k={k} x={800} y={820} s={0.9} h={0.85} />{AR(k, "رَبَّنَا تَقَبَّلْ مِنَّا", { y: 200 })}</>,
  "is-muslims": (k) => <>{B(k, "night", { stars: 240, seed: 725 })}<k.Ground color="#1a1406" y={820} /><Kaaba k={k} x={800} y={820} s={0.8} />{P(k, 450, { pose: "kneel", s: 0.8 })}{P(k, 1150, { pose: "kneel", s: 0.75 })}</>,
  "is-messenger": (k) => <>{B(k, "night", { stars: 300, seed: 726, rays: 0.12 })}<k.Ground color="#0c1712" y={820} /><Kaaba k={k} x={800} y={820} s={0.7} /><path d={`M${k.X(200)} 300 C${k.X(600)} 200 ${k.X(1000)} 200 ${k.X(1400)} 300`} stroke="#f3d58e" strokeWidth="4" fill="none" strokeDasharray="1600" className="st-draw" />{T(k, "Muhammad ﷺ", { x: 800, y: 160, d: 3 })}</>,
  "is-firsthouse": (k) => <>{B(k, "gold", { stars: 160, seed: 727 })}<k.Ground color="#1a1406" y={820} /><Kaaba k={k} x={800} y={820} s={1} />{T(k, "the first House", { y: 160 })}</>,
  "is-site": (k) => <>{B(k, "night", { stars: 260, seed: 728, rays: 0.12 })}<k.Ground color="#1a1406" y={820} /><Kaaba k={k} x={800} y={820} s={0.8} />{People(k, 800, 8, { s: 0.35, gap: 160, y: 860, pose: "bow", fill: "url(#st-figure)" })}</>,
  "is-proclaim": (k) => <>{B(k, "dawn", { stars: 80, seed: 729 })}<Mountain k={k} x={800} w={1000} h={400} color="#2e2218" />{P(k, 800, { s: 0.55, y: 520 })}<Rings x={k.X(800)} y={380} c="#f3d58e" n={4} /></>,
  "is-return": (k) => <>{B(k, "night", { stars: 200, seed: 730 })}<k.Ground color="#1a1406" y={820} /><Kaaba k={k} x={800} y={760} s={0.6} /><g className="st-spin-slow" style={{ transformOrigin: `${k.X(800)}px 720px` }}>{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={k.X(800) + Math.cos(a) * (k.narrow ? 160 : 320)} cy={720 + Math.sin(a) * 90} r="9" fill="#fff4d6" />; })}</g></>,
  "is-promisekeeper": (k) => <>{B(k, "night", { stars: 240, seed: 731, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{AR(k, "صَادِقَ الْوَعْدِ", { y: 300, size: 120 })}</>,
  "is-family": (k) => <>{B(k, "dawn", { stars: 80, seed: 732 })}<k.Ground color="#1a120c" y={800} />{P(k, 800)}{People(k, 800, 6, { s: 0.45, gap: 170, y: 830, pose: "bow", fill: "url(#st-figure)" })}</>,
  "is-archer": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><Bow k={k} x={600} y={480} /><circle cx={k.X(1300)} cy={480} r="60" fill="none" stroke="#f3d58e" strokeWidth="8" /><circle cx={k.X(1300)} cy={480} r="20" fill="#f3d58e" /></>,
  "is-endpatient": (k) => <>{B(k, "night", { stars: 280, seed: 733, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{AR(k, "كُلٌّ مِّنَ الصَّابِرِينَ", { y: 300 })}</>,
  "is-endpilgrims": (k) => <>{B(k, "night", { stars: 160, seed: 734 })}<k.Ground color="#1a1406" y={820} /><Kaaba k={k} x={800} y={760} s={0.6} /><g className="st-spin-slow" style={{ transformOrigin: `${k.X(800)}px 720px` }}>{Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * Math.PI * 2; return <circle key={i} cx={k.X(800) + Math.cos(a) * (k.narrow ? 170 : 360)} cy={720 + Math.sin(a) * 100} r="7" fill="#fff4d6" />; })}</g></>,
  "is-endsalam": (k) => <>{B(k, "night", { stars: 300, seed: 735, rays: 0.14 })}<k.Ground color="#0c1712" y={820} /><Kaaba k={k} x={800} y={820} s={0.6} />{AR(k, "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ", { y: 260 })}</>,
  nextishaq: (k) => <>{B(k, "green", { sun: [1300, 200], rays: 0.1 })}<Hill k={k} x={400} h={260} color="#3f6a3a" /><Hill k={k} x={1200} h={300} color="#356a3a" /><House k={k} x={800} y={800} s={1} />{Glow(k, 800, 680, 160)}</>,
};

// Shared with ScenesFamily.jsx (Ishaq, Ya'qub and the prophets after them).
export { B, Dunes, P, Dark, People, T, AR, Angel, Glow, Hill, Palm, Palms, Wind, Camel, Ram, City, Birds, Spring, Door, Crown, Scroll, Kaaba, Fire };
