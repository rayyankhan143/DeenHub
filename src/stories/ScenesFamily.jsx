// Animated scenes for Ishaq and Ya'qub. Same rules as the other scene files:
// people only as faceless silhouettes, angels only as light, and the Prophet
// Muhammad ﷺ is never drawn. The shared pieces arrive as `k`.
import { Label, Crowd, House, Sea, Clouds, Mountain, SunMoon, Rings, Animals } from "./ScenesMore.jsx";
import { B, Dunes, P, Dark, People, T, AR, Angel, Glow, Hill, Palms, Wind, Camel, City, Birds, Door, Crown, Scroll, Fire } from "./ScenesProphets.jsx";

/* ---------------- Building blocks ---------------- */
// An emoji prop (food, a shirt, a bag of grain…).
const E = (k, e, x, y, o = {}) => <text x={k.X(x)} y={y} fontSize={(o.size ?? 64) * (k.narrow ? 0.7 : 1)} textAnchor="middle" opacity={o.op ?? 1} className={o.cls ?? "st-appear"} style={{ animationDelay: `${o.d ?? 0}s` }}>{e}</text>;
const Green = (k) => <><Hill k={k} x={300} h={240} w={900} color="#3f6a3a" /><Hill k={k} x={1300} h={280} w={900} color="#356a3a" /><k.Ground color="#2c5232" y={800} /></>;

function Tent({ k, x = 800, y = 800, s = 1, lit = true }) {
  x = k.X(x); s = k.S(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-170 0 L0 -190 L170 0 Z" fill="#6b4a2e" />
      <path d="M-170 0 L0 -190 L-40 0 Z" fill="#5a3c24" />
      <path d="M-36 0 L0 -90 L36 0 Z" fill={lit ? "#ffd27a" : "#1a120c"} opacity={lit ? 0.85 : 1} className={lit ? "st-tw" : ""} />
    </g>
  );
}

