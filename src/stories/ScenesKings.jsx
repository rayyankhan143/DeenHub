// Animated scenes for Dhul-Kifl, Dawud and Sulayman. Same rules as the other
// scene files: people only as faceless silhouettes, angels only as light, jinn
// only as flickering smokeless flame, and the Prophet Muhammad ﷺ is never
// drawn. Allah is never pictured. The shared pieces arrive as `k`.
import { Clouds, Mountain, Scale, Book, Rings, Animals } from "./ScenesMore.jsx";
import { B, Dunes, P, Dark, People, T, AR, Angel, Glow, Hill, Palms, Wind, City, Birds, Crown, Scroll } from "./ScenesProphets.jsx";
import { E, Green, Tent, Throne, Sheep } from "./ScenesFamily.jsx";
import { Hall, Shine, Coins } from "./ScenesEgypt.jsx";

/* ---------------- Building blocks ---------------- */
const Flash = () => <rect width="1600" height="900" fill="#fff4d6" className="st-flash" />;
const Dim = (o = 0.4) => <rect width="1600" height="900" fill="#000" opacity={o} />;
const ISR = "url(#st-figure)"; // the believers, in soft light
const FOE = "#1a1210"; // the enemy army
const NIGHT = (k, seed, rays = 0.12) => <>{B(k, "night", { stars: 300, seed, rays })}<k.Ground color="#0c1712" y={820} /></>;

