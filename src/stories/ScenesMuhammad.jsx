// Animated scenes for the story of the Prophet Muhammad ﷺ. The strictest
// rules of all the scene files: the Prophet ﷺ is NEVER drawn, not even as a
// silhouette. Where he is in a scene there is only a soft light (`Nur`).
// Named companions and family (Khadijah, Abu Bakr, 'Ali…) are small lights
// too; only crowds and enemies are silhouettes. Angels are light, and Allah
// is never pictured. The shared pieces arrive as `k`.
import { Clouds, Book, Mountain, Lamp, House, Statue, Rings } from "./ScenesMore.jsx";
import { B, Dunes, Dark, People, T, AR, Angel, Glow, Hill, Palms, Camel, City, Birds, Kaaba, Wind, Scroll } from "./ScenesProphets.jsx";
import { E, Sheep } from "./ScenesFamily.jsx";

const Flash = () => <rect width="1600" height="900" fill="#fff4d6" className="st-flash" />;
const Dim = (o = 0.4) => <rect width="1600" height="900" fill="#000" opacity={o} />;
const FOLK = "#2a2422";
const ENEMY = "#160e0c";
const NIGHT = (k, seed, rays = 0.1) => <>{B(k, "night", { stars: 320, seed, rays })}<Dunes k={k} /></>;
const GOLD = (k, seed, rays = 0.18) => <>{B(k, "gold", { stars: 200, seed, rays })}<k.Ground color="#1a1406" y={820} /></>;
const DESERT = (k, seed, sky = "day") => <>{B(k, sky, { sun: sky === "day" ? [1350, 150] : undefined, stars: sky === "day" ? 0 : 160, seed })}<Dunes k={k} /></>;

// Where the Prophet ﷺ is: a soft column of light, never a figure.
const Nur = (k, x = 800, y = 600, s = 1) => <g className="st-float"><path d={`M${k.X(x)} ${y + 200 * s} L${k.X(x)} ${y - 520}`} stroke="#fff4d6" strokeWidth={60 * s} opacity=".08" /><circle cx={k.X(x)} cy={y} r={30 * s} fill="#fff8e6" className="st-pulse" /><circle cx={k.X(x)} cy={y} r={(k.narrow ? 180 : 260) * s} fill="url(#st-glow)" className="st-pulse" /></g>;
// A named companion or family member: a small, gentle light.
const Lit = (k, x, y = 640, c = "#f6ead0", d = 0) => <g className="st-appear" style={{ animationDelay: `${d}s` }}><circle cx={k.X(x)} cy={y} r="13" fill={c} /><circle cx={k.X(x)} cy={y} r={k.narrow ? 70 : 100} fill="url(#st-glow)" opacity=".7" /></g>;
// The mountain with a cave mouth (Hira, Thawr).
const CaveHill = (k, x = 800, y = 860, w = 1100, h = 520, mouth = true) => <><path d={`M${k.X(x) - w / 2} ${y} L${k.X(x) - w * 0.2} ${y - h * 0.7} L${k.X(x)} ${y - h} L${k.X(x) + w * 0.24} ${y - h * 0.62} L${k.X(x) + w / 2} ${y} Z`} fill="#1d1712" />{mouth && <path d={`M${k.X(x) - 90} ${y - h * 0.38} C${k.X(x) - 90} ${y - h * 0.62} ${k.X(x) + 90} ${y - h * 0.62} ${k.X(x) + 90} ${y - h * 0.38} Z`} fill="#050403" />}</>;
// Cave interior, seen from inside looking out.
const Inside = (k, seed) => <>{B(k, "night", { stars: 260, seed })}<path d="M0 0 L1600 0 L1600 900 L0 900 Z M300 820 C300 260 1300 260 1300 820 Z" fill="#120d09" fillRule="evenodd" /></>;
// An elephant, a big dark shape.
const Elephant = (k, x = 500, y = 800, s = 1) => <g transform={`translate(${k.X(x)} ${y}) scale(${k.S(s)})`}><ellipse cx="0" cy="-150" rx="170" ry="110" fill="#2a2420" /><rect x="-130" y="-80" width="50" height="80" fill="#2a2420" /><rect x="70" y="-80" width="50" height="80" fill="#2a2420" /><circle cx="170" cy="-190" r="70" fill="#2a2420" /><path d="M220 -170 C270 -110 250 -40 230 0" stroke="#2a2420" strokeWidth="34" fill="none" strokeLinecap="round" /></g>;
// Small dark stones falling with birds (Surah al-Fil).
const Pebbles = (k) => <>{Array.from({ length: 18 }, (_, i) => <circle key={i} cx={k.X(200 + ((i * 97) % 1200))} cy={160 + ((i * 53) % 260)} r="7" fill="#c9a46a" className="st-fall-down" style={{ animationDelay: `${(i % 6) * 0.4}s` }} />)}</>;
// A big cloth held at the corners (the Black Stone).
const Cloth = (k, x = 800, y = 700) => <><path d={`M${k.X(x) - 240} ${y} L${k.X(x) + 240} ${y} L${k.X(x) + 200} ${y + 50} L${k.X(x) - 200} ${y + 50} Z`} fill="#8a2a2a" /><ellipse cx={k.X(x)} cy={y + 6} rx="46" ry="26" fill="#1a1414" stroke="#c9a46a" strokeWidth="3" /></>;
// A mud-brick masjid with palm-trunk pillars and a palm-leaf roof.
const Masjid = (k, x = 800, y = 800, w = 760) => <><rect x={k.X(x) - w / 2} y={y - 230} width={w} height="230" fill="#8a6a44" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={k.X(x) - w / 2 + 40 + i * ((w - 100) / 6)} y={y - 230} width="20" height="230" fill="#5a3e22" />)}<path d={`M${k.X(x) - w / 2 - 30} ${y - 230} L${k.X(x) + w / 2 + 30} ${y - 230} L${k.X(x) + w / 2} ${y - 270} L${k.X(x) - w / 2} ${y - 270} Z`} fill="#4e6a2e" /></>;
// A trench across the ground.
const Trench = (k, y = 800) => <><path d={`M0 ${y} L1600 ${y - 20} L1600 ${y + 40} L0 ${y + 60} Z`} fill="#0a0806" /><path d={`M0 ${y} L1600 ${y - 20}`} stroke="#5a3e22" strokeWidth="6" /></>;
// Seven rings of heaven, one lit at a time.
const Heavens = (k, lit = 7) => <>{Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={k.X(800)} cy={900 - i * 110} rx={720 - i * 70} ry="40" fill="none" stroke={i < lit ? "#f3d58e" : "#4a4a6a"} strokeWidth="3" opacity={i < lit ? 0.75 : 0.3} className="st-appear" style={{ animationDelay: `${i * 0.35}s` }} />)}</>;
const Tally = (k, n, y = 620) => <>{Array.from({ length: n }, (_, i) => <circle key={i} cx={k.X(800 + (i - (n - 1) / 2) * (n > 10 ? 44 : 120))} cy={y + (n > 10 ? (i % 2) * 40 : 0)} r={n > 10 ? 14 : 34} fill="#f3d58e" className="st-appear" style={{ animationDelay: `${i * 0.05}s` }} />)}</>;
const Banner = (k, x, y, c = "#c9a46a") => <><rect x={k.X(x) - 3} y={y} width="6" height="200" fill="#3a2a1a" /><path d={`M${k.X(x) + 3} ${y} L${k.X(x) + 90} ${y + 30} L${k.X(x) + 3} ${y + 60} Z`} fill={c} className="st-sway" /></>;