function Well({ k, x = 800, y = 800, s = 1, inside = false }) {
  x = k.X(x); s = k.S(s);
  if (inside) {
    return (
      <g>
        <rect width="1600" height="900" fill="#07090c" />
        <ellipse cx={x} cy="120" rx={k.narrow ? 160 : 260} ry="60" fill="#3a5a7a" opacity=".7" className="st-pulse" />
        <path d={`M${x - 330} 900 L${x - 260} 120 M${x + 330} 900 L${x + 260} 120`} stroke="#1a1f26" strokeWidth="40" />
        <ellipse cx={x} cy="860" rx="300" ry="30" fill="#0e2a3a" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-8" rx="120" ry="30" fill="#0a0806" />
      <path d="M-120 -8 L-120 -90 C-120 -110 120 -110 120 -90 L120 -8 C120 20 -120 20 -120 -8 Z" fill="#7a6a5a" />
      <ellipse cx="0" cy="-95" rx="120" ry="26" fill="#14100c" stroke="#9a8a7a" strokeWidth="8" />
      <path d="M-100 -95 L-100 -230 L100 -230 L100 -95" stroke="#5a3a22" strokeWidth="12" fill="none" />
      <path d="M0 -230 L0 -120" stroke="#c9a46a" strokeWidth="4" />
    </g>
  );
}

function Shirt({ k, x = 800, y = 500, s = 1, blood = false, glow = false, cls = "st-appear" }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className={cls}>
      {glow && <circle cx={x} cy={y} r={180 * s} fill="url(#st-glow)" className="st-pulse" />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-60 -90 L-130 -50 L-100 10 L-70 -10 L-70 110 L70 110 L70 -10 L100 10 L130 -50 L60 -90 C40 -60 -40 -60 -60 -90 Z" fill="#efe6d2" />
        {blood && <><circle cx="-20" cy="30" r="26" fill="#8a1a14" opacity=".8" /><circle cx="25" cy="60" r="18" fill="#8a1a14" opacity=".7" /><circle cx="10" cy="-10" r="12" fill="#8a1a14" opacity=".7" /></>}
      </g>
    </g>
  );
}

// Eleven stars, the sun and the moon (the dream of Yusuf, 12:4).
function Dream({ k, bow = false, y = 260 }) {
  const n = 11;
  return (
    <g className={bow ? "st-bowdown" : ""}>
      <SunMoon k={k} x={560} y={y - 80} r={60} />
      <SunMoon k={k} x={1040} y={y - 80} moon r={50} />
      {Array.from({ length: n }, (_, i) => {
        const a = Math.PI * (0.1 + (0.8 * i) / (n - 1));
        return <text key={i} x={k.X(800 - Math.cos(a) * 520)} y={y + 40 + Math.sin(a) * 120} fontSize={k.narrow ? 30 : 46} textAnchor="middle" className="st-rise-star" style={{ animationDelay: `${i * 0.18}s` }}>⭐</text>;
      })}
    </g>
  );
}

function Gates({ k, n = 4, y = 790, lit = true }) {
  return (
    <g>
      <rect x="0" y={y - 300} width="1600" height="300" fill="#4a3a28" />
      {Array.from({ length: n }, (_, i) => {
        const x = k.X(200 + (1200 / (n - 1)) * i);
        return <path key={i} d={`M${x - 60} ${y} L${x - 60} ${y - 160} C${x - 60} ${y - 240} ${x + 60} ${y - 240} ${x + 60} ${y - 160} L${x + 60} ${y} Z`} fill={lit ? "#ffd27a" : "#1a120c"} opacity=".8" className="st-tw" style={{ animationDelay: `${i * 0.4}s` }} />;
      })}
    </g>
  );
}

function Throne({ k, x = 800, y = 790, s = 1 }) {
  x = k.X(x); s = k.S(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-260" y="-60" width="520" height="60" fill="#8a6a2a" />
      <rect x="-220" y="-300" width="440" height="250" rx="20" fill="#b8893a" />
      <rect x="-180" y="-260" width="360" height="190" rx="14" fill="#6b4a1a" />
    </g>
  );
}

const Sacks = (k, x, n = 3, y = 820) => Array.from({ length: n }, (_, i) => <path key={i} d={`M${k.X(x) + (i - (n - 1) / 2) * 70 - 28} ${y} C${k.X(x) + (i - (n - 1) / 2) * 70 - 36} ${y - 60} ${k.X(x) + (i - (n - 1) / 2) * 70 + 36} ${y - 60} ${k.X(x) + (i - (n - 1) / 2) * 70 + 28} ${y} Z`} fill="#c9a46a" stroke="#8a6a3a" strokeWidth="3" />);
const Tears = (k, x, y) => [0, 1, 2].map((i) => <circle key={i} cx={k.X(x) + (i - 1) * 18} cy={y} r="6" fill="#9fd8ff" className="st-rain" style={{ animationDelay: `${i * 0.6}s`, animationDuration: "2.4s" }} />);
const Egypt = (k) => <><path d={`M${k.X(1050)} 780 L${k.X(1250)} 480 L${k.X(1450)} 780 Z`} fill="#c9925a" /><path d={`M${k.X(1250)} 480 L${k.X(1450)} 780 L${k.X(1300)} 780 Z`} fill="#a8743f" /><path d={`M${k.X(1350)} 780 L${k.X(1480)} 590 L${k.X(1600)} 780 Z`} fill="#b07c48" /></>;
const Nile = (k, y = 820) => <path d={`M0 ${y} C400 ${y - 30} 1000 ${y + 30} 1600 ${y - 10}`} stroke="#4fa3d1" strokeWidth="34" fill="none" strokeDasharray="30 20" className="st-river" opacity=".7" />;
const Sheep = (k, n = 5, y = 820, from = 1500, to = 900) => <Animals k={k} items={Array.from({ length: n }, () => "🐑")} y={y} fromX={from} toX={to} />;

/* ---------------- Ishaq ---------------- */
export const FAMILY_SCENES = {
  "iq-sarah": (k) => <>{B(k, "night", { stars: 200, seed: 801 })}<Dunes k={k} tint={1} />{P(k, 650)}{P(k, 900, { s: 0.88 })}{Glow(k, 780, 600, 240)}{AR(k, "سَارَة", { y: 230, size: 90 })}</>,
  "iq-onlytwo": (k) => <>{B(k, "dusk", { stars: 60, seed: 802 })}<City k={k} x={800} w={1500} n={12} dark />{P(k, 720, { s: 0.8 })}{P(k, 880, { s: 0.72 })}{Glow(k, 800, 640, 200)}{T(k, "only you and me", { y: 170 })}</>,
  "iq-leave": (k) => <>{B(k, "dawn", { stars: 80, seed: 803, rays: 0.1 })}<Dunes k={k} />{P(k, 600, { cls: "st-walk" })}{P(k, 760, { s: 0.88, cls: "st-walk" })}{P(k, 920, { s: 0.85, cls: "st-walk" })}{AR(k, "إِنِّي مُهَاجِرٌ إِلَىٰ رَبِّي", { y: 220, size: 80 })}</>,
  "iq-road": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><Camel k={k} x={600} s={0.6} cls="st-walk" /><Camel k={k} x={900} s={0.55} cls="st-walk" />{P(k, 1150, { s: 0.6 })}{P(k, 1260, { s: 0.55 })}</>,
  "iq-waiting": (k) => <>{B(k, "night", { stars: 260, seed: 804, moon: [1300, 160] })}{Green(k)}<Tent k={k} x={800} y={800} />{Array.from({ length: 6 }, (_, i) => <text key={i} x={k.X(300 + i * 200)} y={260} fontSize={k.narrow ? 26 : 38} textAnchor="middle" className="st-cycle" style={{ animationDelay: `${i * 0.5}s` }}>{i % 2 ? "🌙" : "☀️"}</text>)}</>,
  "iq-tyrant": (k) => <>{B(k, "fire", { ground: "#1a0a06" })}<City k={k} x={800} w={1400} n={10} />{Dark(k, 1100, { s: 1.3 })}<Crown k={k} x={1100} y={k.narrow ? 600 : 420} />{People(k, 450, 3, { s: 0.5 })}</>,
  "iq-sister": (k) => <>{B(k, "dusk", { stars: 60, seed: 805 })}<Dunes k={k} tint={1} />{P(k, 650)}{P(k, 900, { s: 0.88 })}{T(k, "my sister in Islam", { y: 170 })}</>,
  "iq-wudu": (k) => <>{B(k, "night", { stars: 120, seed: 806 })}<k.Ground color="#1a120c" y={800} />{[300, 1300].map((x) => <rect key={x} x={k.X(x) - 50} y={200} width="100" height="600" fill="#3a2a1e" />)}{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 600, 260)}<Rings x={k.X(800)} y={600} c="#9fd8ff" /></>,
  "iq-seized": (k) => <>{B(k, "fire", { ground: "#140806" })}{[300, 1300].map((x) => <rect key={x} x={k.X(x) - 50} y={200} width="100" height="600" fill="#3a1a12" />)}{P(k, 600, { pose: "kneel" })}{Glow(k, 600, 600, 220)}<g className="st-tremble">{Dark(k, 1050, { s: 1.2 })}</g></>,
  "iq-again": (k) => <>{B(k, "fire", { ground: "#140806" })}<g className="st-tremble">{Dark(k, 1050, { s: 1.2 })}</g>{P(k, 550, { pose: "kneel" })}{Glow(k, 550, 600, 260)}<Rings x={k.X(550)} y={600} /></>,
  "iq-hajar": (k) => <>{B(k, "dawn", { stars: 60, seed: 807, rays: 0.1 })}<City k={k} x={1200} w={700} n={5} />{P(k, 500)}{P(k, 700, { s: 0.85 })}{Glow(k, 600, 620, 220)}</>,
  "iq-praying": (k) => <>{B(k, "dawn", { stars: 100, seed: 808, rays: 0.12 })}<Dunes k={k} />{P(k, 550, { pose: "bow" })}{P(k, 950, { s: 0.88, cls: "st-meet-r" })}{P(k, 1100, { s: 0.8 })}{AR(k, "رَدَّ اللَّهُ كَيْدَ الْكَافِرِ", { y: 230, size: 80 })}</>,
  "iq-guests": (k) => <>{B(k, "dusk", { stars: 40, seed: 809 })}{Green(k)}<Tent k={k} x={500} />{[950, 1100, 1250].map((x, i) => <g key={x} className="st-appear" style={{ animationDelay: `${i * 0.3}s` }}>{P(k, x, { s: 0.85 })}</g>)}{T(k, "\"Peace!\"", { x: 1100, y: 220 })}</>,
  "iq-hurry": (k) => <>{B(k, "dusk", { stars: 40, seed: 810 })}{Green(k)}<Tent k={k} x={450} />{P(k, 800, { cls: "st-walk" })}{E(k, "🍖", 980, 760, { size: 70, d: 0.8 })}{[1150, 1300, 1450].map((x) => <g key={x}>{P(k, x, { s: 0.8 })}</g>)}</>,
  "iq-noteat": (k) => <>{B(k, "dusk", { stars: 60, seed: 811 })}{Green(k)}{P(k, 450)}{E(k, "🍖", 800, 780, { size: 70 })}{[1050, 1200, 1350].map((x) => <g key={x}>{P(k, x, { s: 0.8 })}</g>)}{T(k, "…", { y: 300, size: 80 })}</>,
  "iq-angels": (k) => <>{B(k, "night", { stars: 200, seed: 812, rays: 0.14 })}{Green(k)}{P(k, 450)}{[1050, 1200, 1350].map((x, i) => <g key={x}>{Angel(k, x, 560, 46, i * 0.3)}</g>)}{T(k, "\"Do not be afraid\"", { y: 180 })}</>,
  "iq-standing": (k) => <>{B(k, "night", { stars: 160, seed: 813 })}{Green(k)}<Tent k={k} x={450} />{P(k, 650, { s: 0.85 })}{P(k, 900)}{[1150, 1300, 1450].map((x, i) => <g key={x}>{Angel(k, x, 600, 34, i * 0.3)}</g>)}</>,
  "iq-laugh": (k) => <>{B(k, "gold", { stars: 100, seed: 814, rays: 0.14 })}{Green(k)}{P(k, 700, { s: 0.88 })}{Glow(k, 700, 560, 260)}{[1100, 1250, 1400].map((x, i) => <g key={x}>{Angel(k, x, 560, 34, i * 0.3)}</g>)}{T(k, "Ishaq · and after him, Ya'qub", { y: 170 })}</>,
  "iq-amazed": (k) => <>{B(k, "dusk", { stars: 80, seed: 815 })}{Green(k)}{P(k, 650, { s: 0.88 })}{P(k, 900, { s: 0.95 })}{T(k, "\"an old woman… an old man…\"", { y: 180, size: 32 })}</>,
  "iq-face": (k) => <>{B(k, "dusk", { stars: 80, seed: 816 })}{Green(k)}<g className="st-hop">{P(k, 800, { s: 0.9 })}</g>{T(k, "?!", { y: 230, size: 90 })}</>,
  "iq-mercy": (k) => <>{B(k, "gold", { stars: 160, seed: 817, rays: 0.16 })}{Green(k)}<Tent k={k} x={800} />{Glow(k, 800, 650, 340)}{AR(k, "رَحْمَتُ اللَّهِ وَبَرَكَاتُهُ عَلَيْكُمْ أَهْلَ الْبَيْتِ", { y: 230, size: 70 })}</>,
  "iq-wise": (k) => <>{B(k, "night", { stars: 260, seed: 818, rays: 0.12 })}{Green(k)}{AR(k, "الْحَكِيمُ الْعَلِيمُ", { y: 320, size: 110 })}</>,
  "iq-ibasks": (k) => <>{B(k, "dusk", { stars: 100, seed: 819 })}{Green(k)}{P(k, 600)}{[1050, 1200].map((x, i) => <g key={x}>{Angel(k, x, 580, 36, i * 0.3)}</g>)}{T(k, "\"don't lose hope\"", { x: 1120, y: 300 })}</>,
  "iq-despair": (k) => <>{B(k, "night", { stars: 300, seed: 820, rays: 0.14 })}{Green(k)}{P(k, 800, { pose: "kneel" })}{AR(k, "وَمَن يَقْنَطُ مِن رَّحْمَةِ رَبِّهِ", { y: 240, size: 80 })}</>,
  "iq-knowledge": (k) => <>{B(k, "dawn", { stars: 120, seed: 821, rays: 0.12 })}{Green(k)}{Glow(k, 800, 560, 300)}{AR(k, "غُلَامٍ عَلِيمٍ", { y: 280, size: 110 })}</>,
  "iq-born": (k) => <>{B(k, "gold", { sun: [1300, 200], rays: 0.12 })}{Green(k)}<Tent k={k} x={1200} />{P(k, 650, { pose: "kneel", s: 0.9 })}{Glow(k, 760, 700, 130)}{P(k, 450)}</>,
  "iq-praise": (k) => <>{B(k, "night", { stars: 280, seed: 822, rays: 0.12 })}{Green(k)}{P(k, 800, { pose: "kneel" })}{AR(k, "الْحَمْدُ لِلَّهِ الَّذِي وَهَبَ لِي عَلَى الْكِبَرِ", { y: 220, size: 70 })}</>,
  "iq-prayer": (k) => <>{B(k, "dawn", { stars: 120, seed: 823, rays: 0.1 })}{Green(k)}{P(k, 500, { pose: "bow" })}{P(k, 800, { pose: "bow", s: 0.85 })}{P(k, 1100, { pose: "bow", s: 0.7 })}{AR(k, "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ", { y: 230, size: 80 })}</>,
  "iq-forgive": (k) => <>{B(k, "night", { stars: 300, seed: 824 })}{Green(k)}{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 300, 200)}{T(k, "me · my parents · the believers", { y: 170 })}</>,
  "iq-brothers": (k) => <>{B(k, "dusk", { stars: 100, seed: 825 })}<Hill k={k} x={350} h={260} w={800} color="#6b4a2a" /><Hill k={k} x={1250} h={260} w={800} color="#3f6a3a" />{P(k, 350, { s: 0.7, y: 680 })}{P(k, 1250, { s: 0.7, y: 680 })}{T(k, "Isma'il", { x: 350, y: 330 })}{T(k, "Ishaq", { x: 1250, y: 330 })}</>,
  "iq-prophet": (k) => <>{B(k, "night", { stars: 280, seed: 826, rays: 0.14 })}{Green(k)}{P(k, 800, { s: 1 })}{Glow(k, 800, 560, 300)}{AR(k, "نَبِيًّا مِّنَ الصَّالِحِينَ", { y: 220, size: 90 })}</>,
  "iq-blessed": (k) => <>{B(k, "gold", { sun: [1300, 200], rays: 0.12 })}{Green(k)}{P(k, 600)}{P(k, 900, { s: 0.9 })}{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={k.X(300 + i * 90)} cy={250 + (i % 3) * 40} r="8" fill="#fff4d6" className="st-firefly" style={{ animationDelay: `${i * 0.3}s` }} />)}</>,
  "iq-gift": (k) => <>{B(k, "dawn", { stars: 100, seed: 827, rays: 0.12 })}{Green(k)}{P(k, 550)}{P(k, 800, { s: 0.85 })}{P(k, 1030, { s: 0.6 })}{Glow(k, 1030, 680, 130)}</>,
  "iq-leaders": (k) => <>{B(k, "dawn", { stars: 60, seed: 828 })}{Green(k)}{P(k, 800, { s: 1 })}{People(k, 800, 8, { y: 840, s: 0.45, gap: 150, fill: "url(#st-figure)", pose: "bow" })}</>,
  "iq-vision": (k) => <>{B(k, "night", { stars: 300, seed: 829, rays: 0.12 })}{Green(k)}{[550, 800, 1050].map((x, i) => <g key={x} className="st-appear" style={{ animationDelay: `${i * 0.5}s` }}>{P(k, x, { s: 0.85 })}</g>)}{AR(k, "أُولِي الْأَيْدِي وَالْأَبْصَارِ", { y: 220, size: 80 })}</>,
  "iq-hereafter": (k) => <>{B(k, "night", { stars: 320, seed: 830, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { s: 0.8, cls: "st-walk" })}<path d={`M${k.X(800)} 700 L${k.X(800)} 120`} stroke="#f3d58e" strokeWidth="3" strokeDasharray="1600" className="st-draw" />{Glow(k, 800, 120, 160)}</>,
  "iq-will": (k) => <>{B(k, "dusk", { stars: 120, seed: 831 })}{Green(k)}{P(k, 800, { pose: "kneel" })}{P(k, 520, { s: 0.85 })}{P(k, 1080, { s: 0.85 })}{AR(k, "فَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسْلِمُونَ", { y: 220, size: 70 })}</>,
  "iq-sarahdies": (k) => <>{B(k, "night", { stars: 220, seed: 832, moon: [1300, 160] })}{Green(k)}<path d={`M${k.X(700)} 800 C${k.X(700)} 720 ${k.X(900)} 720 ${k.X(900)} 800 Z`} fill="#4a4a3a" />{P(k, 500, { s: 0.85, pose: "kneel" })}</>,
  "iq-married": (k) => <>{B(k, "dusk", { stars: 60, seed: 833 })}{Green(k)}<Tent k={k} x={800} />{P(k, 500, { s: 0.9 })}{P(k, 1100, { s: 0.85 })}</>,
  "iq-yaqub": (k) => <>{B(k, "gold", { sun: [1300, 200], rays: 0.14 })}{Green(k)}{P(k, 600)}{P(k, 800, { s: 0.88 })}{Glow(k, 1000, 720, 120)}{T(k, "Ya'qub", { x: 1000, y: 560 })}</>,
  "iq-eachprophet": (k) => <>{B(k, "night", { stars: 300, seed: 834, rays: 0.14 })}{Green(k)}{[500, 800, 1100].map((x, i) => <g key={x}>{P(k, x, { s: 0.85 - i * 0.05 })}{Glow(k, x, 560, 150)}</g>)}</>,
  "iq-honour": (k) => <>{B(k, "gold", { stars: 160, seed: 835, rays: 0.14 })}{Green(k)}{AR(k, "لِسَانَ صِدْقٍ عَلِيًّا", { y: 300, size: 110 })}</>,
  "iq-guided": (k) => <>{B(k, "night", { stars: 260, seed: 836 })}<k.Ground color="#0c1712" y={820} /><path d={`M${k.X(200)} 780 C${k.X(600)} 600 ${k.X(1000)} 600 ${k.X(1400)} 380`} stroke="#f3d58e" strokeWidth="6" fill="none" strokeDasharray="1600" className="st-draw" />{[400, 800, 1200].map((x, i) => <g key={x}>{Glow(k, x, 700 - i * 110, 90)}</g>)}</>,
  "iq-book": (k) => <>{B(k, "gold", { stars: 120, seed: 837, rays: 0.12 })}<k.Ground color="#1a1406" y={820} /><Scroll k={k} x={800} y={460} text="prophethood and the Book" /></>,
  "iq-noble": (k) => <>{B(k, "night", { stars: 300, seed: 838, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{["Ibrahim", "Ishaq", "Ya'qub", "Yusuf"].map((n, i) => <g key={n}>{T(k, n, { x: k.narrow ? 800 : 350 + i * 300, y: k.narrow ? 260 + i * 110 : 420, d: i * 0.8, size: 36 })}</g>)}{T(k, "the noble, son of the noble", { y: 170, d: 3.4 })}</>,
  "iq-chain": (k) => <>{B(k, "night", { stars: 300, seed: 839 })}<k.Ground color="#0c1712" y={820} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={k.X(250 + i * 100)} cy={500 + Math.sin(i) * 60} r="12" fill="#f3d58e" className="st-appear" style={{ animationDelay: `${i * 0.25}s` }} />)}<path d={`M${k.X(250)} 500 ${Array.from({ length: 12 }, (_, i) => `L${k.X(250 + i * 100)} ${500 + Math.sin(i) * 60}`).join(" ")}`} stroke="#f3d58e" strokeWidth="3" fill="none" strokeDasharray="1600" className="st-draw" opacity=".6" /></>,
  "iq-believe": (k) => <>{B(k, "dawn", { stars: 120, seed: 840, rays: 0.12 })}<k.Ground color="#1a120c" y={820} />{People(k, 800, 9, { y: 840, s: 0.45, gap: 130, fill: "url(#st-figure)" })}{AR(k, "لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّنْهُمْ", { y: 240, size: 80 })}</>,
  "iq-rest": (k) => <>{B(k, "night", { stars: 260, seed: 841, moon: [1300, 160] })}{Green(k)}{[600, 800, 1000].map((x) => <path key={x} d={`M${k.X(x) - 60} 800 C${k.X(x) - 60} 740 ${k.X(x) + 60} 740 ${k.X(x) + 60} 800 Z`} fill="#4a4a3a" />)}{Glow(k, 800, 720, 200)}</>,
  "iq-endpromise": (k) => <>{B(k, "gold", { stars: 160, seed: 842, rays: 0.16 })}{Green(k)}<Tent k={k} x={800} />{People(k, 800, 10, { y: 850, s: 0.35, gap: 140, fill: "url(#st-figure)" })}</>,
  "iq-endhope": (k) => <>{B(k, "dawn", { stars: 160, seed: 843, rays: 0.16 })}{Green(k)}<k.Rays y={-80} n={13} o={0.18} />{AR(k, "لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ", { y: 300, size: 90 })}</>,
  "iq-endyaqub": (k) => <>{B(k, "night", { stars: 300, seed: 844 })}{Green(k)}<Dream k={k} />{P(k, 800, { s: 0.75 })}</>,
  nextyaqub: (k) => <>{B(k, "night", { stars: 220, seed: 845 })}<Dunes k={k} tint={1} /><Dream k={k} /><Shirt k={k} x={800} y={620} s={0.8} blood /></>,

  /* ---------------- Ya'qub ---------------- */
  "yq-promise": (k) => <>{B(k, "gold", { stars: 100, seed: 901, rays: 0.12 })}{Green(k)}<Tent k={k} x={450} />{P(k, 700, { s: 0.85 })}{[1050, 1200, 1350].map((x, i) => <g key={x}>{Angel(k, x, 580, 34, i * 0.3)}</g>)}{T(k, "after Ishaq, Ya'qub", { y: 170 })}</>,
  "yq-gift": (k) => <>{B(k, "dawn", { stars: 100, seed: 902, rays: 0.12 })}{Green(k)}{Glow(k, 800, 600, 280)}{AR(k, "نَافِلَةً", { y: 300, size: 140 })}{T(k, "an extra gift", { y: 470 })}</>,
  "yq-israil": (k) => <>{B(k, "night", { stars: 300, seed: 903, rays: 0.12 })}{Green(k)}{P(k, 800, { s: 0.85 })}{AR(k, "إِسْرَائِيل", { y: 260, size: 120 })}{T(k, "Isra'il · servant of Allah", { y: 420 })}</>,
  "yq-grandfather": (k) => <>{B(k, "dusk", { stars: 60, seed: 904 })}{Green(k)}<Tent k={k} x={1250} />{P(k, 450)}{P(k, 700, { s: 0.9 })}{P(k, 920, { s: 0.6 })}</>,
  "yq-guided": (k) => <>{B(k, "night", { stars: 260, seed: 905 })}{Green(k)}{P(k, 800, { s: 0.7 })}<path d={`M${k.X(800)} 560 C${k.X(800)} 400 ${k.X(1000)} 260 ${k.X(1200)} 180`} stroke="#f3d58e" strokeWidth="5" fill="none" strokeDasharray="1600" className="st-draw" />{Glow(k, 1200, 180, 120)}</>,
  "yq-honest": (k) => <>{B(k, "night", { stars: 220, seed: 906 })}<k.Ground color="#14110e" y={820} /><Scroll k={k} x={800} y={430} text="don't believe · don't deny" /></>,
  "yq-north": (k) => <>{B(k, "dawn", { stars: 80, seed: 907 })}<Mountain k={k} x={1200} w={900} h={420} color="#2e2a28" /><Dunes k={k} />{P(k, 600, { s: 0.7, cls: "st-walk" })}<Camel k={k} x={850} s={0.5} cls="st-walk" />{T(k, "north ↑", { x: 1200, y: 360, d: 1.2, size: 30 })}</>,
  "yq-shepherd": (k) => <>{B(k, "day", { sun: [1300, 200] })}{Green(k)}{P(k, 450, { s: 0.85 })}{Sheep(k, 6, 820, 1500, 950)}</>,
  "yq-twelve": (k) => <>{B(k, "dusk", { stars: 120, seed: 908 })}{Green(k)}{P(k, 800, { s: 1 })}{People(k, 800, 12, { y: 850, s: 0.4, gap: 115, fill: "url(#st-figure)" })}{T(k, "12", { y: 180, size: 70 })}</>,
  "yq-yusuf": (k) => <>{B(k, "gold", { sun: [1300, 200], rays: 0.1 })}{Green(k)}{P(k, 650)}{P(k, 880, { s: 0.55 })}{Glow(k, 880, 700, 140)}{People(k, 1250, 5, { s: 0.55, gap: 70, fill: "#2a2422" })}</>,
  "yq-home": (k) => <>{B(k, "dawn", { stars: 60, seed: 909 })}{Green(k)}<Tent k={k} x={500} /><Tent k={k} x={850} s={0.8} /><Tent k={k} x={1150} s={0.9} />{Sheep(k, 4, 840, 1500, 1200)}</>,
  "yq-dream": (k) => <>{B(k, "night", { stars: 120, seed: 910 })}<k.Ground color="#0c0a08" y={820} /><Dream k={k} bow />{P(k, 800, { s: 0.6 })}</>,
  "yq-secret": (k) => <>{B(k, "dawn", { stars: 80, seed: 911 })}{Green(k)}<Tent k={k} x={1250} />{P(k, 650)}{P(k, 850, { s: 0.6 })}{T(k, "\"keep it secret\"", { y: 180 })}</>,
  "yq-chosen": (k) => <>{B(k, "gold", { stars: 160, seed: 912, rays: 0.14 })}{Green(k)}{P(k, 800, { s: 0.6 })}{Glow(k, 800, 640, 220)}{T(k, "Ibrahim · Ishaq · Ya'qub · Yusuf", { y: 200, size: 30 })}</>,
  "yq-jealous": (k) => <>{B(k, "dusk", { stars: 40, seed: 913 })}{Green(k)}{People(k, 1050, 10, { s: 0.6, gap: 60, fill: "#2a1a14" })}{P(k, 350, { s: 0.6 })}{T(k, "\"he loves Yusuf more\"", { x: 1050, y: 230, fill: "#ff9a7a" })}</>,
  "yq-plot": (k) => <>{B(k, "night", { stars: 60, seed: 914 })}<k.Ground color="#14110e" y={820} />{People(k, 800, 10, { s: 0.6, gap: 70, fill: "#2a1a14", pose: "kneel" })}<Fire k={k} x={800} y={840} n={3} w={160} /></>,
  "yq-well": (k) => <>{B(k, "dusk", { stars: 40, seed: 915 })}<Dunes k={k} tint={1} /><Well k={k} x={800} y={820} />{People(k, 1200, 4, { s: 0.55, fill: "#2a1a14" })}</>,
  "yq-trust": (k) => <>{B(k, "day", { sun: [1300, 200] })}{Green(k)}<Tent k={k} x={350} />{P(k, 600)}{People(k, 1100, 6, { s: 0.6, gap: 80, fill: "#2a1a14" })}{T(k, "\"why don't you trust us?\"", { y: 180 })}</>,
  "yq-play": (k) => <>{B(k, "day", { sun: [1300, 200] })}{Green(k)}{People(k, 1000, 6, { s: 0.6, gap: 80, fill: "#2a1a14", cls: "st-hop" })}{P(k, 450, { s: 0.55 })}</>,
  "yq-wolf": (k) => <>{B(k, "dusk", { stars: 60, seed: 916 })}{Green(k)}{P(k, 700)}{P(k, 880, { s: 0.55 })}{E(k, "🐺", 1350, 700, { size: 70, op: 0.5, cls: "st-fade" })}</>,
  "yq-insist": (k) => <>{B(k, "day", { sun: [1300, 200] })}{Green(k)}{P(k, 450)}{People(k, 1050, 10, { s: 0.65, gap: 60, fill: "#2a1a14" })}{T(k, "\"we are a strong group!\"", { y: 180 })}</>,
  "yq-night": (k) => <>{B(k, "night", { stars: 200, seed: 917, moon: [1300, 160] })}{Green(k)}<Tent k={k} x={450} />{P(k, 650)}{People(k, 1100, 10, { s: 0.55, gap: 55, fill: "#1a1412" })}</>,
  "yq-lie": (k) => <>{B(k, "night", { stars: 160, seed: 918 })}{Green(k)}{P(k, 450)}{People(k, 1050, 10, { s: 0.55, gap: 55, fill: "#1a1412" })}{E(k, "🐺", 1050, 300, { size: 70, op: 0.4 })}{T(k, "\"a wolf ate him\"", { y: 180, fill: "#ff9a7a" })}</>,
  "yq-shirt": (k) => <>{B(k, "night", { stars: 120, seed: 919 })}<k.Ground color="#14110e" y={820} /><Shirt k={k} x={800} y={460} s={1.4} blood /><Label k={k} x={800} y={720} size={30} fill="#fff4d6" d={1.6}>…but not torn</Label></>,
  "yq-sabr": (k) => <>{B(k, "night", { stars: 300, seed: 920, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{AR(k, "فَصَبْرٌ جَمِيلٌ", { y: 260, size: 130 })}</>,
  "yq-years": (k) => <>{B(k, "night", { stars: 220, seed: 921, moon: [1300, 160] })}{Green(k)}{P(k, 800, { pose: "kneel" })}{Array.from({ length: 8 }, (_, i) => <text key={i} x={k.X(250 + i * 160)} y={240} fontSize={k.narrow ? 24 : 36} textAnchor="middle" className="st-cycle" style={{ animationDelay: `${i * 0.4}s` }}>{["🌸", "☀️", "🍂", "❄️"][i % 4]}</text>)}</>,
  "yq-famine": (k) => <>{B(k, "desert", { sun: [800, 220, 110] })}<Dunes k={k} />{[400, 700, 1000, 1300].map((x) => <path key={x} d={`M${k.X(x) - 60} 820 l30 -30 l20 20 l30 -40 l40 30`} stroke="#2a140a" strokeWidth="4" fill="none" />)}<Camel k={k} x={1100} s={0.5} cls="st-walk" />{Sacks(k, 600, 2)}</>,
  "yq-before": (k) => <>{B(k, "dusk", { stars: 60, seed: 922 })}{Green(k)}{P(k, 600)}{P(k, 820, { s: 0.6 })}{AR(k, "فَاللَّهُ خَيْرٌ حَافِظًا", { y: 230, size: 90 })}</>,
  "yq-goods": (k) => <>{B(k, "day", { sun: [1300, 200] })}{Green(k)}{Sacks(k, 800, 5)}{E(k, "🪙", 700, 700, { size: 50, d: 0.6, cls: "st-burst" })}{E(k, "🪙", 900, 700, { size: 50, d: 0.9, cls: "st-burst" })}{People(k, 1300, 4, { s: 0.55, fill: "#2a1a14" })}</>,
  "yq-oath": (k) => <>{B(k, "dusk", { stars: 80, seed: 923 })}{Green(k)}{P(k, 450)}{People(k, 1050, 10, { s: 0.55, gap: 60, fill: "#2a1a14" })}{T(k, "Allah is witness", { y: 180 })}</>,
  "yq-gates": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#6b4a2a" y={790} /><Gates k={k} n={4} />{[200, 600, 1000, 1400].map((x, i) => <g key={x}>{People(k, x, 2, { s: 0.35, gap: 50, y: 850, fill: "#2a1a14", d: i * 0.3 })}</g>)}</>,
  "yq-taught": (k) => <>{B(k, "night", { stars: 280, seed: 924, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800)}{AR(k, "لَذُو عِلْمٍ لِّمَا عَلَّمْنَاهُ", { y: 240, size: 90 })}</>,
  "yq-return": (k) => <>{B(k, "dusk", { stars: 60, seed: 925 })}{Green(k)}{P(k, 450)}{People(k, 1100, 9, { s: 0.55, gap: 60, fill: "#2a1a14" })}<Camel k={k} x={1450} s={0.5} /></>,
  "yq-again": (k) => <>{B(k, "night", { stars: 260, seed: 926, rays: 0.1 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{AR(k, "عَسَى اللَّهُ أَن يَأْتِيَنِي بِهِمْ جَمِيعًا", { y: 240, size: 80 })}</>,
  "yq-turned": (k) => <>{B(k, "night", { stars: 160, seed: 927, moon: [1300, 160] })}{Green(k)}{P(k, 700, { cls: "st-turn" })}{Tears(k, 700, 560)}{AR(k, "يَا أَسَفَىٰ عَلَىٰ يُوسُفَ", { y: 220, size: 90 })}</>,
  "yq-sons": (k) => <>{B(k, "dusk", { stars: 60, seed: 928 })}{Green(k)}{P(k, 450, { pose: "kneel" })}{People(k, 1050, 10, { s: 0.55, gap: 60, fill: "#2a1a14" })}</>,
  "yq-complain": (k) => <>{B(k, "night", { stars: 320, seed: 929, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 300, 220)}{AR(k, "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ", { y: 220, size: 80 })}</>,
  "yq-tears": (k) => <>{B(k, "night", { stars: 240, seed: 930 })}<k.Ground color="#0c1712" y={820} />{Tears(k, 800, 420)}{T(k, "the eyes shed tears · the heart is sad", { y: 260, size: 30 })}</>,
  "yq-search": (k) => <>{B(k, "dawn", { stars: 100, seed: 931, rays: 0.14 })}{Green(k)}{P(k, 450)}{People(k, 1100, 9, { s: 0.55, gap: 60, fill: "#2a1a14", cls: "st-walk" })}{AR(k, "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ", { y: 220, size: 80 })}</>,
  "yq-reveal": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#6b4a2a" y={800} />{Egypt(k)}<Throne k={k} x={500} s={0.8} />{P(k, 500, { s: 0.85, y: 760 })}{People(k, 1000, 6, { s: 0.55, gap: 70, fill: "#2a1a14" })}{T(k, "\"I am Yusuf\"", { x: 500, y: 200 })}</>,
  "yq-forgiven": (k) => <>{B(k, "gold", { stars: 80, seed: 932, rays: 0.12 })}<k.Ground color="#6b4a2a" y={800} />{P(k, 500)}{Glow(k, 500, 560, 220)}{People(k, 1000, 10, { s: 0.5, gap: 60, fill: "#2a1a14", pose: "bow" })}{AR(k, "لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ", { y: 200, size: 80 })}</>,
  "yq-takeshirt": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#6b4a2a" y={800} />{Egypt(k)}<Shirt k={k} x={700} y={440} s={1.1} glow /></>,
  "yq-scent": (k) => <>{B(k, "dawn", { stars: 80, seed: 933 })}{Green(k)}{P(k, 400)}<Wind k={k} n={14} seed={93} color="#fff4d6" o={0.35} /><Camel k={k} x={1350} s={0.4} cls="st-walk" dir={-1} />{T(k, "the scent of Yusuf", { y: 180 })}</>,
  "yq-mock": (k) => <>{B(k, "dusk", { stars: 60, seed: 934 })}{Green(k)}{P(k, 450)}{People(k, 1100, 5, { s: 0.55, gap: 80, fill: "#2a1a14" })}{T(k, "\"your old mistake\"", { x: 1100, y: 220, fill: "#ff9a7a" })}</>,
  "yq-sight": (k) => <>{B(k, "dawn", { stars: 60, seed: 935, rays: 0.2 })}{Green(k)}<k.Rays y={-80} n={15} o={0.22} />{P(k, 800)}<Shirt k={k} x={800} y={420} s={0.7} glow /><rect width="1600" height="900" fill="#fff4d6" className="st-flash" /></>,
  "yq-sorry": (k) => <>{B(k, "dawn", { stars: 100, seed: 936, rays: 0.12 })}{Green(k)}{P(k, 450)}{Glow(k, 450, 560, 200)}{People(k, 1050, 10, { s: 0.5, gap: 60, fill: "#2a1a14", pose: "kneel" })}</>,
  "yq-journey": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><Animals k={k} items={["🐪", "🐪", "🐪", "🐑", "🐑"]} y={800} fromX={200} toX={1000} />{People(k, 600, 6, { s: 0.45, gap: 70, fill: "url(#st-figure)", cls: "st-walk" })}</>,
  "yq-welcome": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#6b4a2a" y={800} />{Egypt(k)}{Nile(k, 860)}{P(k, 700, { cls: "st-meet-l" })}{P(k, 900, { cls: "st-meet-r" })}{Glow(k, 800, 560, 260)}</>,
  "yq-throne": (k) => <>{B(k, "gold", { stars: 100, seed: 937, rays: 0.14 })}<k.Ground color="#4a3712" y={800} /><Throne k={k} x={800} />{P(k, 700, { s: 0.75, y: 540 })}{P(k, 900, { s: 0.7, y: 540 })}{People(k, 800, 11, { s: 0.4, gap: 110, y: 860, pose: "bow", fill: "url(#st-figure)" })}</>,
  "yq-meaning": (k) => <>{B(k, "night", { stars: 120, seed: 938 })}<k.Ground color="#1a1406" y={820} /><Dream k={k} bow />{P(k, 800, { s: 0.75 })}{T(k, "the dream comes true", { y: 560, d: 2 })}</>,
  "yq-kind": (k) => <>{B(k, "gold", { stars: 160, seed: 939, rays: 0.14 })}<k.Ground color="#1a1406" y={820} />{AR(k, "إِنَّ رَبِّي لَطِيفٌ لِّمَا يَشَاءُ", { y: 280, size: 90 })}{Nile(k, 860)}</>,
  "yq-together": (k) => <>{B(k, "night", { stars: 160, seed: 940 })}<k.Ground color="#1a1406" y={820} /><Dream k={k} />{People(k, 800, 13, { s: 0.38, gap: 100, y: 850, fill: "url(#st-figure)" })}</>,
  "yq-old": (k) => <>{B(k, "dusk", { stars: 60, seed: 941 })}<k.Ground color="#4a3a22" y={800} />{Egypt(k)}{P(k, 500, { pose: "kneel" })}{People(k, 950, 6, { s: 0.45, gap: 80, fill: "url(#st-figure)", pose: "kneel" })}</>,
  "yq-deathbed": (k) => <>{B(k, "night", { stars: 200, seed: 942 })}<k.Ground color="#1a120c" y={820} />{P(k, 800, { pose: "kneel", s: 0.85 })}{Glow(k, 800, 640, 200)}{People(k, 800, 12, { s: 0.4, gap: 120, y: 860, fill: "#2a2422", pose: "kneel" })}{T(k, "\"What will you worship after me?\"", { y: 170, size: 32 })}</>,
  "yq-answer": (k) => <>{B(k, "gold", { stars: 160, seed: 943, rays: 0.16 })}<k.Ground color="#1a120c" y={820} />{People(k, 800, 12, { s: 0.45, gap: 115, y: 850, fill: "url(#st-figure)" })}{AR(k, "إِلَٰهًا وَاحِدًا", { y: 280, size: 120 })}</>,
  "yq-advice": (k) => <>{B(k, "night", { stars: 260, seed: 944, rays: 0.12 })}<k.Ground color="#1a120c" y={820} />{P(k, 800, { pose: "kneel", s: 0.85 })}{AR(k, "إِنَّ اللَّهَ اصْطَفَىٰ لَكُمُ الدِّينَ", { y: 230, size: 80 })}</>,
  "yq-buried": (k) => <>{B(k, "night", { stars: 260, seed: 945, moon: [1300, 160] })}{Green(k)}{[600, 800, 1000].map((x) => <path key={x} d={`M${k.X(x) - 60} 800 C${k.X(x) - 60} 740 ${k.X(x) + 60} 740 ${k.X(x) + 60} 800 Z`} fill="#4a4a3a" />)}{Glow(k, 800, 720, 220)}{T(k, "Ibrahim · Ishaq · Ya'qub", { y: 200, size: 30 })}</>,
  "yq-chosen": (k) => <>{B(k, "night", { stars: 300, seed: 946, rays: 0.14 })}{Green(k)}{[550, 800, 1050].map((x, i) => <g key={x}>{P(k, x, { s: 0.8 })}{Glow(k, x, 560, 140)}</g>)}{AR(k, "الْمُصْطَفَيْنَ الْأَخْيَارِ", { y: 200, size: 80 })}</>,
  "yq-endpatience": (k) => <>{B(k, "night", { stars: 300, seed: 947, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{AR(k, "فَصَبْرٌ جَمِيلٌ", { y: 260, size: 130 })}</>,
  "yq-endhope": (k) => <>{B(k, "dawn", { stars: 120, seed: 948, rays: 0.18 })}{Green(k)}<k.Rays y={-80} n={13} o={0.2} /><Shirt k={k} x={800} y={420} s={0.9} glow /></>,
  "yq-endtribes": (k) => <>{B(k, "night", { stars: 300, seed: 949 })}<Dunes k={k} tint={1} />{People(k, 800, 12, { s: 0.4, gap: 115, y: 850, fill: "url(#st-figure)" })}<Well k={k} x={800} y={700} s={0.6} /></>,
  nextyusuf: (k) => <><Well k={k} x={800} inside />{P(k, 800, { s: 0.6, y: 860, pose: "kneel" })}{Glow(k, 800, 120, 200)}</>,
};

export { E, Green, Tent, Well, Shirt, Dream, Gates, Throne, Sacks, Tears, Egypt, Nile, Sheep };
