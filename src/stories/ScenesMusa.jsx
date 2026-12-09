// Animated scenes for Shu'ayb, and for Musa and Harun. Same rules as the other
// scene files: people only as faceless silhouettes, angels only as light, and
// the Prophet Muhammad ﷺ is never drawn. Allah is never pictured: when He
// speaks, there is only light and words. The shared pieces arrive as `k`.
import { Clouds, Rings, Animals, Scale, Sea, Mountain, House, Statue } from "./ScenesMore.jsx";
import { B, Dunes, P, Dark, People, T, AR, Glow, Hill, Palms, Wind, Camel, City, Birds, Crown, Scroll } from "./ScenesProphets.jsx";
import { E, Green, Tent, Well, Throne, Tears, Egypt, Nile, Sheep } from "./ScenesFamily.jsx";
import { Hall, Shine, Coins } from "./ScenesEgypt.jsx";

/* ---------------- Building blocks ---------------- */
const Flash = () => <rect width="1600" height="900" fill="#fff4d6" className="st-flash" />;
const Dim = (o = 0.4) => <rect width="1600" height="900" fill="#000" opacity={o} />;
const MAD = "#3a2a22"; // the people of Madyan
const EGY = "#2a2a3a"; // Pharaoh's people
const ISR = "url(#st-figure)"; // the believers, in soft light

// Pharaoh: a dark figure with a crown.
const Pharaoh = (k, x, o = {}) => <>{Dark(k, x, { s: o.s ?? 1, y: o.y, cls: o.cls })}<Crown k={k} x={x} y={(o.y ?? 790) - (o.s ?? 1) * 330 * (k.narrow ? 0.75 : 1)} /></>;

// A row of market stalls with striped awnings.
function Market({ k, x = 800, n = 4, y = 800, d = 0 }) {
  const cols = ["#b5683a", "#3f6a8a", "#8a3a3a", "#6a8a3a"];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const cx = k.X(x + (i - (n - 1) / 2) * (k.narrow ? 260 : 340));
        return (
          <g key={i} className="st-appear" style={{ animationDelay: `${d + i * 0.2}s` }}>
            <rect x={cx - 110} y={y - 150} width="220" height="150" fill="#4a3424" />
            <path d={`M${cx - 130} ${y - 150} L${cx + 130} ${y - 150} L${cx + 110} ${y - 210} L${cx - 110} ${y - 210} Z`} fill={cols[i % 4]} />
            {[0, 1, 2, 3].map((j) => <path key={j} d={`M${cx - 110 + j * 60} ${y - 210} L${cx - 90 + j * 60} ${y - 210} L${cx - 100 + j * 60} ${y - 150} L${cx - 125 + j * 60} ${y - 150} Z`} fill="#f6ead0" opacity=".35" />)}
            <rect x={cx - 100} y={y - 70} width="200" height="16" fill="#6b4a2e" />
            {[-60, 0, 60].map((ox, j) => <path key={j} d={`M${cx + ox - 24} ${y - 70} C${cx + ox - 30} ${y - 110} ${cx + ox + 30} ${y - 110} ${cx + ox + 24} ${y - 70} Z`} fill={["#c9a46a", "#d0532d", "#e6c24a"][(i + j) % 3]} />)}
          </g>
        );
      })}
    </g>
  );
}

// Small weights on the ground or on a pan.
const Weights = (k, x, y, n = 4, d = 0) => Array.from({ length: n }, (_, i) => <path key={i} d={`M${k.X(x) + i * 46 - 60} ${y} l8 -${24 + i * 6} l24 0 l8 ${24 + i * 6} Z`} fill="#7a7f88" stroke="#3f434a" strokeWidth="2" className="st-appear" style={{ animationDelay: `${d + i * 0.2}s` }} />);
// A big hand pressing on a scale pan (the cheat), drawn as a shadow.
const Thumb = (k, x, y) => <path d={`M${k.X(x)} ${y - 120} C${k.X(x) - 20} ${y - 60} ${k.X(x) - 10} ${y - 20} ${k.X(x) + 10} ${y} L${k.X(x) + 40} ${y} C${k.X(x) + 40} ${y - 50} ${k.X(x) + 30} ${y - 100} ${k.X(x) + 34} ${y - 140} Z`} fill="#0b0806" opacity=".85" className="st-hop" />;
// Dense trees (the Aykah).
const Thicket = (k, n = 9, y = 800, seed = 1) => { const r = k.rng(seed); return Array.from({ length: n }, (_, i) => <k.Tree key={i} x={80 + i * (1440 / (n - 1)) + (r() - 0.5) * 60} y={y + r() * 30} s={0.75 + r() * 0.4} />); };
// Heat shimmering up from the ground.
const Heat = (k, n = 10) => Array.from({ length: n }, (_, i) => <path key={i} d={`M${k.X(100 + i * 150)} 820 c20 -40 -20 -80 0 -120 c20 -40 -20 -80 0 -120`} stroke="#ffb36a" strokeOpacity=".35" strokeWidth="4" fill="none" className="st-rise-up" style={{ animationDelay: `${i * 0.3}s` }} />);
// A low, heavy black cloud with a shadow under it.
const Shadow = (k, fire = false) => <><path d="M-100 140 C200 60 500 120 800 80 C1100 40 1400 110 1700 70 L1700 330 C1400 380 1100 300 800 350 C500 390 200 320 -100 360 Z" fill="#0a0806" className="st-approach" />{fire && Array.from({ length: 18 }, (_, i) => <circle key={i} cx={80 + i * 90} cy={330} r="6" fill="#ff7a2a" className="st-goldfall" style={{ animationDelay: `${(i * 0.37) % 2}s`, animationDuration: "1.6s", filter: "drop-shadow(0 0 8px #ff7a2a)" }} />)}<rect x="0" y="560" width="1600" height="340" fill="#000" opacity=".35" /></>;
// A ruined town: broken walls and fallen stones.
const Ruins = (k, y = 800) => <>{[200, 450, 760, 1050, 1350].map((x, i) => <path key={x} d={`M${k.X(x) - 80} ${y} L${k.X(x) - 80} ${y - 90 - (i % 3) * 40} L${k.X(x) - 30} ${y - 120 - (i % 2) * 50} L${k.X(x)} ${y - 70} L${k.X(x) + 60} ${y - 100} L${k.X(x) + 80} ${y} Z`} fill="#4a3a2e" />)}{[300, 620, 900, 1220].map((x) => <rect key={x} x={k.X(x)} y={y - 24} width="40" height="24" rx="4" fill="#5a4a3a" transform={`rotate(14 ${k.X(x)} ${y})`} />)}</>;

// The baby's basket, with a soft light inside.
function Basket({ k, x = 800, y = 760, s = 1, cls = "st-bob" }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className={cls}><g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="120" ry="44" fill="#8a5a2a" />
      <ellipse cx="0" cy="-10" rx="100" ry="28" fill="#c9925a" />
      {[-70, -35, 0, 35, 70].map((lx) => <path key={lx} d={`M${lx} -30 L${lx + 8} 36`} stroke="#6b4420" strokeWidth="4" />)}
      <circle cx="0" cy="-16" r="60" fill="url(#st-glow)" className="st-pulse" />
      <circle cx="0" cy="-14" r="12" fill="#fff4d6" />
    </g></g>
  );
}

