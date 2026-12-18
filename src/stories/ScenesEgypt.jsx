// Animated scenes for Yusuf and Ayyub. Same rules as the other scene files:
// people only as faceless silhouettes, angels only as light, and the Prophet
// Muhammad ﷺ is never drawn. The shared pieces arrive as `k`.
import { Label, Crowd, House, Clouds, SunMoon, Rings, Animals, Lamp, Book } from "./ScenesMore.jsx";
import { B, Dunes, P, Dark, People, T, AR, Angel, Glow, Hill, Palms, Wind, Camel, City, Birds, Spring, Door, Crown, Scroll } from "./ScenesProphets.jsx";
import { E, Green, Tent, Well, Shirt, Dream, Gates, Throne, Sacks, Tears, Egypt, Nile, Sheep } from "./ScenesFamily.jsx";

/* ---------------- Building blocks ---------------- */
const BRO = "#2a1a14";

// A palace hall: a row of tall painted columns, a floor and hanging lamps.
function Hall({ k, lit = true, n = 6 }) {
  return (
    <g>
      <rect x="0" y="120" width="1600" height="680" fill={lit ? "#3a2a14" : "#1c140a"} />
      <rect x="0" y="790" width="1600" height="110" fill="#5a4220" />
      <path d="M0 800 L1600 800" stroke="#c9a46a" strokeWidth="4" opacity=".5" />
      {Array.from({ length: n }, (_, i) => {
        const x = k.X(150 + (1300 / (n - 1)) * i);
        return (
          <g key={i}>
            <rect x={x - 38} y="140" width="76" height="660" fill="#8a6a3a" />
            <rect x={x - 38} y="140" width="22" height="660" fill="#a8844a" opacity=".7" />
            <path d={`M${x - 60} 140 L${x + 60} 140 L${x + 44} 180 L${x - 44} 180 Z`} fill="#c9a46a" />
            <path d={`M${x - 38} 260 L${x + 38} 260 M${x - 38} 600 L${x + 38} 600`} stroke="#4fa3a1" strokeWidth="8" opacity=".6" />
          </g>
        );
      })}
      {lit && [400, 800, 1200].map((x, i) => <Lamp key={x} k={k} x={x} y={260} s={0.8} d={i * 0.3} />)}
    </g>
  );
}

// Prison bars across the scene, with a small high window of light.
function Bars({ k, light = true }) {
  return (
    <g>
      <rect width="1600" height="900" fill="#0c0d10" />
      {light && <><rect x={k.X(1150)} y="140" width="160" height="110" fill="#ffe7b0" opacity=".8" /><path d={`M${k.X(1150)} 250 L${k.X(1310)} 250 L${k.X(1000)} 820 L${k.X(560)} 820 Z`} fill="#ffe7b0" opacity=".1" className="st-pulse" /></>}
      <rect x="0" y="800" width="1600" height="100" fill="#1a1a1e" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={100 + i * 180} y="0" width="16" height="900" fill="#2c2c34" />)}
      <rect x="0" y="80" width="1600" height="18" fill="#2c2c34" />
    </g>
  );
}

// Cows, fat or thin, walking in a line.
function Cows({ k, n = 7, y = 800, thin = false, from = 1500, to = 900 }) {
  return <Animals k={k} items={Array.from({ length: n }, () => (thin ? "🐂" : "🐄"))} y={y} fromX={from} toX={to} />;
}

// Ears of grain: green and full, or dry and bent.
function Ears({ k, x = 800, n = 7, y = 800, dry = false, gap = 60, d = 0 }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const cx = k.X(x + (i - (n - 1) / 2) * gap);
        const c = dry ? "#8a6a3a" : "#7fbf5a", g = dry ? "#a8844a" : "#e6c24a";
        return (
          <g key={i} className={dry ? "" : "st-sway"} style={{ animationDelay: `${d + i * 0.2}s`, transformOrigin: `${cx}px ${y}px` }}>
            <path d={`M${cx} ${y} C${cx + (dry ? 30 : 4)} ${y - 120} ${cx + (dry ? 50 : 0)} ${y - 160} ${cx + (dry ? 60 : 0)} ${y - 170}`} stroke={c} strokeWidth="6" fill="none" />
            {Array.from({ length: 5 }, (_, j) => <ellipse key={j} cx={cx + (dry ? 30 + j * 6 : 0) + (j % 2 ? 9 : -9)} cy={y - 150 - j * 16 + (dry ? 30 : 0)} rx="8" ry="14" fill={g} opacity={dry ? 0.6 : 1} />)}
          </g>
        );
      })}
    </g>
  );
}

// A big mud-brick storehouse.
function Store({ k, x = 800, y = 800, s = 1, full = true }) {
  x = k.X(x); s = k.S(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-180 0 L-180 -200 C-180 -300 180 -300 180 -200 L180 0 Z" fill="#b08a5a" />
      <path d="M-180 -200 C-180 -300 0 -300 0 -260 L0 0 L-180 0 Z" fill="#c9a06a" opacity=".5" />
      <path d="M-40 0 L-40 -90 C-40 -120 40 -120 40 -90 L40 0 Z" fill={full ? "#e6c24a" : "#1a120c"} />
      {full && <circle cx="0" cy="-60" r="60" fill="url(#st-glow)" className="st-pulse" />}
    </g>
  );
}

// A rope from the top of the scene, lifting a bucket (the caravan at the well).
function Bucket({ k, x = 800, top = 0, y = 520 }) {
  x = k.X(x);
  return (
    <g className="st-lift">
      <path d={`M${x} ${top} L${x} ${y - 40}`} stroke="#c9a46a" strokeWidth="4" />
      <path d={`M${x - 40} ${y - 40} L${x + 40} ${y - 40} L${x + 30} ${y + 20} L${x - 30} ${y + 20} Z`} fill="#6b4a2e" />
    </g>
  );
}

// Golden things falling from the sky (gold rain, golden locusts).
function GoldFall({ k, n = 40, seed = 7, emoji = null, x0 = 0, x1 = 1600 }) {
  const r = k.rng(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = k.X(x0 + r() * (x1 - x0)), y = -40 - r() * 300, d = r() * 4, dur = 3 + r() * 3;
        return emoji
          ? <text key={i} x={x} y={y} fontSize={k.narrow ? 24 : 34} className="st-goldfall" style={{ animationDelay: `${d}s`, animationDuration: `${dur}s` }}>{emoji}</text>
          : <circle key={i} cx={x} cy={y} r={3 + r() * 5} fill="#ffd27a" className="st-goldfall" style={{ animationDelay: `${d}s`, animationDuration: `${dur}s`, filter: "drop-shadow(0 0 6px #ffd27a)" }} />;
      })}
    </g>
  );
}