// An army: a row of dark figures with spears.
const Army = (k, x, n = 9, o = {}) => {
  const gap = o.gap ?? 80, s = o.s ?? 0.5, y = o.y ?? 800;
  if (/st-walk/.test(o.cls || "")) {
    // marching: every soldier walks in on his own feet, spear and all
    const dir = x > 800 ? -1 : 1, f = (k.narrow ? 140 : 320) * -dir;
    return <g>{Array.from({ length: n }, (_, i) => { const fx = x + (i - (n - 1) / 2) * gap; const px = k.X(fx); const ss = s * (0.92 + (i % 3) * 0.06); return <k.Walk key={i} from={f} delay={0.3 + (dir > 0 ? n - 1 - i : i) * 0.16} speed={190 * k.S(ss)}><k.Figure x={fx} y={y + (i % 2) * 14} s={ss} fill={o.fill || FOE} glow={false} /><path d={`M${px + 20} ${y - 30} L${px + 34} ${y - 360 * s}`} stroke="#6a6a6a" strokeWidth="4" /></k.Walk>; })}</g>;
  }
  return <g className={o.cls || ""}>{People(k, x, n, { s, gap, y, fill: o.fill || FOE, d: o.d })}{Array.from({ length: n }, (_, i) => { const px = k.X(x + (i - (n - 1) / 2) * gap * (k.narrow ? 0.7 : 1)); return <path key={i} d={`M${px + 20} ${y - 30} L${px + 34} ${y - 360 * s}`} stroke="#6a6a6a" strokeWidth="4" className="st-appear" style={{ animationDelay: `${(o.d ?? 0) + i * 0.1}s` }} />; })}</g>;
};
// Jalut: a huge dark figure in armour.
const Giant = (k, x = 1150, o = {}) => <g className={o.cls || ""}>{Dark(k, x, { s: o.s ?? 1.7, y: o.y ?? 800 })}<path d={`M${k.X(x) - 60} ${(o.y ?? 800) - (o.s ?? 1.7) * 330 * (k.narrow ? 0.75 : 1)} q60 -70 120 0 z`} fill="#4a4a52" /></g>;
// A slung stone flying in an arc.
// (flies on a real arc with gravity, hits, and drops to the ground)
const Stone = (k, x0, x1, y = 520) => <><k.Throw tx={k.X(x1) - k.X(x0)} ty={-120} peak={200} T={1.1} delay={0.5} drop={800 - (y + 120) - 14}><circle cx={k.X(x0)} cy={y + 120} r="34" fill="url(#st-glow)" opacity=".7" /><circle cx={k.X(x0)} cy={y + 120} r="14" fill="url(#st-stone)" /></k.Throw><circle cx={k.X(x1)} cy={y} r="80" fill="#fff4d6" opacity=".25" className="st-ripple" style={{ animationDelay: "1.6s" }} /></>;
// The Ark of the Covenant (at-Tabut) carried by light.
const Chest = (k, x = 800, y = 560, s = 1) => <g className="st-float"><circle cx={k.X(x)} cy={y} r={260 * s} fill="url(#st-glow)" className="st-pulse" /><rect x={k.X(x) - 150 * s} y={y - 60 * s} width={300 * s} height={130 * s} rx="10" fill="#b8893a" stroke="#f3d58e" strokeWidth="4" /><rect x={k.X(x) - 160 * s} y={y - 80 * s} width={320 * s} height={26 * s} rx="6" fill="#d4a94c" /><rect x={k.X(x) - 220 * s} y={y + 20 * s} width={440 * s} height={12 * s} rx="6" fill="#8a6a2a" />{Angel(k, x - 240 * s, y - 60, 26)}{Angel(k, x + 240 * s, y - 60, 26, 0.4)}</g>;
// A river running across the scene.
const River = (k, y = 780, w = 120) => <><rect x="0" y={y - w / 2} width="1600" height={w} fill="#1d4a6a" /><path d={`M0 ${y} C400 ${y - 20} 1000 ${y + 20} 1600 ${y - 6}`} stroke="#9fd8ff" strokeWidth="6" fill="none" strokeDasharray="30 26" className="st-river" opacity=".6" /></>;
// Cupped hands with a little water.
const Handful = (k, x = 800, y = 560) => <g className="st-appear"><path d={`M${k.X(x) - 110} ${y} C${k.X(x) - 100} ${y + 110} ${k.X(x) + 100} ${y + 110} ${k.X(x) + 110} ${y}`} stroke="#fff4d6" strokeWidth="18" fill="none" strokeLinecap="round" /><ellipse cx={k.X(x)} cy={y + 30} rx="80" ry="22" fill="#9fd8ff" className="st-pulse" /></g>;
// Chain mail: rings that link up one by one.
const Mail = (k, x = 800, y = 480, rows = 6, cols = 8) => <g>{Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => <circle key={`${r}-${c}`} cx={k.X(x) + (c - (cols - 1) / 2) * 34 + (r % 2) * 17} cy={y + (r - (rows - 1) / 2) * 30} r="16" fill="none" stroke="#c9ccd4" strokeWidth="5" className="st-appear" style={{ animationDelay: `${(r * cols + c) * 0.03}s` }} />))}</g>;
// Glowing hot iron, soft in the hand.
const Iron = (k, x = 800, y = 640) => <><rect x={k.X(x) - 120} y={y - 30} width="240" height="60" rx="30" fill="#ff7a2a" className="st-pulse" style={{ filter: "drop-shadow(0 0 18px #ff7a2a)" }} /><circle cx={k.X(x)} cy={y} r="200" fill="url(#st-glow)" opacity=".5" /></>;
// Mountains joining in praise: echoing rings from the peaks.
const Echo = (k, x, y, d = 0) => [0, 1].map((i) => <circle key={i} cx={k.X(x)} cy={y} r="140" fill="none" stroke="#f3d58e" strokeWidth="3" className="st-ripple" style={{ animationDelay: `${d + i * 0.8}s` }} />);
// A sheep, drawn as an emoji (flocks and ewes).
const Ewes = (k, x, n, y = 820, s = 50) => Array.from({ length: n }, (_, i) => E(k, "🐑", x + ((i % 10) - Math.min(n, 10) / 2) * (k.narrow ? 40 : 58), y - Math.floor(i / 10) * 46, { size: s, d: i * 0.03 }));
// The prayer niche (mihrab) and a high wall.
const Mihrab = (k, x = 800, y = 800, w = 360, h = 520) => <><rect x={k.X(x) - w / 2 - 40} y={y - h - 40} width={w + 80} height={h + 40} fill="#3a2e24" /><path d={`M${k.X(x) - w / 2} ${y} L${k.X(x) - w / 2} ${y - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${k.X(x) + w / 2} ${y - h + w / 2} L${k.X(x) + w / 2} ${y} Z`} fill="#1a140e" stroke="#c9a46a" strokeWidth="5" /></>;
// Jinn: flickering shapes of smokeless flame.
const Jinn = (k, x, y = 760, s = 1, d = 0) => <g className="st-flicker" style={{ animationDelay: `${d}s` }}><path d={`M${k.X(x)} ${y} C${k.X(x) - 70 * s} ${y - 80 * s} ${k.X(x) - 40 * s} ${y - 200 * s} ${k.X(x)} ${y - 300 * s} C${k.X(x) + 40 * s} ${y - 200 * s} ${k.X(x) + 70 * s} ${y - 80 * s} ${k.X(x)} ${y} Z`} fill="#6a7aff" opacity=".45" style={{ filter: "blur(2px)" }} /><path d={`M${k.X(x)} ${y} C${k.X(x) - 30 * s} ${y - 60 * s} ${k.X(x) - 16 * s} ${y - 140 * s} ${k.X(x)} ${y - 200 * s} C${k.X(x) + 16 * s} ${y - 140 * s} ${k.X(x) + 30 * s} ${y - 60 * s} ${k.X(x)} ${y} Z`} fill="#c9d0ff" opacity=".5" /></g>;
const JinnRow = (k, x, n = 5, gap = 180) => Array.from({ length: n }, (_, i) => <g key={i}>{Jinn(k, x + (i - (n - 1) / 2) * gap * (k.narrow ? 0.6 : 1), 800, 0.8 + (i % 2) * 0.2, i * 0.3)}</g>);
// Wind streaks carrying something along.
const Gust = (k, n = 14, seed = 2, color = "#cfe6ff") => { const r = k.rng(seed); return Array.from({ length: n }, (_, i) => <path key={i} d={`M${-200 + r() * 400} ${150 + r() * 500} c300 -40 600 40 ${900 + r() * 400} 0`} stroke={color} strokeOpacity=".35" strokeWidth={2 + r() * 4} fill="none" strokeDasharray="400 1600" className="st-wind" style={{ animationDelay: `${r() * 3}s` }} />); };
// A flowing spring of molten copper.
const Copper = (k, x = 800, y = 820) => <><path d={`M${k.X(x) - 30} 300 C${k.X(x) - 60} 500 ${k.X(x) + 40} 600 ${k.X(x)} ${y}`} stroke="#e07a2a" strokeWidth="40" fill="none" strokeDasharray="40 20" className="st-river" style={{ filter: "drop-shadow(0 0 18px #ff8a3a)" }} /><ellipse cx={k.X(x)} cy={y} rx="300" ry="40" fill="#c2581b" className="st-pulse" /></>;
// Great basins like reservoirs, and fixed cauldrons.
const Basins = (k, y = 800) => <>{[400, 1200].map((x) => <g key={x}><ellipse cx={k.X(x)} cy={y - 40} rx="200" ry="50" fill="#7a5a3a" /><ellipse cx={k.X(x)} cy={y - 50} rx="170" ry="34" fill="#4fa3d1" /></g>)}<path d={`M${k.X(800) - 100} ${y} C${k.X(800) - 120} ${y - 160} ${k.X(800) + 120} ${y - 160} ${k.X(800) + 100} ${y} Z`} fill="#3a3a3a" /><path d={`M${k.X(800) - 30} ${y - 150} c-20 -40 20 -60 0 -100 M${k.X(800) + 30} ${y - 150} c-20 -40 20 -60 0 -100`} stroke="#ddd" strokeOpacity=".4" strokeWidth="6" fill="none" className="st-smoke" /></>;
// Ants marching along the valley floor.
const Ants = (k, n = 16, y = 830, from = 1500, to = 300) => <Animals k={k} items={Array.from({ length: n }, () => "🐜")} y={y} fromX={from} toX={to} />;
// The hoopoe: a small bird with a crest, flying.
function Hoopoe({ k, x = 800, y = 360, s = 1, cls = "st-float" }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className={cls}><g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="60" ry="30" fill="#c98a4a" />
      <circle cx="50" cy="-20" r="22" fill="#d49a5a" />
      <path d="M70 -22 L120 -12 L70 -14 Z" fill="#3a2a1a" />
      {[-20, -5, 10, 25].map((a, i) => <path key={i} d={`M45 -38 L${30 + i * 10} ${-80 - (i % 2) * 10}`} stroke={i % 2 ? "#3a2a1a" : "#e6a45a"} strokeWidth="8" strokeLinecap="round" />)}
      <path d="M-10 -10 L-80 -70 L-40 -10 Z" fill="#2a2a2a" className="st-wing" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-30 - i * 12} -36 L${-40 - i * 12} -60`} stroke="#fff" strokeWidth="5" />)}
      <path d="M-60 0 L-110 10 L-60 14 Z" fill="#2a2a2a" />
    </g></g>
  );
}
// A sealed letter.
const Letter = (k, x = 800, y = 480, s = 1) => <g className="st-appear"><rect x={k.X(x) - 160 * s} y={y - 100 * s} width={320 * s} height={200 * s} rx="10" fill="#f6ead0" /><path d={`M${k.X(x) - 160 * s} ${y - 100 * s} L${k.X(x)} ${y + 10 * s} L${k.X(x) + 160 * s} ${y - 100 * s}`} stroke="#b8a07a" strokeWidth="4" fill="none" /><circle cx={k.X(x)} cy={y + 10 * s} r={22 * s} fill="#a8322a" /></g>;
// The queen's throne (wider, with a sun disc above it).
const QThrone = (k, x = 800, y = 800, s = 1, sun = true) => <>{sun && <circle cx={k.X(x)} cy={y - 420 * s} r={70 * s} fill="#ffb84a" opacity=".8" className="st-pulse" />}<Throne k={k} x={x} y={y} s={s} />{[-1, 1].map((d) => <rect key={d} x={k.X(x) + d * 250 * s - 12} y={y - 360 * s} width="24" height={300 * s} fill="#d4a94c" />)}</>;
// A floor of glass over water.
const Glass = (k, y = 700) => <><rect x="0" y={y} width="1600" height={900 - y} fill="#1d4a6a" /><path d={`M0 ${y + 60} C400 ${y + 40} 1000 ${y + 80} 1600 ${y + 50}`} stroke="#9fd8ff" strokeWidth="5" fill="none" strokeDasharray="30 26" className="st-river" opacity=".6" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 220} ${y} L${i * 220 + 120} 900`} stroke="#fff" strokeOpacity=".12" strokeWidth="2" />)}<rect x="0" y={y} width="1600" height={900 - y} fill="#bfe3ff" opacity=".12" className="st-sweep" /></>;
// A walking staff, with a figure leaning on it.
const Lean = (k, x = 800) => <>{P(k, x, { s: 0.95 })}<path d={`M${k.X(x) + 70} 800 L${k.X(x) + 50} 480`} stroke="#8a5a2a" strokeWidth="12" strokeLinecap="round" /></>;
// Tiny termites nibbling at the foot of the staff.
const Termites = (k, x = 870, y = 800) => Array.from({ length: 6 }, (_, i) => <circle key={i} cx={k.X(x) + (i - 3) * 10} cy={y - (i % 3) * 14} r="4" fill="#e6d2a0" className="st-hop" style={{ animationDelay: `${i * 0.15}s` }} />);
// A grand hall of columns (the palace), reusing Hall.
const Palace = (k, lit = true) => <Hall k={k} lit={lit} />;
// A field of vines (the crop field in the judgment).
const Vines = (k, eaten = false, y = 800) => Array.from({ length: 9 }, (_, i) => <g key={i} className="st-appear" style={{ animationDelay: `${i * 0.1}s` }}><path d={`M${k.X(180 + i * 155)} ${y} L${k.X(180 + i * 155)} ${y - 200}`} stroke="#5a3a1a" strokeWidth="8" />{!eaten || i % 3 === 0 ? <circle cx={k.X(180 + i * 155)} cy={y - 220} r="56" fill="#3f6a3a" /> : <path d={`M${k.X(180 + i * 155) - 30} ${y - 200} l30 -40 l30 40`} stroke="#3f6a3a" strokeWidth="6" fill="none" />}{(!eaten || i % 3 === 0) && [0, 1, 2].map((j) => <circle key={j} cx={k.X(180 + i * 155) - 20 + j * 20} cy={y - 190 + (j % 2) * 10} r="9" fill="#7a3a6a" />)}</g>);

