// Animated scenes for Zakariyya and Yahya, and for 'Isa son of Maryam. Same
// rules as the other scene files: people only as faceless silhouettes, angels
// (Jibril included) only as light, and the Prophet Muhammad ﷺ is never drawn.
// The shared pieces arrive as `k`.
import { Clouds, Book, Rings } from "./ScenesMore.jsx";
import { B, Dunes, P, Dark, People, T, AR, Angel, Glow, Hill, Palms, Palm, City, Birds, Kaaba } from "./ScenesProphets.jsx";
import { E } from "./ScenesFamily.jsx";
import { Shine, Table } from "./ScenesEgypt.jsx";

const Flash = () => <rect width="1600" height="900" fill="#fff4d6" className="st-flash" />;
const Dim = (o = 0.4) => <rect width="1600" height="900" fill="#000" opacity={o} />;
const ISR = "url(#st-figure)";
const FOLK = "#2a2422";
const NIGHT = (k, seed, rays = 0.12) => <>{B(k, "night", { stars: 300, seed, rays })}<k.Ground color="#0c1712" y={820} /></>;
const GOLD = (k, seed, rays = 0.16) => <>{B(k, "gold", { stars: 200, seed, rays })}<k.Ground color="#1a1406" y={820} /></>;

// The mihrab: an arched prayer room with a lamp.
const Mihrab = (k, x = 800, y = 820, w = 520, h = 600) => <><rect x={k.X(x) - w / 2 - 50} y={y - h - 50} width={w + 100} height={h + 50} fill="#3a2e24" /><path d={`M${k.X(x) - w / 2} ${y} L${k.X(x) - w / 2} ${y - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${k.X(x) + w / 2} ${y - h + w / 2} L${k.X(x) + w / 2} ${y} Z`} fill="#1a140e" stroke="#c9a46a" strokeWidth="5" /><circle cx={k.X(x)} cy={y - h + 120} r="16" fill="#ffd27a" className="st-pulse" /><circle cx={k.X(x)} cy={y - h + 120} r="90" fill="url(#st-glow)" opacity=".6" /></>;
// Maryam: a veiled silhouette in soft light.
const Maryam = (k, x = 800, o = {}) => <k.Figure x={x} y={o.y ?? 800} s={o.s ?? 0.85} pose={o.pose || "stand"} className={o.cls || ""} />;
// A baby: a small bundle with a soft light.
const Baby = (k, x = 800, y = 640, s = 1) => <g className="st-bob"><ellipse cx={k.X(x)} cy={y} rx={46 * s} ry={26 * s} fill="#f6ead0" /><circle cx={k.X(x) - 36 * s} cy={y - 6 * s} r={16 * s} fill="#f6ead0" /><circle cx={k.X(x)} cy={y} r={110 * s} fill="url(#st-glow)" className="st-pulse" /></g>;
// Fruit appearing out of season.
const Fruit = (k, x = 1150, y = 560) => <>{["🍇", "🍎", "🍐", "🍊"].map((f, i) => <g key={f}>{E(k, f, x + (i % 2) * 90 - 45, y + Math.floor(i / 2) * 80, { size: 60, d: 0.6 + i * 0.3 })}</g>)}{Glow(k, x, y + 40, 160)}</>;
// A pen (qalam) thrown into a river, for the lots.
const Pens = (k, y = 760) => <>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${k.X(400 + i * 200)} ${y - 10} l80 -16`} stroke={i === 2 ? "#f3d58e" : "#8a6a3a"} strokeWidth="8" strokeLinecap="round" className={i === 2 ? "st-lift" : "st-river"} />)}</>;
const Water = (k, y = 760) => <><rect x="0" y={y - 40} width="1600" height="100" fill="#1d4a6a" /><path d={`M0 ${y} C400 ${y - 20} 1000 ${y + 20} 1600 ${y - 6}`} stroke="#9fd8ff" strokeWidth="6" fill="none" strokeDasharray="30 26" className="st-river" opacity=".6" /></>;
// A cradle with a light in it.
const Cradle = (k, x = 800, y = 760) => <g><path d={`M${k.X(x) - 150} ${y - 60} C${k.X(x) - 150} ${y + 30} ${k.X(x) + 150} ${y + 30} ${k.X(x) + 150} ${y - 60} Z`} fill="#8a5a2a" /><path d={`M${k.X(x) - 170} ${y + 20} C${k.X(x) - 80} ${y + 60} ${k.X(x) + 80} ${y + 60} ${k.X(x) + 170} ${y + 20}`} stroke="#5a3a1a" strokeWidth="10" fill="none" />{Baby(k, x, y - 70, 1)}</g>;
// A bird made of clay, coming to life.
const ClayBird = (k, x = 800, y = 560, cls = "st-float") => <g className={cls}><path d={`M${k.X(x) - 70} ${y} C${k.X(x) - 30} ${y - 40} ${k.X(x) + 40} ${y - 30} ${k.X(x) + 70} ${y} C${k.X(x) + 30} ${y + 20} ${k.X(x) - 30} ${y + 20} ${k.X(x) - 70} ${y} Z`} fill="#b07a4a" /><path d={`M${k.X(x) - 10} ${y - 10} L${k.X(x) - 60} ${y - 80} L${k.X(x) + 20} ${y - 20} Z`} fill="#c98a5a" className="st-wing" /><circle cx={k.X(x) + 60} cy={y - 14} r="14" fill="#b07a4a" /></g>;
// The table spread, coming down from the sky in light.
const SkyTable = (k, x = 800, y = 420) => <g className="st-float"><circle cx={k.X(x)} cy={y} r="300" fill="url(#st-glow)" className="st-pulse" /><ellipse cx={k.X(x)} cy={y} rx="240" ry="50" fill="#f6ead0" />{["🍞", "🐟", "🍇"].map((f, i) => <g key={f}>{E(k, f, x - 120 + i * 120, y - 10, { size: 60, d: 0.5 + i * 0.3 })}</g>)}</g>;
// A figure rising, light pulling upward.
const Rise = (k, x = 800) => <><path d={`M${k.X(x)} 900 L${k.X(x)} 0`} stroke="#fff4d6" strokeWidth="80" opacity=".12" /><g className="st-lift"><circle cx={k.X(x)} cy="360" r="60" fill="#fff4d6" /><circle cx={k.X(x)} cy="360" r="240" fill="url(#st-glow)" /></g></>;
// A white minaret (for the descent at the end of time).
const Minaret = (k, x = 1100, y = 820, h = 560) => <><rect x={k.X(x) - 34} y={y - h} width="68" height={h} fill="#f0ece0" /><path d={`M${k.X(x) - 60} ${y - h} L${k.X(x) + 60} ${y - h} L${k.X(x)} ${y - h - 120} Z`} fill="#f0ece0" /><rect x={k.X(x) - 52} y={y - h * 0.6} width="104" height="14" fill="#d9d4c4" /></>;

export const MARYAM_SCENES = {
  /* ---------------- Zakariyya and Yahya ---------------- */
  "zk-vow": (k) => <>{NIGHT(k, 2201, 0.16)}{Maryam(k, 800, { pose: "kneel" })}{AR(k, "إِنِّي نَذَرْتُ لَكَ مَا فِي بَطْنِي مُحَرَّرًا", { y: 210, size: 90 })}</>,
  "zk-girl": (k) => <>{B(k, "dawn", { stars: 160, seed: 2202, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{Maryam(k, 700, { pose: "kneel" })}{Baby(k, 980, 700, 0.9)}{T(k, "\"my Lord, I have given birth to a girl\"", { y: 170, size: 30 })}</>,
  "zk-refuge": (k) => <>{GOLD(k, 2203)}{Baby(k, 800, 600, 1.2)}{AR(k, "وَإِنِّي سَمَّيْتُهَا مَرْيَمَ", { y: 220, size: 110 })}</>,
  "zk-touch": (k) => <>{NIGHT(k, 2204, 0.18)}{Baby(k, 800, 600, 1.2)}<Rings x={k.X(800)} y={600} c="#fff4d6" n={3} />{T(k, "protected from Shaytan's touch", { y: 200 })}</>,
  "zk-pens": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Water(k, 760)}{Pens(k, 760)}{People(k, 800, 5, { s: 0.42, gap: 200, y: 700, fill: "#3a3a4a" })}{T(k, "they cast their pens to decide", { y: 170 })}</>,
  "zk-guardian": (k) => <>{GOLD(k, 2206)}{P(k, 650)}{Maryam(k, 950, { s: 0.6 })}{Glow(k, 800, 560, 260)}{T(k, "Zakariyya, her guardian", { y: 170 })}</>,

  "zk-mihrab": (k) => <>{B(k, "night", { stars: 120, seed: 2211 })}{Mihrab(k, 800)}{Maryam(k, 800, { pose: "kneel", s: 0.6 })}</>,
  "zk-fruit": (k) => <>{B(k, "night", { stars: 120, seed: 2212 })}{Mihrab(k, 700, 820, 460)}{Maryam(k, 700, { pose: "kneel", s: 0.55 })}{Fruit(k, 1200, 520)}</>,
  "zk-where": (k) => <>{B(k, "night", { stars: 120, seed: 2213 })}{Mihrab(k, 650, 820, 420)}{P(k, 1100)}{Fruit(k, 650, 600)}{T(k, "\"Maryam, where did this come from?\"", { x: 1100, y: 280, size: 28 })}</>,
  "zk-fromallah": (k) => <>{GOLD(k, 2214, 0.2)}{Maryam(k, 800, { s: 0.7 })}{AR(k, "هُوَ مِنْ عِندِ اللَّهِ", { y: 230, size: 130 })}</>,
  "zk-without": (k) => <>{NIGHT(k, 2215, 0.16)}{AR(k, "إِنَّ اللَّهَ يَرْزُقُ مَن يَشَاءُ بِغَيْرِ حِسَابٍ", { y: 280, size: 90 })}{Fruit(k, 800, 560)}</>,
  "zk-carpenter": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{P(k, 600, { pose: "bow" })}{[0, 1, 2].map((i) => <rect key={i} x={k.X(900 + i * 90)} y={700 - i * 30} width="160" height="20" rx="4" fill="#8a5a2a" className="st-appear" style={{ animationDelay: `${i * 0.3}s` }} />)}{T(k, "a carpenter, earning his living", { y: 170 })}</>,

  "zk-old": (k) => <>{B(k, "night", { stars: 260, seed: 2221 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "bow", s: 0.85 })}{T(k, "bones weak, hair white", { y: 200 })}</>,
  "zk-secret": (k) => <>{B(k, "night", { stars: 360, seed: 2222, rays: 0.16 })}{Mihrab(k, 800)}{P(k, 800, { pose: "kneel", s: 0.6 })}{AR(k, "إِذْ نَادَىٰ رَبَّهُ نِدَاءً خَفِيًّا", { y: 120, size: 80 })}</>,
  "zk-never": (k) => <>{NIGHT(k, 2223, 0.18)}{P(k, 800, { pose: "kneel" })}<path d={`M${k.X(800)} 560 L${k.X(800)} 0`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{AR(k, "وَلَمْ أَكُن بِدُعَائِكَ رَبِّ شَقِيًّا", { y: 220, size: 90 })}</>,
  "zk-heir": (k) => <>{NIGHT(k, 2224)}{P(k, 600, { pose: "kneel" })}{People(k, 1150, 4, { s: 0.5, gap: 80, fill: FOLK })}{T(k, "who will carry the message after me?", { y: 180 })}</>,
  "zk-barren": (k) => <>{B(k, "dusk", { stars: 80, seed: 2225 })}<k.Ground color="#2a2018" y={800} />{P(k, 650, { s: 0.85 })}{Maryam(k, 950, { s: 0.75 })}{T(k, "an old man, and a wife who could not have children", { y: 170, size: 28 })}</>,
  "zk-alone": (k) => <>{NIGHT(k, 2226, 0.16)}{P(k, 800, { pose: "kneel" })}{AR(k, "رَبِّ لَا تَذَرْنِي فَرْدًا", { y: 220, size: 120 })}</>,

  "zk-angels": (k) => <>{B(k, "night", { stars: 200, seed: 2231 })}{Mihrab(k, 800)}{P(k, 800, { s: 0.6 })}{Angel(k, 560, 300, 40)}{Angel(k, 1040, 300, 40, 0.5)}<Flash /></>,
  "zk-yahya": (k) => <>{GOLD(k, 2232, 0.2)}{AR(k, "إِنَّا نُبَشِّرُكَ بِغُلَامٍ اسْمُهُ يَحْيَىٰ", { y: 240, size: 100 })}{Baby(k, 800, 600, 1)}</>,
  "zk-name": (k) => <>{NIGHT(k, 2233, 0.14)}{T(k, "Yahya", { y: 400, size: 90 })}{T(k, "a name no one had before", { y: 520, size: 32, d: 1.2 })}</>,
  "zk-how": (k) => <>{B(k, "night", { stars: 260, seed: 2234 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { s: 0.85 })}{T(k, "\"how, my Lord, when I am so old?\"", { y: 200 })}</>,
  "zk-easy": (k) => <>{GOLD(k, 2235, 0.2)}{AR(k, "هُوَ عَلَيَّ هَيِّنٌ", { y: 260, size: 140 })}{T(k, "\"I created you before, when you were nothing\"", { y: 520, size: 28, d: 1.4 })}</>,
  "zk-sign": (k) => <>{B(k, "dawn", { stars: 200, seed: 2236, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800)}{[0, 1, 2].map((i) => <g key={i}>{E(k, "🌙", 500 + i * 300, 300, { size: 60, d: i * 0.5 })}</g>)}{T(k, "three nights without speaking", { y: 170 })}</>,

  "zk-gesture": (k) => <>{B(k, "dawn", { stars: 120, seed: 2241 })}{Mihrab(k, 400, 820, 360, 480)}{P(k, 400, { s: 0.6 })}{People(k, 1100, 7, { s: 0.5, gap: 80, fill: "#3a3a4a" })}{T(k, "\"glorify Allah morning and evening\"", { y: 160, size: 30 })}</>,
  "zk-hasten": (k) => <>{NIGHT(k, 2242, 0.16)}{People(k, 800, 3, { s: 0.6, gap: 220, pose: "kneel", fill: ISR })}{AR(k, "إِنَّهُمْ كَانُوا يُسَارِعُونَ فِي الْخَيْرَاتِ", { y: 210, size: 90 })}</>,
  "zk-hope": (k) => <>{B(k, "night", { stars: 300, seed: 2243, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{T(k, "hope", { x: 500, y: 420, size: 60 })}{T(k, "fear", { x: 1100, y: 420, size: 60, d: 1 })}{AR(k, "رَغَبًا وَرَهَبًا", { y: 220, size: 110 })}</>,
  "zk-humble": (k) => <>{NIGHT(k, 2244, 0.14)}{People(k, 800, 2, { s: 0.7, gap: 300, pose: "bow", fill: ISR })}{AR(k, "وَكَانُوا لَنَا خَاشِعِينَ", { y: 220, size: 110 })}</>,
  "zk-wife": (k) => <>{B(k, "dawn", { stars: 160, seed: 2245, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{Maryam(k, 800)}{Glow(k, 800, 560, 240)}{AR(k, "وَأَصْلَحْنَا لَهُ زَوْجَهُ", { y: 220, size: 110 })}</>,
  "zk-born": (k) => <>{GOLD(k, 2246, 0.2)}{P(k, 650, { s: 0.8 })}{Maryam(k, 950, { s: 0.75 })}{Baby(k, 800, 640, 1)}{T(k, "Yahya is born", { y: 170 })}</>,

  "zk-book": (k) => <>{GOLD(k, 2251, 0.18)}<Book k={k} x={800} y={540} />{AR(k, "يَا يَحْيَىٰ خُذِ الْكِتَابَ بِقُوَّةٍ", { y: 190, size: 100 })}</>,
  "zk-child": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{P(k, 800, { s: 0.55 })}{Glow(k, 800, 640, 160)}{T(k, "wisdom, while still a child", { y: 170 })}</>,
  "zk-tender": (k) => <>{B(k, "dawn", { stars: 160, seed: 2253, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { s: 0.7 })}{Shine(k, 800, 600, 200)}{AR(k, "وَحَنَانًا مِّن لَّدُنَّا وَزَكَاةً", { y: 220, size: 100 })}</>,
  "zk-parents": (k) => <>{B(k, "dusk", { stars: 60, seed: 2254 })}<k.Ground color="#2a2018" y={800} />{P(k, 550, { s: 0.85 })}{Maryam(k, 800, { s: 0.8 })}{P(k, 1050, { s: 0.7 })}{T(k, "kind to his parents, never a bully", { y: 170 })}</>,
  "zk-hasur": (k) => <>{NIGHT(k, 2255, 0.14)}{P(k, 800, { pose: "kneel", s: 0.8 })}{T(k, "noble · in control of himself · a prophet", { y: 180, size: 30 })}</>,
  "zk-peace": (k) => <>{GOLD(k, 2256, 0.2)}{AR(k, "وَسَلَامٌ عَلَيْهِ يَوْمَ وُلِدَ", { y: 280, size: 110 })}{T(k, "the day he was born · the day he dies · the day he is raised", { y: 520, size: 26, d: 1 })}</>,

  "zk-five": (k) => <>{NIGHT(k, 2261, 0.16)}{P(k, 800)}{["1", "2", "3", "4", "5"].map((n, i) => <g key={n}>{T(k, n, { x: k.narrow ? 480 + i * 160 : 300 + i * 250, y: 300, size: 54, d: i * 0.4 })}</g>)}{T(k, "five commands for Bani Isra'il", { y: 180 })}</>,
  "zk-slave": (k) => <>{B(k, "dusk", { stars: 40, seed: 2262 })}<k.Ground color="#2a2018" y={800} /><City k={k} x={1150} w={700} n={6} />{Dark(k, 500, { s: 0.75 })}{Dark(k, 800, { s: 0.65, pose: "bow" })}{T(k, "a servant who works for someone else", { y: 170, size: 30 })}</>,
  "zk-face": (k) => <>{NIGHT(k, 2263, 0.18)}{People(k, 800, 5, { s: 0.5, gap: 180, fill: ISR })}{T(k, "1 · worship Allah alone", { y: 190 })}{T(k, "2 · pray, and don't turn away", { y: 250, d: 0.8 })}</>,
  "zk-musk": (k) => <>{B(k, "dawn", { stars: 160, seed: 2264 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 6, { s: 0.45, gap: 140, fill: ISR })}{E(k, "🌸", 800, 420, { size: 80 })}{T(k, "3 · fasting, like a bag of musk", { y: 180 })}</>,
  "zk-ransom": (k) => <>{B(k, "dusk", { stars: 40, seed: 2265 })}<k.Ground color="#2a2018" y={800} />{Dark(k, 1150, { s: 0.75 })}{P(k, 500, { s: 0.8 })}{[0, 1, 2].map((i) => <circle key={i} cx={k.X(800 + i * 40)} cy={600} r="16" fill="#d9d9d9" className="st-appear" style={{ animationDelay: `${i * 0.3}s` }} />)}{T(k, "4 · charity, like a ransom", { y: 180 })}</>,
  "zk-fort": (k) => <>{B(k, "night", { stars: 200, seed: 2266 })}<k.Ground color="#14110e" y={820} /><rect x={k.X(600)} y="460" width="400" height="360" fill="#4a3a2e" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={k.X(600) + i * 84} y="420" width="50" height="50" fill="#4a3a2e" />)}{P(k, 800, { s: 0.6 })}{Glow(k, 800, 640, 160)}{T(k, "5 · remembering Allah, a fortress", { y: 170 })}</>,

  "zk-heaven": (k) => <>{B(k, "night", { stars: 400, seed: 2271, rays: 0.16 })}{Glow(k, 600, 420, 120)}{Glow(k, 1000, 420, 120)}{T(k, "Yahya", { x: 600, y: 560 })}{T(k, "'Isa", { x: 1000, y: 560, d: 0.8 })}{T(k, "the second heaven", { y: 170 })}</>,
  "zk-cousins": (k) => <>{GOLD(k, 2272)}{P(k, 620, { s: 0.85 })}{P(k, 980, { s: 0.85 })}{T(k, "the two cousins", { y: 180 })}</>,
  "zk-killed": (k) => <>{B(k, "fire", { stars: 20, seed: 2273 })}<City k={k} x={800} w={1300} n={10} dark />{Dim(0.3)}{T(k, "the reports of their deaths are not certain", { y: 200, size: 30 })}</>,
  "zk-truth": (k) => <>{NIGHT(k, 2274, 0.12)}{P(k, 800)}{Glow(k, 800, 560, 220)}{T(k, "he spoke the truth to the powerful", { y: 190 })}</>,
  "zk-righteous": (k) => <>{NIGHT(k, 2275, 0.14)}{["Zakariyya", "Yahya", "'Isa", "Ilyas"].map((n, i) => <g key={n}>{Glow(k, k.narrow ? 800 : 300 + i * 333, 620, 70)}{T(k, n, { x: k.narrow ? 800 : 300 + i * 333, y: k.narrow ? 300 + i * 70 : 520, size: 30, d: i * 0.5 })}</g>)}{AR(k, "كُلٌّ مِّنَ الصَّالِحِينَ", { y: 200, size: 90 })}</>,
  "zk-graves": (k) => <>{B(k, "dusk", { stars: 80, seed: 2276 })}<Dunes k={k} /><text x={k.X(800)} y="460" textAnchor="middle" fontSize="180" fill="#f3d58e" opacity=".25">?</text>{T(k, "Allah knows best", { y: 200 })}</>,

  "zk-enddua": (k) => <>{B(k, "night", { stars: 380, seed: 2281, rays: 0.18 })}{Mihrab(k, 800)}{P(k, 800, { pose: "kneel", s: 0.6 })}{AR(k, "رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً", { y: 120, size: 80 })}</>,
  "zk-endnever": (k) => <>{GOLD(k, 2282, 0.2)}{Baby(k, 800, 560, 1.3)}{T(k, "never give up on du'a", { y: 200 })}</>,
  "zk-endnext": (k) => <>{B(k, "dawn", { stars: 200, seed: 2283, rays: 0.16 })}<Hill k={k} x={1200} h={260} w={800} color="#2a3a2a" />{Maryam(k, 600, { s: 0.75 })}{T(k, "Maryam, chosen above the women of the worlds", { y: 170, size: 30 })}</>,
  nextisa: (k) => <>{B(k, "dawn", { stars: 120, seed: 2284, rays: 0.16 })}<k.Ground color="#2a2018" y={800} /><Palm k={k} x={1000} s={1.2} />{Maryam(k, 760, { s: 0.75, pose: "kneel" })}{Baby(k, 860, 760, 0.8)}</>,

  /* ---------------- 'Isa ---------------- */
  "ia-chosen": (k) => <>{GOLD(k, 2301, 0.2)}{Maryam(k, 800)}{AR(k, "إِنَّ اللَّهَ اصْطَفَاكِ وَطَهَّرَكِ", { y: 210, size: 100 })}</>,
  "ia-best": (k) => <>{NIGHT(k, 2302, 0.16)}{Maryam(k, 800, { pose: "bow" })}{T(k, "the best of the women of her time", { y: 190 })}</>,
  "ia-east": (k) => <>{B(k, "dawn", { sun: [1350, 300, 80] })}<Hill k={k} x={1200} h={300} w={900} color="#2a3a2a" />{Maryam(k, 1000, { s: 0.7 })}<rect x={k.X(700)} y="560" width="20" height="260" fill="#3a2e24" />{T(k, "a place to the east, behind a screen", { y: 170 })}</>,
  "ia-jibril": (k) => <>{B(k, "gold", { stars: 160, seed: 2304, rays: 0.24 })}<k.Ground color="#1a1406" y={820} />{Maryam(k, 500, { s: 0.8, cls: "st-tremble" })}{Angel(k, 1050, 520, 70)}{Glow(k, 1050, 520, 320)}<Flash /></>,
  "ia-refuge": (k) => <>{B(k, "gold", { stars: 160, seed: 2305 })}<k.Ground color="#1a1406" y={820} />{Maryam(k, 500, { s: 0.8 })}{Angel(k, 1050, 520, 60)}{AR(k, "إِنِّي أَعُوذُ بِالرَّحْمَٰنِ مِنكَ", { y: 200, size: 100 })}</>,
  "ia-boy": (k) => <>{GOLD(k, 2306, 0.2)}{Angel(k, 1050, 520, 60)}{Maryam(k, 500, { s: 0.8 })}{T(k, "\"to give you a pure boy\"", { y: 190 })}</>,
  "ia-how": (k) => <>{B(k, "night", { stars: 260, seed: 2307 })}<k.Ground color="#0c1712" y={820} />{Maryam(k, 800, { s: 0.8 })}{AR(k, "أَنَّىٰ يَكُونُ لِي غُلَامٌ", { y: 220, size: 110 })}</>,
  "ia-easy": (k) => <>{GOLD(k, 2308, 0.22)}{AR(k, "هُوَ عَلَيَّ هَيِّنٌ", { y: 260, size: 140 })}{T(k, "a sign for people, and a mercy from Us", { y: 520, size: 30, d: 1.2 })}</>,

  "ia-far": (k) => <>{B(k, "desert", { sun: [1300, 200] })}<Dunes k={k} />{Maryam(k, 800, { s: 0.7, cls: "st-walk" })}{T(k, "to a far-off place", { y: 170 })}</>,
  "ia-palm": (k) => <>{B(k, "dusk", { stars: 60, seed: 2312 })}<k.Ground color="#2a2018" y={800} /><Palm k={k} x={950} s={1.3} />{Maryam(k, 760, { s: 0.75, pose: "kneel", cls: "st-tremble" })}{T(k, "the pains of birth, at a palm tree", { y: 160 })}</>,
  "ia-wish": (k) => <>{B(k, "night", { stars: 200, seed: 2313 })}<k.Ground color="#0c1712" y={820} /><Palm k={k} x={950} s={1.3} />{Maryam(k, 760, { s: 0.75, pose: "bow" })}{T(k, "\"I wish I had died before this\"", { y: 170 })}</>,
  "ia-stream": (k) => <>{B(k, "dawn", { stars: 120, seed: 2314, rays: 0.16 })}<k.Ground color="#2a2018" y={800} /><Palm k={k} x={950} s={1.3} />{Maryam(k, 760, { s: 0.75, pose: "kneel" })}<path d={`M0 840 C400 820 900 860 1600 830`} stroke="#4fa3d1" strokeWidth="26" fill="none" strokeDasharray="30 20" className="st-river" />{AR(k, "أَلَّا تَحْزَنِي", { y: 200, size: 130 })}</>,
  "ia-dates": (k) => <>{B(k, "dawn", { sun: [1350, 200] })}<k.Ground color="#2a2018" y={800} /><Palm k={k} x={950} s={1.3} />{Maryam(k, 820, { s: 0.75 })}{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={k.X(900 + i * 30)} cy={300} r="12" fill="#8a3a1a" className="st-fall-down" style={{ animationDelay: `${i * 0.3}s` }} />)}{T(k, "shake the trunk: fresh ripe dates", { y: 150 })}</>,
  "ia-fast": (k) => <>{B(k, "dawn", { stars: 120, seed: 2316 })}<k.Ground color="#2a2018" y={800} /><Palm k={k} x={1050} s={1.2} />{Maryam(k, 800, { s: 0.75 })}{Baby(k, 900, 700, 0.8)}{T(k, "\"I have vowed a fast of silence\"", { y: 170 })}</>,

  "ia-return": (k) => <>{B(k, "day", { sun: [1350, 160] })}<City k={k} x={1150} w={700} n={7} />{Maryam(k, 500, { s: 0.75 })}{Baby(k, 560, 600, 0.8)}{People(k, 1150, 6, { s: 0.5, gap: 70, fill: FOLK })}</>,
  "ia-accuse": (k) => <>{B(k, "dusk", { stars: 40, seed: 2322 })}<k.Ground color="#2a2018" y={800} />{Maryam(k, 450, { s: 0.75 })}{Baby(k, 510, 600, 0.8)}{People(k, 1100, 8, { s: 0.55, gap: 70, fill: FOLK })}{T(k, "\"sister of Harun, your father was not bad\"", { y: 170, size: 28, fill: "#ff9a7a" })}</>,
  "ia-point": (k) => <>{B(k, "dusk", { stars: 40, seed: 2323 })}<k.Ground color="#2a2018" y={800} />{Maryam(k, 600, { s: 0.75 })}{Cradle(k, 850, 780)}{People(k, 1250, 5, { s: 0.5, gap: 70, fill: FOLK })}<path d={`M${k.X(650)} 560 L${k.X(800)} 660`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="10 10" className="st-dash" /></>,
  "ia-speak": (k) => <>{GOLD(k, 2324, 0.22)}{Cradle(k, 800, 780)}<Rings x={k.X(800)} y={680} c="#fff4d6" n={3} />{AR(k, "إِنِّي عَبْدُ اللَّهِ", { y: 220, size: 140 })}</>,
  "ia-blessed": (k) => <>{GOLD(k, 2325, 0.2)}{Cradle(k, 800, 780)}{T(k, "\"He made me blessed wherever I am\"", { y: 200 })}</>,
  "ia-peaceme": (k) => <>{NIGHT(k, 2326, 0.18)}{Cradle(k, 800, 780)}{AR(k, "وَالسَّلَامُ عَلَيَّ يَوْمَ وُلِدتُّ", { y: 220, size: 100 })}</>,

  "ia-truth": (k) => <>{NIGHT(k, 2331, 0.16)}{AR(k, "ذَٰلِكَ عِيسَى ابْنُ مَرْيَمَ", { y: 280, size: 120 })}{T(k, "the word of truth", { y: 520, d: 1 })}</>,
  "ia-noson": (k) => <>{GOLD(k, 2332, 0.2)}{AR(k, "مَا كَانَ لِلَّهِ أَن يَتَّخِذَ مِن وَلَدٍ سُبْحَانَهُ", { y: 300, size: 90 })}</>,
  "ia-adam": (k) => <>{B(k, "earth", { stars: 80, seed: 2333 })}<k.Ground color="#5a3a22" y={800} />{P(k, 550, { s: 0.85 })}{P(k, 1050, { s: 0.85 })}{T(k, "Adam: no father, no mother", { x: 550, y: 300, size: 28 })}{T(k, "'Isa: no father", { x: 1050, y: 300, size: 28, d: 1 })}</>,
  "ia-be": (k) => <>{GOLD(k, 2334, 0.22)}{AR(k, "كُن فَيَكُونُ", { y: 320, size: 180 })}</>,
  "ia-word": (k) => <>{NIGHT(k, 2335, 0.16)}<Book k={k} x={800} y={560} s={0.7} />{T(k, "His servant, His messenger, His word, a spirit from Him", { y: 180, size: 28 })}</>,
  "ia-touch": (k) => <>{GOLD(k, 2336)}{Maryam(k, 700, { s: 0.75 })}{Baby(k, 900, 640, 1)}<Rings x={k.X(800)} y={600} c="#fff4d6" n={2} />{T(k, "protected, mother and son", { y: 180 })}</>,

  "ia-clay": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{P(k, 550)}{ClayBird(k, 900, 640, "")}{T(k, "a bird shaped from clay", { y: 170 })}</>,
  "ia-fly": (k) => <>{B(k, "day", { sun: [1350, 160], rays: 0.12 })}<k.Ground color="#a8743f" y={800} />{P(k, 550)}{ClayBird(k, 1000, 360, "st-crow-fly")}{T(k, "by Allah's permission", { y: 170 })}</>,
  "ia-heal": (k) => <>{B(k, "dawn", { stars: 120, seed: 2343, rays: 0.16 })}<k.Ground color="#2a2018" y={800} />{P(k, 600)}{People(k, 1050, 3, { s: 0.6, gap: 120, fill: "#4a4a5a" })}{Glow(k, 1050, 560, 200)}{T(k, "the blind and the leper healed", { y: 170 })}</>,
  "ia-dead": (k) => <>{NIGHT(k, 2344, 0.18)}{P(k, 600)}{Dark(k, 1050, { pose: "kneel", s: 0.8 })}{Glow(k, 1050, 600, 220)}{T(k, "the dead raised, by Allah's permission", { y: 170 })}</>,
  "ia-tell": (k) => <>{B(k, "dusk", { stars: 60, seed: 2345 })}<k.Ground color="#2a2018" y={800} />{P(k, 500)}{E(k, "🍞", 1000, 520, { size: 60 })}{E(k, "🏠", 1200, 560, { size: 80, d: 0.5 })}{T(k, "what you eat, and what you store", { y: 170 })}</>,
  "ia-permission": (k) => <>{GOLD(k, 2346, 0.2)}{AR(k, "بِإِذْنِ اللَّهِ", { y: 300, size: 180 })}{T(k, "every miracle, by Allah's permission", { y: 560, d: 1 })}</>,

  "ia-injil": (k) => <>{GOLD(k, 2351, 0.2)}<Book k={k} x={800} y={540} />{AR(k, "وَآتَيْنَاهُ الْإِنجِيلَ", { y: 190, size: 110 })}</>,
  "ia-confirm": (k) => <>{NIGHT(k, 2352)}<Book k={k} x={560} y={560} s={0.6} /><Book k={k} x={1040} y={560} s={0.6} />{T(k, "Torah", { x: 560, y: 400 })}{T(k, "Injil", { x: 1040, y: 400, d: 0.8 })}{T(k, "confirming what came before", { y: 170 })}</>,
  "ia-helpers": (k) => <>{B(k, "dusk", { stars: 60, seed: 2353 })}<k.Ground color="#2a2018" y={800} />{P(k, 450)}{People(k, 1050, 6, { s: 0.55, gap: 80, fill: "#3a3a4a" })}{T(k, "\"who will help me for Allah?\"", { y: 170 })}</>,
  "ia-hawariyyun": (k) => <>{B(k, "dawn", { stars: 200, seed: 2354, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 12, { s: 0.42, gap: 100, fill: ISR })}{AR(k, "نَحْنُ أَنصَارُ اللَّهِ", { y: 220, size: 120 })}</>,
  "ia-humble": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Dunes k={k} />{P(k, 800, { cls: "st-walk" })}{T(k, "he owned almost nothing, and walked everywhere", { y: 170, size: 28 })}</>,
  "ia-bethelpers": (k) => <>{NIGHT(k, 2356, 0.16)}{People(k, 800, 8, { s: 0.45, gap: 150, fill: ISR })}{AR(k, "كُونُوا أَنصَارَ اللَّهِ", { y: 220, size: 120 })}</>,

  "ia-table": (k) => <>{B(k, "night", { stars: 240, seed: 2361 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 8, { s: 0.5, gap: 120, fill: "#3a3a4a" })}{T(k, "\"can your Lord send down a table from the sky?\"", { y: 170, size: 28 })}</>,
  "ia-fear": (k) => <>{B(k, "dusk", { stars: 60, seed: 2362 })}<k.Ground color="#2a2018" y={800} />{P(k, 500)}{People(k, 1050, 6, { s: 0.55, gap: 80, fill: "#3a3a4a" })}{T(k, "\"fear Allah, if you are believers\"", { x: 500, y: 300, size: 28 })}</>,
  "ia-hearts": (k) => <>{B(k, "dawn", { stars: 120, seed: 2363 })}<k.Ground color="#2a2018" y={800} />{People(k, 800, 6, { s: 0.55, gap: 130, fill: "#3a3a4a" })}{T(k, "\"so our hearts may be at rest\"", { y: 170 })}</>,
  "ia-pray": (k) => <>{NIGHT(k, 2364, 0.18)}{P(k, 800, { pose: "kneel" })}{AR(k, "اللَّهُمَّ رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً", { y: 210, size: 90 })}</>,
  "ia-sent": (k) => <>{B(k, "gold", { stars: 200, seed: 2365, rays: 0.22 })}<k.Ground color="#1a1406" y={820} />{SkyTable(k, 800, 380)}{People(k, 800, 9, { s: 0.42, gap: 150, y: 860, fill: ISR })}</>,
  "ia-warning": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} />{SkyTable(k, 800, 360)}{T(k, "\"whoever disbelieves after this…\"", { y: 640, fill: "#ff9a7a" })}</>,

  "ia-plot": (k) => <>{B(k, "night", { stars: 120, seed: 2371 })}<City k={k} x={800} w={1300} n={10} dark />{People(k, 800, 6, { s: 0.5, gap: 90, fill: "#140e0c" })}{T(k, "they plotted", { y: 170, fill: "#ff9a7a" })}</>,
  "ia-best-plan": (k) => <>{NIGHT(k, 2372, 0.18)}{AR(k, "وَاللَّهُ خَيْرُ الْمَاكِرِينَ", { y: 300, size: 120 })}</>,
  "ia-notkilled": (k) => <>{B(k, "night", { stars: 200, seed: 2373 })}<k.Ground color="#0c1712" y={820} />{AR(k, "وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ", { y: 260, size: 110 })}{T(k, "it was only made to look so to them", { y: 520, d: 1 })}</>,
  "ia-raised": (k) => <>{B(k, "night", { stars: 400, seed: 2374, rays: 0.2 })}{Rise(k, 800)}{AR(k, "بَل رَّفَعَهُ اللَّهُ إِلَيْهِ", { y: 160, size: 100 })}</>,
  "ia-wise": (k) => <>{GOLD(k, 2375, 0.2)}{AR(k, "وَكَانَ اللَّهُ عَزِيزًا حَكِيمًا", { y: 300, size: 110 })}</>,
  "ia-differ": (k) => <>{B(k, "dusk", { stars: 60, seed: 2376 })}<k.Ground color="#2a2018" y={800} />{People(k, 400, 4, { s: 0.5, gap: 70, fill: FOLK })}{People(k, 1200, 4, { s: 0.5, gap: 70, fill: FOLK })}<text x={k.X(800)} y="500" textAnchor="middle" fontSize="140" fill="#f3d58e" opacity=".3">?</text>{T(k, "they argued, with no real knowledge", { y: 170 })}</>,

  "ia-descend": (k) => <>{B(k, "dawn", { stars: 200, seed: 2381, rays: 0.22 })}<City k={k} x={700} w={1000} n={9} />{Minaret(k, 1150, 820)}{Glow(k, 1150, 220, 160)}{Angel(k, 1080, 200, 26)}{Angel(k, 1220, 200, 26, 0.4)}</>,
  "ia-just": (k) => <>{GOLD(k, 2382)}{P(k, 800)}<g className="st-appear" style={{ animationDelay: "1s" }}><path d={`M${k.X(800) - 200} 300 L${k.X(800) + 200} 300 M${k.X(800)} 300 L${k.X(800)} 440`} stroke="#d4a94c" strokeWidth="6" /></g>{T(k, "a just ruler", { y: 170 })}</>,
  "ia-wealth": (k) => <>{B(k, "day", { sun: [1350, 160] })}<City k={k} x={800} w={1300} n={10} />{People(k, 800, 7, { s: 0.42, gap: 170, y: 860, fill: ISR })}{T(k, "so much wealth that no one will take charity", { y: 170, size: 28 })}</>,
  "ia-dajjal": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} />{Dark(k, 1100, { s: 1, cls: "st-fade" })}{P(k, 500)}{Glow(k, 500, 560, 200)}{T(k, "the false messiah is defeated", { y: 170 })}</>,
  "ia-believe": (k) => <>{NIGHT(k, 2385, 0.16)}{People(k, 800, 12, { s: 0.38, gap: 110, y: 850, fill: ISR })}{AR(k, "لَيُؤْمِنَنَّ بِهِ قَبْلَ مَوْتِهِ", { y: 220, size: 100 })}</>,
  "ia-closest": (k) => <>{GOLD(k, 2386, 0.2)}{Glow(k, 600, 520, 140)}{Glow(k, 1000, 520, 140)}{T(k, "\"the prophets are brothers\"", { y: 200 })}</>,

  "ia-ahmad": (k) => <>{B(k, "gold", { stars: 240, seed: 2391, rays: 0.24 })}<k.Ground color="#1a1406" y={820} />{P(k, 500)}{Glow(k, 1100, 400, 240)}{AR(k, "اسْمُهُ أَحْمَدُ", { y: 220, size: 130 })}</>,
  "ia-day": (k) => <>{B(k, "night", { stars: 400, seed: 2392, rays: 0.2 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 14, { s: 0.36, gap: 100, y: 850, fill: ISR })}{T(k, "the Day of Judgment", { y: 170 })}</>,
  "ia-didyou": (k) => <>{NIGHT(k, 2393, 0.2)}{P(k, 800, { pose: "bow" })}{T(k, "\"did you tell people to worship you?\"", { y: 190 })}</>,
  "ia-glory": (k) => <>{NIGHT(k, 2394, 0.2)}{P(k, 800, { pose: "kneel" })}{AR(k, "سُبْحَانَكَ مَا يَكُونُ لِي أَنْ أَقُولَ مَا لَيْسَ لِي بِحَقٍّ", { y: 200, size: 80 })}</>,
  "ia-only": (k) => <>{GOLD(k, 2395, 0.2)}{AR(k, "أَنِ اعْبُدُوا اللَّهَ رَبِّي وَرَبَّكُمْ", { y: 300, size: 100 })}</>,
  "ia-forgive": (k) => <>{NIGHT(k, 2396, 0.18)}{AR(k, "إِن تُعَذِّبْهُمْ فَإِنَّهُمْ عِبَادُكَ", { y: 260, size: 100 })}{T(k, "the Prophet ﷺ wept, reciting this verse", { y: 520, size: 28, d: 1.2 })}</>,

  "ia-endcradle": (k) => <>{GOLD(k, 2397, 0.22)}{Cradle(k, 800, 780)}{AR(k, "إِنِّي عَبْدُ اللَّهِ", { y: 240, size: 140 })}</>,
  "ia-endreturn": (k) => <>{B(k, "dawn", { stars: 200, seed: 2398, rays: 0.2 })}<City k={k} x={700} w={1000} n={9} />{Minaret(k, 1150, 820)}{Glow(k, 1150, 220, 180)}</>,
  nextmuhammad: (k) => <>{B(k, "night", { stars: 400, seed: 2400, rays: 0.2 })}<Dunes k={k} /><Kaaba k={k} x={800} y={800} s={0.8} />{Glow(k, 800, 380, 260)}{AR(k, "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ", { y: 170, size: 90 })}</>,
  "ia-endnext": (k) => <>{B(k, "night", { stars: 360, seed: 2399, moon: [1300, 140] })}<Dunes k={k} />{T(k, "six centuries of silence, and then, in Makkah…", { y: 200, size: 32 })}</>,
};

export { Mihrab, Maryam, Baby };