// A shepherd's staff.
const Staff = (k, x, y = 820, h = 380, cls = "st-appear") => <g className={cls}><path d={`M${k.X(x)} ${y} L${k.X(x)} ${y - h} C${k.X(x)} ${y - h - 40} ${k.X(x) + 50} ${y - h - 40} ${k.X(x) + 50} ${y - h}`} stroke="#8a5a2a" strokeWidth="12" fill="none" strokeLinecap="round" /></g>;
// A great serpent, swaying.
function Serpent({ k, x = 800, y = 800, s = 1, cls = "st-appear" }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className={cls}><g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="st-sway" style={{ transformOrigin: "0 0" }}>
        <path d="M-260 0 C-180 -60 -100 60 -20 0 C60 -60 100 -160 60 -260 C40 -300 90 -330 120 -300" stroke="#3f6a3a" strokeWidth="44" fill="none" strokeLinecap="round" />
        <path d="M-260 0 C-180 -60 -100 60 -20 0 C60 -60 100 -160 60 -260 C40 -300 90 -330 120 -300" stroke="#6a9a4a" strokeWidth="14" fill="none" strokeDasharray="10 22" strokeLinecap="round" />
        <ellipse cx="130" cy="-305" rx="40" ry="26" fill="#3f6a3a" />
      </g>
    </g></g>
  );
}
// Small wriggling ropes (the magicians' tricks).
const Ropes = (k, n = 12, seed = 3) => { const r = k.rng(seed); return Array.from({ length: n }, (_, i) => { const x = k.X(150 + r() * 1300), y = 780 + r() * 60; return <path key={i} d={`M${x} ${y} c20 -20 40 20 60 0 c20 -20 40 20 60 0`} stroke="#8a7a5a" strokeWidth="9" fill="none" strokeLinecap="round" className="st-sway" style={{ animationDelay: `${r() * 2}s`, transformOrigin: `${x + 60}px ${y}px` }} />; }); };
// A shining hand.
const Hand = (k, x, y, r = 90) => <><circle cx={k.X(x)} cy={y} r={r * 2} fill="url(#st-glow)" className="st-pulse" /><path d={`M${k.X(x) - 30} ${y + 50} L${k.X(x) - 34} ${y - 30} M${k.X(x) - 12} ${y + 40} L${k.X(x) - 12} ${y - 50} M${k.X(x) + 8} ${y + 40} L${k.X(x) + 10} ${y - 54} M${k.X(x) + 26} ${y + 44} L${k.X(x) + 30} ${y - 40} M${k.X(x) + 40} ${y + 60} L${k.X(x) + 62} ${y + 10}`} stroke="#fff" strokeWidth="18" strokeLinecap="round" /><rect x={k.X(x) - 40} y={y + 30} width="84" height="70" rx="26" fill="#fff" /></>;
// A fire on a mountainside, with a tree.
function MountFire({ k, x = 900, y = 560 }) { return <><Mountain k={k} x={x} y={900} w={1300} h={620} color="#1b1a20" /><k.Tree x={x - 40} y={y} s={0.55} /><k.Flame x={x - 40} y={y - 60} s={0.5} /><circle cx={k.X(x - 40)} cy={y - 140} r="200" fill="url(#st-glow)" className="st-pulse" /></> }
// Two tablets of stone.
const Tablets = (k, x = 800, y = 560, s = 1) => <g className="st-appear">{[-1, 1].map((d) => <g key={d}><path d={`M${k.X(x) + d * 90 - 80 * s} ${y + 140 * s} L${k.X(x) + d * 90 - 80 * s} ${y - 90 * s} C${k.X(x) + d * 90 - 80 * s} ${y - 160 * s} ${k.X(x) + d * 90 + 80 * s} ${y - 160 * s} ${k.X(x) + d * 90 + 80 * s} ${y - 90 * s} L${k.X(x) + d * 90 + 80 * s} ${y + 140 * s} Z`} fill="url(#st-stone)" stroke="#f3d58e" strokeWidth="3" />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${k.X(x) + d * 90 - 55 * s} ${y - 60 * s + j * 40 * s} L${k.X(x) + d * 90 + 55 * s} ${y - 60 * s + j * 40 * s}`} stroke="#f3d58e" strokeWidth="4" opacity=".7" strokeDasharray="200" className="st-draw" style={{ animationDelay: `${0.5 + j * 0.3}s` }} />)}</g>)}<circle cx={k.X(x)} cy={y} r="260" fill="url(#st-glow)" opacity=".5" className="st-pulse" /></g>;
// The golden calf.
function Calf({ k, x = 800, y = 760, s = 1 }) {
  x = k.X(x); s = k.S(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-150" y="0" width="300" height="70" fill="#6b5a3a" />
      {[-90, -55, 55, 90].map((lx) => <rect key={lx} x={lx - 10} y="-110" width="20" height="110" rx="6" fill="#d4a94c" />)}
      <ellipse cx="0" cy="-150" rx="120" ry="60" fill="#e6c24a" />
      <path d="M100 -170 C140 -200 170 -210 190 -190 C200 -170 180 -150 150 -140 Z" fill="#e6c24a" />
      <path d="M160 -200 C150 -240 170 -250 180 -235 M185 -195 C200 -230 220 -230 215 -210" stroke="#d4a94c" strokeWidth="8" fill="none" />
      <path d="M-120 -150 C-150 -130 -150 -100 -140 -80" stroke="#d4a94c" strokeWidth="7" fill="none" />
      <ellipse cx="0" cy="-160" rx="80" ry="24" fill="#fff4b0" opacity=".35" />
    </g>
  );
}
// A boat, optionally with a hole.
function Boat({ k, x = 800, y = 720, s = 1, hole = false }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className="st-bob"><g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-260 -40 L260 -40 L200 50 L-200 50 Z" fill="#6b4a2e" />
      <path d="M-260 -40 L260 -40" stroke="#c9a46a" strokeWidth="6" />
      <path d="M0 -40 L0 -330" stroke="#5a3a1a" strokeWidth="12" />
      <path d="M6 -320 L180 -90 L6 -90 Z" fill="#e8dcc0" opacity=".9" />
      {hole && <><circle cx="-90" cy="10" r="22" fill="#0a0806" /><path d="M-110 10 l-30 -20 M-70 10 l30 -18" stroke="#c9a46a" strokeWidth="4" /></>}
    </g></g>
  );
}
// An old leaning wall (or rebuilt, straight).
const OldWall = (k, x = 800, y = 800, lean = true) => <g transform={lean ? `rotate(-8 ${k.X(x)} ${y})` : ""} className={lean ? "" : "st-raise"}>{Array.from({ length: 6 }, (_, r) => Array.from({ length: 7 }, (_, c) => <rect key={`${r}-${c}`} x={k.X(x) - 280 + c * 80 + (r % 2) * 40} y={y - 60 - r * 56} width="76" height="52" fill={lean && (r + c) % 5 === 0 ? "#4a3a2e" : "#7a5a3a"} stroke="#3a2a1e" strokeWidth="2" />))}</g>;
// The split sea: two towering walls of water with a dry path between.
function SeaWalls({ k, gap = 360, army = false }) {
  const L = k.X(800) - gap / 2, R = k.X(800) + gap / 2;
  return (
    <g>
      <path d={`M${L} 900 L${L - 220} 900 L-200 900 L-200 120 C100 80 300 160 ${L - 120} 130 C${L - 40} 200 ${L} 300 ${L} 900 Z`} fill="#0e3a52" className="st-wave-slow" />
      <path d={`M${R} 900 L1800 900 L1800 120 C1500 80 1300 160 ${R + 120} 130 C${R + 40} 200 ${R} 300 ${R} 900 Z`} fill="#0e3a52" className="st-wave-slow" />
      <path d={`M${L} 300 C${L - 10} 500 ${L - 6} 700 ${L} 900`} stroke="#9fd8ff" strokeWidth="10" fill="none" opacity=".6" />
      <path d={`M${R} 300 C${R + 10} 500 ${R + 6} 700 ${R} 900`} stroke="#9fd8ff" strokeWidth="10" fill="none" opacity=".6" />
      <path d={`M${L} 900 L${R} 900 L${k.X(800) + 40} 420 L${k.X(800) - 40} 420 Z`} fill="#c9a46a" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={i % 2 ? L - 30 : R + 30} cy={300 + i * 60} r="6" fill="#bfe3ff" className="st-rain" style={{ animationDelay: `${i * 0.2}s` }} />)}
      {army && <rect x="0" y="780" width="1600" height="120" fill="#c2321b" opacity=".25" className="st-pulse" />}
    </g>
  );
}
// A tall brick tower reaching up.
const TallTower = (k, x = 800, h = 600) => <g className="st-raise"><rect x={k.X(x) - 90} y={800 - h} width="180" height={h} fill="#5a4230" />{Array.from({ length: Math.floor(h / 60) }, (_, i) => <path key={i} d={`M${k.X(x) - 90} ${800 - i * 60} L${k.X(x) + 90} ${800 - i * 60}`} stroke="#3a2a1e" strokeWidth="3" />)}<path d={`M${k.X(x) - 110} ${800 - h} L${k.X(x) + 110} ${800 - h} L${k.X(x)} ${800 - h - 80} Z`} fill="#7a5a3a" /></g>;
// A rock (for the twelve springs).
const Rock = (k, x = 800, y = 800, s = 1) => <path d={`M${k.X(x) - 200 * s} ${y} C${k.X(x) - 220 * s} ${y - 160 * s} ${k.X(x) - 60 * s} ${y - 260 * s} ${k.X(x) + 60 * s} ${y - 240 * s} C${k.X(x) + 200 * s} ${y - 220 * s} ${k.X(x) + 230 * s} ${y - 80 * s} ${k.X(x) + 200 * s} ${y} Z`} fill="url(#st-stone)" />;
const Springs = (k, x = 800, y = 640, n = 12) => Array.from({ length: n }, (_, i) => { const a = (-75 + (150 / (n - 1)) * i) * (Math.PI / 180); return <path key={i} d={`M${k.X(x)} ${y} Q${k.X(x) + Math.sin(a) * 200} ${y - 120} ${k.X(x) + Math.sin(a) * 420} ${y + 180}`} stroke="#9fd8ff" strokeWidth="8" fill="none" strokeDasharray="1600" className="st-draw" style={{ animationDelay: `${i * 0.15}s` }} />; });
// Drifting manna (small white flakes) and quails.
const Manna = (k, n = 40, seed = 7) => { const r = k.rng(seed); return Array.from({ length: n }, (_, i) => <circle key={i} cx={k.X(r() * 1600)} cy={-20 - r() * 200} r={3 + r() * 4} fill="#fff8e8" className="st-goldfall" style={{ animationDelay: `${r() * 4}s`, animationDuration: `${4 + r() * 3}s` }} />); };
// The meeting of two seas: two colours of water side by side.
const TwoSeas = (k) => <><path d="M0 640 L800 600 L800 900 L0 900 Z" fill="#0e3a52" /><path d="M800 600 L1600 640 L1600 900 L800 900 Z" fill="#1d5a4a" /><path d="M800 600 L800 900" stroke="#9fd8ff" strokeWidth="4" opacity=".5" className="st-pulse" /></>;

/* ---------------- Scenes ---------------- */
export const MUSA_SCENES = {
  /* ---------------- Shu'ayb ---------------- */
  "sh-road": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><path d={`M0 820 C400 790 900 840 1600 800`} stroke="#e0c08a" strokeWidth="30" fill="none" opacity=".4" /><City k={k} x={1050} w={700} n={7} /><Camel k={k} x={350} s={0.5} cls="st-walk" /><Camel k={k} x={560} s={0.45} cls="st-walk" />{T(k, "Madyan", { y: 170, size: 44 })}</>,
  "sh-market": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Market k={k} />{People(k, 800, 9, { s: 0.45, gap: 150, y: 860, fill: MAD })}{Coins(k, 1300, 380, 6)}</>,
  "sh-thicket": (k) => <>{B(k, "green", { sun: [1350, 160] })}<k.Ground color="#2c5232" y={820} />{Thicket(k, 9, 820, 1201)}{T(k, "the Aykah · the thick woods", { y: 140, size: 32 })}</>,
  "sh-brother": (k) => <>{B(k, "dawn", { stars: 80, seed: 1202, rays: 0.12 })}<k.Ground color="#4a3420" y={800} /><City k={k} x={1200} w={700} n={6} />{P(k, 600)}{Shine(k, 600, 540, 220)}{AR(k, "أَخَاهُمْ شُعَيْبًا", { y: 220, size: 100 })}</>,
  "sh-khatib": (k) => <>{B(k, "gold", { stars: 160, seed: 1203, rays: 0.14 })}<k.Ground color="#1a1406" y={820} />{P(k, 550)}{Glow(k, 550, 560, 200)}{People(k, 1100, 6, { s: 0.5, gap: 80, fill: MAD })}{T(k, "the preacher among the prophets", { y: 160, size: 32 })}</>,
  "sh-lut": (k) => <>{B(k, "dusk", { stars: 60, seed: 1204 })}<Dunes k={k} />{Ruins(k, 810)}<path d={`M${k.X(200)} 300 C${k.X(600)} 240 ${k.X(1000)} 240 ${k.X(1400)} 300`} stroke="#f3d58e" strokeWidth="4" fill="none" strokeDasharray="1600" className="st-draw" />{T(k, "Lut", { x: 250, y: 360 })}{T(k, "Madyan", { x: 1350, y: 360, d: 1.6 })}</>,

  "sh-cheat": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Scale k={k} x={800} y={760} tilt={-10} left="full" right="short" />{People(k, 300, 2, { s: 0.6, gap: 100, fill: MAD })}{People(k, 1300, 2, { s: 0.6, gap: 100, fill: MAD })}</>,
  "sh-thumb": (k) => <>{B(k, "dusk", { stars: 30, seed: 1211 })}<k.Ground color="#4a3420" y={800} /><Scale k={k} x={800} y={760} tilt={8} />{Thumb(k, 1080, 600)}{Weights(k, 300, 800, 4, 0.6)}{T(k, "a little less, every time", { y: 160, fill: "#ff9a7a" })}</>,
  "sh-roads": (k) => <>{B(k, "dusk", { stars: 50, seed: 1212 })}<Dunes k={k} /><path d={`M0 820 C400 790 900 840 1600 800`} stroke="#e0c08a" strokeWidth="30" fill="none" opacity=".3" />{People(k, 400, 3, { s: 0.65, gap: 80, fill: "#1a1210" })}{People(k, 1200, 3, { s: 0.65, gap: 80, fill: "#1a1210" })}{People(k, 800, 3, { s: 0.45, gap: 60, fill: ISR, cls: "st-tremble" })}</>,
  "sh-corrupt": (k) => <>{B(k, "fire", { stars: 20, seed: 1213 })}<k.Ground color="#1a0a06" y={800} /><Market k={k} n={3} />{Dim(0.35)}{People(k, 800, 7, { s: 0.45, gap: 150, y: 860, fill: "#1a1210" })}</>,
  "sh-woe": (k) => <>{B(k, "night", { stars: 300, seed: 1214, rays: 0.12 })}<k.Ground color="#0c1712" y={820} /><Scale k={k} x={800} y={820} tilt={-14} s={0.8} />{AR(k, "وَيْلٌ لِّلْمُطَفِّفِينَ", { y: 220, size: 120 })}</>,
  "sh-day": (k) => <>{B(k, "night", { stars: 340, seed: 1215, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 14, { s: 0.38, gap: 100, y: 850, fill: ISR })}{AR(k, "يَوْمَ يَقُومُ النَّاسُ لِرَبِّ الْعَالَمِينَ", { y: 240, size: 80 })}</>,

  "sh-call": (k) => <>{B(k, "day", { sun: [1350, 160], rays: 0.1 })}<k.Ground color="#a8743f" y={800} /><Market k={k} n={3} />{P(k, 800, { s: 1, y: 860 })}{Shine(k, 800, 600, 220)}{AR(k, "أَوْفُوا الْكَيْلَ وَالْمِيزَانَ", { y: 150, size: 80 })}</>,
  "sh-trust": (k) => <>{B(k, "gold", { stars: 140, seed: 1221, rays: 0.14 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{Glow(k, 800, 560, 240)}{AR(k, "رَسُولٌ أَمِينٌ", { y: 230, size: 120 })}</>,
  "sh-nopay": (k) => <>{B(k, "dusk", { stars: 40, seed: 1222 })}<k.Ground color="#4a3420" y={800} />{P(k, 600)}{Coins(k, 1050, 640, 5)}<path d={`M${k.X(960)} 560 L${k.X(1140)} 720 M${k.X(1140)} 560 L${k.X(960)} 720`} stroke="#ff9a7a" strokeWidth="10" className="st-appear" style={{ animationDelay: "1.4s" }} />{T(k, "no payment", { y: 200 })}</>,
  "sh-balance": (k) => <>{B(k, "gold", { stars: 160, seed: 1223, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><Scale k={k} x={800} y={780} tilt={0} left="✓" right="✓" />{Glow(k, 800, 460, 280)}{AR(k, "بِالْقِسْطَاسِ الْمُسْتَقِيمِ", { y: 160, size: 80 })}</>,
  "sh-baqiyyah": (k) => <>{B(k, "night", { stars: 260, seed: 1224, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{Coins(k, 450, 700, 3)}{Glow(k, 450, 690, 120)}{Coins(k, 1150, 700, 9)}<g className="st-fade">{T(k, "cheated", { x: 1150, y: 600, fill: "#8a7a6a", size: 28 })}</g>{T(k, "honest", { x: 450, y: 600, size: 28 })}{AR(k, "بَقِيَّتُ اللَّهِ خَيْرٌ لَّكُمْ", { y: 230, size: 100 })}</>,
  "sh-few": (k) => <>{B(k, "dawn", { stars: 100, seed: 1225 })}<Dunes k={k} />{People(k, 300, 3, { s: 0.45, gap: 60, fill: MAD })}<path d={`M${k.X(420)} 700 L${k.X(700)} 700`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{People(k, 1100, 12, { s: 0.42, gap: 60, fill: MAD, d: 1.2 })}</>,

  "sh-mock": (k) => <>{B(k, "dusk", { stars: 40, seed: 1231 })}<k.Ground color="#4a3420" y={800} />{P(k, 450, { pose: "bow" })}{Glow(k, 450, 600, 180)}{People(k, 1100, 6, { s: 0.6, gap: 80, fill: MAD })}{T(k, "\"does your prayer command you?\"", { x: 1100, y: 250, fill: "#ff9a7a", size: 30 })}</>,
  "sh-business": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><path d={`M${k.X(800) - 220} 800 C${k.X(800) - 160} 620 ${k.X(800) + 160} 620 ${k.X(800) + 220} 800 Z`} fill="#e6c24a" /><path d={`M${k.X(800) - 150} 800 C${k.X(800) - 110} 740 ${k.X(800) + 110} 740 ${k.X(800) + 150} 800 Z`} fill="#6a5a2a" className="st-appear" style={{ animationDelay: "1.4s" }} />{T(k, "whoever cheats is not one of us", { y: 200, size: 32 })}</>,
  "sh-reform": (k) => <>{B(k, "night", { stars: 300, seed: 1232, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{P(k, 800)}{Glow(k, 800, 540, 240)}{AR(k, "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ", { y: 220, size: 100 })}</>,
  "sh-practice": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Scale k={k} x={1050} y={760} tilt={0} s={0.8} />{P(k, 500)}{Glow(k, 500, 560, 180)}{T(k, "he lived what he taught", { y: 170 })}</>,
  "sh-warning": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} />{[["Nuh", "🌊"], ["Hud", "🌪️"], ["Salih", "⚡"], ["Lut", "🪨"]].map(([n, e], i) => <g key={n}>{E(k, e, k.narrow ? 560 + (i % 2) * 480 : 320 + i * 320, k.narrow ? 420 + Math.floor(i / 2) * 200 : 500, { size: 80, d: i * 0.4 })}{T(k, n, { x: k.narrow ? 560 + (i % 2) * 480 : 320 + i * 320, y: k.narrow ? 500 + Math.floor(i / 2) * 200 : 600, d: 0.3 + i * 0.4, size: 30 })}</g>)}</>,
  "sh-forgive": (k) => <>{B(k, "dawn", { stars: 200, seed: 1233, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 5, { s: 0.5, gap: 140, pose: "kneel", fill: ISR })}{AR(k, "إِنَّ رَبِّي رَحِيمٌ وَدُودٌ", { y: 230, size: 110 })}</>,

  "sh-weak": (k) => <>{B(k, "dusk", { stars: 40, seed: 1241 })}<k.Ground color="#4a3420" y={800} />{P(k, 450, { s: 0.85 })}{People(k, 1100, 8, { s: 0.65, gap: 70, fill: "#1a1210" })}{[0, 1, 2].map((i) => <circle key={i} cx={k.X(900 - i * 60)} cy={700 - i * 30} r="14" fill="url(#st-stone)" className="st-appear" style={{ animationDelay: `${1 + i * 0.3}s` }} />)}{T(k, "\"if not for your family…\"", { y: 180, fill: "#ff9a7a" })}</>,
  "sh-dearer": (k) => <>{B(k, "night", { stars: 280, seed: 1242, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 650)}{Glow(k, 650, 560, 200)}{People(k, 1150, 4, { s: 0.5, gap: 70, fill: MAD })}{T(k, "is my family dearer to you than Allah?", { y: 180, size: 30 })}</>,
  "sh-work": (k) => <>{B(k, "dusk", { stars: 60, seed: 1243 })}<k.Ground color="#4a3420" y={800} />{P(k, 400)}{People(k, 1150, 6, { s: 0.6, gap: 80, fill: MAD })}<path d={`M${k.X(560)} 600 L${k.X(950)} 600`} stroke="#f3d58e" strokeWidth="3" strokeDasharray="12 14" className="st-dash" />{T(k, "wait and watch", { y: 200 })}</>,
  "sh-expel": (k) => <>{B(k, "fire", { stars: 20, seed: 1244 })}<k.Ground color="#1a0a06" y={800} /><City k={k} x={1150} w={800} n={7} dark />{People(k, 1150, 5, { s: 0.7, gap: 90, fill: "#0e0a08" })}{People(k, 400, 4, { s: 0.5, gap: 70, fill: ISR })}{T(k, "\"leave our town!\"", { y: 180, fill: "#ff9a7a" })}</>,
  "sh-lies": (k) => <>{B(k, "night", { stars: 300, seed: 1245 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 5, { s: 0.55, gap: 110, fill: ISR })}{AR(k, "عَلَى اللَّهِ تَوَكَّلْنَا", { y: 240, size: 120 })}</>,
  "sh-dua": (k) => <>{B(k, "night", { stars: 360, seed: 1246, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}<path d={`M${k.X(800)} 560 L${k.X(800)} 0`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{AR(k, "وَأَنتَ خَيْرُ الْفَاتِحِينَ", { y: 230, size: 100 })}</>,

  "sh-losers": (k) => <>{B(k, "dusk", { stars: 30, seed: 1251 })}<k.Ground color="#4a3420" y={800} /><Market k={k} n={3} />{People(k, 800, 5, { s: 0.6, gap: 110, fill: "#1a1210" })}{T(k, "\"honesty will ruin you\"", { y: 160, fill: "#ff9a7a" })}</>,
  "sh-magic": (k) => <>{B(k, "dusk", { stars: 40, seed: 1252 })}<k.Ground color="#4a3420" y={800} />{P(k, 450)}{People(k, 1100, 7, { s: 0.6, gap: 70, fill: MAD })}{T(k, "\"bewitched!\"", { x: 1000, y: 260, fill: "#ff9a7a", d: 0.8 })}{T(k, "\"a liar!\"", { x: 1250, y: 330, fill: "#ff9a7a", d: 1.6 })}</>,
  "sh-dare": (k) => <>{B(k, "dusk", { stars: 60, seed: 1253 })}<k.Ground color="#4a3420" y={800} />{People(k, 800, 9, { s: 0.6, gap: 90, fill: MAD, pose: "stand" })}{[300, 700, 1100].map((x, i) => <path key={x} d={`M${k.X(x)} 120 l40 70 l-30 20 l50 60`} stroke="#ff9a7a" strokeWidth="5" fill="none" className="st-appear" style={{ animationDelay: `${1 + i * 0.4}s` }} />)}{T(k, "\"bring down the sky!\"", { y: 300, fill: "#ff9a7a" })}</>,
  "sh-knows": (k) => <>{B(k, "night", { stars: 300, seed: 1254, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800)}{Glow(k, 800, 560, 220)}{AR(k, "رَبِّي أَعْلَمُ بِمَا تَعْمَلُونَ", { y: 230, size: 100 })}</>,
  "sh-believers": (k) => <>{B(k, "dawn", { stars: 200, seed: 1255, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 500)}{People(k, 850, 4, { s: 0.5, gap: 80, fill: ISR })}{T(k, "be patient until Allah judges", { y: 200 })}</>,

  "sh-heat": (k) => <>{B(k, "desert", { sun: [800, 230, 150] })}<Dunes k={k} /><City k={k} x={800} w={1300} n={10} />{Heat(k)}{People(k, 800, 6, { s: 0.45, gap: 180, y: 860, fill: MAD, cls: "st-tremble" })}</>,
  "sh-cloud": (k) => <>{B(k, "desert", { sun: [1400, 160, 110] })}<Dunes k={k} />{Shadow(k)}{People(k, 800, 14, { s: 0.42, gap: 80, y: 850, fill: MAD })}{T(k, "shade at last…", { y: 470, d: 1.8 })}</>,
  "sh-zullah": (k) => <>{B(k, "fire", { stars: 0 })}<Dunes k={k} tint={1} />{Shadow(k, true)}{People(k, 800, 12, { s: 0.42, gap: 90, y: 850, fill: "#0a0806", cls: "st-tremble" })}{AR(k, "عَذَابُ يَوْمِ الظُّلَّةِ", { y: 460, size: 90 })}</>,
  "sh-shout": (k) => <>{B(k, "storm", { stars: 0 })}<City k={k} x={1050} w={900} n={8} dark />{[0, 1, 2].map((i) => <circle key={i} cx={k.X(1050)} cy={500} r="300" fill="none" stroke="#fff4d6" strokeWidth="6" className="st-ripple" style={{ animationDelay: `${i * 0.6}s` }} />)}{People(k, 300, 4, { s: 0.5, gap: 70, fill: ISR, cls: "st-walk" })}<Flash /></>,
  "sh-quake": (k) => <>{B(k, "night", { stars: 60, seed: 1261 })}<k.Ground color="#14110e" y={800} /><g className="st-tremble"><City k={k} x={800} w={1400} n={11} lit={false} dark /></g>{[400, 800, 1200].map((x) => <path key={x} d={`M${k.X(x)} 800 l-30 40 l40 20 l-20 40`} stroke="#000" strokeWidth="6" fill="none" />)}</>,
  "sh-never": (k) => <>{B(k, "dawn", { stars: 80, seed: 1262 })}<Dunes k={k} />{Ruins(k, 810)}<Wind k={k} n={20} seed={1262} color="#e8c9a0" o={0.35} />{T(k, "as if they had never lived there", { y: 200 })}</>,

  "sh-losers2": (k) => <>{B(k, "dawn", { stars: 60, seed: 1271 })}<Dunes k={k} />{Ruins(k, 810)}<Scale k={k} x={800} y={800} tilt={-18} s={0.6} /></>,
  "sh-turned": (k) => <>{B(k, "dusk", { stars: 80, seed: 1272 })}<Dunes k={k} />{Ruins(k, 810)}{P(k, 400, { cls: "st-walk" })}{People(k, 220, 4, { s: 0.45, gap: 60, fill: ISR })}{AR(k, "فَكَيْفَ آسَىٰ", { y: 220, size: 110 })}</>,
  "sh-sign": (k) => <>{B(k, "night", { stars: 340, seed: 1273, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{AR(k, "إِنَّ فِي ذَٰلِكَ لَآيَةً", { y: 300, size: 120 })}{Ruins(k, 830)}</>,
  "sh-highway": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Dunes k={k} /><path d={`M0 820 C400 790 900 840 1600 800`} stroke="#e0c08a" strokeWidth="30" fill="none" opacity=".4" />{Ruins(k, 790)}<Camel k={k} x={1200} s={0.5} cls="st-walk" />{P(k, 1400, { s: 0.5 })}</>,
  "sh-oldman": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Well k={k} x={600} y={800} s={0.8} />{Sheep(k, 5, 830, 1600, 1000)}<k.Figure x={1150} y={790} s={0.75} pose="bow" fill={ISR} glow={false} />{T(k, "the old man of Madyan · Allah knows best", { y: 170, size: 28 })}</>,
  "sh-unknown": (k) => <>{B(k, "night", { stars: 220, seed: 1274 })}<k.Ground color="#14110e" y={820} /><Scroll k={k} x={800} y={430} text="don't believe · don't deny" /></>,

  "sh-blessed": (k) => <>{B(k, "gold", { sun: [1350, 160], rays: 0.12 })}<k.Ground color="#a8743f" y={800} /><Market k={k} n={2} />{P(k, 500, { s: 0.7, y: 860 })}{P(k, 1100, { s: 0.7, y: 860 })}{GlowRain(k)}</>,
  "sh-lenient": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Market k={k} n={3} />{P(k, 700, { s: 0.7, y: 860, cls: "st-meet-l" })}{P(k, 900, { s: 0.65, y: 860, cls: "st-meet-r" })}{Glow(k, 800, 640, 160)}{T(k, "easy-going", { y: 200 })}</>,
  "sh-oath": (k) => <>{B(k, "dusk", { stars: 30, seed: 1281 })}<k.Ground color="#4a3420" y={800} /><Market k={k} n={2} />{T(k, "\"I swear it's the best!\"", { y: 220, fill: "#ff9a7a" })}{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={k.X(600 + i * 40)} cy={520} r="6" fill="#ffd27a" className="st-vanish" style={{ animationDelay: `${1 + i * 0.15}s` }} />)}</>,
  "sh-famine": (k) => <>{B(k, "desert", { sun: [800, 230, 120] })}<Dunes k={k} /><Market k={k} n={3} />{Dim(0.3)}{Heat(k, 8)}{T(k, "cheating brings hard years", { y: 170, fill: "#ff9a7a" })}</>,
  "sh-mizan": (k) => <>{B(k, "night", { stars: 360, seed: 1282, rays: 0.16 })}<k.Ground color="#0c1712" y={820} /><Scale k={k} x={800} y={820} tilt={0} />{AR(k, "وَوَضَعَ الْمِيزَانَ", { y: 220, size: 120 })}</>,
  "sh-best": (k) => <>{B(k, "gold", { stars: 160, seed: 1283, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><Scale k={k} x={800} y={800} tilt={0} left="✓" right="✓" s={0.85} />{AR(k, "ذَٰلِكَ خَيْرٌ وَأَحْسَنُ تَأْوِيلًا", { y: 180, size: 80 })}</>,

  "sh-endscale": (k) => <>{B(k, "dusk", { stars: 60, seed: 1291 })}<Dunes k={k} />{Ruins(k, 810)}{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={k.X(200 + (i % 10) * 130)} cy={260 + Math.floor(i / 10) * 60} r="5" fill="#ff9a7a" className="st-appear" style={{ animationDelay: `${i * 0.08}s` }} />)}{T(k, "a thousand small cheats", { y: 160 })}</>,
  "sh-endtrust": (k) => <>{B(k, "gold", { stars: 180, seed: 1292, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{Shine(k, 800, 540, 260)}<Scale k={k} x={1250} y={800} tilt={0} s={0.5} /></>,
  "sh-endnext": (k) => <>{B(k, "night", { stars: 220, seed: 1293, moon: [1300, 160] })}<k.Ground color="#4a3712" y={800} />{Egypt(k)}{Nile(k, 860)}<Well k={k} x={350} y={800} s={0.6} /></>,
  nextmusa: (k) => <>{B(k, "night", { stars: 260, seed: 1294, moon: [1300, 150] })}<k.Ground color="#2a2a1a" y={790} />{Egypt(k)}{Nile(k, 840)}<Basket k={k} x={600} y={820} s={0.5} />{Staff(k, 1000, 790, 300)}</>,

  /* ---------------- Musa and Harun ---------------- */
  "mu-recite": (k) => <>{B(k, "night", { stars: 320, seed: 1301, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{AR(k, "نَبَإِ مُوسَىٰ وَفِرْعَوْنَ", { y: 260, size: 110 })}{Staff(k, 600, 820, 320)}{Pharaoh(k, 1050, { s: 0.7 })}</>,
  "mu-pharaoh": (k) => <><Hall k={k} /><Throne k={k} x={800} s={0.9} />{Pharaoh(k, 800, { s: 0.85, y: 600 })}{People(k, 800, 10, { s: 0.45, gap: 130, y: 870, fill: EGY, pose: "bow" })}</>,
  "mu-lord": (k) => <><Hall k={k} lit={false} /><k.Rays y={-80} n={9} o={0.08} color="#c2321b" />{Pharaoh(k, 800, { s: 1.1 })}{AR(k, "أَنَا رَبُّكُمُ الْأَعْلَىٰ", { y: 170, size: 100, fill: "#ff9a7a" })}</>,
  "mu-israil": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{Egypt(k)}{Nile(k, 860)}{People(k, 600, 9, { s: 0.45, gap: 70, fill: ISR })}{T(k, "the Children of Isra'il", { y: 170 })}</>,
  "mu-sons": (k) => <>{B(k, "night", { stars: 120, seed: 1302, moon: [1300, 160] })}<k.Ground color="#1a1412" y={800} /><City k={k} x={800} w={1400} n={11} />{People(k, 1150, 4, { s: 0.7, gap: 110, fill: "#0e0a08", cls: "st-walk" })}{People(k, 400, 3, { s: 0.55, gap: 70, fill: ISR, pose: "kneel" })}{Tears(k, 400, 560)}</>,
  "mu-will": (k) => <>{B(k, "dawn", { stars: 260, seed: 1303, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 9, { s: 0.45, gap: 130, y: 850, fill: ISR })}{AR(k, "وَنُرِيدُ أَن نَّمُنَّ", { y: 240, size: 110 })}</>,

  "mu-born": (k) => <>{B(k, "night", { stars: 200, seed: 1311, moon: [1300, 160] })}<k.Ground color="#1a1412" y={800} /><House k={k} x={700} y={800} s={1.1} />{Glow(k, 700, 640, 160)}<circle cx={k.X(700)} cy="660" r="10" fill="#fff4d6" /></>,
  "mu-inspire": (k) => <>{B(k, "night", { stars: 300, seed: 1312, rays: 0.12 })}<k.Ground color="#1a1412" y={800} />{P(k, 700, { pose: "kneel" })}{Glow(k, 700, 560, 220)}{AR(k, "وَلَا تَخَافِي وَلَا تَحْزَنِي", { y: 220, size: 100 })}</>,
  "mu-chest": (k) => <>{B(k, "dawn", { stars: 80, seed: 1313 })}<k.Ground color="#2f5a2a" y={760} />{Nile(k, 840)}{P(k, 400, { pose: "kneel", s: 0.8 })}<Basket k={k} x={800} y={830} s={0.7} /></>,
  "mu-picked": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#2f5a2a" y={760} />{Nile(k, 840)}{Egypt(k)}<Basket k={k} x={900} y={820} s={0.6} />{People(k, 1150, 3, { s: 0.6, gap: 90, fill: EGY })}</>,
  "mu-asiyah": (k) => <><Hall k={k} />{P(k, 650, { s: 0.9 })}<Basket k={k} x={850} y={760} s={0.55} cls="" />{Pharaoh(k, 1150, { s: 0.9 })}{AR(k, "قُرَّتُ عَيْنٍ لِّي وَلَكَ", { y: 110, size: 80 })}</>,
  "mu-empty": (k) => <>{B(k, "night", { stars: 160, seed: 1314 })}<k.Ground color="#1a1412" y={800} /><House k={k} x={1200} y={800} />{P(k, 650, { pose: "kneel" })}{Tears(k, 650, 560)}<circle cx={k.X(650)} cy="600" r="130" fill="url(#st-glow)" opacity=".35" className="st-pulse" /></>,
  "mu-sister": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#2f5a2a" y={760} />{Nile(k, 840)}<Basket k={k} x={1100} y={830} s={0.5} cls="st-walk" />{P(k, 450, { s: 0.6, cls: "st-walk" })}<k.Tree x={300} y={780} s={0.7} /></>,
  "mu-nurses": (k) => <><Hall k={k} />{People(k, 500, 4, { s: 0.6, gap: 110, fill: EGY })}<Basket k={k} x={950} y={760} s={0.5} cls="" />{P(k, 1250, { s: 0.6 })}{Glow(k, 1250, 600, 140)}{T(k, "\"shall I show you a family?\"", { x: 1150, y: 260, size: 28 })}</>,
  "mu-return": (k) => <>{B(k, "gold", { stars: 120, seed: 1315, rays: 0.16 })}<k.Ground color="#1a1412" y={800} /><House k={k} x={1200} y={800} />{P(k, 700, { s: 0.95 })}<Basket k={k} x={700} y={620} s={0.4} cls="" />{Shine(k, 700, 560, 260)}{AR(k, "وَعْدَ اللَّهِ حَقٌّ", { y: 200, size: 110 })}</>,

  "mu-grown": (k) => <><Hall k={k} />{P(k, 800, { s: 1.05 })}{Shine(k, 800, 520, 240)}{AR(k, "حُكْمًا وَعِلْمًا", { y: 120, size: 90 })}</>,
  "mu-fight": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><City k={k} x={800} w={1500} n={12} />{P(k, 650, { s: 0.75, cls: "st-tremble" })}{Dark(k, 900, { s: 0.8, cls: "st-tremble" })}{P(k, 300, { s: 0.9 })}</>,
  "mu-blow": (k) => <>{B(k, "dusk", { stars: 20, seed: 1321 })}<k.Ground color="#4a3420" y={800} /><City k={k} x={800} w={1500} n={12} dark />{P(k, 600)}<g className="st-fade">{Dark(k, 950, { s: 0.85 })}</g><Flash />{T(k, "this is Shaytan's doing", { y: 180, d: 2 })}</>,
  "mu-forgive": (k) => <>{B(k, "night", { stars: 320, seed: 1322, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}<path d={`M${k.X(800)} 560 L${k.X(800)} 0`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{AR(k, "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي", { y: 220, size: 80 })}</>,
  "mu-promise": (k) => <>{B(k, "dawn", { stars: 200, seed: 1323, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800)}{Glow(k, 800, 560, 220)}{T(k, "never again a helper of wrongdoers", { y: 200, size: 30 })}</>,
  "mu-again": (k) => <>{B(k, "dawn", { stars: 40, seed: 1324 })}<k.Ground color="#a8743f" y={800} /><City k={k} x={800} w={1500} n={12} />{P(k, 500, { s: 0.9 })}{P(k, 900, { s: 0.7, cls: "st-tremble" })}{Dark(k, 1150, { s: 0.75 })}{T(k, "\"again?\"", { x: 500, y: 300 })}</>,
  "mu-warn": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><City k={k} x={800} w={1500} n={12} />{P(k, 450)}<g className="st-run-lr">{P(k, 1100, { s: 0.75 })}</g>{T(k, "\"get out! they plan to kill you\"", { y: 180, fill: "#ff9a7a" })}</>,
  "mu-flee": (k) => <>{B(k, "dusk", { stars: 60, seed: 1325 })}<Dunes k={k} /><City k={k} x={1350} w={500} n={5} dark />{P(k, 600, { cls: "st-walk" })}{AR(k, "رَبِّ نَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ", { y: 200, size: 80 })}</>,

  "mu-desert": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} />{P(k, 700, { cls: "st-walk" })}<path d={`M${k.X(200)} 830 C${k.X(400)} 820 ${k.X(600)} 840 ${k.X(700)} 830`} stroke="#8a6a3a" strokeWidth="4" strokeDasharray="6 18" fill="none" />{T(k, "perhaps my Lord will guide me", { y: 180 })}</>,
  "mu-well": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Well k={k} x={800} y={800} />{People(k, 800, 6, { s: 0.55, gap: 90, fill: MAD })}{Sheep(k, 6, 850, 1600, 1000)}{People(k, 250, 2, { s: 0.6, gap: 70, fill: ISR })}</>,
  "mu-ask": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Well k={k} x={1150} y={800} s={0.8} />{P(k, 550)}{People(k, 850, 2, { s: 0.6, gap: 70, fill: ISR })}{Sheep(k, 3, 850, 0, 300)}{T(k, "\"our father is a very old man\"", { y: 180, size: 30 })}</>,
  "mu-water": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Well k={k} x={800} y={800} />{P(k, 640)}<path d={`M${k.X(800)} 400 L${k.X(800)} 700`} stroke="#c9a46a" strokeWidth="4" />{Sheep(k, 6, 850, 1600, 1000)}{Glow(k, 640, 560, 160)}</>,
  "mu-need": (k) => <>{B(k, "dusk", { stars: 60, seed: 1331 })}<k.Ground color="#a8743f" y={800} /><k.Tree x={800} y={800} s={1.1} />{P(k, 800, { pose: "kneel", s: 0.8 })}{AR(k, "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ", { y: 150, size: 70 })}</>,
  "mu-shy": (k) => <>{B(k, "dusk", { stars: 40, seed: 1332 })}<k.Ground color="#a8743f" y={800} /><k.Tree x={450} y={800} s={0.9} />{P(k, 450, { s: 0.8 })}{P(k, 1050, { s: 0.65, cls: "st-walk" })}{T(k, "\"my father invites you\"", { y: 180 })}</>,
  "mu-strong": (k) => <>{B(k, "night", { stars: 160, seed: 1333, moon: [1300, 160] })}<k.Ground color="#4a3420" y={800} /><Tent k={k} x={1200} />{P(k, 500)}<k.Figure x={800} y={790} s={0.75} pose="bow" fill={ISR} glow={false} />{T(k, "strong · trustworthy", { y: 200, size: 40 })}</>,
  "mu-ten": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Green(k)}{P(k, 700)}{Sheep(k, 8, 840, 1600, 900)}{Array.from({ length: 10 }, (_, i) => <text key={i} x={k.X(250 + i * 120)} y={220} fontSize={k.narrow ? 22 : 32} textAnchor="middle" className="st-cycle" style={{ animationDelay: `${i * 0.35}s` }}>{i % 2 ? "🌙" : "☀️"}</text>)}{T(k, "8 years… or 10", { y: 140 })}</>,
  "mu-longer": (k) => <>{B(k, "gold", { stars: 160, seed: 1334, rays: 0.14 })}{Green(k)}{P(k, 800)}{Sheep(k, 10, 840, 1600, 1000)}{T(k, "the longer and better term", { y: 180 })}</>,

  "mu-fire": (k) => <>{B(k, "night", { stars: 300, seed: 1341, moon: [200, 140] })}<MountFire k={k} />{P(k, 350, { s: 0.75 })}<Tent k={k} x={150} s={0.6} /></>,
  "mu-called": (k) => <>{B(k, "night", { stars: 360, seed: 1342, rays: 0.18 })}<k.Ground color="#14110e" y={820} />{Glow(k, 800, 360, 360)}{P(k, 800, { pose: "bow" })}{AR(k, "إِنِّي أَنَا رَبُّكَ فَاخْلَعْ نَعْلَيْكَ", { y: 180, size: 80 })}</>,
  "mu-chosen": (k) => <>{B(k, "gold", { stars: 220, seed: 1343, rays: 0.2 })}<k.Ground color="#14110e" y={820} />{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 360, 320)}{AR(k, "وَأَقِمِ الصَّلَاةَ لِذِكْرِي", { y: 200, size: 100 })}</>,
  "mu-staff": (k) => <>{B(k, "night", { stars: 300, seed: 1344, rays: 0.12 })}<k.Ground color="#14110e" y={820} />{P(k, 700)}{Staff(k, 860, 820, 420)}{Sheep(k, 3, 850, 1600, 1250)}{T(k, "\"it's my staff\"", { y: 180 })}</>,
  "mu-snake": (k) => <>{B(k, "night", { stars: 260, seed: 1345 })}<k.Ground color="#14110e" y={820} />{P(k, 400, { cls: "st-tremble" })}<Serpent k={k} x={950} y={800} s={0.9} />{AR(k, "خُذْهَا وَلَا تَخَفْ", { y: 180, size: 100 })}</>,
  "mu-hand": (k) => <>{B(k, "night", { stars: 300, seed: 1346 })}<k.Ground color="#14110e" y={820} />{P(k, 700)}{Hand(k, 900, 480, 70)}{T(k, "shining white, without illness", { y: 180 })}</>,
  "mu-go": (k) => <>{B(k, "dusk", { stars: 80, seed: 1347 })}<k.Ground color="#2a2a1a" y={800} />{Egypt(k)}{P(k, 400)}<path d={`M${k.X(520)} 600 L${k.X(1100)} 600`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{AR(k, "اذْهَبْ إِلَىٰ فِرْعَوْنَ", { y: 200, size: 100 })}</>,
  "mu-chestdua": (k) => <>{B(k, "night", { stars: 340, seed: 1348, rays: 0.16 })}<k.Ground color="#14110e" y={820} />{P(k, 800, { pose: "kneel" })}<Rings x={k.X(800)} y={560} />{AR(k, "رَبِّ اشْرَحْ لِي صَدْرِي", { y: 220, size: 110 })}</>,
  "mu-harun": (k) => <>{B(k, "gold", { stars: 200, seed: 1349, rays: 0.16 })}<k.Ground color="#14110e" y={820} />{P(k, 650, { cls: "st-meet-l" })}{P(k, 900, { s: 0.92, cls: "st-meet-r" })}{Shine(k, 780, 560, 260)}{T(k, "Harun, my brother", { y: 180 })}</>,

  "mu-gentle": (k) => <>{B(k, "dawn", { stars: 120, seed: 1351, rays: 0.12 })}<k.Ground color="#2a2a1a" y={800} />{Egypt(k)}{P(k, 500)}{P(k, 700, { s: 0.9 })}{AR(k, "قَوْلًا لَّيِّنًا", { y: 220, size: 120 })}</>,
  "mu-afraid": (k) => <>{B(k, "night", { stars: 320, seed: 1352, rays: 0.16 })}<k.Ground color="#14110e" y={820} />{P(k, 650)}{P(k, 870, { s: 0.92 })}{Glow(k, 760, 300, 260)}{AR(k, "إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ", { y: 200, size: 90 })}</>,
  "mu-raised": (k) => <><Hall k={k} /><Throne k={k} x={1150} s={0.8} />{Pharaoh(k, 1150, { s: 0.8, y: 600 })}{P(k, 450)}{P(k, 650, { s: 0.9 })}{T(k, "\"didn't we raise you?\"", { x: 1150, y: 160, fill: "#ff9a7a" })}</>,
  "mu-reply": (k) => <><Hall k={k} /><Throne k={k} x={1150} s={0.8} />{Pharaoh(k, 1150, { s: 0.8, y: 600 })}{P(k, 450)}{Glow(k, 450, 560, 200)}{P(k, 650, { s: 0.9 })}{People(k, 800, 6, { s: 0.35, gap: 90, y: 880, fill: ISR, pose: "bow" })}</>,
  "mu-whatlord": (k) => <>{B(k, "night", { stars: 360, seed: 1353, rays: 0.12 })}<k.Ground color="#0c1712" y={820} /><SunMoonLine k={k} />{T(k, "the Lord of the heavens and the earth", { y: 640, size: 32, d: 1.4 })}</>,
  "mu-form": (k) => <>{B(k, "green", { sun: [1350, 160] })}<k.Ground color="#2c5232" y={800} /><k.Tree x={350} y={800} s={0.8} /><Birds k={k} n={5} x={800} y={260} /><Animals k={k} items={["🐪", "🐑", "🐄"]} y={810} fromX={1600} toX={1100} />{AR(k, "أَعْطَىٰ كُلَّ شَيْءٍ خَلْقَهُ ثُمَّ هَدَىٰ", { y: 160, size: 70 })}</>,
  "mu-prison": (k) => <><Hall k={k} lit={false} />{Pharaoh(k, 1100, { s: 1 })}{P(k, 450)}{T(k, "\"I'll throw you in prison!\"", { y: 140, fill: "#ff9a7a" })}</>,
  "mu-signs": (k) => <><Hall k={k} lit={false} />{Pharaoh(k, 1300, { s: 0.8, cls: "st-tremble" })}{P(k, 350)}<Serpent k={k} x={800} y={800} s={0.8} />{Hand(k, 400, 420, 50)}</>,

  "mu-festival": (k) => <>{B(k, "day", { sun: [1300, 200] })}<k.Ground color="#a8743f" y={800} />{Egypt(k)}{People(k, 800, 16, { s: 0.38, gap: 95, y: 870, fill: EGY })}{T(k, "the day of the festival", { y: 170 })}</>,
  "mu-reward": (k) => <><Hall k={k} /><Throne k={k} x={400} s={0.7} />{Pharaoh(k, 400, { s: 0.75, y: 600 })}{People(k, 1050, 6, { s: 0.6, gap: 90, fill: "#3a2a4a", pose: "bow" })}{Coins(k, 750, 640, 5)}</>,
  "mu-throw": (k) => <>{B(k, "day", { sun: [1300, 200] })}<k.Ground color="#a8743f" y={800} />{People(k, 1150, 6, { s: 0.6, gap: 80, fill: "#3a2a4a" })}{Ropes(k, 14, 1361)}{P(k, 350)}{P(k, 520, { s: 0.9 })}</>,
  "mu-ropes": (k) => <>{B(k, "dusk", { stars: 40, seed: 1362 })}<k.Ground color="#4a3420" y={800} />{Ropes(k, 22, 1362)}{P(k, 400, { s: 0.9, cls: "st-tremble" })}{T(k, "it seemed to him they were moving", { y: 180, size: 30 })}</>,
  "mu-fearnot": (k) => <>{B(k, "gold", { stars: 160, seed: 1363, rays: 0.18 })}<k.Ground color="#4a3420" y={800} />{Ropes(k, 14, 1363)}{P(k, 400)}{Glow(k, 400, 520, 240)}{AR(k, "لَا تَخَفْ إِنَّكَ أَنتَ الْأَعْلَىٰ", { y: 200, size: 90 })}</>,
  "mu-swallow": (k) => <>{B(k, "gold", { sun: [1300, 200], rays: 0.14 })}<k.Ground color="#a8743f" y={800} /><Serpent k={k} x={850} y={810} s={1.1} /><g className="st-fade">{Ropes(k, 16, 1364)}</g><Flash /></>,
  "mu-prostrate": (k) => <>{B(k, "gold", { stars: 160, seed: 1365, rays: 0.2 })}<k.Ground color="#a8743f" y={800} />{People(k, 800, 9, { s: 0.55, gap: 130, fill: "#3a2a4a", pose: "kneel" })}{AR(k, "آمَنَّا بِرَبِّ الْعَالَمِينَ", { y: 220, size: 110 })}</>,
  "mu-threat": (k) => <>{B(k, "fire", { stars: 20, seed: 1366 })}<k.Ground color="#1a0a06" y={800} />{Palms(k, [300, 1300])}{Pharaoh(k, 800, { s: 1.05 })}{People(k, 800, 7, { s: 0.45, gap: 150, y: 880, fill: "#3a2a4a", pose: "kneel" })}</>,
  "mu-decree": (k) => <>{B(k, "night", { stars: 360, seed: 1367, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 7, { s: 0.55, gap: 140, fill: ISR, pose: "kneel" })}{AR(k, "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا", { y: 220, size: 100 })}</>,

  "mu-kill": (k) => <><Hall k={k} lit={false} /><Throne k={k} x={800} s={0.8} />{Pharaoh(k, 800, { s: 0.8, y: 600 })}{People(k, 400, 3, { s: 0.7, gap: 110, fill: EGY })}{People(k, 1200, 3, { s: 0.7, gap: 110, fill: EGY })}</>,
  "mu-patient": (k) => <>{B(k, "dawn", { stars: 200, seed: 1371, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{P(k, 500)}{People(k, 1000, 8, { s: 0.5, gap: 70, fill: ISR })}{AR(k, "اسْتَعِينُوا بِاللَّهِ وَاصْبِرُوا", { y: 200, size: 100 })}</>,
  "mu-famine": (k) => <>{B(k, "desert", { sun: [800, 220, 120] })}<k.Ground color="#8a6a3a" y={800} />{Egypt(k)}{Heat(k, 9)}{[300, 600, 900].map((x) => <path key={x} d={`M${k.X(x) - 60} 820 l30 -30 l20 20 l30 -40 l40 30`} stroke="#2a140a" strokeWidth="4" fill="none" />)}</>,
  "mu-plagues": (k) => <>{B(k, "storm", { stars: 0 })}<k.Ground color="#2a2a1a" y={800} />{Egypt(k)}{[["🌊", 250], ["🦗", 500], ["🦟", 750], ["🐸", 1000], ["🩸", 1250]].map(([e, x], i) => <g key={x}>{E(k, e, k.narrow ? 600 + (i % 2) * 400 : x, k.narrow ? 300 + i * 90 : 420, { size: 80, d: i * 0.6, cls: "st-burst" })}</g>)}</>,
  "mu-broken": (k) => <><Hall k={k} lit={false} />{Pharaoh(k, 1100, { s: 0.85 })}{P(k, 450)}{T(k, "\"pray for us… we'll believe\"", { y: 140, d: 0.4 })}<g className="st-appear" style={{ animationDelay: "2.4s" }}>{T(k, "…then they broke their word", { y: 220, fill: "#ff9a7a", d: 2.4 })}</g></>,
  "mu-believer": (k) => <><Hall k={k} />{Pharaoh(k, 1200, { s: 0.85 })}<k.Figure x={600} y={790} s={0.85} fill={ISR} glow={false} />{Glow(k, 600, 560, 160)}{AR(k, "أَن يَقُولَ رَبِّيَ اللَّهُ", { y: 130, size: 90 })}</>,
  "mu-tower": (k) => <>{B(k, "dusk", { stars: 120, seed: 1372 })}<k.Ground color="#8a6a3a" y={800} />{TallTower(k, 800, 640)}{Pharaoh(k, 350, { s: 0.75 })}{People(k, 1200, 5, { s: 0.45, gap: 70, fill: EGY })}</>,
  "mu-asiyah2": (k) => <>{B(k, "night", { stars: 360, seed: 1373, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}<path d={`M${k.X(800)} 560 L${k.X(800)} 0`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{AR(k, "رَبِّ ابْنِ لِي عِندَكَ بَيْتًا فِي الْجَنَّةِ", { y: 200, size: 80 })}</>,
  "mu-perfect": (k) => <>{B(k, "gold", { stars: 220, seed: 1374, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{Glow(k, 550, 560, 180)}{Glow(k, 1050, 560, 180)}{T(k, "Asiyah", { x: 550, y: 380, size: 40 })}{T(k, "Maryam", { x: 1050, y: 380, size: 40, d: 1.4 })}</>,

  "mu-night": (k) => <>{B(k, "night", { stars: 260, seed: 1381, moon: [1300, 140] })}<k.Ground color="#14110e" y={800} />{Egypt(k)}{People(k, 600, 14, { s: 0.38, gap: 60, fill: ISR, cls: "st-walk" })}</>,
  "mu-army": (k) => <>{B(k, "dawn", { stars: 60, seed: 1382 })}<Dunes k={k} />{Array.from({ length: 6 }, (_, i) => <g key={i}>{Dark(k, 300 + i * 200, { s: 0.55, cls: "st-walk" })}</g>)}<rect x="0" y="790" width="1600" height="110" fill="#c2321b" opacity=".15" />{T(k, "\"only a small band\"", { y: 180, fill: "#ff9a7a" })}</>,
  "mu-sunrise": (k) => <>{B(k, "dawn", { sun: [200, 260, 90] })}<Sea k={k} level={720} />{People(k, 1100, 10, { s: 0.4, gap: 55, y: 760, fill: ISR, cls: "st-tremble" })}{Array.from({ length: 5 }, (_, i) => <g key={i}>{Dark(k, 120 + i * 90, { s: 0.45, y: 760 })}</g>)}{T(k, "\"we're going to be caught!\"", { y: 160, fill: "#ff9a7a" })}</>,
  "mu-kalla": (k) => <>{B(k, "dawn", { stars: 100, seed: 1383, rays: 0.2 })}<Sea k={k} level={760} />{P(k, 800, { y: 760 })}{Shine(k, 800, 520, 260)}{AR(k, "كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ", { y: 200, size: 100 })}</>,
  "mu-strike": (k) => <>{B(k, "storm", { stars: 0 })}<SeaWalls k={k} gap={260} />{P(k, 800, { y: 880, s: 0.7 })}{Staff(k, 860, 880, 260)}<Flash /></>,
  "mu-path": (k) => <>{B(k, "dawn", { stars: 120, seed: 1384, rays: 0.14 })}<SeaWalls k={k} gap={420} />{People(k, 800, 10, { s: 0.38, gap: 30, y: 880, fill: ISR, cls: "st-walk" })}</>,
  "mu-drown": (k) => <>{B(k, "storm", { stars: 0 })}<Sea k={k} level={520} storm rising />{People(k, 1350, 6, { s: 0.4, gap: 50, y: 700, fill: ISR })}<k.Ground color="#a8743f" y={760} /></>,
  "mu-now": (k) => <>{B(k, "storm", { stars: 0 })}<Sea k={k} level={600} storm />{Pharaoh(k, 800, { s: 0.6, y: 640 })}{AR(k, "آلْآنَ", { y: 250, size: 160, fill: "#ff9a7a" })}</>,
  "mu-body": (k) => <>{B(k, "dawn", { stars: 60, seed: 1385 })}<Sea k={k} level={760} /><Crown k={k} x={800} y={760} />{AR(k, "لِتَكُونَ لِمَنْ خَلْفَكَ آيَةً", { y: 230, size: 90 })}</>,
  "mu-ashura": (k) => <>{B(k, "gold", { stars: 160, seed: 1386, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><Sea k={k} level={820} />{T(k, "'Ashura · the day Allah saved Musa", { y: 300, size: 34 })}{T(k, "fasted by the Prophet ﷺ", { y: 380, size: 28, d: 1.6 })}</>,

  "mu-idols": (k) => <>{B(k, "dusk", { stars: 60, seed: 1391 })}<Dunes k={k} />{[350, 550].map((x) => <Statue key={x} k={k} x={x} y={800} s={0.7} />)}{People(k, 450, 4, { s: 0.45, gap: 70, fill: "#3a2a2a", pose: "bow" })}{People(k, 1150, 7, { s: 0.5, gap: 60, fill: ISR })}{T(k, "\"make us a god like theirs\"", { x: 1150, y: 260, fill: "#ff9a7a", size: 28 })}</>,
  "mu-manna": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><Clouds k={k} dark={false} />{Manna(k, 50, 1392)}<Birds k={k} n={7} x={900} y={340} />{People(k, 800, 9, { s: 0.42, gap: 120, y: 860, fill: ISR })}</>,
  "mu-springs": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} />{Rock(k, 800, 800, 1)}{Springs(k, 800, 640)}{People(k, 800, 12, { s: 0.36, gap: 120, y: 870, fill: ISR })}</>,
  "mu-forty": (k) => <>{B(k, "night", { stars: 300, seed: 1393 })}<Mountain k={k} x={1050} w={1100} h={560} color="#1b1a20" />{P(k, 450)}{P(k, 620, { s: 0.9 })}{Array.from({ length: 8 }, (_, i) => <text key={i} x={k.X(250 + i * 160)} y={180} fontSize={k.narrow ? 22 : 30} textAnchor="middle" className="st-cycle" style={{ animationDelay: `${i * 0.35}s` }}>🌙</text>)}{T(k, "30 + 10 = 40 nights", { y: 260 })}</>,
  "mu-spoke": (k) => <>{B(k, "night", { stars: 360, seed: 1394, rays: 0.2 })}<Mountain k={k} x={800} w={1300} h={600} color="#1b1a20" />{Glow(k, 800, 260, 300)}{P(k, 800, { s: 0.6, y: 420, pose: "bow" })}{AR(k, "وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا", { y: 600, size: 80 })}</>,
  "mu-showme": (k) => <>{B(k, "night", { stars: 360, seed: 1395, rays: 0.16 })}<Mountain k={k} x={1050} w={1100} h={600} color="#1b1a20" />{P(k, 400, { pose: "kneel" })}{AR(k, "رَبِّ أَرِنِي أَنظُرْ إِلَيْكَ", { y: 200, size: 90 })}</>,
  "mu-crumble": (k) => <>{B(k, "gold", { stars: 200, seed: 1396, rays: 0.3 })}<g className="st-fade-down"><Mountain k={k} x={1050} w={1100} h={600} color="#1b1a20" /></g><Wind k={k} n={30} seed={1396} color="#c9b08a" o={0.5} />{P(k, 400, { pose: "bow" })}<Flash /></>,
  "mu-tablets": (k) => <>{B(k, "night", { stars: 320, seed: 1397, rays: 0.16 })}<k.Ground color="#14110e" y={820} />{Tablets(k, 800, 470, 1)}</>,

  "mu-hasten": (k) => <>{B(k, "night", { stars: 300, seed: 1401 })}<Mountain k={k} x={500} w={900} h={560} color="#1b1a20" />{P(k, 500, { s: 0.5, y: 420 })}<k.Ground color="#2a2014" y={820} /><Calf k={k} x={1200} y={760} s={0.45} />{T(k, "the Samiri has led them astray", { y: 160, fill: "#ff9a7a" })}</>,
  "mu-calf": (k) => <>{B(k, "fire", { stars: 20, seed: 1402 })}<k.Ground color="#2a2014" y={820} /><Calf k={k} x={800} y={720} s={0.9} />{Glow(k, 800, 560, 260)}{People(k, 800, 12, { s: 0.42, gap: 120, y: 870, fill: "#3a2a2a", pose: "bow" })}</>,
  "mu-cannot": (k) => <>{B(k, "night", { stars: 120, seed: 1403 })}<k.Ground color="#2a2014" y={820} /><Calf k={k} x={800} y={760} s={0.9} />{T(k, "no answer · no harm · no help", { y: 180 })}</>,
  "mu-harunwarn": (k) => <>{B(k, "fire", { stars: 20, seed: 1404 })}<k.Ground color="#2a2014" y={820} /><Calf k={k} x={1150} y={760} s={0.6} />{P(k, 450)}{Glow(k, 450, 560, 200)}{People(k, 1100, 6, { s: 0.45, gap: 70, fill: "#3a2a2a" })}{AR(k, "إِنَّمَا فُتِنتُم بِهِ", { y: 180, size: 100 })}</>,
  "mu-angry": (k) => <>{B(k, "storm", { stars: 0 })}<k.Ground color="#2a2014" y={820} />{P(k, 650, { cls: "st-tremble" })}{P(k, 900, { s: 0.92 })}{Tablets(k, 400, 760, 0.4)}</>,
  "mu-beard": (k) => <>{B(k, "dusk", { stars: 60, seed: 1405 })}<k.Ground color="#2a2014" y={820} />{P(k, 700)}{P(k, 900, { s: 0.92, pose: "bow" })}{T(k, "\"son of my mother…\"", { y: 180 })}</>,
  "mu-forgive2": (k) => <>{B(k, "night", { stars: 340, seed: 1406, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{P(k, 650, { pose: "kneel" })}{P(k, 900, { pose: "kneel", s: 0.9 })}{Glow(k, 780, 300, 240)}{AR(k, "رَبِّ اغْفِرْ لِي وَلِأَخِي", { y: 200, size: 100 })}</>,
  "mu-samiri": (k) => <>{B(k, "fire", { stars: 20, seed: 1407 })}<Sea k={k} level={780} /><g className="st-fade"><Calf k={k} x={800} y={640} s={0.7} /></g><k.Flame x={800} y={640} s={0.8} />{Dark(k, 300, { s: 0.6, cls: "st-walk" })}</>,
  "mu-tablets2": (k) => <>{B(k, "dawn", { stars: 200, seed: 1408, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 550)}{Tablets(k, 950, 560, 0.7)}</>,

  "mu-learned": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{P(k, 800, { s: 1 })}{People(k, 800, 12, { s: 0.38, gap: 120, y: 880, fill: ISR })}{T(k, "\"who knows the most?\"", { y: 160 })}</>,
  "mu-journey": (k) => <>{B(k, "dawn", { sun: [1300, 220] })}<k.Ground color="#4a3a22" y={800} />{P(k, 650, { cls: "st-walk" })}{P(k, 850, { s: 0.75, cls: "st-walk" })}<path d={`M0 830 C500 800 1000 850 1600 810`} stroke="#8a6a3a" strokeWidth="4" strokeDasharray="6 18" fill="none" /></>,
  "mu-fish": (k) => <>{B(k, "day", { sun: [1350, 160] })}{TwoSeas(k)}{Rock(k, 500, 640, 0.6)}<g className="st-walk" style={{ "--fx": "-300px" }}>{E(k, "🐟", 1000, 720, { size: 60 })}</g><path d={`M${k.X(700)} 700 C${k.X(800)} 680 ${k.X(900)} 720 ${k.X(1000)} 700`} stroke="#bfe3ff" strokeWidth="4" fill="none" strokeDasharray="1600" className="st-draw" /></>,
  "mu-servant": (k) => <>{B(k, "gold", { stars: 160, seed: 1411, rays: 0.16 })}{TwoSeas(k)}{Rock(k, 800, 640, 0.7)}<k.Figure x={1050} y={640} s={0.7} fill={ISR} glow />{P(k, 550, { y: 640, s: 0.7 })}{AR(k, "وَعَلَّمْنَاهُ مِن لَّدُنَّا عِلْمًا", { y: 200, size: 90 })}</>,
  "mu-follow": (k) => <>{B(k, "dusk", { stars: 60, seed: 1412 })}{TwoSeas(k)}<k.Figure x={1050} y={640} s={0.7} fill={ISR} glow={false} />{P(k, 650, { y: 640, s: 0.7 })}{T(k, "\"you won't be patient with me\"", { y: 200, size: 30 })}</>,
  "mu-boat": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Sea k={k} level={720} /><Boat k={k} x={800} y={680} hole />{T(k, "\"you've made a hole?!\"", { y: 160, fill: "#ff9a7a" })}</>,
  "mu-boy": (k) => <>{B(k, "dusk", { stars: 60, seed: 1413 })}<k.Ground color="#4a3a22" y={800} /><g className="st-fade"><circle cx={k.X(800)} cy="640" r="40" fill="#fff4d6" opacity=".7" /></g>{P(k, 500, { cls: "st-tremble" })}<k.Figure x={1100} y={790} s={0.8} fill={ISR} glow={false} />{T(k, "\"an innocent soul!\"", { y: 180, fill: "#ff9a7a" })}</>,
  "mu-wall": (k) => <>{B(k, "dusk", { stars: 60, seed: 1414 })}<k.Ground color="#4a3a22" y={800} /><City k={k} x={800} w={1500} n={10} dark />{OldWall(k, 800, 800, false)}<k.Figure x={1150} y={790} s={0.7} fill={ISR} glow={false} />{P(k, 400, { s: 0.75 })}</>,
  "mu-parting": (k) => <>{B(k, "dusk", { stars: 80, seed: 1415 })}{TwoSeas(k)}{P(k, 600, { y: 640, s: 0.7 })}<k.Figure x={1000} y={640} s={0.7} fill={ISR} glow={false} />{T(k, "this is where we part", { y: 200 })}</>,
  "mu-why-boat": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Sea k={k} level={720} /><Boat k={k} x={450} y={680} s={0.7} hole />{Pharaoh(k, 1250, { s: 0.6, y: 620 })}<Boat k={k} x={1250} y={700} s={0.5} />{T(k, "a damaged boat is left alone", { y: 160 })}</>,
  "mu-why-boy": (k) => <>{B(k, "night", { stars: 300, seed: 1416, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 2, { s: 0.75, gap: 160, fill: ISR, pose: "kneel" })}{Glow(k, 800, 400, 220)}{T(k, "Allah would give them better", { y: 180 })}</>,
  "mu-why-wall": (k) => <>{B(k, "gold", { stars: 160, seed: 1417, rays: 0.14 })}<k.Ground color="#4a3a22" y={800} />{OldWall(k, 800, 800, false)}<rect x={k.X(800) - 60} y="810" width="120" height="60" rx="10" fill="#e6c24a" className="st-pulse" />{People(k, 1300, 2, { s: 0.45, gap: 60, fill: ISR })}{T(k, "for two orphans", { y: 160 })}</>,
  "mu-bird": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Sea k={k} level={720} /><Boat k={k} x={600} y={680} s={0.6} /><Birds k={k} n={1} x={1100} y={600} />{T(k, "a drop from the sea", { y: 180 })}</>,

  "mu-holyland": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<Hill k={k} x={1100} h={300} w={1000} color="#3f6a3a" /><k.Ground color="#a8743f" y={800} /><City k={k} x={1200} w={600} n={6} />{P(k, 400)}{People(k, 650, 8, { s: 0.45, gap: 50, fill: ISR })}</>,
  "mu-giants": (k) => <>{B(k, "dusk", { stars: 40, seed: 1421 })}<k.Ground color="#a8743f" y={800} /><City k={k} x={1200} w={700} n={6} dark />{Dark(k, 1200, { s: 1.5 })}{People(k, 400, 8, { s: 0.42, gap: 50, fill: ISR, cls: "st-tremble" })}</>,
  "mu-twomen": (k) => <>{B(k, "dawn", { stars: 80, seed: 1422, rays: 0.12 })}<k.Ground color="#a8743f" y={800} /><City k={k} x={1250} w={600} n={5} />{People(k, 750, 2, { s: 0.7, gap: 120, fill: ISR })}{Glow(k, 750, 560, 180)}{T(k, "\"go in through the gate!\"", { y: 180 })}</>,
  "mu-refuse": (k) => <>{B(k, "dusk", { stars: 40, seed: 1423 })}<k.Ground color="#a8743f" y={800} />{People(k, 800, 12, { s: 0.45, gap: 90, fill: "#3a2a2a", pose: "kneel" })}{T(k, "\"we'll sit right here\"", { y: 180, fill: "#ff9a7a" })}</>,
  "mu-alone": (k) => <>{B(k, "night", { stars: 340, seed: 1424, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{P(k, 700, { pose: "kneel" })}{P(k, 900, { pose: "kneel", s: 0.9 })}{AR(k, "لَا أَمْلِكُ إِلَّا نَفْسِي وَأَخِي", { y: 200, size: 90 })}</>,
  "mu-wander": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><path d={`M${k.X(100)} 830 C${k.X(400)} 700 ${k.X(300)} 600 ${k.X(700)} 650 C${k.X(1100)} 700 ${k.X(900)} 820 ${k.X(1500)} 780`} stroke="#8a6a3a" strokeWidth="5" strokeDasharray="8 18" fill="none" />{People(k, 800, 9, { s: 0.38, gap: 60, y: 840, fill: ISR, cls: "st-walk" })}{T(k, "40 years", { y: 180, size: 48 })}</>,
  "mu-death": (k) => <>{B(k, "dusk", { stars: 160, seed: 1425 })}<Hill k={k} x={1200} h={260} w={900} color="#8a3a2a" /><k.Ground color="#a8743f" y={800} /><path d={`M0 820 C400 790 900 840 1600 800`} stroke="#e0c08a" strokeWidth="24" fill="none" opacity=".4" />{Glow(k, 1200, 660, 120)}{T(k, "near the red sand hill", { y: 200 })}</>,

  "mu-endmiraj": (k) => <>{B(k, "night", { stars: 400, seed: 1431, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{Glow(k, 800, 400, 140)}{["50", "40", "30", "20", "10", "5"].map((n, i) => <g key={n}>{T(k, n, { x: k.narrow ? 800 : 300 + i * 200, y: k.narrow ? 160 + i * 70 : 600, size: n === "5" ? 60 : 36, d: i * 0.6, fill: n === "5" ? "#fff4d6" : "#f3d58e" })}</g>)}</>,
  "mu-endstaff": (k) => <>{B(k, "gold", { stars: 200, seed: 1432, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{Staff(k, 800, 820, 460)}{Glow(k, 800, 400, 300)}{AR(k, "إِنَّ مَعِيَ رَبِّي", { y: 200, size: 120 })}</>,
  "mu-endnext": (k) => <>{B(k, "night", { stars: 320, seed: 1433, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{["Isma'il", "Idris", "Dhul-Kifl"].map((n, i) => <g key={n}>{Glow(k, k.narrow ? 800 : 400 + i * 400, 600, 80)}{T(k, n, { x: k.narrow ? 800 : 400 + i * 400, y: k.narrow ? 220 + i * 70 : 480, size: 32, d: i * 0.6 })}</g>)}</>,
  nextdhulkifl: (k) => <>{B(k, "night", { stars: 300, seed: 1434, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{AR(k, "كُلٌّ مِّنَ الصَّابِرِينَ", { y: 230, size: 110 })}</>,
};

// Light falling softly (blessing in a deal).
function GlowRain(k) {
  const r = k.rng(1285);
  return Array.from({ length: 24 }, (_, i) => <circle key={i} cx={k.X(300 + r() * 1000)} cy={-20 - r() * 200} r={3 + r() * 4} fill="#ffd27a" className="st-goldfall" style={{ animationDelay: `${r() * 4}s`, animationDuration: `${4 + r() * 3}s`, filter: "drop-shadow(0 0 6px #ffd27a)" }} />);
}

// The heavens and the earth: sun, moon, stars, and the earth below.
function SunMoonLine({ k }) {
  return (
    <g>
      <circle cx={k.X(400)} cy="300" r="80" fill="#ffd27a" className="st-pulse" />
      <circle cx={k.X(1200)} cy="300" r="60" fill="#e8eef5" />
      <circle cx={k.X(1225)} cy="285" r="55" fill="#0b1a33" />
      <path d={`M${k.X(400)} 300 C${k.X(700)} 200 ${k.X(900)} 200 ${k.X(1200)} 300`} stroke="#f3d58e" strokeWidth="3" fill="none" strokeDasharray="1600" className="st-draw" />
    </g>
  );
}