export const MUHAMMAD_SCENES = {
  /* 1. The orphan of Makkah */
  "mh-elephant": (k) => <>{DESERT(k, 2501, "dusk")}<Kaaba k={k} x={1150} y={800} s={0.6} />{Elephant(k, 460, 810, 0.8)}{People(k, 300, 6, { s: 0.4, gap: 70, fill: ENEMY })}<Birds k={k} n={14} x={700} y={220} />{Pebbles(k)}</>,
  "mh-born": (k) => <>{NIGHT(k, 2502, 0.14)}<City k={k} x={800} w={1300} n={10} /><Kaaba k={k} x={800} y={800} s={0.55} />{Glow(k, 800, 300, 260)}{T(k, "the Year of the Elephant", { y: 140 })}</>,
  "mh-orphan": (k) => <>{B(k, "night", { stars: 260, seed: 2503, moon: [1250, 150] })}<Dunes k={k} />{Lit(k, 560, 640, "#cfc4b0", 0)}{Lit(k, 800, 640, "#cfc4b0", 0.6)}{Lit(k, 1040, 640, "#f6ead0", 1.2)}{T(k, "mother · grandfather · uncle", { y: 200, size: 30 })}</>,
  "mh-found": (k) => <>{GOLD(k, 2504)}{AR(k, "أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ", { y: 260, size: 120 })}{Nur(k, 800, 620, 0.6)}</>,
  "mh-shepherd": (k) => <>{DESERT(k, 2505)}<Hill k={k} x={400} h={220} w={900} color="#6a4a2a" />{Sheep(k, 7, 820, 1400, 600)}{Nur(k, 500, 650, 0.55)}{T(k, "every prophet shepherded sheep", { y: 160 })}</>,
  "mh-poor": (k) => <>{DESERT(k, 2506, "dawn")}{People(k, 800, 3, { s: 0.5, gap: 200, fill: FOLK })}{AR(k, "فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ", { y: 220, size: 100 })}</>,

  /* 2. Al-Amin */
  "mh-amin": (k) => <>{DESERT(k, 2511)}<City k={k} x={800} w={1300} n={10} />{People(k, 800, 7, { s: 0.45, gap: 160, y: 860, fill: FOLK })}{T(k, "al-Amin · the Trustworthy", { y: 160, size: 40 })}{Nur(k, 800, 560, 0.5)}</>,
  "mh-trade": (k) => <>{DESERT(k, 2512, "dawn")}<Camel k={k} x={420} y={800} s={0.7} /><Camel k={k} x={760} y={810} s={0.7} /><Camel k={k} x={1100} y={800} s={0.7} />{T(k, "the caravan to Syria", { y: 160 })}<Wind k={k} n={14} /></>,
  "mh-marry": (k) => <>{B(k, "night", { stars: 300, seed: 2513, moon: [1300, 140] })}<House k={k} x={800} y={800} s={1.3} />{Lit(k, 700, 560, "#ffe1b0")}{Nur(k, 900, 560, 0.4)}{T(k, "Khadijah", { y: 180 })}</>,
  "mh-stone": (k) => <>{DESERT(k, 2514)}<Kaaba k={k} x={800} y={720} s={0.6} />{Cloth(k, 800, 760)}{People(k, 800, 4, { s: 0.45, gap: 300, y: 860, fill: FOLK })}{T(k, "every tribe held a corner", { y: 140 })}</>,
  "mh-character": (k) => <>{GOLD(k, 2515, 0.24)}{AR(k, "وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ", { y: 300, size: 130 })}<Rings x={k.X(800)} y={560} n={3} /></>,
  "mh-best": (k) => <>{B(k, "dawn", { stars: 120, seed: 2516, rays: 0.12 })}<k.Ground color="#2a2014" y={820} />{People(k, 800, 6, { s: 0.48, gap: 170, fill: FOLK })}{T(k, "the best of you: the best in character", { y: 170 })}</>,

  /* 3. Read! */
  "mh-hira": (k) => <>{B(k, "night", { stars: 400, seed: 2521 })}{CaveHill(k, 800, 880, 1300, 620)}{Glow(k, 800, 600, 120)}{T(k, "the cave of Hira", { y: 150 })}<City k={k} x={300} y={880} w={400} n={4} /></>,
  "mh-angel": (k) => <>{Inside(k, 2522)}{Nur(k, 700, 640, 0.5)}{Angel(k, 980, 460, 90)}{Glow(k, 980, 460, 380)}<Flash /></>,
  "mh-cantread": (k) => <>{Inside(k, 2523)}{Nur(k, 760, 640, 0.5)}{Angel(k, 900, 520, 80)}{T(k, "\"I am not a reader\"", { y: 200 })}{Tally(k, 3, 760)}</>,
  "mh-iqra": (k) => <>{B(k, "gold", { stars: 300, seed: 2524, rays: 0.3 })}{AR(k, "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", { y: 330, size: 140 })}<Rings x={k.X(800)} y={600} n={4} /></>,
  "mh-coverme": (k) => <>{B(k, "night", { stars: 200, seed: 2525 })}<House k={k} x={800} y={800} s={1.4} />{Nur(k, 800, 640, 0.35)}{Lit(k, 960, 620, "#ffe1b0")}{T(k, "\"cover me, cover me\"", { y: 170 })}</>,
  "mh-never": (k) => <>{B(k, "dawn", { stars: 160, seed: 2526, rays: 0.14 })}<House k={k} x={800} y={800} s={1.4} />{Lit(k, 960, 620, "#ffe1b0")}{T(k, "\"Allah will never disgrace you\"", { y: 150 })}{T(k, "family · the weak · guests · people in need", { y: 220, size: 26, d: 1.6 })}</>,
  "mh-waraqa": (k) => <>{B(k, "night", { stars: 240, seed: 2527 })}<House k={k} x={800} y={800} s={1.4} /><Book k={k} x={800} y={560} s={0.6} />{Lit(k, 600, 640, "#cfc4b0")}{T(k, "the same angel sent to Musa", { y: 160 })}</>,

  /* 4. The call from Safa */
  "mh-first": (k) => <>{B(k, "night", { stars: 300, seed: 2531, rays: 0.12 })}<Dunes k={k} />{Nur(k, 800, 560, 0.5)}{Lit(k, 500, 660, "#ffe1b0", 0.3)}{Lit(k, 650, 700, "#f6ead0", 0.8)}{Lit(k, 950, 700, "#f6ead0", 1.3)}{Lit(k, 1100, 660, "#f6ead0", 1.8)}{T(k, "Khadijah · Abu Bakr · 'Ali · Zayd", { y: 160, size: 30 })}</>,
  "mh-secret": (k) => <>{B(k, "night", { stars: 300, seed: 2532 })}<City k={k} x={800} w={1400} n={11} lit={false} />{[300, 620, 980, 1300].map((x, i) => <g key={x}>{Lit(k, x, 660, "#f6ead0", i * 0.8)}</g>)}{T(k, "three quiet years", { y: 160 })}</>,
  "mh-warn": (k) => <>{GOLD(k, 2533)}{AR(k, "وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ", { y: 280, size: 120 })}</>,
  "mh-safa": (k) => <>{DESERT(k, 2534)}<Hill k={k} x={800} y={860} w={700} h={330} color="#6a5a44" />{Nur(k, 800, 470, 0.45)}{People(k, 800, 11, { s: 0.42, gap: 120, y: 880, fill: FOLK })}{T(k, "\"would you believe me?\"", { y: 140 })}</>,
  "mh-warner": (k) => <>{B(k, "dusk", { seed: 2535 })}<Hill k={k} x={800} y={860} w={700} h={330} color="#4a3a2a" />{Nur(k, 800, 470, 0.45)}{People(k, 800, 11, { s: 0.42, gap: 120, y: 880, fill: FOLK })}{T(k, "\"I am a warner to you\"", { y: 140, fill: "#ffd27a" })}</>,
  "mh-lahab": (k) => <>{B(k, "dusk", { seed: 2536 })}<k.Ground color="#1a120c" y={820} />{Dark(k, 1050, { s: 0.9 })}{AR(k, "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ", { y: 240, size: 110, fill: "#ff9a7a" })}</>,

  /* 5. Patience under fire */
  "mh-camel": (k) => <>{DESERT(k, 2541, "dusk")}<Kaaba k={k} x={1100} y={800} s={0.6} />{Nur(k, 700, 720, 0.4)}{Dark(k, 400, { s: 0.7 })}{Dark(k, 280, { s: 0.65 })}{Lit(k, 900, 720, "#ffe1b0", 1.2)}</>,
  "mh-bilal": (k) => <>{B(k, "day", { sun: [800, 130], seed: 2542 })}<k.Ground color="#c98a4a" y={800} /><rect x={k.X(560)} y={770} width="480" height="40" fill="#5a4a3a" />{Lit(k, 800, 760, "#f6ead0")}{AR(k, "أَحَدٌ أَحَدٌ", { y: 330, size: 160 })}</>,
  "mh-sumayyah": (k) => <>{B(k, "dusk", { stars: 60, seed: 2543 })}<Dunes k={k} />{Lit(k, 640, 660, "#f6ead0")}{Lit(k, 960, 660, "#ffe1b0", 0.5)}{T(k, "the first seven to show their Islam", { y: 170 })}</>,
  "mh-khabbab": (k) => <>{DESERT(k, 2544)}<Kaaba k={k} x={500} y={800} s={0.65} />{Nur(k, 760, 680, 0.4)}{Lit(k, 960, 700, "#cfc4b0")}<path d={`M${k.X(1000)} 860 C${k.X(1200)} 700 ${k.X(1400)} 640 ${k.X(1580)} 600`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="14 16" fill="none" className="st-dash" />{T(k, "San'a → Hadramawt, fearing no one but Allah", { y: 160, size: 28 })}</>,
  "mh-habasha": (k) => <>{B(k, "day", { sun: [1300, 150], seed: 2545 })}<rect x="0" y="560" width="1600" height="340" fill="#1d5a7a" /><path d="M0 600 C400 580 1000 620 1600 590" stroke="#9fd8ff" strokeWidth="6" fill="none" className="st-river" opacity=".6" />{People(k, 600, 6, { s: 0.38, gap: 70, y: 680, fill: FOLK })}{T(k, "to the just king of Abyssinia", { y: 160 })}</>,
  "mh-patience": (k) => <>{GOLD(k, 2546, 0.2)}{AR(k, "فَاصْبِرْ كَمَا صَبَرَ أُولُو الْعَزْمِ مِنَ الرُّسُلِ", { y: 260, size: 100 })}{["Nuh", "Ibrahim", "Musa", "'Isa"].map((n, i) => <g key={n}>{T(k, n, { x: 350 + i * 300, y: 560, size: 34, d: 1 + i * 0.4 })}</g>)}</>,

  /* 6. The year of sorrow */
  "mh-abutalib": (k) => <>{B(k, "night", { stars: 200, seed: 2551 })}<House k={k} x={800} y={800} s={1.4} lit={false} />{Nur(k, 760, 620, 0.35)}{Dark(k, 1150, { s: 0.6 })}{T(k, "\"my uncle, just say La ilaha illallah\"", { y: 160, size: 30 })}{Dim(0.15)}</>,
  "mh-khadijah": (k) => <>{B(k, "night", { stars: 360, seed: 2552, moon: [1250, 150] })}<Dunes k={k} />{Lit(k, 800, 360, "#ffe1b0")}{T(k, "the Year of Sorrow", { y: 160 })}{Dim(0.2)}</>,
  "mh-taif": (k) => <>{B(k, "dusk", { seed: 2553 })}<Mountain k={k} x={1200} h={460} color="#2a2018" /><City k={k} x={1200} y={800} w={500} n={5} dark />{Nur(k, 500, 680, 0.4)}{People(k, 900, 6, { s: 0.35, gap: 70, fill: ENEMY })}{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={k.X(820 - i * 50)} cy={600 + (i % 3) * 30} r="8" fill="#8a7a6a" className="st-fall-down" style={{ animationDelay: `${i * 0.3}s` }} />)}</>,
  "mh-cloud": (k) => <>{B(k, "dusk", { stars: 60, seed: 2554 })}<k.Ground color="#2a2014" y={820} /><Clouds k={k} dark={false} y={180} />{Angel(k, 800, 210, 60)}{Glow(k, 800, 210, 300)}{Nur(k, 800, 700, 0.35)}</>,
  "mh-mountains": (k) => <>{B(k, "dusk", { seed: 2555 })}<Mountain k={k} x={250} h={560} color="#1d1712" /><Mountain k={k} x={1350} h={560} color="#1d1712" /><City k={k} x={800} y={820} w={500} n={5} dark />{Angel(k, 800, 220, 50)}{T(k, "\"if you wish…\"", { y: 120 })}</>,
  "mh-hope": (k) => <>{B(k, "dawn", { stars: 120, seed: 2556, rays: 0.2 })}<Mountain k={k} x={1200} h={420} color="#2a2018" />{Nur(k, 500, 660, 0.45)}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{Lit(k, 880 + i * 120, 760, "#f6ead0", 1 + i * 0.4)}</g>)}{T(k, "\"no: I hope for their children\"", { y: 160 })}</>,

  /* 7. The night journey */
  "mh-isra": (k) => <>{B(k, "night", { stars: 420, seed: 2561, rays: 0.18 })}<Dunes k={k} /><Kaaba k={k} x={300} y={800} s={0.45} /><path d={`M${k.X(300)} 600 C${k.X(700)} 200 ${k.X(1000)} 200 ${k.X(1300)} 620`} stroke="#fff4d6" strokeWidth="5" strokeDasharray="1600" fill="none" className="st-draw" /><rect x={k.X(1230)} y="660" width="140" height="140" fill="#3a3024" /><circle cx={k.X(1300)} cy="650" r="54" fill="#c9a04a" />{AR(k, "سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا", { y: 160, size: 90 })}</>,
  "mh-buraq": (k) => <>{B(k, "night", { stars: 420, seed: 2562, rays: 0.22 })}<Dunes k={k} />{Glow(k, 800, 560, 320)}<path d={`M${k.X(200)} 700 L${k.X(1400)} 380`} stroke="#fff4d6" strokeWidth="8" strokeDasharray="20 40" className="st-dash" />{T(k, "each step as far as the eye could see", { y: 160 })}</>,
  "mh-heavens": (k) => <>{B(k, "night", { stars: 500, seed: 2563 })}{Heavens(k, 7)}{["Adam", "Yahya · 'Isa", "Yusuf", "Idris", "Harun", "Musa", "Ibrahim"].map((n, i) => <g key={n}>{T(k, n, { x: 800, y: 880 - i * 110, size: 24, d: 0.4 + i * 0.35 })}</g>)}</>,
  "mh-fifty": (k) => <>{B(k, "night", { stars: 400, seed: 2564, rays: 0.2 })}{Tally(k, 50, 560)}{T(k, "fifty prayers a day", { y: 180 })}</>,
  "mh-five": (k) => <>{B(k, "gold", { stars: 300, seed: 2565, rays: 0.26 })}{Tally(k, 5, 560)}{T(k, "five prayers, the reward of fifty", { y: 180 })}</>,
  "mh-gift": (k) => <>{B(k, "dawn", { stars: 200, seed: 2566, rays: 0.2 })}<k.Ground color="#1a1406" y={820} />{People(k, 800, 9, { s: 0.45, gap: 140, pose: "bow", fill: FOLK })}{T(k, "the gift from above the seven heavens", { y: 170 })}</>,

  /* 8. The Hijrah */
  "mh-aqabah": (k) => <>{B(k, "night", { stars: 360, seed: 2571 })}<Hill k={k} x={800} y={880} w={1200} h={280} color="#1d1712" />{Nur(k, 800, 600, 0.4)}{People(k, 800, 8, { s: 0.38, gap: 90, y: 720, fill: FOLK })}{T(k, "the pledge at al-'Aqabah", { y: 160 })}</>,
  "mh-plot": (k) => <>{B(k, "night", { stars: 120, seed: 2572 })}<k.Ground color="#120c08" y={820} />{[500, 650, 800, 950, 1100].map((x) => <g key={x}>{Dark(k, x, { s: 0.6 })}</g>)}{AR(k, "وَيَمْكُرُونَ وَيَمْكُرُ اللَّهُ", { y: 220, size: 110 })}</>,
  "mh-bed": (k) => <>{B(k, "night", { stars: 300, seed: 2573, moon: [1300, 140] })}<House k={k} x={700} y={800} s={1.4} lit={false} />{[1000, 1120, 1240].map((x) => <g key={x}>{Dark(k, x, { s: 0.55 })}</g>)}{Lit(k, 700, 700, "#9fdc9a")}{T(k, "the green cloak", { y: 170 })}</>,
  "mh-belts": (k) => <>{B(k, "night", { stars: 280, seed: 2574 })}<House k={k} x={800} y={800} s={1.4} />{Lit(k, 800, 620, "#ffe1b0")}<path d={`M${k.X(700)} 720 L${k.X(780)} 740 M${k.X(820)} 740 L${k.X(900)} 720`} stroke="#c9a46a" strokeWidth="10" strokeLinecap="round" />{T(k, "the one with the two belts", { y: 170 })}</>,
  "mh-thawr": (k) => <>{B(k, "night", { stars: 400, seed: 2575 })}{CaveHill(k, 800, 880, 1300, 600)}{Glow(k, 800, 560, 110)}{Sheep(k, 5, 840, 1500, 1100)}{T(k, "three nights in the cave of Thawr", { y: 140 })}</>,
  "mh-cave": (k) => <>{Inside(k, 2576)}{Nur(k, 700, 700, 0.4)}{Lit(k, 880, 720, "#f6ead0")}{[520, 800, 1080].map((x) => <g key={x}>{Dark(k, x, { s: 0.8, y: 560 })}</g>)}{T(k, "\"what do you think of two, when Allah is the third?\"", { y: 120, size: 28 })}</>,
  "mh-sad": (k) => <>{GOLD(k, 2577, 0.22)}{AR(k, "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", { y: 300, size: 140 })}{Glow(k, 800, 600, 260)}</>,
  "mh-suraqa": (k) => <>{DESERT(k, 2578)}<Camel k={k} x={350} y={800} s={0.6} /><Camel k={k} x={560} y={800} s={0.6} /><g className="st-tremble"><Camel k={k} x={1200} y={840} s={0.7} dir={-1} fill="#3a2a1a" /></g><Wind k={k} n={20} />{T(k, "the horse's legs sank into the sand", { y: 160 })}</>,

  /* 9. Madinah */
  "mh-arrive": (k) => <>{B(k, "day", { sun: [1300, 140], seed: 2581 })}<k.Ground color="#4a6a3a" y={820} />{Palms(k, [200, 380, 1220, 1420])}{People(k, 800, 13, { s: 0.42, gap: 90, y: 860, fill: FOLK })}{Nur(k, 800, 600, 0.45)}{T(k, "Madinat an-Nabi", { y: 160, size: 42 })}</>,
  "mh-land": (k) => <>{B(k, "day", { sun: [1300, 140], seed: 2582 })}<k.Ground color="#8a6a44" y={820} />{Palms(k, [400, 600, 1000, 1200])}{People(k, 800, 4, { s: 0.45, gap: 160, fill: FOLK })}{T(k, "\"its price, only from Allah\"", { y: 160 })}</>,
  "mh-build": (k) => <>{B(k, "day", { sun: [1300, 140], seed: 2583 })}<k.Ground color="#8a6a44" y={820} />{Masjid(k, 800, 820)}{People(k, 800, 7, { s: 0.42, gap: 180, y: 880, fill: FOLK })}{T(k, "the Prophet's masjid", { y: 140 })}</>,
  "mh-brothers": (k) => <>{B(k, "dawn", { stars: 80, seed: 2584, rays: 0.12 })}<k.Ground color="#4a6a3a" y={820} />{[0, 1, 2, 3].map((i) => <g key={i}>{Lit(k, 360 + i * 300, 640, "#f6ead0", i * 0.3)}{Lit(k, 430 + i * 300, 640, "#ffe1b0", i * 0.3 + 0.2)}</g>)}{T(k, "Muhajirun and Ansar: brothers", { y: 170 })}</>,
  "mh-market": (k) => <>{B(k, "day", { sun: [1300, 140], seed: 2585 })}<k.Ground color="#8a6a44" y={820} />{[400, 800, 1200].map((x) => <g key={x}><rect x={k.X(x) - 120} y="640" width="240" height="160" fill="#5a3e22" /><path d={`M${k.X(x) - 140} 640 L${k.X(x) + 140} 640 L${k.X(x) + 110} 600 L${k.X(x) - 110} 600 Z`} fill="#c9a46a" /></g>)}{People(k, 800, 6, { s: 0.4, gap: 200, y: 880, fill: FOLK })}{T(k, "\"show me the way to the market\"", { y: 160 })}</>,
  "mh-ansar": (k) => <>{GOLD(k, 2586)}{AR(k, "وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ", { y: 280, size: 120 })}{Palms(k, [250, 1350], { s: 0.7 })}</>,

  /* 10. Badr, Uhud and the Trench */
  "mh-badr": (k) => <>{B(k, "night", { stars: 380, seed: 2591 })}<Dunes k={k} />{People(k, 400, 6, { s: 0.38, gap: 60, y: 820, fill: FOLK })}{People(k, 1150, 14, { s: 0.36, gap: 40, y: 820, fill: ENEMY })}{Nur(k, 400, 600, 0.35)}{T(k, "\"O Allah, fulfil Your promise\"", { y: 160 })}</>,
  "mh-angels": (k) => <>{B(k, "gold", { stars: 200, seed: 2592, rays: 0.26 })}<Dunes k={k} />{Array.from({ length: 12 }, (_, i) => <g key={i}>{Angel(k, 200 + i * 110, 200 + (i % 3) * 60, 22, i * 0.15)}</g>)}{AR(k, "بِأَلْفٍ مِّنَ الْمَلَائِكَةِ مُرْدِفِينَ", { y: 520, size: 90 })}</>,
  "mh-archers": (k) => <>{DESERT(k, 2593)}<Mountain k={k} x={1100} h={420} color="#5a3e2a" /><Hill k={k} x={500} y={860} w={500} h={200} color="#7a5a3a" />{People(k, 500, 6, { s: 0.3, gap: 50, y: 680, fill: FOLK })}<Birds k={k} n={4} x={800} y={200} />{T(k, "\"don't leave your place\"", { y: 140 })}</>,
  "mh-leave": (k) => <>{B(k, "dusk", { seed: 2594 })}<Mountain k={k} x={1100} h={420} color="#3a2a1a" /><Hill k={k} x={500} y={860} w={500} h={200} color="#4a3a2a" />{People(k, 750, 5, { s: 0.3, gap: 60, y: 820, fill: FOLK, cls: "st-fall-down" })}{People(k, 1350, 7, { s: 0.36, gap: 50, y: 820, fill: ENEMY })}{T(k, "one mistake changed the whole day", { y: 150, fill: "#ff9a7a" })}{Dim(0.15)}</>,
  "mh-mercy": (k) => <>{GOLD(k, 2595, 0.2)}{AR(k, "فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ", { y: 270, size: 110 })}{Nur(k, 800, 620, 0.5)}</>,
  "mh-trench": (k) => <>{B(k, "night", { stars: 200, seed: 2596 })}<City k={k} x={300} y={760} w={500} n={5} />{Trench(k, 800)}{People(k, 800, 8, { s: 0.38, gap: 120, y: 790, fill: FOLK })}{Nur(k, 640, 620, 0.35)}{T(k, "\"without You, we would not have been guided\"", { y: 150, size: 28 })}</>,
  "mh-wind": (k) => <>{B(k, "night", { stars: 60, seed: 2597 })}<Clouds k={k} y={140} /><Wind k={k} n={40} color="#c9d6e6" o={0.7} />{People(k, 1200, 9, { s: 0.36, gap: 60, y: 820, fill: ENEMY, cls: "st-tremble" })}{AR(k, "فَأَرْسَلْنَا عَلَيْهِمْ رِيحًا", { y: 300, size: 100 })}</>,

  /* 11. The opening of Makkah */
  "mh-hudaybiyah": (k) => <>{DESERT(k, 2601)}<Hill k={k} x={1200} h={220} color="#6a4a2a" />{People(k, 500, 9, { s: 0.38, gap: 60, y: 820, fill: "#e9dcc0" })}{Dark(k, 1100, { s: 0.6 })}{T(k, "al-Hudaybiyah", { y: 150, size: 40 })}</>,
  "mh-write": (k) => <>{DESERT(k, 2602, "dawn")}<Scroll k={k} x={800} y={480} text="Muhammad son of 'Abdullah" />{Nur(k, 450, 640, 0.35)}{Dark(k, 1150, { s: 0.6 })}</>,
  "mh-victory": (k) => <>{GOLD(k, 2603, 0.28)}{AR(k, "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا", { y: 290, size: 130 })}<Rings x={k.X(800)} y={600} n={4} /></>,
  "mh-conquest": (k) => <>{B(k, "dawn", { stars: 60, seed: 2604, rays: 0.2 })}<Dunes k={k} /><City k={k} x={1100} y={800} w={700} n={7} /><Kaaba k={k} x={1100} y={800} s={0.45} />{People(k, 400, 16, { s: 0.3, gap: 40, y: 840, fill: "#e9dcc0" })}{Banner(k, 300, 560)}{T(k, "ten thousand", { y: 160 })}</>,
  "mh-idols": (k) => <>{DESERT(k, 2605)}<Kaaba k={k} x={800} y={800} s={0.7} />{[250, 400, 1200, 1350].map((x, i) => <Statue key={x} k={k} x={x} y={810} s={0.55} d={i * 0.3} />)}{AR(k, "جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ", { y: 200, size: 110 })}</>,
  "mh-forgive": (k) => <>{B(k, "gold", { stars: 100, seed: 2606, rays: 0.24 })}<k.Ground color="#2a2014" y={820} /><Kaaba k={k} x={400} y={800} s={0.5} />{Nur(k, 700, 600, 0.45)}{People(k, 1150, 9, { s: 0.42, gap: 70, fill: FOLK, pose: "bow" })}{AR(k, "لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ", { y: 180, size: 100 })}</>,
  "mh-crowds": (k) => <>{B(k, "day", { sun: [1300, 140], seed: 2607 })}<Dunes k={k} />{[0, 1, 2].map((i) => <g key={i}>{People(k, 300 + i * 500, 8, { s: 0.32, gap: 46, y: 820 + i * 20, fill: "#e9dcc0", d: i * 0.5 })}</g>)}{AR(k, "يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا", { y: 220, size: 100 })}</>,

  /* 12. The farewell */
  "mh-hajj": (k) => <>{B(k, "day", { sun: [1300, 140], seed: 2611 })}<Hill k={k} x={800} y={860} w={900} h={260} color="#7a6a54" />{Array.from({ length: 5 }, (_, r) => <g key={r}>{People(k, 800, 18, { s: 0.22, gap: 80, y: 760 + r * 30, fill: "#f2ece0" })}</g>)}{T(k, "the Farewell Hajj", { y: 150, size: 40 })}</>,
  "mh-sacred": (k) => <>{B(k, "gold", { stars: 100, seed: 2612, rays: 0.2 })}<Hill k={k} x={800} y={860} w={900} h={260} color="#5a4a34" />{Nur(k, 800, 520, 0.4)}{T(k, "your blood · your property · your honour", { y: 160, size: 30 })}{T(k, "\"O Allah, be witness\"", { y: 230, size: 28, d: 1.6 })}</>,
  "mh-perfected": (k) => <>{GOLD(k, 2613, 0.3)}{AR(k, "الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ", { y: 300, size: 130 })}<Rings x={k.X(800)} y={600} n={4} /></>,
  "mh-ill": (k) => <>{B(k, "night", { stars: 300, seed: 2614, rays: 0.16 })}<House k={k} x={800} y={800} s={1.5} />{Nur(k, 800, 620, 0.35)}<path d={`M${k.X(800)} 600 L${k.X(800)} 0`} stroke="#fff4d6" strokeWidth="6" strokeDasharray="1600" className="st-draw" />{T(k, "\"with the highest companions\"", { y: 160 })}</>,
  "mh-grief": (k) => <>{B(k, "dusk", { seed: 2615 })}<k.Ground color="#2a2014" y={820} />{Masjid(k, 800, 820)}{People(k, 800, 11, { s: 0.4, gap: 110, y: 880, fill: FOLK, pose: "bow" })}{Lit(k, 800, 560, "#f6ead0")}{Dim(0.15)}</>,
  "mh-before": (k) => <>{GOLD(k, 2616, 0.16)}{AR(k, "وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ", { y: 290, size: 100 })}</>,
  "mh-seal": (k) => <>{B(k, "gold", { stars: 300, seed: 2617, rays: 0.28 })}<k.Ground color="#1a1406" y={820} />{AR(k, "وَخَاتَمَ النَّبِيِّينَ", { y: 280, size: 140 })}<circle cx={k.X(800)} cy="580" r="90" fill="none" stroke="#f3d58e" strokeWidth="6" className="st-pulse" /></>,
  "mh-salawat": (k) => <>{B(k, "night", { stars: 420, seed: 2618, rays: 0.24 })}<Dunes k={k} />{Array.from({ length: 9 }, (_, i) => <g key={i}>{Angel(k, 160 + i * 160, 160 + (i % 2) * 70, 18, i * 0.2)}</g>)}{AR(k, "صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا", { y: 420, size: 110 })}</>,

  /* Ending */
  "mh-endmercy": (k) => <>{B(k, "night", { stars: 420, seed: 2621, rays: 0.22 })}<Dunes k={k} /><Kaaba k={k} x={800} y={800} s={0.7} />{Glow(k, 800, 400, 300)}{AR(k, "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ", { y: 170, size: 90 })}</>,
  "mh-endexample": (k) => <>{B(k, "dawn", { stars: 140, seed: 2622, rays: 0.2 })}<k.Ground color="#2a2014" y={820} />{Masjid(k, 800, 820, 900)}{AR(k, "لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ", { y: 200, size: 90 })}</>,
  "mh-endone": (k) => <>{B(k, "night", { stars: 500, seed: 2623, rays: 0.16 })}<Dunes k={k} />{["Adam", "Nuh", "Ibrahim", "Musa", "'Isa", "Muhammad ﷺ"].map((n, i) => <g key={n}>{Lit(k, 250 + i * 220, 560, i === 5 ? "#fff8e6" : "#f6ead0", i * 0.4)}{T(k, n, { x: 250 + i * 220, y: 660, size: 24, d: 0.3 + i * 0.4 })}</g>)}<path d={`M${k.X(250)} 560 L${k.X(1350)} 560`} stroke="#f3d58e" strokeWidth="3" strokeDasharray="1600" className="st-draw" opacity=".6" />{T(k, "one message", { y: 200, size: 40 })}</>,
  "mh-final": (k) => <>{B(k, "gold", { stars: 500, seed: 2624, rays: 0.3 })}<Dunes k={k} />{Array.from({ length: 25 }, (_, i) => <g key={i}>{Lit(k, 120 + (i % 13) * 113, 470 + Math.floor(i / 13) * 120, "#f6ead0", i * 0.12)}</g>)}{T(k, "25 prophets · one journey", { y: 180, size: 40 })}{AR(k, "فَأُولَٰئِكَ مَعَ الَّذِينَ أَنْعَمَ اللَّهُ عَلَيْهِم", { y: 330, size: 70 })}</>,
};