/* ---------------- Scenes ---------------- */
export const KING_SCENES = {
  /* ---------------- Dhul-Kifl ---------------- */
  "dk-patient": (k) => <>{NIGHT(k, 1501, 0.14)}{["Isma'il", "Idris", "Dhul-Kifl"].map((n, i) => <g key={n}>{Glow(k, k.narrow ? 800 : 400 + i * 400, 640, 90)}{P(k, k.narrow ? 560 + i * 240 : 400 + i * 400, { s: 0.6 })}{T(k, n, { x: k.narrow ? 560 + i * 240 : 400 + i * 400, y: 380, size: 30, d: i * 0.6 })}</g>)}{AR(k, "كُلٌّ مِّنَ الصَّابِرِينَ", { y: 200, size: 100 })}</>,
  "dk-mercy": (k) => <>{B(k, "dawn", { stars: 200, seed: 1502, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{P(k, 800)}{Shine(k, 800, 560, 240)}{AR(k, "وَأَدْخَلْنَاهُمْ فِي رَحْمَتِنَا", { y: 210, size: 90 })}</>,
  "dk-best": (k) => <>{B(k, "gold", { stars: 180, seed: 1503, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{["Isma'il", "al-Yasa'", "Dhul-Kifl"].map((n, i) => <g key={n}>{Glow(k, k.narrow ? 560 + i * 240 : 400 + i * 400, 620, 110)}{T(k, n, { x: k.narrow ? 560 + i * 240 : 400 + i * 400, y: 480, size: 30, d: i * 0.6 })}</g>)}{AR(k, "وَكُلٌّ مِّنَ الْأَخْيَارِ", { y: 220, size: 100 })}</>,
  "dk-few": (k) => <>{NIGHT(k, 1504)}<Book k={k} x={800} y={560} s={0.9} />{T(k, "two short mentions in the Quran", { y: 170 })}</>,
  "dk-honest": (k) => <>{B(k, "night", { stars: 260, seed: 1505 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { s: 0.7 })}<text x={k.X(800)} y="420" textAnchor="middle" fontSize="200" fill="#f3d58e" opacity=".25" className="st-appear">?</text>{T(k, "we tell only what is known", { y: 170 })}</>,
  "dk-place": (k) => <>{B(k, "dusk", { stars: 100, seed: 1506 })}<Dunes k={k} /><path d={`M${k.X(200)} 700 C${k.X(600)} 600 ${k.X(1000)} 760 ${k.X(1400)} 640`} stroke="#f3d58e" strokeWidth="3" strokeDasharray="10 16" fill="none" className="st-dash" />{T(k, "where? when? not told", { y: 200 })}</>,

  "dk-name": (k) => <>{B(k, "gold", { stars: 160, seed: 1511, rays: 0.12 })}<k.Ground color="#1a1406" y={820} />{AR(k, "ذُو الْكِفْلِ", { y: 380, size: 180 })}{T(k, "the one with the portion · the one with the pledge", { y: 620, size: 30 })}</>,
  "dk-portion": (k) => <>{NIGHT(k, 1512)}<Scale k={k} x={800} y={760} tilt={0} left="✦" right="✦" />{Glow(k, 800, 480, 240)}{T(k, "kifl: a share, a double portion", { y: 170 })}</>,
  "dk-pledge": (k) => <>{B(k, "dawn", { stars: 120, seed: 1513 })}<k.Ground color="#2a2018" y={800} />{P(k, 560)}{P(k, 1040, { s: 0.85 })}<path d={`M${k.X(640)} 560 L${k.X(960)} 560`} stroke="#f3d58e" strokeWidth="5" strokeDasharray="1600" className="st-draw" />{T(k, "kafala: to take on a duty", { y: 200 })}</>,
  "dk-prophet": (k) => <>{NIGHT(k, 1514, 0.14)}{P(k, 800)}{Glow(k, 800, 560, 220)}{T(k, "most scholars: a prophet", { y: 170 })}{T(k, "some: a righteous man", { y: 230, size: 26, fill: "#cfc6b0", d: 1.6 })}</>,
  "dk-list": (k) => <>{B(k, "night", { stars: 340, seed: 1515, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 9, { s: 0.42, gap: 140, fill: ISR })}{T(k, "named among the prophets", { y: 200 })}</>,
  "dk-not-dhulqarnayn": (k) => <>{B(k, "dusk", { stars: 60, seed: 1516 })}<Dunes k={k} />{P(k, 500, { s: 0.7 })}{Dark(k, 1100, { s: 0.7 })}<path d={`M${k.X(800)} 400 L${k.X(800)} 820`} stroke="#f3d58e" strokeWidth="3" strokeDasharray="8 12" />{T(k, "Dhul-Kifl ≠ Dhul-Qarnayn", { y: 200 })}</>,

  "dk-old": (k) => <>{B(k, "dusk", { stars: 80, seed: 1521 })}<k.Ground color="#2a2018" y={800} /><Tent k={k} x={1200} s={0.9} />{P(k, 600, { pose: "bow", s: 0.85 })}{T(k, "a report from the early scholars", { y: 160, size: 28 })}</>,
  "dk-three": (k) => <>{NIGHT(k, 1522)}{[["☀️", "fast by day"], ["🌙", "pray by night"], ["⚖️", "judge without anger"]].map(([e, t], i) => <g key={t}>{E(k, e, k.narrow ? 800 : 400 + i * 400, k.narrow ? 360 + i * 160 : 520, { size: 80, d: i * 0.5 })}{T(k, t, { x: k.narrow ? 800 : 400 + i * 400, y: k.narrow ? 420 + i * 160 : 620, size: 28, d: i * 0.5 })}</g>)}</>,
  "dk-stand": (k) => <>{B(k, "dawn", { stars: 150, seed: 1523, rays: 0.12 })}<k.Ground color="#2a2018" y={800} />{People(k, 1100, 6, { s: 0.55, gap: 80, fill: "#2a2422" })}{P(k, 450, { s: 0.85 })}{Glow(k, 450, 560, 160)}{T(k, "\"I will\"", { x: 450, y: 300 })}</>,
  "dk-promise": (k) => <>{B(k, "gold", { stars: 160, seed: 1524, rays: 0.14 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{Glow(k, 800, 540, 260)}{AR(k, "وَأَوْفُوا بِالْعَهْدِ", { y: 210, size: 110 })}</>,
  "dk-days": (k) => <>{B(k, "earth", { sun: [1300, 200] })}<k.Ground color="#2a2018" y={800} />{P(k, 500, { pose: "kneel" })}<g className="st-daycycle">{E(k, "☀️", 1150, 260, { size: 80 })}</g>{T(k, "day after day, he kept it", { y: 170 })}</>,
  "dk-tafsir": (k) => <>{NIGHT(k, 1526)}<Book k={k} x={800} y={540} s={0.8} />{T(k, "told by Mujahid · Allah knows best", { y: 170, size: 30 })}</>,

  "dk-noon": (k) => <>{B(k, "desert", { sun: [800, 200, 120] })}<k.Ground color="#a8743f" y={800} /><Tent k={k} x={800} s={1} />{T(k, "midday · the only hour to rest", { y: 380, size: 28 })}</>,
  "dk-knock": (k) => <>{B(k, "desert", { sun: [1300, 180] })}<k.Ground color="#a8743f" y={800} /><Tent k={k} x={600} s={1} />{Dark(k, 1050, { s: 0.75, pose: "bow" })}{[0, 1, 2].map((i) => <g key={i}>{T(k, "knock", { x: 860, y: 520 - i * 50, size: 24, d: 0.5 + i * 0.6, fill: "#ff9a7a" })}</g>)}</>,
  "dk-again": (k) => <>{B(k, "dusk", { stars: 40, seed: 1532 })}<k.Ground color="#4a3420" y={800} /><Tent k={k} x={600} s={1} />{P(k, 800, { s: 0.85 })}{Dark(k, 1100, { s: 0.75, pose: "bow" })}{T(k, "\"come back tomorrow\"", { y: 200 })}</>,
  "dk-calm": (k) => <>{NIGHT(k, 1533, 0.14)}{P(k, 800)}{Glow(k, 800, 560, 240)}{T(k, "not angry, not once", { y: 180 })}</>,
  "dk-locked": (k) => <>{B(k, "desert", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Tent k={k} x={700} s={1} lit={false} />{Dark(k, 1150, { s: 0.75, cls: "st-vanish" })}{T(k, "the door was shut, yet he was inside", { y: 180, size: 28 })}</>,
  "dk-iblis": (k) => <>{B(k, "fire", { stars: 20, seed: 1535 })}<k.Ground color="#1a0a06" y={800} /><k.Flame x={800} y={760} s={0.8} />{P(k, 400, { s: 0.85 })}{T(k, "it was Iblis, trying to make him angry", { y: 170, size: 28 })}</>,

  "dk-strong": (k) => <>{B(k, "dusk", { stars: 60, seed: 1541 })}<k.Ground color="#4a3420" y={800} />{People(k, 400, 2, { s: 0.75, gap: 120, fill: "#2a2422", cls: "st-tremble" })}{P(k, 1100)}{Glow(k, 1100, 560, 180)}{T(k, "the strong one controls himself", { y: 170 })}</>,
  "dk-dontanger": (k) => <>{NIGHT(k, 1542)}{AR(k, "لَا تَغْضَبْ", { y: 360, size: 200 })}{T(k, "again and again: don't get angry", { y: 600, size: 30 })}</>,
  "dk-word": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{P(k, 560, { s: 0.8 })}{P(k, 1040, { s: 0.8 })}<path d={`M${k.X(640)} 520 C${k.X(760)} 460 ${k.X(840)} 460 ${k.X(960)} 520`} stroke="#5cc796" strokeWidth="6" fill="none" strokeDasharray="1600" className="st-draw" />{T(k, "a promise kept", { y: 200 })}</>,
  "dk-hypo": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} />{["lies", "breaks promises", "betrays trust"].map((t, i) => <g key={t}>{T(k, t, { x: k.narrow ? 800 : 400 + i * 400, y: k.narrow ? 400 + i * 90 : 520, size: 32, fill: "#ff9a7a", d: i * 0.6 })}</g>)}</>,
  "dk-gift": (k) => <>{B(k, "gold", { stars: 200, seed: 1544, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{Shine(k, 800, 460, 180)}{T(k, "no gift better than patience", { y: 200 })}</>,
  "dk-everyday": (k) => <>{B(k, "dawn", { stars: 80, seed: 1545 })}<City k={k} x={800} w={1300} n={10} />{People(k, 800, 7, { s: 0.42, gap: 170, y: 860, fill: ISR })}{T(k, "patience, every single day", { y: 170 })}</>,

  "dk-endpatient": (k) => <>{NIGHT(k, 1551, 0.16)}{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 620, 220)}{AR(k, "إِنَّهُم مِّنَ الصَّالِحِينَ", { y: 220, size: 100 })}</>,
  "dk-endunknown": (k) => <>{B(k, "dusk", { stars: 160, seed: 1552 })}<Dunes k={k} />{T(k, "a name, a rank, and a lesson", { y: 300, size: 36 })}</>,
  "dk-endnext": (k) => <>{B(k, "dawn", { stars: 100, seed: 1553 })}<k.Ground color="#2a2018" y={800} />{Army(k, 1150, 9, { s: 0.45, gap: 70 })}{People(k, 400, 4, { s: 0.5, gap: 70, fill: ISR })}{T(k, "the Children of Isra'il, without a king", { y: 180, size: 30 })}</>,
  nextdawud: (k) => <>{B(k, "dusk", { stars: 60, seed: 1554 })}<Dunes k={k} />{Giant(k, 1150, { s: 1.5 })}{P(k, 450, { s: 0.6 })}{Stone(k, 480, 1120, 360)}</>,

  /* ---------------- Dawud ---------------- */
  "dw-after": (k) => <>{B(k, "dusk", { stars: 80, seed: 1601 })}<k.Ground color="#4a3420" y={800} /><City k={k} x={1100} w={800} n={7} />{People(k, 500, 7, { s: 0.45, gap: 70, fill: "#2a2422" })}{T(k, "long after Musa", { y: 180 })}</>,
  "dw-ask": (k) => <>{B(k, "night", { stars: 220, seed: 1602 })}<k.Ground color="#0c1712" y={820} />{P(k, 450)}{Glow(k, 450, 560, 160)}{People(k, 1100, 7, { s: 0.55, gap: 80, fill: "#2a2422" })}{T(k, "\"send us a king, and we will fight\"", { x: 1100, y: 260, size: 28 })}</>,
  "dw-doubt": (k) => <>{B(k, "dusk", { stars: 40, seed: 1603 })}<k.Ground color="#4a3420" y={800} />{P(k, 450)}{People(k, 1100, 7, { s: 0.55, gap: 80, fill: "#2a2422" })}{T(k, "\"what if you don't fight?\"", { x: 450, y: 280, size: 28 })}</>,
  "dw-turn": (k) => <>{B(k, "storm", { stars: 0 })}<k.Ground color="#14110e" y={800} />{People(k, 800, 10, { s: 0.5, gap: 110, fill: "#2a2422", cls: "st-pushback" })}{People(k, 800, 3, { s: 0.5, gap: 90, fill: ISR, y: 840 })}{T(k, "all but a few turned away", { y: 180 })}</>,
  "dw-prophet": (k) => <>{NIGHT(k, 1605)}{P(k, 800)}{Glow(k, 800, 560, 220)}{T(k, "their prophet · not named in the Quran", { y: 170, size: 30 })}</>,
  "dw-homes": (k) => <>{B(k, "fire", { stars: 20, seed: 1606 })}<City k={k} x={800} w={1300} n={10} dark />{Dim(0.3)}{People(k, 800, 6, { s: 0.45, gap: 140, y: 860, fill: ISR, cls: "st-walk" })}{T(k, "driven from their homes and children", { y: 180, size: 30 })}</>,

  "dw-talut": (k) => <>{B(k, "dawn", { stars: 120, seed: 1611, rays: 0.14 })}<k.Ground color="#2a2018" y={800} />{P(k, 800, { s: 1.15 })}{Glow(k, 800, 520, 240)}{T(k, "Talut", { y: 180, size: 48 })}</>,
  "dw-rich": (k) => <>{B(k, "dusk", { stars: 40, seed: 1612 })}<k.Ground color="#4a3420" y={800} />{People(k, 1100, 6, { s: 0.55, gap: 80, fill: "#2a2422" })}{Coins(k, 1100, 420, 7)}{P(k, 400, { s: 1 })}{T(k, "\"he has no wealth!\"", { x: 1100, y: 300, fill: "#ff9a7a" })}</>,
  "dw-chose": (k) => <>{B(k, "gold", { stars: 160, seed: 1613, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{P(k, 800, { s: 1.1 })}{Glow(k, 800, 520, 260)}{T(k, "knowledge", { x: 450, y: 420, d: 0.8 })}{T(k, "strength", { x: 1150, y: 420, d: 1.4 })}</>,
  "dw-chest": (k) => <>{NIGHT(k, 1614, 0.16)}{Chest(k, 800, 520)}{T(k, "the Ark, carried by the angels", { y: 160 })}</>,
  "dw-sakinah": (k) => <>{B(k, "dawn", { stars: 200, seed: 1615, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{Chest(k, 800, 560, 0.7)}{People(k, 800, 9, { s: 0.42, gap: 150, y: 860, fill: ISR })}{AR(k, "فِيهِ سَكِينَةٌ مِّن رَّبِّكُمْ", { y: 200, size: 90 })}</>,
  "dw-march": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Dunes k={k} />{Army(k, 800, 13, { s: 0.42, gap: 100, fill: ISR, cls: "st-walk" })}{T(k, "the army sets out", { y: 180 })}</>,

  "dw-river": (k) => <>{B(k, "desert", { sun: [1300, 180, 110] })}<k.Ground color="#a8743f" y={720} />{River(k, 800, 140)}{Army(k, 800, 11, { s: 0.4, gap: 110, y: 720, fill: ISR })}{T(k, "a river, in the burning heat", { y: 170 })}</>,
  "dw-test": (k) => <>{NIGHT(k, 1622)}{Handful(k, 800, 520)}{AR(k, "إِلَّا مَنِ اغْتَرَفَ غُرْفَةً بِيَدِهِ", { y: 200, size: 80 })}</>,
  "dw-drank": (k) => <>{B(k, "desert", { sun: [1300, 180, 110] })}<k.Ground color="#a8743f" y={720} />{River(k, 800, 140)}{People(k, 800, 12, { s: 0.42, gap: 100, y: 760, pose: "bow", fill: "#2a2422" })}{T(k, "most of them drank their fill", { y: 170, fill: "#ff9a7a" })}</>,
  "dw-few": (k) => <>{B(k, "dusk", { stars: 60, seed: 1624 })}<k.Ground color="#4a3420" y={800} />{People(k, 800, 5, { s: 0.55, gap: 110, fill: ISR })}{Glow(k, 800, 600, 260)}{T(k, "only a few crossed with him", { y: 180 })}</>,
  "dw-badr": (k) => <>{NIGHT(k, 1625)}{T(k, "310+", { y: 420, size: 140 })}{T(k, "as many as the believers at Badr", { y: 600, size: 28 })}</>,
  "dw-tired": (k) => <>{B(k, "dusk", { stars: 40, seed: 1626 })}<Dunes k={k} />{People(k, 600, 4, { s: 0.55, gap: 80, pose: "bow", fill: "#2a2422" })}{Army(k, 1250, 6, { s: 0.6, gap: 60, d: 1 })}{T(k, "\"no strength today against Jalut\"", { y: 180, size: 30, fill: "#ff9a7a" })}</>,

  "dw-jalut": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} /><k.Ground color="#14110e" y={800} />{Army(k, 1150, 9, { s: 0.55, gap: 70 })}{Giant(k, 800, { s: 1.9 })}{T(k, "Jalut", { y: 150, size: 48, fill: "#ff9a7a" })}</>,
  "dw-small": (k) => <>{B(k, "night", { stars: 300, seed: 1632, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{People(k, 400, 4, { s: 0.5, gap: 70, fill: ISR })}{Army(k, 1150, 12, { s: 0.45, gap: 50 })}{AR(k, "كَم مِّن فِئَةٍ قَلِيلَةٍ", { y: 200, size: 100 })}</>,
  "dw-sabr": (k) => <>{B(k, "night", { stars: 300, seed: 1633, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{AR(k, "وَاللَّهُ مَعَ الصَّابِرِينَ", { y: 280, size: 110 })}{People(k, 800, 6, { s: 0.45, gap: 140, fill: ISR })}</>,
  "dw-face": (k) => <>{B(k, "dusk", { stars: 30, seed: 1634 })}<Dunes k={k} />{Army(k, 350, 5, { s: 0.5, gap: 70, fill: ISR })}{Army(k, 1250, 8, { s: 0.55, gap: 60, d: 0.6 })}<path d={`M${k.X(800)} 520 L${k.X(800)} 820`} stroke="#f3d58e" strokeOpacity=".4" strokeWidth="3" strokeDasharray="8 12" /></>,
  "dw-duaarmy": (k) => <>{NIGHT(k, 1635, 0.16)}{People(k, 800, 7, { s: 0.5, gap: 120, pose: "kneel", fill: ISR })}{AR(k, "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا", { y: 220, size: 100 })}</>,
  "dw-feet": (k) => <>{B(k, "dawn", { stars: 140, seed: 1636 })}<k.Ground color="#2a2018" y={800} />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={k.X(400 + i * 200)} cy="806" rx="46" ry="14" fill="#f3d58e" opacity=".7" className="st-appear" style={{ animationDelay: `${i * 0.3}s` }} />)}{AR(k, "وَثَبِّتْ أَقْدَامَنَا", { y: 260, size: 110 })}</>,

  "dw-young": (k) => <>{B(k, "dawn", { stars: 80, seed: 1641 })}<Dunes k={k} />{P(k, 450, { s: 0.65 })}{Glow(k, 450, 620, 140)}{Giant(k, 1150, { s: 1.6 })}{T(k, "a young man: Dawud", { x: 450, y: 320, size: 30 })}</>,
  "dw-sling": (k) => <>{B(k, "dusk", { stars: 30, seed: 1642 })}<Dunes k={k} />{P(k, 400, { s: 0.65 })}<circle cx={k.X(460)} cy="440" r="60" fill="none" stroke="#c9a46a" strokeWidth="5" strokeDasharray="20 14" className="st-spin" style={{ transformOrigin: `${k.X(460)}px 440px` }} />{Giant(k, 1150, { s: 1.6 })}</>,
  "dw-strike": (k) => <>{B(k, "dusk", { stars: 30, seed: 1643 })}<Dunes k={k} />{P(k, 380, { s: 0.65 })}{Stone(k, 420, 1150, 300)}{Giant(k, 1150, { s: 1.6, cls: "st-topple" })}<Flash /></>,
  "dw-killed": (k) => <>{B(k, "gold", { stars: 160, seed: 1644, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{Glow(k, 800, 560, 260)}{AR(k, "وَقَتَلَ دَاوُودُ جَالُوتَ", { y: 220, size: 110 })}</>,
  "dw-kingdom": (k) => <>{B(k, "gold", { stars: 200, seed: 1645, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}<Crown k={k} x={800} y={420} />{T(k, "kingship and wisdom", { y: 180 })}</>,
  "dw-earth": (k) => <>{B(k, "earth", { stars: 60, seed: 1646 })}<k.Ground color="#2a2018" y={800} /><City k={k} x={800} w={1300} n={10} />{AR(k, "لَفَسَدَتِ الْأَرْضُ", { y: 240, size: 110 })}</>,

  "dw-iron": (k) => <>{B(k, "fire", { stars: 20, seed: 1651 })}<k.Ground color="#1a0a06" y={800} />{P(k, 600)}{Iron(k, 900, 620)}{AR(k, "وَأَلَنَّا لَهُ الْحَدِيدَ", { y: 200, size: 100 })}</>,
  "dw-mail": (k) => <>{NIGHT(k, 1652)}{Mail(k, 800, 470)}{T(k, "coats of mail, link by link", { y: 170 })}</>,
  "dw-measure": (k) => <>{B(k, "gold", { stars: 120, seed: 1653 })}<k.Ground color="#1a1406" y={820} />{Mail(k, 800, 480, 4, 5)}<Scale k={k} x={800} y={800} s={0.5} />{AR(k, "وَقَدِّرْ فِي السَّرْدِ", { y: 190, size: 100 })}</>,
  "dw-protect": (k) => <>{B(k, "dusk", { stars: 30, seed: 1654 })}<Dunes k={k} />{People(k, 800, 5, { s: 0.55, gap: 130, fill: ISR })}{[0, 1, 2].map((i) => <path key={i} d={`M${k.X(1500)} ${300 + i * 80} L${k.X(1000)} ${500 + i * 40}`} stroke="#8a8a8a" strokeWidth="3" className="st-draw" strokeDasharray="1600" style={{ animationDelay: `${i * 0.3}s` }} />)}{T(k, "to protect you in battle", { y: 170 })}</>,
  "dw-hands": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{P(k, 600, { pose: "bow" })}{Mail(k, 1050, 640, 3, 4)}{T(k, "a king who ate from his own work", { y: 170, size: 30 })}</>,
  "dw-grateful": (k) => <>{NIGHT(k, 1656, 0.14)}{P(k, 800, { pose: "kneel" })}{AR(k, "اعْمَلُوا آلَ دَاوُودَ شُكْرًا", { y: 220, size: 100 })}</>,

  "dw-zabur": (k) => <>{B(k, "gold", { stars: 220, seed: 1661, rays: 0.18 })}<k.Ground color="#1a1406" y={820} /><Book k={k} x={800} y={540} />{AR(k, "وَآتَيْنَا دَاوُودَ زَبُورًا", { y: 200, size: 100 })}</>,
  "dw-mountains": (k) => <>{B(k, "dawn", { stars: 200, seed: 1662, rays: 0.12 })}<Mountain k={k} x={400} w={900} h={520} /><Mountain k={k} x={1200} w={900} h={460} />{Echo(k, 400, 380)}{Echo(k, 1200, 440, 0.4)}{P(k, 800, { s: 0.6 })}{AR(k, "يَا جِبَالُ أَوِّبِي مَعَهُ", { y: 150, size: 80 })}</>,
  "dw-birds": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Hill k={k} x={800} h={260} w={1400} color="#3f6a3a" /><Birds k={k} n={9} x={800} y={300} circle />{P(k, 800, { s: 0.7 })}{T(k, "and the birds, gathered", { y: 170 })}</>,
  "dw-voice": (k) => <>{NIGHT(k, 1664)}{P(k, 800)}{[0, 1, 2].map((i) => <circle key={i} cx={k.X(800)} cy="480" r="200" fill="none" stroke="#f3d58e" strokeWidth="2" className="st-ripple" style={{ animationDelay: `${i * 0.7}s` }} />)}{T(k, "the sweetest voice", { y: 170 })}</>,
  "dw-saddle": (k) => <>{B(k, "dawn", { stars: 80, seed: 1665 })}<k.Ground color="#2a2018" y={800} />{E(k, "🐎", 1150, 780, { size: 120 })}{P(k, 550, { s: 0.85 })}<Book k={k} x={550} y={420} s={0.4} />{T(k, "the whole Zabur, before the saddle was on", { y: 170, size: 28 })}</>,
  "dw-fast": (k) => <>{B(k, "night", { stars: 300, seed: 1666, moon: [1300, 160] })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{T(k, "fast a day, eat a day", { x: 450, y: 420, d: 0.6 })}{T(k, "pray a third of the night", { x: 1150, y: 420, d: 1.2 })}</>,

  "dw-wall": (k) => <>{B(k, "night", { stars: 200, seed: 1671 })}<k.Ground color="#14110e" y={820} />{Mihrab(k, 800)}{Dark(k, 560, { s: 0.6, y: 300 })}{Dark(k, 1040, { s: 0.6, y: 300 })}{T(k, "two men climb the wall", { y: 140 })}</>,
  "dw-afraid": (k) => <>{B(k, "night", { stars: 200, seed: 1672 })}<k.Ground color="#14110e" y={820} />{Mihrab(k, 800)}{P(k, 800, { s: 0.75, cls: "st-tremble" })}{People(k, 800, 2, { s: 0.7, gap: 500, fill: "#2a2422" })}{T(k, "\"don't be afraid\"", { y: 140 })}</>,
  "dw-ewes": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Green(k)}{Ewes(k, 1050, 30, 820, 40)}{E(k, "🐑", 350, 800, { size: 70, d: 1.2 })}{T(k, "99", { x: 1050, y: 560, size: 60 })}{T(k, "1", { x: 350, y: 640, size: 60, d: 1.2 })}</>,
  "dw-judge": (k) => <>{B(k, "gold", { stars: 120, seed: 1674 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}<Scale k={k} x={800} y={400} s={0.5} tilt={-12} />{T(k, "\"he has wronged you\"", { y: 170 })}</>,
  "dw-repent": (k) => <>{NIGHT(k, 1675, 0.18)}{P(k, 800, { pose: "bow" })}{Glow(k, 800, 680, 220)}{AR(k, "وَخَرَّ رَاكِعًا وَأَنَابَ", { y: 220, size: 100 })}</>,
  "dw-sajdah": (k) => <>{B(k, "dawn", { stars: 200, seed: 1676, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 6, { s: 0.45, gap: 160, pose: "kneel", fill: ISR })}{T(k, "the sajdah of Surah Sad", { y: 200 })}</>,

  "dw-khalifah": (k) => <>{B(k, "gold", { stars: 220, seed: 1681, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{Shine(k, 800, 520, 240)}{AR(k, "يَا دَاوُودُ إِنَّا جَعَلْنَاكَ خَلِيفَةً", { y: 190, size: 90 })}</>,
  "dw-desire": (k) => <>{B(k, "dusk", { stars: 60, seed: 1682 })}<k.Ground color="#4a3420" y={800} /><Scale k={k} x={800} y={760} tilt={0} />{T(k, "judge with truth, not desire", { y: 170 })}</>,
  "dw-field": (k) => <>{B(k, "night", { stars: 220, seed: 1683, moon: [1300, 150] })}<k.Ground color="#2c3a22" y={800} />{Vines(k, true)}{Ewes(k, 800, 12, 840, 40)}{T(k, "sheep in the vineyard, at night", { y: 170 })}</>,
  "dw-son": (k) => <>{B(k, "dawn", { stars: 120, seed: 1684, rays: 0.12 })}<k.Ground color="#2a2018" y={800} />{P(k, 600)}{P(k, 1000, { s: 0.75 })}{Glow(k, 1000, 600, 160)}{T(k, "Dawud and his son Sulayman", { y: 180 })}</>,
  "dw-order": (k) => <>{NIGHT(k, 1685)}{AR(k, "وَكُلًّا آتَيْنَا حُكْمًا وَعِلْمًا", { y: 300, size: 100 })}{People(k, 800, 2, { s: 0.6, gap: 400, fill: ISR })}</>,
  "dw-heir": (k) => <>{B(k, "gold", { stars: 200, seed: 1686, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><Throne k={k} x={800} y={800} s={0.7} />{Glow(k, 800, 560, 240)}{AR(k, "وَوَهَبْنَا لِدَاوُودَ سُلَيْمَانَ", { y: 200, size: 100 })}</>,

  "dw-endstone": (k) => <>{B(k, "dusk", { stars: 60, seed: 1691 })}<Dunes k={k} /><circle cx={k.X(800)} cy="560" r="30" fill="url(#st-stone)" />{Glow(k, 800, 560, 160)}{T(k, "one stone, and the help of Allah", { y: 200 })}</>,
  "dw-endnight": (k) => <>{B(k, "night", { stars: 360, seed: 1692, moon: [1300, 150] })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{Echo(k, 800, 560)}{T(k, "a king who stood at night", { y: 200 })}</>,
  "dw-endnext": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Hill k={k} x={800} h={240} w={1500} color="#6a5a3a" /><k.Ground color="#8a6a3a" y={820} />{Ants(k, 14, 830)}{T(k, "a valley of ants, and a great army coming", { y: 180, size: 30 })}</>,
  nextsulayman: (k) => <>{B(k, "gold", { stars: 200, seed: 1694, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{Gust(k, 12, 1694, "#f3d58e")}<Hoopoe k={k} x={1100} y={320} s={0.9} /><Throne k={k} x={700} y={800} s={0.7} /></>,

  /* ---------------- Sulayman ---------------- */
  "su-inherit": (k) => <>{B(k, "gold", { stars: 200, seed: 1701, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><Throne k={k} x={800} y={800} s={0.8} />{P(k, 800, { s: 0.75, y: 740 })}{AR(k, "وَوَرِثَ سُلَيْمَانُ دَاوُودَ", { y: 200, size: 100 })}</>,
  "su-birdspeech": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Green(k)}<Birds k={k} n={7} x={1050} y={320} />{P(k, 500)}<path d={`M${k.X(600)} 440 C${k.X(750)} 380 ${k.X(850)} 380 ${k.X(950)} 340`} stroke="#f3d58e" strokeWidth="3" strokeDasharray="8 12" fill="none" className="st-dash" />{T(k, "taught the speech of the birds", { y: 170 })}</>,
  "su-favour": (k) => <>{NIGHT(k, 1703, 0.16)}{AR(k, "إِنَّ هَٰذَا لَهُوَ الْفَضْلُ الْمُبِينُ", { y: 300, size: 100 })}{P(k, 800, { pose: "kneel" })}</>,
  "su-twowomen": (k) => <>{B(k, "dusk", { stars: 60, seed: 1704 })}<k.Ground color="#4a3420" y={800} />{People(k, 800, 2, { s: 0.7, gap: 320, fill: "#2a2422" })}{Glow(k, 800, 600, 80)}<circle cx={k.X(800)} cy="600" r="16" fill="#fff4d6" />{T(k, "two mothers, one baby", { y: 170 })}</>,
  "su-knife": (k) => <>{B(k, "gold", { stars: 120, seed: 1705 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{T(k, "\"bring me a knife, I'll split him in two\"", { y: 170, size: 28 })}{People(k, 800, 2, { s: 0.65, gap: 640, fill: "#2a2422" })}</>,
  "su-mother": (k) => <>{B(k, "dawn", { stars: 160, seed: 1706, rays: 0.14 })}<k.Ground color="#2a2018" y={800} />{People(k, 600, 1, { s: 0.7, pose: "kneel", fill: ISR })}{Glow(k, 600, 640, 140)}{T(k, "\"don't! he is hers!\"", { x: 600, y: 300 })}{T(k, "the real mother", { x: 1100, y: 420, d: 1.6 })}</>,

  "su-crop": (k) => <>{B(k, "night", { stars: 220, seed: 1711, moon: [1300, 150] })}<k.Ground color="#2c3a22" y={800} />{Vines(k, true)}{Ewes(k, 800, 14, 840, 40)}{AR(k, "إِذْ نَفَشَتْ فِيهِ غَنَمُ الْقَوْمِ", { y: 170, size: 80 })}</>,
  "su-twojudge": (k) => <>{B(k, "gold", { stars: 160, seed: 1712 })}<k.Ground color="#1a1406" y={820} />{P(k, 550)}{P(k, 1050, { s: 0.8 })}<Scale k={k} x={800} y={480} s={0.45} />{T(k, "two judgments", { y: 170 })}</>,
  "su-fair": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Green(k)}{Vines(k, false)}{Ewes(k, 1250, 6, 840, 40)}{T(k, "the field restored, then returned", { y: 170 })}</>,
  "su-understand": (k) => <>{NIGHT(k, 1714, 0.14)}{AR(k, "فَفَهَّمْنَاهَا سُلَيْمَانَ", { y: 300, size: 120 })}{P(k, 800, { s: 0.8 })}</>,
  "su-both": (k) => <>{B(k, "dawn", { stars: 140, seed: 1715 })}<k.Ground color="#2a2018" y={800} />{People(k, 800, 2, { s: 0.75, gap: 360, fill: ISR })}{T(k, "both given wisdom and knowledge", { y: 180 })}</>,
  "su-ijtihad": (k) => <>{NIGHT(k, 1716)}<Book k={k} x={800} y={540} s={0.7} />{T(k, "a judge who tries his best is rewarded", { y: 170, size: 30 })}</>,

  "su-dua": (k) => <>{NIGHT(k, 1721, 0.18)}{P(k, 800, { pose: "kneel" })}{AR(k, "وَهَبْ لِي مُلْكًا لَّا يَنبَغِي لِأَحَدٍ مِّن بَعْدِي", { y: 200, size: 80 })}</>,
  "su-wind": (k) => <>{B(k, "day", { sun: [1400, 160] })}{Gust(k, 18, 1722)}<Clouds k={k} dark={false} />{People(k, 800, 7, { s: 0.38, gap: 90, y: 500, fill: ISR, cls: "st-float" })}{T(k, "a month's journey by morning, a month by evening", { y: 170, size: 28 })}</>,
  "su-copper": (k) => <>{B(k, "fire", { stars: 20, seed: 1723 })}<k.Ground color="#1a0a06" y={820} />{Copper(k, 800)}{AR(k, "عَيْنَ الْقِطْرِ", { y: 200, size: 110 })}</>,
  "su-jinn": (k) => <>{B(k, "night", { stars: 260, seed: 1724 })}<k.Ground color="#14110e" y={820} />{JinnRow(k, 800, 6)}{T(k, "jinn who worked by Allah's permission", { y: 170, size: 30 })}</>,
  "su-build": (k) => <>{B(k, "dusk", { stars: 60, seed: 1725 })}<k.Ground color="#4a3420" y={820} />{Basins(k, 820)}{Jinn(k, 1400, 800, 0.7)}{Jinn(k, 200, 800, 0.7, 0.4)}{T(k, "palaces, basins like ponds, fixed pots", { y: 170, size: 28 })}</>,
  "su-pillar": (k) => <>{B(k, "night", { stars: 300, seed: 1726, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{AR(k, "رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكًا", { y: 220, size: 90 })}<rect x={k.X(1200)} y="380" width="60" height="440" fill="url(#st-stone)" />{T(k, "the Prophet ﷺ remembered Sulayman's du'a", { y: 700, size: 26 })}</>,

  "su-horses": (k) => <>{B(k, "dusk", { sun: [1300, 260, 90] })}<Dunes k={k} />{E(k, "🐎", 500, 780, { size: 110 })}{E(k, "🐎", 800, 790, { size: 120, d: 0.3 })}{E(k, "🐎", 1100, 780, { size: 110, d: 0.6 })}{T(k, "fine horses, ready for jihad", { y: 170 })}</>,
  "su-differ": (k) => <>{NIGHT(k, 1732)}<Book k={k} x={800} y={540} s={0.7} />{T(k, "the scholars explain it in two ways", { y: 170, size: 30 })}</>,
  "su-insha": (k) => <>{B(k, "night", { stars: 260, seed: 1733 })}<k.Ground color="#0c1712" y={820} />{P(k, 600)}{P(k, 1000, { s: 0.75 })}{T(k, "\"say: in shaa Allah\"", { x: 1000, y: 320 })}</>,
  "su-half": (k) => <>{B(k, "dusk", { stars: 60, seed: 1734 })}<k.Ground color="#2a2018" y={800} />{T(k, "only one child, and not whole", { y: 300, size: 34 })}{P(k, 800, { pose: "bow", s: 0.8 })}</>,
  "su-body": (k) => <>{B(k, "gold", { stars: 160, seed: 1735 })}<k.Ground color="#1a1406" y={820} /><Throne k={k} x={800} y={800} s={0.8} />{AR(k, "وَلَقَدْ فَتَنَّا سُلَيْمَانَ", { y: 200, size: 100 })}</>,
  "su-turned": (k) => <>{NIGHT(k, 1736, 0.18)}{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 640, 240)}{AR(k, "نِّعْمَ الْعَبْدُ إِنَّهُ أَوَّابٌ", { y: 220, size: 100 })}</>,

  "su-army": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Dunes k={k} />{Army(k, 600, 9, { s: 0.42, gap: 80, fill: ISR, cls: "st-walk" })}{JinnRow(k, 1250, 3, 140)}<Birds k={k} n={9} x={800} y={250} />{T(k, "men, jinn and birds, in ranks", { y: 150 })}</>,
  "su-valley": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Hill k={k} x={800} h={240} w={1500} color="#6a5a3a" /><k.Ground color="#8a6a3a" y={820} />{Ants(k, 18, 830)}{T(k, "the valley of the ants", { y: 170 })}</>,
  "su-ant": (k) => <>{B(k, "earth", { sun: [1350, 160] })}<k.Ground color="#8a6a3a" y={820} />{E(k, "🐜", 800, 700, { size: 200, cls: "st-hop" })}{T(k, "\"ants, into your homes!\"", { y: 200, size: 36 })}</>,
  "su-unaware": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#8a6a3a" y={820} />{Ants(k, 10, 840, 900, 300)}{Army(k, 1200, 6, { s: 0.5, gap: 70, fill: ISR })}{T(k, "\"…while they don't even notice\"", { y: 200 })}</>,
  "su-smile": (k) => <>{B(k, "gold", { stars: 160, seed: 1745, rays: 0.14 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{Glow(k, 800, 520, 240)}{T(k, "he smiled at her words", { y: 180 })}</>,
  "su-shukr": (k) => <>{NIGHT(k, 1746, 0.18)}{P(k, 800, { pose: "kneel" })}{AR(k, "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ", { y: 210, size: 90 })}</>,

  "su-missing": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Dunes k={k} /><Birds k={k} n={8} x={800} y={260} />{P(k, 800, { s: 0.8 })}{T(k, "\"why don't I see the hoopoe?\"", { y: 150 })}</>,
  "su-stern": (k) => <>{B(k, "dusk", { stars: 40, seed: 1752 })}<Dunes k={k} />{P(k, 800)}{T(k, "\"…unless he brings a clear reason\"", { y: 200 })}</>,
  "su-hoopoe": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><Hoopoe k={k} x={900} y={420} s={1.2} cls="st-crow-fly" />{T(k, "\"I know something you don't\"", { y: 160 })}</>,
  "su-saba": (k) => <>{B(k, "day", { sun: [1300, 180] })}{Palms(k, [200, 400, 1200, 1400])}<City k={k} x={800} w={900} n={8} />{T(k, "Saba', in the south", { y: 160, size: 40 })}</>,
  "su-queen": (k) => <>{B(k, "gold", { stars: 100, seed: 1755 })}<k.Ground color="#1a1406" y={820} />{QThrone(k, 800, 800, 0.9)}{People(k, 800, 1, { s: 0.6, y: 740, fill: "#3a2a22" })}{T(k, "a mighty throne", { y: 160 })}</>,
  "su-sun": (k) => <>{B(k, "desert", { sun: [800, 240, 130] })}<Dunes k={k} />{People(k, 800, 9, { s: 0.45, gap: 120, pose: "bow", fill: "#3a2a22" })}{T(k, "bowing to the sun instead of Allah", { y: 470, size: 28 })}</>,

  "su-letter": (k) => <>{B(k, "gold", { stars: 120, seed: 1761 })}<k.Ground color="#1a1406" y={820} />{Letter(k, 800, 480)}<Hoopoe k={k} x={1150} y={340} s={0.7} />{AR(k, "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", { y: 180, size: 70 })}</>,
  "su-drop": (k) => <>{B(k, "night", { stars: 220, seed: 1762 })}<k.Ground color="#1a1406" y={820} />{QThrone(k, 900, 800, 0.8, false)}<Hoopoe k={k} x={500} y={280} s={0.6} cls="st-crow-fly" />{Letter(k, 700, 620, 0.4)}</>,
  "su-noble": (k) => <>{B(k, "gold", { stars: 100, seed: 1763 })}<k.Ground color="#1a1406" y={820} />{Letter(k, 800, 460, 0.8)}{T(k, "\"don't be proud, come to me in submission\"", { y: 170, size: 28 })}</>,
  "su-council": (k) => <>{B(k, "dusk", { stars: 40, seed: 1764 })}<k.Ground color="#2a2018" y={820} />{Palace(k)}{People(k, 800, 8, { s: 0.5, gap: 120, fill: "#3a2a22" })}{T(k, "\"we are strong, but it's your decision\"", { y: 170, size: 28 })}</>,
  "su-kings": (k) => <>{B(k, "fire", { stars: 20, seed: 1765 })}<City k={k} x={800} w={1300} n={10} dark />{T(k, "\"kings ruin the towns they enter\"", { y: 180 })}</>,
  "su-gift": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} />{E(k, "🐪", 500, 780, { size: 100, cls: "st-walk" })}{E(k, "🐪", 750, 790, { size: 100, cls: "st-walk", d: 0.3 })}{Coins(k, 1100, 600, 7)}{T(k, "she sends a gift instead", { y: 170 })}</>,

  "su-refuse": (k) => <>{B(k, "gold", { stars: 140, seed: 1771, rays: 0.14 })}<k.Ground color="#1a1406" y={820} />{P(k, 500)}{Coins(k, 1050, 620, 7)}{T(k, "\"what Allah gave me is better\"", { y: 170 })}</>,
  "su-who": (k) => <>{B(k, "gold", { stars: 100, seed: 1772 })}<k.Ground color="#1a1406" y={820} />{Palace(k)}{P(k, 800, { s: 0.85 })}{T(k, "\"who will bring me her throne?\"", { y: 160 })}</>,
  "su-ifrit": (k) => <>{B(k, "fire", { stars: 20, seed: 1773 })}<k.Ground color="#1a0a06" y={820} />{Jinn(k, 1100, 800, 1.6)}{P(k, 500, { s: 0.85 })}{T(k, "\"before you rise from your seat\"", { y: 170, fill: "#ff9a7a" })}</>,
  "su-blink": (k) => <>{NIGHT(k, 1774, 0.18)}{People(k, 500, 1, { s: 0.75, fill: ISR })}<Book k={k} x={500} y={420} s={0.35} />{QThrone(k, 1100, 800, 0.7, false)}<Flash />{T(k, "in the blink of an eye", { y: 160 })}</>,
  "su-test": (k) => <>{B(k, "gold", { stars: 200, seed: 1775, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{QThrone(k, 1100, 800, 0.6, false)}{P(k, 500, { pose: "kneel" })}{AR(k, "لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ", { y: 200, size: 90 })}</>,
  "su-grateful": (k) => <>{NIGHT(k, 1776)}{AR(k, "وَمَن شَكَرَ فَإِنَّمَا يَشْكُرُ لِنَفْسِهِ", { y: 300, size: 90 })}{Glow(k, 800, 600, 200)}</>,

  "su-disguise": (k) => <>{B(k, "gold", { stars: 100, seed: 1781 })}<k.Ground color="#1a1406" y={820} />{QThrone(k, 800, 800, 0.8, false)}{[0, 1, 2].map((i) => <rect key={i} x={k.X(640 + i * 110)} y={480 + (i % 2) * 40} width="80" height="80" fill="#5cc796" opacity=".5" className="st-appear" style={{ animationDelay: `${i * 0.4}s` }} />)}{T(k, "\"change it, and see if she knows it\"", { y: 160, size: 28 })}</>,
  "su-asif": (k) => <>{B(k, "gold", { stars: 100, seed: 1782 })}<k.Ground color="#1a1406" y={820} />{QThrone(k, 1050, 800, 0.7, false)}{People(k, 500, 1, { s: 0.75, fill: "#3a2a22" })}{T(k, "\"it is as though it were it\"", { y: 170 })}</>,
  "su-palace": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Glass(k, 680)}{Palace(k)}{T(k, "a palace with a floor of glass", { y: 140 })}</>,
  "su-water": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Glass(k, 640)}{E(k, "🐟", 600, 800, { size: 50, cls: "st-run-lr" })}{People(k, 800, 1, { s: 0.75, y: 650, fill: "#3a2a22", cls: "st-tremble" })}{T(k, "she thought it was water", { y: 170 })}</>,
  "su-islam": (k) => <>{B(k, "dawn", { stars: 200, seed: 1785, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 1, { s: 0.75, pose: "kneel", fill: ISR })}{Glow(k, 800, 640, 240)}{AR(k, "وَأَسْلَمْتُ مَعَ سُلَيْمَانَ لِلَّهِ", { y: 220, size: 100 })}</>,
  "su-name": (k) => <>{NIGHT(k, 1786)}<Book k={k} x={800} y={540} s={0.7} />{T(k, "her name isn't in the Quran", { y: 170 })}</>,

  "su-house": (k) => <>{B(k, "gold", { stars: 200, seed: 1791, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><path d={`M${k.X(600)} 800 L${k.X(600)} 500 Q${k.X(800)} 360 ${k.X(1000)} 500 L${k.X(1000)} 800 Z`} fill="#c9a46a" /><circle cx={k.X(800)} cy="470" r="70" fill="#e6c24a" />{T(k, "Bayt al-Maqdis", { y: 170 })}</>,
  "su-three": (k) => <>{NIGHT(k, 1792, 0.14)}{[["⚖️", "judgment"], ["👑", "a kingdom"], ["🕌", "forgiveness for those who pray"]].map(([e, t], i) => <g key={t}>{E(k, e, k.narrow ? 800 : 400 + i * 400, k.narrow ? 340 + i * 170 : 500, { size: 80, d: i * 0.5 })}{T(k, t, { x: k.narrow ? 800 : 400 + i * 400, y: k.narrow ? 400 + i * 170 : 600, size: 26, d: i * 0.5 })}</g>)}</>,
  "su-staff": (k) => <>{B(k, "dusk", { stars: 60, seed: 1793 })}<k.Ground color="#2a2018" y={800} />{Lean(k, 800)}{JinnRow(k, 800, 4, 380)}{T(k, "standing, leaning on his staff", { y: 160 })}</>,
  "su-termite": (k) => <>{B(k, "night", { stars: 140, seed: 1794 })}<k.Ground color="#2a2018" y={800} />{Lean(k, 800)}{Termites(k, 870, 800)}{T(k, "a tiny creature of the earth", { y: 170 })}</>,
  "su-fall": (k) => <>{B(k, "dusk", { stars: 60, seed: 1795 })}<k.Ground color="#2a2018" y={800} /><g className="st-topple" style={{ transformOrigin: `${k.X(800)}px 800px` }}>{Lean(k, 800)}</g>{JinnRow(k, 800, 4, 380)}</>,
  "su-unseen": (k) => <>{NIGHT(k, 1796)}{JinnRow(k, 800, 5, 220)}{AR(k, "لَّوْ كَانُوا يَعْلَمُونَ الْغَيْبَ", { y: 200, size: 90 })}</>,

  "su-endthanks": (k) => <>{B(k, "gold", { stars: 200, seed: 1801, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{Lean(k, 800)}{Glow(k, 800, 560, 260)}{T(k, "everything he had, he called a test", { y: 170 })}</>,
  "su-endant": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#8a6a3a" y={820} />{E(k, "🐜", 800, 720, { size: 120 })}{T(k, "the greatest king listened to an ant", { y: 200 })}</>,
  "su-endnext": (k) => <>{B(k, "dusk", { stars: 80, seed: 1803 })}<k.Ground color="#2a2018" y={800} /><Hill k={k} x={1100} h={300} w={900} color="#3a3020" />{People(k, 1100, 7, { s: 0.45, gap: 70, pose: "bow", fill: "#2a2422" })}{T(k, "a people bowing to an idol called Ba'l", { y: 170, size: 30 })}</>,
  nextilyas: (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} /><Mountain k={k} x={800} w={1300} h={520} />{P(k, 800, { s: 0.7, y: 560 })}{Glow(k, 800, 400, 140)}</>,
};