// A threshing floor heaped with grain (or gold).
const Heap = (k, x, c = "#e6c24a", w = 260, y = 820) => <path d={`M${k.X(x) - w / 2} ${y} C${k.X(x) - w / 3} ${y - 110} ${k.X(x) + w / 3} ${y - 110} ${k.X(x) + w / 2} ${y} Z`} fill={c} className="st-grow" style={{ transformOrigin: `${k.X(x)}px ${y}px` }} />;
// A simple bed (for the long illness).
const Bed = (k, x = 800, y = 800) => <><rect x={k.X(x) - 220} y={y - 60} width="440" height="50" rx="10" fill="#5a4a3a" /><rect x={k.X(x) - 230} y={y - 110} width="40" height="100" fill="#4a3a2a" /><path d={`M${k.X(x) - 180} ${y - 60} C${k.X(x) - 120} ${y - 110} ${k.X(x) + 100} ${y - 100} ${k.X(x) + 200} ${y - 60} Z`} fill="#8a8070" /></>;
const Coins = (k, x, y, n = 5) => Array.from({ length: n }, (_, i) => <circle key={i} cx={k.X(x) + (i - n / 2) * 26} cy={y - (i % 2) * 12} r="14" fill="#d9d9d9" stroke="#9a9a9a" strokeWidth="3" className="st-appear" style={{ animationDelay: `${0.4 + i * 0.2}s` }} />);
// A bundle of thin stalks (38:44).
const Bundle = (k, x = 800, y = 560) => <g className="st-sway" style={{ transformOrigin: `${k.X(x)}px ${y + 120}px` }}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${k.X(x)} ${y + 140} L${k.X(x) + (i - 7) * 9} ${y - 120 + (i % 3) * 14}`} stroke="#c9b06a" strokeWidth="4" />)}<rect x={k.X(x) - 22} y={y + 40} width="44" height="16" fill="#6b4a2e" /></g>;
const Knife = (k, x, y, d = 0) => <g className="st-appear" style={{ animationDelay: `${d}s` }}><rect x={k.X(x) - 3} y={y - 40} width="6" height="40" fill="#d9d9d9" /><rect x={k.X(x) - 5} y={y} width="10" height="18" fill="#6b4a2e" /></g>;
const Table = (k, x = 800, y = 800, w = 900) => <><rect x={k.X(x) - w / 2} y={y - 120} width={w} height="24" rx="8" fill="#6b4a1a" /><rect x={k.X(x) - w / 2 + 30} y={y - 96} width="20" height="96" fill="#4a3212" /><rect x={k.X(x) + w / 2 - 50} y={y - 96} width="20" height="96" fill="#4a3212" /></>;
const Shine = (k, x, y, r = 160) => <><circle cx={k.X(x)} cy={y} r={r} fill="url(#st-glow)" className="st-pulse" /><Rings x={k.X(x)} y={y} c="#fff4d6" n={2} /></>;
const Jeer = (k, x, text) => T(k, text, { x, y: 230, fill: "#ff9a7a", size: 30 });

/* ---------------- Yusuf ---------------- */
export const EGYPT_SCENES = {
  "ys-book": (k) => <>{B(k, "gold", { stars: 160, seed: 1001, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><Book k={k} x={800} y={560} />{AR(k, "أَحْسَنَ الْقَصَصِ", { y: 230, size: 110 })}</>,
  "ys-noble": (k) => <>{B(k, "night", { stars: 300, seed: 1002 })}<k.Ground color="#0c1712" y={820} />{["Ibrahim", "Ishaq", "Ya'qub", "Yusuf"].map((n, i) => <g key={n}>{P(k, k.narrow ? 800 : 350 + i * 300, { s: 0.55 + i * 0.08 })}{T(k, n, { x: k.narrow ? 800 : 350 + i * 300, y: k.narrow ? 200 + i * 70 : 360, d: i * 0.7, size: 32 })}</g>)}{T(k, "the noble, son of the noble", { y: 150, d: 3 })}</>,
  "ys-boy": (k) => <>{B(k, "day", { sun: [1300, 200] })}{Green(k)}<Tent k={k} x={350} /><Tent k={k} x={650} s={0.8} />{P(k, 950, { s: 0.55, cls: "st-hop" })}{Sheep(k, 5, 830, 1600, 1200)}</>,
  "ys-dream": (k) => <>{B(k, "night", { stars: 140, seed: 1003 })}<k.Ground color="#0c0a08" y={820} /><Dream k={k} bow /><Tent k={k} x={800} y={820} s={0.7} lit={false} /></>,
  "ys-secret": (k) => <>{B(k, "dawn", { stars: 80, seed: 1004, rays: 0.1 })}{Green(k)}<Tent k={k} x={1250} />{P(k, 650)}{P(k, 850, { s: 0.55 })}{People(k, 1450, 3, { s: 0.45, gap: 50, fill: BRO })}{T(k, "\"keep it secret\"", { y: 180 })}</>,
  "ys-chosen": (k) => <>{B(k, "gold", { stars: 180, seed: 1005, rays: 0.16 })}{Green(k)}{P(k, 800, { s: 0.6 })}{Shine(k, 800, 560, 240)}{AR(k, "يَجْتَبِيكَ رَبُّكَ", { y: 230, size: 100 })}</>,
  "ys-signs": (k) => <>{B(k, "night", { stars: 320, seed: 1006, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 12, { s: 0.42, gap: 110, y: 840, fill: "url(#st-figure)" })}{AR(k, "آيَاتٌ لِّلسَّائِلِينَ", { y: 260, size: 100 })}</>,

  "ys-jealous": (k) => <>{B(k, "dusk", { stars: 40, seed: 1011 })}{Green(k)}{P(k, 350, { s: 0.85 })}{P(k, 520, { s: 0.55 })}{People(k, 1100, 10, { s: 0.6, gap: 60, fill: BRO })}{Jeer(k, 1100, "\"he loves Yusuf more\"")}</>,
  "ys-plot": (k) => <>{B(k, "night", { stars: 80, seed: 1012, moon: [1300, 160] })}<k.Ground color="#14110e" y={820} />{People(k, 800, 10, { s: 0.6, gap: 70, fill: BRO, pose: "kneel" })}<circle cx={k.X(800)} cy="820" r="120" fill="#ff7a2a" opacity=".25" className="st-flicker" />{T(k, "kill him… no, the well", { y: 200, fill: "#ff9a7a" })}</>,
  "ys-take": (k) => <>{B(k, "day", { sun: [1300, 200] })}<Dunes k={k} />{People(k, 900, 10, { s: 0.55, gap: 60, fill: BRO, cls: "st-walk" })}{P(k, 1300, { s: 0.5, cls: "st-walk" })}<Tent k={k} x={250} s={0.6} /></>,
  "ys-throw": (k) => <>{B(k, "dusk", { stars: 40, seed: 1013 })}<Dunes k={k} tint={1} /><Well k={k} x={800} y={820} />{People(k, 800, 6, { s: 0.55, gap: 70, fill: BRO })}<g className="st-fall-down">{P(k, 800, { s: 0.35, y: 640 })}</g></>,
  "ys-inspire": (k) => <><Well k={k} x={800} inside />{P(k, 800, { s: 0.6, y: 860, pose: "kneel" })}<path d={`M${k.X(800)} 120 L${k.X(800)} 700`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{Shine(k, 800, 640, 200)}{T(k, "you will tell them one day", { y: 300, size: 30 })}</>,
  "ys-wolf": (k) => <>{B(k, "night", { stars: 160, seed: 1014, moon: [1300, 160] })}{Green(k)}<Tent k={k} x={400} />{P(k, 600)}{People(k, 1100, 10, { s: 0.55, gap: 55, fill: "#1a1412" })}<Shirt k={k} x={850} y={520} s={0.6} blood />{E(k, "🐺", 1400, 300, { size: 60, op: 0.35 })}</>,

  "ys-caravan": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><Well k={k} x={450} y={800} s={0.8} /><Camel k={k} x={900} s={0.6} cls="st-walk" /><Camel k={k} x={1150} s={0.55} cls="st-walk" /><Camel k={k} x={1380} s={0.5} cls="st-walk" />{People(k, 1000, 3, { s: 0.45, gap: 120, fill: "#3a2418" })}</>,
  "ys-bucket": (k) => <><Well k={k} x={800} inside /><g className="st-lift">{P(k, 800, { s: 0.5, y: 700 })}</g><path d={`M${k.X(800)} 0 L${k.X(800)} 560`} stroke="#c9a46a" strokeWidth="5" />{Shine(k, 800, 120, 200)}{T(k, "\"Good news! A boy!\"", { y: 220 })}</>,
  "ys-sold": (k) => <>{B(k, "dusk", { stars: 40, seed: 1021 })}<Dunes k={k} />{P(k, 650, { s: 0.55 })}{People(k, 1050, 3, { s: 0.6, gap: 120, fill: "#3a2418" })}{Coins(k, 850, 560, 5)}{T(k, "a few silver coins", { y: 200 })}</>,
  "ys-egypt": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={790} />{Egypt(k)}<City k={k} x={500} w={800} n={8} />{Nile(k, 850)}{Palms(k, [200, 900])}<Camel k={k} x={700} s={0.45} cls="st-walk" /></>,
  "ys-aziz": (k) => <><Hall k={k} />{P(k, 500, { s: 0.95 })}{P(k, 700, { s: 0.85 })}{P(k, 1050, { s: 0.6 })}{Glow(k, 1050, 640, 150)}{T(k, "make his stay a good one", { y: 110, size: 30 })}</>,
  "ys-established": (k) => <>{B(k, "gold", { stars: 120, seed: 1022, rays: 0.14 })}<k.Ground color="#4a3712" y={800} />{Egypt(k)}{AR(k, "وَاللَّهُ غَالِبٌ عَلَىٰ أَمْرِهِ", { y: 260, size: 90 })}{P(k, 500, { s: 0.6 })}</>,
  "ys-wisdom": (k) => <><Hall k={k} />{P(k, 800, { s: 0.95 })}{Shine(k, 800, 560, 220)}{AR(k, "حُكْمًا وَعِلْمًا", { y: 110, size: 80 })}</>,

  "ys-palace": (k) => <><Hall k={k} />{P(k, 800, { s: 1 })}{Shine(k, 800, 540, 260)}<k.Rays y={-80} n={11} o={0.12} /></>,
  "ys-doors": (k) => <><Hall k={k} lit={false} />{[300, 800, 1300].map((x) => <g key={x}><Door k={k} x={x} s={0.9} open={false} /></g>)}{P(k, 800, { s: 0.7, y: 840 })}{T(k, "the doors were locked", { y: 110, fill: "#ff9a7a" })}</>,
  "ys-refuge": (k) => <><Hall k={k} lit={false} />{P(k, 800, { s: 0.95 })}{Shine(k, 800, 520, 240)}{AR(k, "مَعَاذَ اللَّهِ", { y: 230, size: 140 })}</>,
  "ys-proof": (k) => <><Hall k={k} lit={false} /><k.Rays y={-80} n={13} o={0.2} />{P(k, 800)}{Angel(k, 800, 260, 50)}{AR(k, "عِبَادِنَا الْمُخْلَصِينَ", { y: 140, size: 70 })}</>,
  "ys-run": (k) => <><Hall k={k} lit={false} /><Door k={k} x={1350} s={1} open /><k.Walk go={[[0.4, k.narrow ? 90 : 240]]} speed={190} run fade={false}>{P(k, 1050)}</k.Walk><k.Fall dy={210} delay={0.9}><Shirt k={k} x={1000} y={580} s={0.3} cls="" /></k.Fall></>,
  "ys-master": (k) => <><Hall k={k} lit={false} /><Door k={k} x={1300} s={1} open />{P(k, 1300, { s: 0.95 })}{P(k, 950, { s: 0.85 })}{Dark(k, 600, { s: 0.85 })}<rect width="1600" height="900" fill="#fff4d6" className="st-flash" /></>,
  "ys-witness": (k) => <><Hall k={k} />{P(k, 450)}{People(k, 1100, 3, { s: 0.7, gap: 150, fill: "#3a2a1e" })}<Shirt k={k} x={800} y={420} s={0.9} />{T(k, "front… or back?", { y: 110 })}</>,
  "ys-torn": (k) => <><Hall k={k} /><Shirt k={k} x={800} y={420} s={1.3} /><path d={`M${k.X(800) - 40} 370 L${k.X(800) - 10} 430 L${k.X(800) - 30} 480 L${k.X(800)} 540`} stroke="#3a2a14" strokeWidth="8" fill="none" strokeDasharray="300" className="st-draw" /><Label k={k} x={800} y={700} size={34} fill="#fff4d6" d={1.6}>torn from the back</Label></>,
  "ys-shade": (k) => <>{B(k, "gold", { stars: 160, seed: 1031, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><path d={`M${k.X(300)} 260 C${k.X(600)} 160 ${k.X(1000)} 160 ${k.X(1300)} 260`} stroke="#f3d58e" strokeWidth="6" fill="none" strokeDasharray="1600" className="st-draw" />{P(k, 800, { s: 0.85 })}{T(k, "\"I fear Allah\"", { y: 380, d: 1.6 })}</>,

  "ys-gossip": (k) => <>{B(k, "dusk", { stars: 40, seed: 1041 })}<City k={k} x={800} w={1500} n={12} />{People(k, 500, 4, { s: 0.55, gap: 70, fill: "#3a2a2a" })}{People(k, 1150, 4, { s: 0.55, gap: 70, fill: "#3a2a2a" })}<text x={k.X(800)} y={260} fontSize="40" textAnchor="middle" fill="#ff9a7a" className="st-whisper-text">psst… psst…</text></>,
  "ys-banquet": (k) => <><Hall k={k} />{Table(k, 800, 820, 1100)}{People(k, 800, 8, { s: 0.5, gap: 130, y: 700, fill: "#3a2a2a" })}{[400, 600, 800, 1000, 1200].map((x, i) => <g key={x}>{Knife(k, x, 690, i * 0.25)}{E(k, "🍋", x + 40, 700, { size: 30, d: i * 0.25 })}</g>)}</>,
  "ys-knives": (k) => <><Hall k={k} />{Table(k, 800, 820, 1100)}{People(k, 800, 8, { s: 0.5, gap: 130, y: 700, fill: "#3a2a2a", cls: "st-tremble" })}{P(k, 800, { s: 0.95, y: 560 })}{Shine(k, 800, 380, 260)}{T(k, "\"this is no human being!\"", { y: 110 })}</>,
  "ys-threat": (k) => <><Hall k={k} lit={false} />{Dark(k, 550, { s: 0.9 })}{People(k, 1150, 5, { s: 0.5, gap: 70, fill: "#3a2a2a" })}{T(k, "\"…or prison\"", { y: 140, fill: "#ff9a7a", size: 40 })}</>,
  "ys-prison-dua": (k) => <>{B(k, "night", { stars: 320, seed: 1042, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 300, 220)}{AR(k, "رَبِّ السِّجْنُ أَحَبُّ إِلَيَّ", { y: 220, size: 90 })}</>,
  "ys-answered": (k) => <>{B(k, "night", { stars: 300, seed: 1043, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}<Rings x={k.X(800)} y={600} />{AR(k, "السَّمِيعُ الْعَلِيمُ", { y: 230, size: 110 })}</>,
  "ys-jailed": (k) => <><Bars k={k} />{P(k, 800, { s: 0.85, pose: "kneel" })}{T(k, "innocent", { y: 200, fill: "#fff4d6" })}</>,

  "ys-cell": (k) => <><Bars k={k} />{P(k, 800, { s: 0.85 })}{P(k, 450, { s: 0.75, pose: "kneel" })}{P(k, 1150, { s: 0.75, pose: "kneel" })}{E(k, "🍇", 450, 420, { size: 60, d: 0.6 })}{E(k, "🍞", 1150, 420, { size: 60, d: 1 })}<Birds k={k} n={3} x={1150} y={360} circle /></>,
  "ys-gooddoer": (k) => <><Bars k={k} />{P(k, 800, { s: 0.85 })}{Shine(k, 800, 560, 200)}{P(k, 450, { s: 0.75 })}{P(k, 1150, { s: 0.75 })}{AR(k, "مِنَ الْمُحْسِنِينَ", { y: 200, size: 80 })}</>,
  "ys-first": (k) => <><Bars k={k} />{P(k, 800, { s: 0.9 })}{["Ibrahim", "Ishaq", "Ya'qub"].map((n, i) => <g key={n}>{T(k, n, { x: k.narrow ? 800 : 450 + i * 350, y: k.narrow ? 170 + i * 60 : 200, d: 0.6 + i * 0.6, size: 32 })}</g>)}</>,
  "ys-lords": (k) => <><Bars k={k} />{P(k, 800, { s: 0.9 })}{["?", "?", "?"].map((q, i) => <g key={i}>{T(k, q, { x: 350 + i * 120, y: 380, size: 60, fill: "#8a7a6a", d: i * 0.3 })}</g>)}{AR(k, "اللَّهُ الْوَاحِدُ الْقَهَّارُ", { y: 220, size: 80 })}</>,
  "ys-names": (k) => <>{B(k, "night", { stars: 260, seed: 1051 })}<k.Ground color="#0c1712" y={820} />{["names", "names", "names"].map((n, i) => <g key={i} className="st-fade" style={{ animationDelay: `${1 + i * 0.4}s` }}>{T(k, n, { x: 400 + i * 400, y: 520, size: 34, fill: "#8a7a6a", d: 0 })}</g>)}{AR(k, "إِنِ الْحُكْمُ إِلَّا لِلَّهِ", { y: 260, size: 100 })}</>,
  "ys-meanings": (k) => <><Bars k={k} light={false} />{P(k, 800, { s: 0.85 })}{P(k, 400, { s: 0.75, cls: "st-walk", from: -300 })}{E(k, "🍷", 400, 420, { size: 50 })}{P(k, 1200, { s: 0.75, pose: "kneel" })}<Birds k={k} n={4} x={1200} y={380} circle /></>,
  "ys-remember": (k) => <><Bars k={k} />{P(k, 700, { s: 0.85, pose: "kneel" })}{Array.from({ length: 6 }, (_, i) => <text key={i} x={k.X(300 + i * 200)} y={300} fontSize={k.narrow ? 24 : 36} textAnchor="middle" className="st-cycle" style={{ animationDelay: `${i * 0.5}s` }}>{i % 2 ? "🌙" : "☀️"}</text>)}{T(k, "forgotten… for years", { y: 200 })}</>,

  "ys-kingdream": (k) => <>{B(k, "night", { stars: 160, seed: 1061 })}<k.Ground color="#2a3a1a" y={820} /><Cows k={k} n={4} y={560} from={1600} to={1000} /><Cows k={k} n={4} y={720} thin from={0} to={500} /><Ears k={k} x={1250} n={4} y={840} /><Ears k={k} x={350} n={4} y={840} dry /><Crown k={k} x={800} y={200} /></>,
  "ys-court": (k) => <><Hall k={k} /><Throne k={k} x={800} s={0.7} />{P(k, 800, { s: 0.75, y: 590 })}<Crown k={k} x={800} y={k.narrow ? 330 : 300} />{People(k, 800, 8, { s: 0.45, gap: 150, y: 860, fill: "#3a2a1e" })}{T(k, "\"a jumble of dreams\"", { y: 110, fill: "#ff9a7a" })}</>,
  "ys-recall": (k) => <><Hall k={k} />{People(k, 600, 6, { s: 0.5, gap: 90, fill: "#3a2a1e" })}<g className="st-hop">{P(k, 1150, { s: 0.75 })}</g>{T(k, "!", { x: 1150, y: 360, size: 90 })}</>,
  "ys-truthful": (k) => <><Bars k={k} />{P(k, 650, { s: 0.9 })}{Shine(k, 650, 560, 180)}{P(k, 1050, { s: 0.75, pose: "bow" })}{AR(k, "أَيُّهَا الصِّدِّيقُ", { y: 200, size: 90 })}</>,
  "ys-plan": (k) => <>{B(k, "day", { sun: [1300, 180] })}<k.Ground color="#5a7a3a" y={800} /><Ears k={k} x={500} n={9} y={830} /><Store k={k} x={1150} y={810} s={0.9} />{Sacks(k, 1150, 4, 860)}{T(k, "leave it in its ears", { y: 170 })}</>,
  "ys-lean": (k) => <>{B(k, "desert", { sun: [800, 220, 110] })}<Dunes k={k} /><Ears k={k} x={500} n={7} y={830} dry /><Store k={k} x={1150} y={810} s={0.9} />{T(k, "then a year of rain", { y: 170, d: 2.2 })}</>,
  "ys-nogrudge": (k) => <><Bars k={k} />{P(k, 800, { s: 0.95 })}{Shine(k, 800, 560, 260)}{T(k, "no blame · no conditions · just help", { y: 200, size: 30 })}</>,

  "ys-summon": (k) => <><Bars k={k} />{P(k, 550, { s: 0.9 })}{P(k, 1100, { s: 0.75, cls: "st-walk" })}{T(k, "\"ask about the women first\"", { y: 200 })}</>,
  "ys-patient": (k) => <>{B(k, "night", { stars: 300, seed: 1071, rays: 0.12 })}<k.Ground color="#0c1712" y={820} /><Scroll k={k} x={800} y={460} text="patience with dignity" /></>,
  "ys-inquiry": (k) => <><Hall k={k} /><Throne k={k} x={400} s={0.6} /><Crown k={k} x={400} y={k.narrow ? 420 : 400} />{People(k, 1050, 6, { s: 0.55, gap: 80, fill: "#3a2a2a" })}{T(k, "\"we know nothing bad of him\"", { y: 110 })}</>,
  "ys-confess": (k) => <><Hall k={k} />{Dark(k, 800, { s: 0.85, pose: "bow" })}{AR(k, "الْآنَ حَصْحَصَ الْحَقُّ", { y: 230, size: 100 })}<rect width="1600" height="900" fill="#fff4d6" className="st-flash" /></>,
  "ys-king": (k) => <><Hall k={k} /><Throne k={k} x={500} s={0.75} /><Crown k={k} x={500} y={k.narrow ? 380 : 340} />{P(k, 500, { s: 0.75, y: 580 })}{P(k, 1050)}{Shine(k, 1050, 540, 220)}</>,
  "ys-stores": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{[350, 800, 1250].map((x, i) => <g key={x}><Store k={k} x={x} y={810} s={0.75} /></g>)}{P(k, 800, { s: 0.8, y: 860 })}{AR(k, "حَفِيظٌ عَلِيمٌ", { y: 190, size: 90 })}</>,
  "ys-settled": (k) => <>{B(k, "gold", { stars: 100, seed: 1072, rays: 0.16 })}<k.Ground color="#4a3712" y={800} />{Egypt(k)}{Nile(k, 860)}{P(k, 600)}{Shine(k, 600, 540, 220)}{AR(k, "وَلَا نُضِيعُ أَجْرَ الْمُحْسِنِينَ", { y: 200, size: 70 })}</>,

  "ys-famine": (k) => <>{B(k, "desert", { sun: [800, 220, 110] })}<Dunes k={k} />{[300, 600, 1000, 1300].map((x) => <path key={x} d={`M${k.X(x) - 60} 820 l30 -30 l20 20 l30 -40 l40 30`} stroke="#2a140a" strokeWidth="4" fill="none" />)}<Animals k={k} items={["🐪", "🐪", "🐪", "🐪"]} y={760} fromX={0} toX={700} />{People(k, 1150, 5, { s: 0.45, gap: 70, fill: "#3a2418", cls: "st-walk" })}</>,
  "ys-recognise": (k) => <><Hall k={k} /><Throne k={k} x={450} s={0.7} />{P(k, 450, { s: 0.8, y: 580 })}{Shine(k, 450, 420, 160)}{People(k, 1100, 10, { s: 0.5, gap: 55, fill: BRO, pose: "bow" })}{T(k, "he knew them · they didn't know him", { y: 110, size: 28 })}</>,
  "ys-bring": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} /><Store k={k} x={350} y={810} s={0.7} />{Sacks(k, 900, 10, 840)}{People(k, 1100, 10, { s: 0.5, gap: 55, fill: BRO })}{T(k, "\"bring your youngest brother\"", { y: 180 })}</>,
  "ys-binyamin": (k) => <><Hall k={k} />{P(k, 700, { cls: "st-meet-l" })}{P(k, 900, { s: 0.75, cls: "st-meet-r" })}{Shine(k, 800, 560, 240)}{T(k, "\"I am your brother\"", { y: 110 })}</>,
  "ys-cup": (k) => <>{B(k, "dawn", { stars: 60, seed: 1081 })}<Dunes k={k} /><Camel k={k} x={500} s={0.55} /><Camel k={k} x={800} s={0.5} />{People(k, 1150, 4, { s: 0.5, gap: 80, fill: BRO })}{E(k, "🏆", 1400, 400, { size: 70, cls: "st-burst" })}{T(k, "\"the king's cup is missing!\"", { y: 180, fill: "#ff9a7a" })}</>,
  "ys-search": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{Sacks(k, 800, 8, 830)}{E(k, "🏆", 1060, 720, { size: 60, d: 2, cls: "st-burst" })}{People(k, 800, 10, { s: 0.45, gap: 120, y: 700, fill: BRO })}</>,
  "ys-above": (k) => <>{B(k, "night", { stars: 320, seed: 1082, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{[0, 1, 2, 3].map((i) => <g key={i}>{Glow(k, 800, 700 - i * 150, 60 + i * 30)}</g>)}{AR(k, "وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ", { y: 180, size: 80 })}</>,
  "ys-eldest": (k) => <>{B(k, "dusk", { stars: 60, seed: 1083 })}<k.Ground color="#a8743f" y={800} />{Egypt(k)}{P(k, 500, { s: 0.75, pose: "kneel" })}{People(k, 1000, 8, { s: 0.45, gap: 60, fill: BRO, cls: "st-walk" })}</>,

  "ys-plea": (k) => <><Hall k={k} /><Throne k={k} x={450} s={0.7} />{P(k, 450, { s: 0.8, y: 580 })}{People(k, 1100, 9, { s: 0.5, gap: 60, fill: BRO, pose: "bow" })}{T(k, "\"hardship has hit us\"", { y: 110 })}</>,
  "ys-reveal": (k) => <><Hall k={k} /><k.Rays y={-80} n={15} o={0.2} />{P(k, 500, { s: 1 })}{Shine(k, 500, 520, 300)}{People(k, 1100, 9, { s: 0.5, gap: 60, fill: BRO, cls: "st-tremble" })}{AR(k, "أَنَا يُوسُفُ", { y: 220, size: 140 })}</>,
  "ys-reward": (k) => <>{B(k, "gold", { stars: 160, seed: 1091, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{P(k, 650)}{P(k, 900, { s: 0.8 })}{AR(k, "مَن يَتَّقِ وَيَصْبِرْ", { y: 230, size: 100 })}</>,
  "ys-forgive": (k) => <><Hall k={k} />{P(k, 500)}{Glow(k, 500, 560, 220)}{People(k, 1050, 10, { s: 0.5, gap: 60, fill: BRO, pose: "kneel" })}{AR(k, "لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ", { y: 200, size: 90 })}</>,
  "ys-shirt": (k) => <>{B(k, "dawn", { stars: 60, seed: 1092, rays: 0.12 })}<Dunes k={k} /><Shirt k={k} x={600} y={420} s={1.1} glow /><Camel k={k} x={1150} s={0.5} cls="st-walk" /><Wind k={k} n={14} seed={92} color="#fff4d6" o={0.3} /></>,
  "ys-reunion": (k) => <>{B(k, "gold", { sun: [1350, 160] })}<k.Ground color="#4a3712" y={800} />{Egypt(k)}{Nile(k, 860)}{P(k, 650, { cls: "st-meet-l" })}{P(k, 870, { s: 0.92, cls: "st-meet-r" })}{Shine(k, 760, 560, 260)}{People(k, 1300, 6, { s: 0.4, gap: 60, fill: "url(#st-figure)" })}</>,
  "ys-fulfilled": (k) => <>{B(k, "night", { stars: 140, seed: 1093 })}<k.Ground color="#1a1406" y={820} /><Dream k={k} bow />{People(k, 800, 13, { s: 0.36, gap: 100, y: 850, fill: "url(#st-figure)" })}{T(k, "the dream comes true", { y: 560, d: 2 })}</>,
  "ys-dua": (k) => <>{B(k, "night", { stars: 340, seed: 1094, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 300, 240)}{AR(k, "تَوَفَّنِي مُسْلِمًا", { y: 220, size: 110 })}</>,
  "ys-endwell": (k) => <>{B(k, "night", { stars: 260, seed: 1095 })}<k.Ground color="#0c1712" y={820} /><path d={`M${k.X(200)} 800 C${k.X(500)} 760 ${k.X(800)} 600 ${k.X(1400)} 260`} stroke="#f3d58e" strokeWidth="6" fill="none" strokeDasharray="1600" className="st-draw" />{[["well", 250, 780], ["prison", 650, 680], ["palace", 1050, 470], ["family", 1400, 260]].map(([n, x, y], i) => <g key={n}>{Glow(k, x, y, 60)}{T(k, n, { x, y: y - 40, size: 26, d: 0.6 + i * 0.6 })}</g>)}</>,
  "ys-endpatience": (k) => <>{B(k, "gold", { stars: 180, seed: 1096, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{AR(k, "إِنَّهُ مَن يَتَّقِ وَيَصْبِرْ", { y: 260, size: 110 })}{P(k, 800, { s: 0.7 })}</>,
  "ys-endlesson": (k) => <>{B(k, "night", { stars: 320, seed: 1097, rays: 0.12 })}<k.Ground color="#0c1712" y={820} /><Book k={k} x={800} y={560} />{AR(k, "عِبْرَةٌ لِّأُولِي الْأَلْبَابِ", { y: 220, size: 90 })}</>,
  nextayyub: (k) => <>{B(k, "night", { stars: 220, seed: 1098, moon: [1300, 160] })}{Green(k)}{Bed(k, 800, 800)}{P(k, 520, { s: 0.85 })}{Glow(k, 800, 680, 200)}</>,

  /* ---------------- Ayyub ---------------- */
  "ay-line": (k) => <>{B(k, "night", { stars: 320, seed: 1101 })}<k.Ground color="#0c1712" y={820} />{["Dawud", "Sulayman", "Ayyub", "Yusuf", "Musa", "Harun"].map((n, i) => <g key={n}>{Glow(k, k.narrow ? 800 : 250 + i * 220, 600, 70)}{T(k, n, { x: k.narrow ? 800 : 250 + i * 220, y: k.narrow ? 180 + i * 60 : 480, size: 28, d: i * 0.4, fill: n === "Ayyub" ? "#fff4d6" : "#f3d58e" })}</g>)}</>,
  "ay-revealed": (k) => <>{B(k, "night", { stars: 300, seed: 1102, rays: 0.16 })}{Green(k)}{P(k, 800)}<path d={`M${k.X(800)} 0 L${k.X(800)} 520`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{Shine(k, 800, 560, 240)}</>,
  "ay-honest": (k) => <>{B(k, "night", { stars: 220, seed: 1103 })}<k.Ground color="#14110e" y={820} /><Scroll k={k} x={800} y={430} text="don't believe · don't deny" /></>,
  "ay-rich": (k) => <>{B(k, "day", { sun: [1300, 180] })}{Green(k)}<Ears k={k} x={350} n={7} y={830} /><Animals k={k} items={["🐪", "🐄", "🐑", "🐑", "🐄", "🐪"]} y={810} fromX={1600} toX={1000} /><House k={k} x={700} y={800} s={0.9} /></>,
  "ay-generous": (k) => <>{B(k, "dusk", { stars: 40, seed: 1104 })}{Green(k)}<House k={k} x={450} y={800} />{P(k, 700)}{Sacks(k, 900, 3, 830)}{People(k, 1250, 5, { s: 0.5, gap: 70, fill: "url(#st-figure)", cls: "st-walk" })}</>,
  "ay-test": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} />{Green(k)}{P(k, 800)}{AR(k, "وَبَشِّرِ الصَّابِرِينَ", { y: 330, size: 100 })}</>,

  "ay-wealth": (k) => <>{B(k, "fire", { ground: "#1a0a06" })}<Ears k={k} x={500} n={9} y={820} dry /><path d={`M${k.X(1000)} 820 l30 -30 l20 20 l30 -40 l40 30 M${k.X(1300)} 820 l30 -30 l20 20`} stroke="#2a140a" strokeWidth="5" fill="none" /><Wind k={k} n={20} seed={111} color="#c9925a" o={0.4} />{P(k, 800, { s: 0.85 })}</>,
  "ay-children": (k) => <>{B(k, "night", { stars: 120, seed: 1111, moon: [1300, 160] })}{Green(k)}{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${k.X(400 + i * 120) - 40} 800 C${k.X(400 + i * 120) - 40} 750 ${k.X(400 + i * 120) + 40} 750 ${k.X(400 + i * 120) + 40} 800 Z`} fill="#4a4a3a" />)}{P(k, 250, { pose: "kneel", s: 0.85 })}{Tears(k, 250, 560)}</>,
  "ay-return": (k) => <>{B(k, "night", { stars: 320, seed: 1112, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 300, 220)}{AR(k, "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", { y: 220, size: 80 })}</>,
  "ay-tested": (k) => <>{B(k, "night", { stars: 260, seed: 1113 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 9, { s: 0.45, gap: 140, y: 840, fill: "url(#st-figure)" })}{AR(k, "وَهُمْ لَا يُفْتَنُونَ", { y: 260, size: 100 })}</>,
  "ay-most": (k) => <>{B(k, "gold", { stars: 160, seed: 1114, rays: 0.14 })}<k.Ground color="#1a1406" y={820} />{[0, 1, 2].map((i) => <g key={i}>{P(k, k.narrow ? 560 + i * 240 : 450 + i * 350, { s: 1 - i * 0.18 })}{Glow(k, k.narrow ? 560 + i * 240 : 450 + i * 350, 560, 180 - i * 40)}</g>)}{T(k, "the prophets · then the next best · then the next", { y: 170, size: 28 })}</>,
  "ay-thorn": (k) => <>{B(k, "dawn", { stars: 80, seed: 1115 })}{Green(k)}<path d={`M${k.X(600)} 820 C${k.X(650)} 700 ${k.X(700)} 640 ${k.X(800)} 600 M${k.X(700)} 680 l-30 -10 M${k.X(750)} 630 l20 -25`} stroke="#4a3a22" strokeWidth="8" fill="none" />{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={k.X(800 + (i % 7) * 60)} cy={560 - Math.floor(i / 7) * 60} r="5" fill="#fff4d6" className="st-rise-up" style={{ animationDelay: `${i * 0.25}s` }} />)}{T(k, "sins falling away", { y: 200 })}</>,

  "ay-ill": (k) => <>{B(k, "night", { stars: 120, seed: 1121 })}<k.Ground color="#14110e" y={820} />{Bed(k, 800, 800)}<circle cx={k.X(800)} cy="700" r="160" fill="#5a2a2a" opacity=".2" className="st-pulse" />{AR(k, "مَسَّنِيَ الشَّيْطَانُ بِنُصْبٍ وَعَذَابٍ", { y: 220, size: 70 })}</>,
  "ay-years": (k) => <>{B(k, "night", { stars: 220, seed: 1122, moon: [1300, 160] })}{Green(k)}{Bed(k, 800, 800)}{Array.from({ length: 8 }, (_, i) => <text key={i} x={k.X(250 + i * 160)} y={260} fontSize={k.narrow ? 24 : 36} textAnchor="middle" className="st-cycle" style={{ animationDelay: `${i * 0.4}s` }}>{["🌸", "☀️", "🍂", "❄️"][i % 4]}</text>)}{T(k, "18 years", { y: 160, size: 44 })}</>,
  "ay-alone": (k) => <>{B(k, "dusk", { stars: 40, seed: 1123 })}{Green(k)}{Bed(k, 500, 800)}{People(k, 1150, 8, { s: 0.5, gap: 70, fill: "#2a2422", cls: "st-fade" })}{P(k, 800, { s: 0.75 })}{P(k, 920, { s: 0.72 })}</>,
  "ay-wife": (k) => <>{B(k, "dawn", { stars: 80, seed: 1124, rays: 0.1 })}{Green(k)}<House k={k} x={1250} y={800} s={0.8} />{P(k, 600, { s: 0.85, cls: "st-walk" })}{P(k, 760, { s: 0.8, cls: "st-walk" })}{Glow(k, 680, 620, 200)}</>,
  "ay-work": (k) => <>{B(k, "day", { sun: [1300, 180] })}<City k={k} x={800} w={1400} n={10} />{P(k, 600, { s: 0.8 })}{E(k, "🍞", 760, 640, { size: 50, d: 1 })}<House k={k} x={1200} y={800} s={0.7} /></>,
  "ay-silent": (k) => <>{B(k, "night", { stars: 300, seed: 1125, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{AR(k, "إِنَّا وَجَدْنَاهُ صَابِرًا", { y: 240, size: 100 })}</>,
  "ay-amazing": (k) => <>{B(k, "gold", { stars: 160, seed: 1126, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{T(k, "good comes → thanks", { x: k.narrow ? 800 : 450, y: k.narrow ? 300 : 420, size: 32, d: 0.6 })}{T(k, "hardship comes → patience", { x: k.narrow ? 800 : 1150, y: k.narrow ? 400 : 420, size: 32, d: 1.4 })}{T(k, "both are good", { y: k.narrow ? 560 : 600, size: 44, d: 2.4, fill: "#fff4d6" })}</>,

  "ay-friends": (k) => <>{B(k, "dawn", { stars: 60, seed: 1131 })}{Green(k)}<House k={k} x={1300} y={800} s={0.8} />{P(k, 550, { s: 0.85, cls: "st-walk" })}{P(k, 750, { s: 0.85, cls: "st-walk" })}{T(k, "\"he must have sinned…\"", { x: 650, y: 330, fill: "#ff9a7a", size: 30 })}</>,
  "ay-why": (k) => <>{B(k, "day", { sun: [1300, 180] })}{Green(k)}{P(k, 650, { s: 0.85 })}{P(k, 900, { s: 0.85 })}{T(k, "\"why?\"", { x: 900, y: 360 })}{T(k, "\"18 years, no cure\"", { x: 650, y: 280, d: 1.6, fill: "#ff9a7a", size: 30 })}</>,
  "ay-told": (k) => <>{B(k, "dusk", { stars: 60, seed: 1132 })}<k.Ground color="#2c3a22" y={800} />{Bed(k, 600, 800)}{P(k, 1050, { s: 0.85 })}<text x={k.X(850)} y={520} fontSize="34" textAnchor="middle" fill="#ff9a7a" className="st-whisper-text">…</text></>,
  "ay-reply": (k) => <>{B(k, "night", { stars: 260, seed: 1133, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{Bed(k, 800, 800)}{Glow(k, 800, 640, 220)}{T(k, "Allah's name · only in truth", { y: 200 })}</>,
  "ay-judge": (k) => <>{B(k, "night", { stars: 300, seed: 1134 })}<k.Ground color="#0c1712" y={820} />{Array.from({ length: 5 }, (_, i) => <g key={i}>{Glow(k, 350 + i * 225, 640, 70)}</g>)}{T(k, "the best of people were tested the most", { y: 220, size: 30 })}</>,
  "ay-unseen": (k) => <>{B(k, "night", { stars: 340, seed: 1135, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{AR(k, "وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ", { y: 300, size: 90 })}{People(k, 800, 5, { s: 0.45, gap: 160, y: 840, fill: "url(#st-figure)" })}</>,

  "ay-call": (k) => <>{B(k, "night", { stars: 360, seed: 1141, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}<path d={`M${k.X(800)} 560 L${k.X(800)} 0`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{AR(k, "أَنِّي مَسَّنِيَ الضُّرُّ", { y: 230, size: 100 })}</>,
  "ay-manners": (k) => <>{B(k, "night", { stars: 300, seed: 1142 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{AR(k, "وَأَنتَ أَرْحَمُ الرَّاحِمِينَ", { y: 220, size: 90 })}{T(k, "no demands · no 'why me?'", { y: 400, d: 1.6, size: 30 })}</>,
  "ay-shaytan": (k) => <>{B(k, "night", { stars: 160, seed: 1143 })}<k.Ground color="#0c1712" y={820} />{P(k, 650, { pose: "kneel" })}{Glow(k, 650, 600, 200)}<g className="st-fade">{Dark(k, 1150, { s: 0.9 })}</g>{T(k, "the harm from Shaytan, the cure from Allah", { y: 180, size: 28 })}</>,
  "ay-patient-dua": (k) => <>{B(k, "dawn", { stars: 200, seed: 1144, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={k.X(800)} cy={540} r="10" fill="#f3d58e" className="st-rise-up" style={{ animationDelay: `${i * 0.5}s` }} />)}{T(k, "keep asking", { y: 200 })}</>,
  "ay-sky": (k) => <>{B(k, "dawn", { stars: 300, seed: 1145, rays: 0.2 })}<k.Ground color="#0c1712" y={820} /><k.Rays y={-80} n={15} o={0.22} />{Bed(k, 800, 800)}{Angel(k, 800, 220, 50)}</>,

  "ay-late": (k) => <>{B(k, "dusk", { stars: 40, seed: 1151 })}{Green(k)}{P(k, 500, { s: 0.85 })}<House k={k} x={1250} y={800} s={0.7} />{T(k, "waiting…", { y: 220 })}</>,
  "ay-strike": (k) => <>{B(k, "gold", { stars: 160, seed: 1152, rays: 0.18 })}{Green(k)}<g className="st-hop">{P(k, 800)}</g><Rings x={k.X(800)} y={800} c="#9fd8ff" />{AR(k, "ارْكُضْ بِرِجْلِكَ", { y: 220, size: 120 })}</>,
  "ay-spring": (k) => <>{B(k, "dawn", { stars: 80, seed: 1153, rays: 0.16 })}{Green(k)}<Spring k={k} x={800} y={810} />{P(k, 520)}{AR(k, "مُغْتَسَلٌ بَارِدٌ وَشَرَابٌ", { y: 200, size: 80 })}</>,
  "ay-healed": (k) => <>{B(k, "day", { sun: [1300, 180], rays: 0.16 })}{Green(k)}<Spring k={k} x={1150} y={810} big={false} />{P(k, 700, { s: 1.05 })}{Shine(k, 700, 520, 280)}<rect width="1600" height="900" fill="#fff4d6" className="st-flash" /></>,
  "ay-stranger": (k) => <>{B(k, "day", { sun: [1300, 180] })}{Green(k)}{P(k, 550, { s: 1 })}{Glow(k, 550, 540, 200)}{P(k, 1050, { s: 0.85 })}{T(k, "\"have you seen the sick prophet?\"", { x: 1050, y: 260, size: 28 })}</>,
  "ay-iamhe": (k) => <>{B(k, "gold", { stars: 120, seed: 1154, rays: 0.2 })}{Green(k)}{P(k, 700, { cls: "st-meet-l" })}{P(k, 900, { s: 0.88, cls: "st-meet-r" })}{Shine(k, 800, 560, 300)}{T(k, "\"I am him\"", { y: 200, size: 46 })}</>,

  "ay-family": (k) => <>{B(k, "gold", { sun: [1300, 180], rays: 0.14 })}{Green(k)}<House k={k} x={1300} y={800} s={0.8} />{P(k, 500)}{P(k, 680, { s: 0.9 })}{People(k, 1000, 7, { s: 0.4, gap: 70, fill: "url(#st-figure)", cls: "st-walk" })}</>,
  "ay-double": (k) => <>{B(k, "day", { sun: [1300, 180] })}{Green(k)}{People(k, 500, 6, { s: 0.42, gap: 70, fill: "url(#st-figure)" })}{T(k, "+", { y: 600, size: 80 })}{People(k, 1100, 6, { s: 0.42, gap: 70, fill: "url(#st-figure)", d: 1 })}{AR(k, "وَمِثْلَهُم مَّعَهُمْ", { y: 220, size: 90 })}</>,
  "ay-floors": (k) => <>{B(k, "gold", { stars: 60, seed: 1161 })}<Clouds k={k} dark={false} />{Green(k)}{Heap(k, 500, "#e6c24a")}{Heap(k, 1100, "#c9a46a")}<GoldFall k={k} n={50} seed={116} x0={300} x1={700} /></>,
  "ay-locusts": (k) => <>{B(k, "gold", { stars: 80, seed: 1162, rays: 0.14 })}{Green(k)}<Spring k={k} x={800} y={810} big={false} />{P(k, 800, { s: 0.95 })}<GoldFall k={k} n={36} seed={117} emoji="🦗" x0={400} x1={1200} /></>,
  "ay-enough": (k) => <>{B(k, "night", { stars: 300, seed: 1163, rays: 0.16 })}{Green(k)}{P(k, 800)}<k.Rays y={-80} n={13} o={0.18} />{T(k, "\"haven't I made you rich enough?\"", { y: 200 })}</>,
  "ay-blessing": (k) => <>{B(k, "gold", { stars: 160, seed: 1164, rays: 0.18 })}{Green(k)}{P(k, 800, { pose: "bow" })}<GoldFall k={k} n={24} seed={118} emoji="🦗" />{AR(k, "لَا غِنَى بِي عَنْ بَرَكَتِكَ", { y: 220, size: 80 })}</>,

  "ay-oath": (k) => <>{B(k, "dusk", { stars: 60, seed: 1171 })}<k.Ground color="#2c3a22" y={800} />{Bed(k, 600, 800)}{P(k, 1050, { s: 0.85 })}{T(k, "an oath, made in pain", { y: 200 })}</>,
  "ay-loyal": (k) => <>{B(k, "night", { stars: 220, seed: 1172, moon: [1300, 160] })}{Green(k)}{P(k, 650)}{P(k, 870, { s: 0.88 })}{Glow(k, 760, 560, 240)}{T(k, "the one who stayed", { y: 200 })}</>,
  "ay-bundle": (k) => <>{B(k, "gold", { stars: 120, seed: 1173, rays: 0.14 })}{Green(k)}{Bundle(k, 800, 400)}{AR(k, "وَخُذْ بِيَدِكَ ضِغْثًا", { y: 180, size: 90 })}</>,
  "ay-mercy": (k) => <>{B(k, "dawn", { stars: 100, seed: 1174, rays: 0.16 })}{Green(k)}{P(k, 650)}{P(k, 870, { s: 0.88 })}{Shine(k, 760, 560, 260)}</>,
  "ay-excellent": (k) => <>{B(k, "night", { stars: 340, seed: 1175, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800)}{Glow(k, 800, 560, 260)}{AR(k, "نِّعْمَ الْعَبْدُ إِنَّهُ أَوَّابٌ", { y: 220, size: 100 })}</>,

  "ay-reminder": (k) => <>{B(k, "night", { stars: 320, seed: 1181, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 9, { s: 0.45, gap: 140, y: 840, fill: "url(#st-figure)", pose: "bow" })}{AR(k, "وَذِكْرَىٰ لِلْعَابِدِينَ", { y: 260, size: 100 })}</>,
  "ay-byword": (k) => <>{B(k, "gold", { stars: 160, seed: 1182, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{AR(k, "صَبْرُ أَيُّوب", { y: 300, size: 140 })}{T(k, "the patience of Ayyub", { y: 470, d: 1.4 })}</>,
  "ay-gift": (k) => <>{B(k, "night", { stars: 300, seed: 1183 })}<k.Ground color="#0c1712" y={820} />{Shine(k, 800, 460, 220)}{E(k, "🎁", 800, 500, { size: 110, cls: "st-burst" })}{T(k, "no gift is better than patience", { y: 200 })}</>,
  "ay-ease": (k) => <>{B(k, "dawn", { stars: 140, seed: 1184, rays: 0.2 })}{Green(k)}<k.Rays y={-80} n={15} o={0.2} />{AR(k, "إِنَّ مَعَ الْعُسْرِ يُسْرًا", { y: 300, size: 110 })}</>,
  "ay-old": (k) => <>{B(k, "dusk", { stars: 60, seed: 1185 })}{Green(k)}<House k={k} x={1250} y={800} s={0.8} />{P(k, 550, { pose: "kneel" })}{People(k, 900, 6, { s: 0.42, gap: 70, fill: "url(#st-figure)", pose: "kneel" })}</>,
  "ay-endpatience": (k) => <>{B(k, "night", { stars: 320, seed: 1186, rays: 0.14 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}{AR(k, "إِنَّا وَجَدْنَاهُ صَابِرًا", { y: 240, size: 110 })}</>,
  "ay-endgrateful": (k) => <>{B(k, "gold", { stars: 160, seed: 1187, rays: 0.18 })}{Green(k)}{P(k, 800, { pose: "bow" })}<GoldFall k={k} n={30} seed={119} /></>,
  "ay-endnext": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} /><City k={k} x={800} w={1200} n={9} /><Camel k={k} x={400} s={0.5} cls="st-walk" /></>,
  nextshuayb: (k) => <>{B(k, "dusk", { stars: 60, seed: 1188 })}<Dunes k={k} /><City k={k} x={800} w={1200} n={9} dark />{E(k, "⚖️", 800, 360, { size: 110, cls: "st-burst" })}{People(k, 800, 6, { s: 0.45, gap: 100, fill: "#2a2422" })}</>,
};
export { Hall, Bars, Store, GoldFall, Shine, Coins, Table, Bed };
