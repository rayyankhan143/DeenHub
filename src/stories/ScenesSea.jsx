// Animated scenes for Ilyas, al-Yasa' and Yunus. Same rules as the other
// scene files: people only as faceless silhouettes, angels only as light, and
// the Prophet Muhammad ﷺ is never drawn. The shared pieces arrive as `k`.
import { Clouds, Mountain, Book, Sea, Rain, Statue } from "./ScenesMore.jsx";
import { B, Dunes, P, Dark, People, T, AR, Glow, Hill, Palms, Wind, City, Birds } from "./ScenesProphets.jsx";
import { E } from "./ScenesFamily.jsx";
import { Shine } from "./ScenesEgypt.jsx";

const Flash = () => <rect width="1600" height="900" fill="#fff4d6" className="st-flash" />;
const Dim = (o = 0.4) => <rect width="1600" height="900" fill="#000" opacity={o} />;
const ISR = "url(#st-figure)";
const FOLK = "#2a2422";
const NIGHT = (k, seed, rays = 0.12) => <>{B(k, "night", { stars: 300, seed, rays })}<k.Ground color="#0c1712" y={820} /></>;

// The idol Ba'l: a big statue with horns of gold.
const Baal = (k, x = 800, y = 800, s = 1.3) => <><Statue k={k} x={x} y={y} s={s} /><path d={`M${k.X(x) - 70 * s} ${y - 330 * s} q-40 -60 -10 -110 M${k.X(x) + 70 * s} ${y - 330 * s} q40 -60 10 -110`} stroke="#d4a94c" strokeWidth={10 * s} fill="none" strokeLinecap="round" /></>;
// A sailing ship on the sea.
function Ship({ k, x = 800, y = 640, s = 1, cls = "st-bob", tilt = 0 }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className={cls}><g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
      <path d="M-300 -30 L300 -30 L240 70 L-240 70 Z" fill="#5a3a20" />
      <path d="M-300 -30 L300 -30" stroke="#c9a46a" strokeWidth="6" />
      {[-140, 120].map((mx) => <g key={mx}><path d={`M${mx} -30 L${mx} -360`} stroke="#3a2a14" strokeWidth="12" /><path d={`M${mx + 6} -350 C${mx + 140} -280 ${mx + 140} -140 ${mx + 6} -80 Z`} fill="#e8dcc0" opacity=".9" /></g>)}
      {[-220, -100, 20, 160].map((cx) => <rect key={cx} x={cx} y="-70" width="60" height="40" fill="#8a6a3a" />)}
    </g></g>
  );
}
// A great whale, with an open mouth if `open`.
function Whale({ k, x = 800, y = 640, s = 1, open = false, cls = "st-bob", glowIn = false }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className={cls}><g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-420 0 C-380 -170 140 -200 300 -60 L460 -150 L430 0 L460 150 L300 60 C140 200 -380 170 -420 0 Z" fill="#1d2a3a" />
      <path d="M-380 40 C-200 120 100 120 260 50" stroke="#3a4a5a" strokeWidth="10" fill="none" />
      {open && <path d="M-420 0 L-300 -50 L-300 50 Z" fill="#05080c" />}
      {glowIn && <circle cx="-100" cy="0" r="70" fill="url(#st-glow)" className="st-pulse" />}
      <circle cx="-300" cy="-60" r="10" fill="#9fb4c8" />
    </g></g>
  );
}
// Lots being drawn: arrows in a bowl, one rising.
const Lots = (k, x = 800, y = 640) => <g>{[-60, -30, 0, 30, 60].map((o, i) => <path key={o} d={`M${k.X(x) + o} ${y} L${k.X(x) + o * 1.4} ${y - 160}`} stroke="#c9a46a" strokeWidth="6" className={i === 2 ? "st-lift" : ""} />)}<path d={`M${k.X(x) - 120} ${y} C${k.X(x) - 100} ${y + 80} ${k.X(x) + 100} ${y + 80} ${k.X(x) + 120} ${y} Z`} fill="#6b4a2e" /></g>;
// Three darknesses: night, the deep sea, and the belly of the whale.
const Darks = (k) => <>{[0, 1, 2].map((i) => <rect key={i} x="0" y="0" width="1600" height="900" fill="#000" opacity=".28" className="st-appear" style={{ animationDelay: `${i * 0.9}s` }} />)}</>;
// A gourd plant with broad leaves, giving shade.
const Gourd = (k, x = 1000, y = 800) => <g className="st-grow" style={{ transformOrigin: `${k.X(x)}px ${y}px` }}><path d={`M${k.X(x)} ${y} C${k.X(x) - 40} ${y - 160} ${k.X(x) - 200} ${y - 240} ${k.X(x) - 340} ${y - 260}`} stroke="#3f6a3a" strokeWidth="12" fill="none" />{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={k.X(x) - 40 - i * 55} cy={y - 150 - i * 22} rx="70" ry="44" fill={i % 2 ? "#4f8a3a" : "#5fa04a"} transform={`rotate(${-20 + i * 8} ${k.X(x) - 40 - i * 55} ${y - 150 - i * 22})`} />)}<ellipse cx={k.X(x) - 120} cy={y - 40} rx="50" ry="34" fill="#c9b04a" /></g>;
// A beach: sand meeting the sea.
const Shore = (k, y = 780) => <><path d={`M0 ${y} C400 ${y - 30} 900 ${y + 20} 1600 ${y - 10} L1600 900 L0 900 Z`} fill="#d9b77a" /><path d={`M0 ${y + 40} C300 ${y + 20} 600 ${y + 50} 900 ${y + 30}`} stroke="#9fd8ff" strokeWidth="10" fill="none" className="st-wave" opacity=".6" /></>;
// A mantle passing from one figure to another (succession).
const Mantle = (k, x0 = 600, x1 = 1000, y = 520) => <path d={`M${k.X(x0)} ${y} C${k.X((x0 + x1) / 2)} ${y - 120} ${k.X((x0 + x1) / 2)} ${y - 120} ${k.X(x1)} ${y}`} stroke="#f3d58e" strokeWidth="5" fill="none" strokeDasharray="1600" className="st-draw" />;

export const SEA_SCENES = {
  /* ---------------- Ilyas ---------------- */
  "il-sent": (k) => <>{NIGHT(k, 1901, 0.14)}{P(k, 800)}{Glow(k, 800, 560, 220)}{AR(k, "وَإِنَّ إِلْيَاسَ لَمِنَ الْمُرْسَلِينَ", { y: 200, size: 100 })}</>,
  "il-land": (k) => <>{B(k, "dusk", { stars: 60, seed: 1902 })}<Mountain k={k} x={400} w={900} h={460} color="#2a2a30" /><Mountain k={k} x={1250} w={900} h={520} color="#24242a" /><City k={k} x={800} w={900} n={8} />{T(k, "after Sulayman, a people who forgot", { y: 160 })}</>,
  "il-baal": (k) => <>{B(k, "fire", { stars: 20, seed: 1903 })}<k.Ground color="#1a0a06" y={800} />{Baal(k)}{People(k, 800, 8, { s: 0.45, gap: 160, y: 860, pose: "bow", fill: FOLK })}{T(k, "Ba'l", { y: 140, size: 48, fill: "#ff9a7a" })}</>,
  "il-baalbek": (k) => <>{B(k, "dusk", { stars: 80, seed: 1904 })}<Hill k={k} x={800} h={260} w={1400} color="#3a3020" />{[500, 650, 800, 950, 1100].map((x, i) => <rect key={x} x={k.X(x) - 22} y={360} width="44" height="420" fill="#c9a46a" className="st-rise-tall" style={{ animationDelay: `${i * 0.15}s` }} />)}{T(k, "some scholars link it to Baalbek", { y: 170, size: 30 })}</>,
  "il-rich": (k) => <>{B(k, "gold", { stars: 100, seed: 1905 })}<k.Ground color="#1a1406" y={820} />{Baal(k, 1150, 800, 1)}{People(k, 500, 6, { s: 0.5, gap: 80, fill: FOLK })}{T(k, "gold, offerings, festivals", { x: 500, y: 300 })}</>,
  "il-family": (k) => <>{NIGHT(k, 1906)}{P(k, 800)}{People(k, 800, 4, { s: 0.4, gap: 320, fill: "#4a4a5a", d: 0.5 })}{T(k, "from the line of Harun, scholars say", { y: 170, size: 30 })}</>,

  "il-fear": (k) => <>{B(k, "dusk", { stars: 40, seed: 1911 })}<k.Ground color="#2a2018" y={800} />{P(k, 450)}{Glow(k, 450, 560, 180)}{People(k, 1150, 7, { s: 0.55, gap: 70, fill: FOLK })}{AR(k, "أَلَا تَتَّقُونَ", { y: 220, size: 120 })}</>,
  "il-call": (k) => <>{B(k, "fire", { stars: 20, seed: 1912 })}<k.Ground color="#1a0a06" y={800} />{Baal(k, 1150, 800, 1)}{P(k, 450)}{AR(k, "أَتَدْعُونَ بَعْلًا", { y: 200, size: 110 })}</>,
  "il-best": (k) => <>{NIGHT(k, 1913, 0.18)}{AR(k, "وَتَذَرُونَ أَحْسَنَ الْخَالِقِينَ", { y: 300, size: 100 })}{Glow(k, 800, 600, 220)}</>,
  "il-made": (k) => <>{B(k, "dusk", { stars: 30, seed: 1914 })}<k.Ground color="#2a2018" y={800} />{Baal(k, 800, 800, 1.1)}{People(k, 400, 2, { s: 0.6, gap: 90, fill: FOLK })}{T(k, "made by their own hands", { y: 170 })}</>,
  "il-lord": (k) => <>{B(k, "dawn", { stars: 200, seed: 1915, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 9, { s: 0.38, gap: 150, y: 850, fill: "#3a3a4a" })}{AR(k, "اللَّهَ رَبَّكُمْ وَرَبَّ آبَائِكُمُ الْأَوَّلِينَ", { y: 220, size: 90 })}</>,
  "il-signs": (k) => <>{B(k, "day", { sun: [1350, 160] })}<Hill k={k} x={800} h={260} w={1500} color="#3f6a3a" /><Birds k={k} n={6} x={600} y={260} />{T(k, "who made the rain, the crops, you?", { y: 170 })}</>,

  "il-deny": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} /><k.Ground color="#14110e" y={800} />{P(k, 400, { s: 0.85 })}{People(k, 1100, 9, { s: 0.6, gap: 70, fill: "#140e0c", cls: "st-pushback" })}{AR(k, "فَكَذَّبُوهُ", { y: 220, size: 120 })}</>,
  "il-alone": (k) => <>{B(k, "night", { stars: 260, seed: 1922 })}<Mountain k={k} x={800} w={1300} h={520} color="#1b1a20" />{P(k, 800, { s: 0.6, y: 540 })}{Glow(k, 800, 420, 120)}{T(k, "one voice against a whole land", { y: 170 })}</>,
  "il-brought": (k) => <>{B(k, "fire", { stars: 0, seed: 1923 })}{Dim(0.35)}<k.Ground color="#0a0505" y={800} />{People(k, 800, 9, { s: 0.5, gap: 120, fill: "#0a0605" })}{AR(k, "فَإِنَّهُمْ لَمُحْضَرُونَ", { y: 220, size: 110 })}</>,
  "il-sincere": (k) => <>{B(k, "dawn", { stars: 220, seed: 1924, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 5, { s: 0.5, gap: 120, fill: ISR })}{AR(k, "إِلَّا عِبَادَ اللَّهِ الْمُخْلَصِينَ", { y: 220, size: 100 })}</>,
  "il-few": (k) => <>{B(k, "dusk", { stars: 60, seed: 1925 })}<k.Ground color="#2a2018" y={800} />{People(k, 400, 3, { s: 0.5, gap: 70, fill: ISR })}{People(k, 1100, 12, { s: 0.45, gap: 50, fill: FOLK })}{T(k, "the few who were sincere", { y: 170 })}</>,
  "il-steady": (k) => <>{NIGHT(k, 1926, 0.14)}{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 640, 220)}{T(k, "he kept calling, and kept praying", { y: 180 })}</>,

  "il-salam": (k) => <>{B(k, "gold", { stars: 240, seed: 1931, rays: 0.2 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{Shine(k, 800, 520, 260)}{AR(k, "سَلَامٌ عَلَىٰ إِلْ يَاسِينَ", { y: 200, size: 110 })}</>,
  "il-later": (k) => <>{B(k, "night", { stars: 340, seed: 1932 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 12, { s: 0.36, gap: 120, y: 850, fill: ISR, d: 0.3 })}{T(k, "remembered by later generations", { y: 180 })}</>,
  "il-good": (k) => <>{B(k, "dawn", { stars: 200, seed: 1933, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{AR(k, "إِنَّا كَذَٰلِكَ نَجْزِي الْمُحْسِنِينَ", { y: 260, size: 100 })}{P(k, 800, { s: 0.7 })}</>,
  "il-believing": (k) => <>{NIGHT(k, 1934, 0.16)}{AR(k, "إِنَّهُ مِنْ عِبَادِنَا الْمُؤْمِنِينَ", { y: 280, size: 100 })}{Glow(k, 800, 600, 200)}</>,
  "il-names": (k) => <>{B(k, "gold", { stars: 120, seed: 1935 })}<k.Ground color="#1a1406" y={820} />{T(k, "Ilyas", { x: 500, y: 420, size: 60 })}{T(k, "Il-Yasin", { x: 1100, y: 420, size: 60, d: 1.4 })}{T(k, "two forms of one name, many scholars say", { y: 620, size: 28, d: 2 })}</>,
  "il-row": (k) => <>{NIGHT(k, 1936)}{["Zakariyya", "Yahya", "'Isa", "Ilyas"].map((n, i) => <g key={n}>{Glow(k, k.narrow ? 800 : 300 + i * 333, 620, 70)}{T(k, n, { x: k.narrow ? 800 : 300 + i * 333, y: k.narrow ? 300 + i * 70 : 520, size: 30, d: i * 0.5 })}</g>)}{T(k, "all among the righteous", { y: 160 })}</>,

  "il-alive": (k) => <>{B(k, "dusk", { stars: 80, seed: 1941 })}<Dunes k={k} />{Dark(k, 600, { s: 0.6 })}{Dark(k, 1000, { s: 0.6 })}<text x={k.X(800)} y="420" textAnchor="middle" fontSize="180" fill="#ff9a7a" opacity=".35">?</text>{T(k, "\"still alive, meeting al-Khidr\"?", { y: 170, fill: "#ff9a7a" })}</>,
  "il-notsound": (k) => <>{NIGHT(k, 1942)}<Book k={k} x={800} y={540} s={0.7} />{T(k, "Ibn Kathir: not authentic", { y: 170 })}</>,
  "il-rule": (k) => <>{B(k, "night", { stars: 260, seed: 1943, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{T(k, "neither believe nor deny", { y: 380, size: 44 })}{T(k, "say: we believe in Allah and what He revealed", { y: 470, size: 28, d: 1 })}</>,
  "il-enough": (k) => <>{B(k, "gold", { stars: 160, seed: 1944, rays: 0.16 })}<k.Ground color="#1a1406" y={820} /><Book k={k} x={800} y={540} s={0.9} />{T(k, "what Allah told us is enough", { y: 170 })}</>,

  "il-idols": (k) => <>{B(k, "dusk", { stars: 40, seed: 1951 })}<City k={k} x={800} w={1300} n={10} />{["💰", "📱", "⭐", "👑"].map((e, i) => <g key={e}>{E(k, e, 300 + i * 333, 420, { size: 90, d: i * 0.4 })}</g>)}{T(k, "new idols have new names", { y: 170 })}</>,
  "il-desire": (k) => <>{NIGHT(k, 1952)}{AR(k, "أَفَرَأَيْتَ مَنِ اتَّخَذَ إِلَٰهَهُ هَوَاهُ", { y: 300, size: 90 })}{P(k, 800, { s: 0.7 })}</>,
  "il-crowd": (k) => <>{B(k, "dusk", { stars: 30, seed: 1953 })}<k.Ground color="#2a2018" y={800} />{People(k, 800, 13, { s: 0.45, gap: 90, fill: FOLK })}{P(k, 800, { s: 0.6, y: 860 })}{Glow(k, 800, 700, 120)}{T(k, "be the one who stays true", { y: 170 })}</>,
  "il-endsalam": (k) => <>{B(k, "gold", { stars: 260, seed: 1954, rays: 0.2 })}<k.Ground color="#1a1406" y={820} />{AR(k, "سَلَامٌ عَلَىٰ إِلْ يَاسِينَ", { y: 300, size: 120 })}</>,
  "il-endnext": (k) => <>{B(k, "dawn", { stars: 120, seed: 1955, rays: 0.12 })}<k.Ground color="#2a2018" y={800} />{P(k, 600)}{P(k, 1000, { s: 0.85 })}{Mantle(k, 640, 960)}{T(k, "one who carried on after him", { y: 170 })}</>,
  nextalyasa: (k) => <>{NIGHT(k, 1956, 0.16)}{Glow(k, 800, 560, 240)}{AR(k, "وَكُلٌّ مِّنَ الْأَخْيَارِ", { y: 260, size: 110 })}{P(k, 800, { s: 0.7 })}</>,

  /* ---------------- al-Yasa' ---------------- */
  "ya-named": (k) => <>{NIGHT(k, 2001, 0.14)}{["Isma'il", "al-Yasa'", "Yunus", "Lut"].map((n, i) => <g key={n}>{Glow(k, k.narrow ? 800 : 300 + i * 333, 640, 80)}{P(k, k.narrow ? 500 + i * 200 : 300 + i * 333, { s: 0.5 })}{T(k, n, { x: k.narrow ? 500 + i * 200 : 300 + i * 333, y: 420, size: 28, d: i * 0.5 })}</g>)}</>,
  "ya-preferred": (k) => <>{B(k, "gold", { stars: 200, seed: 2002, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{AR(k, "وَكُلًّا فَضَّلْنَا عَلَى الْعَالَمِينَ", { y: 260, size: 100 })}{P(k, 800, { s: 0.75 })}</>,
  "ya-best": (k) => <>{B(k, "gold", { stars: 180, seed: 2003, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{AR(k, "وَاذْكُرْ إِسْمَاعِيلَ وَالْيَسَعَ", { y: 230, size: 100 })}{Glow(k, 800, 600, 200)}</>,
  "ya-two": (k) => <>{NIGHT(k, 2004)}<Book k={k} x={800} y={540} s={0.8} />{T(k, "two verses, two lists of prophets", { y: 170 })}</>,
  "ya-honest": (k) => <>{B(k, "night", { stars: 260, seed: 2005 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { s: 0.7 })}<text x={k.X(800)} y="420" textAnchor="middle" fontSize="200" fill="#f3d58e" opacity=".25">?</text>{T(k, "no authentic hadith tells his story", { y: 170 })}</>,
  "ya-greatness": (k) => <>{B(k, "dawn", { stars: 220, seed: 2006, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 7, { s: 0.42, gap: 150, fill: ISR })}{T(k, "named by Allah: that is the honour", { y: 180 })}</>,

  "ya-student": (k) => <>{B(k, "dusk", { stars: 60, seed: 2011 })}<k.Ground color="#2a2018" y={800} />{P(k, 600)}{P(k, 1000, { s: 0.8 })}{T(k, "historians: he walked with Ilyas", { y: 170 })}</>,
  "ya-after": (k) => <>{B(k, "dawn", { stars: 120, seed: 2012, rays: 0.12 })}<k.Ground color="#2a2018" y={800} />{P(k, 600, { s: 0.7, cls: "st-fade" })}{P(k, 1000)}{Mantle(k, 640, 960)}{T(k, "and carried on after him", { y: 170 })}</>,
  "ya-people": (k) => <>{B(k, "day", { sun: [1350, 160] })}<City k={k} x={800} w={1300} n={10} />{P(k, 400)}{People(k, 1000, 6, { s: 0.45, gap: 90, fill: "#3a3a4a" })}{T(k, "calling Bani Isra'il back to the Torah", { y: 170, size: 30 })}</>,
  "ya-elisha": (k) => <>{NIGHT(k, 2014)}{T(k, "al-Yasa'", { x: 500, y: 420, size: 56 })}{T(k, "Elisha", { x: 1100, y: 420, size: 56, d: 1.2 })}{T(k, "the same prophet, many scholars say", { y: 600, size: 28, d: 2 })}</>,
  "ya-careful": (k) => <>{B(k, "gold", { stars: 120, seed: 2015 })}<k.Ground color="#1a1406" y={820} /><Book k={k} x={800} y={540} s={0.7} />{T(k, "neither believe nor deny those tales", { y: 170 })}</>,

  "ya-heirs": (k) => <>{B(k, "night", { stars: 300, seed: 2021, rays: 0.14 })}<k.Ground color="#0c1712" y={820} /><Book k={k} x={800} y={420} s={0.6} />{People(k, 800, 7, { s: 0.42, gap: 150, pose: "kneel", fill: ISR })}{T(k, "scholars are the heirs of the prophets", { y: 160, size: 30 })}</>,
  "ya-fiqh": (k) => <>{B(k, "dawn", { stars: 200, seed: 2022, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel" })}<Book k={k} x={800} y={460} s={0.4} />{T(k, "Allah gives understanding to whoever He wants good for", { y: 170, size: 26 })}</>,
  "ya-teacher": (k) => <>{B(k, "dusk", { stars: 40, seed: 2023 })}<k.Ground color="#2a2018" y={800} />{P(k, 500)}{People(k, 1000, 4, { s: 0.5, gap: 90, pose: "kneel", fill: "#3a3a4a" })}{T(k, "find a good teacher", { y: 170 })}</>,
  "ya-carry": (k) => <>{B(k, "gold", { stars: 160, seed: 2024, rays: 0.14 })}<k.Ground color="#1a1406" y={820} />{People(k, 800, 4, { s: 0.6, gap: 220, fill: ISR })}{Mantle(k, 400, 600, 540)}{Mantle(k, 650, 900, 540)}{Mantle(k, 920, 1180, 540)}{T(k, "pass it on", { y: 170 })}</>,
  "ya-quiet": (k) => <>{NIGHT(k, 2025)}{P(k, 800, { pose: "kneel" })}{Glow(k, 800, 640, 200)}{T(k, "quiet work, counted by Allah", { y: 180 })}</>,
  "ya-endbest": (k) => <>{B(k, "gold", { stars: 240, seed: 2026, rays: 0.2 })}<k.Ground color="#1a1406" y={820} />{AR(k, "وَكُلٌّ مِّنَ الْأَخْيَارِ", { y: 300, size: 120 })}</>,
  "ya-endnext": (k) => <>{B(k, "storm", { stars: 0 })}{Sea({ k, level: 680, storm: true })}<Ship k={k} x={800} y={640} s={0.8} tilt={-6} /></>,
  nextyunus: (k) => <>{B(k, "night", { stars: 200, seed: 2028 })}{Sea({ k, level: 620 })}<Whale k={k} x={800} y={720} s={0.9} glowIn /></>,

  /* ---------------- Yunus ---------------- */
  "yn-nineveh": (k) => <>{B(k, "dusk", { stars: 60, seed: 2101 })}<path d={`M0 820 C400 790 1000 850 1600 800`} stroke="#4fa3d1" strokeWidth="40" fill="none" opacity=".7" /><City k={k} x={800} w={1300} n={11} />{T(k, "Nineveh, by the river Tigris", { y: 160 })}</>,
  "yn-many": (k) => <>{B(k, "day", { sun: [1350, 160] })}<k.Ground color="#a8743f" y={800} />{People(k, 800, 16, { s: 0.36, gap: 90, y: 840, fill: FOLK })}{T(k, "100,000 or more", { y: 200, size: 56 })}</>,
  "yn-matta": (k) => <>{NIGHT(k, 2103, 0.14)}{P(k, 800)}{Glow(k, 800, 560, 220)}{T(k, "Yunus, son of Matta", { y: 180, size: 40 })}</>,
  "yn-dhunnun": (k) => <>{B(k, "night", { stars: 220, seed: 2104 })}{Sea({ k, level: 620 })}<Whale k={k} x={800} y={720} s={0.7} />{AR(k, "ذَا النُّونِ", { y: 240, size: 140 })}</>,
  "yn-better": (k) => <>{B(k, "gold", { stars: 200, seed: 2105, rays: 0.16 })}<k.Ground color="#1a1406" y={820} />{Glow(k, 800, 540, 160)}{T(k, "\"don't say I am better than Yunus\"", { y: 200, size: 32 })}</>,
  "yn-call": (k) => <>{B(k, "dusk", { stars: 40, seed: 2106 })}<k.Ground color="#2a2018" y={800} />{P(k, 450)}{Glow(k, 450, 560, 160)}{People(k, 1100, 8, { s: 0.55, gap: 70, fill: FOLK })}{T(k, "worship Allah alone", { x: 450, y: 300 })}</>,

  "yn-refuse": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} /><City k={k} x={1100} w={800} n={7} dark />{P(k, 400, { s: 0.85 })}{People(k, 1100, 8, { s: 0.55, gap: 70, fill: "#140e0c", cls: "st-pushback" })}</>,
  "yn-anger": (k) => <>{B(k, "fire", { stars: 20, seed: 2112 })}<Dunes k={k} tint={1} />{P(k, 800, { cls: "st-walk" })}{AR(k, "إِذ ذَّهَبَ مُغَاضِبًا", { y: 220, size: 110 })}</>,
  "yn-thought": (k) => <>{B(k, "dusk", { stars: 60, seed: 2113 })}<Dunes k={k} />{P(k, 1100, { s: 0.7, cls: "st-walk" })}<City k={k} x={300} w={500} n={5} />{T(k, "he left before Allah told him to", { y: 170 })}</>,
  "yn-waiting": (k) => <>{NIGHT(k, 2114)}<City k={k} x={800} w={1300} n={10} lit={false} />{T(k, "a prophet's job is to wait for Allah's command", { y: 170, size: 28 })}</>,
  "yn-patience": (k) => <>{B(k, "dawn", { stars: 200, seed: 2115, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{AR(k, "فَاصْبِرْ لِحُكْمِ رَبِّكَ", { y: 260, size: 110 })}{P(k, 800, { s: 0.7 })}</>,
  "yn-companion": (k) => <>{B(k, "night", { stars: 240, seed: 2116 })}{Sea({ k, level: 640 })}<Whale k={k} x={900} y={740} s={0.6} />{AR(k, "وَلَا تَكُن كَصَاحِبِ الْحُوتِ", { y: 220, size: 100 })}</>,

  "yn-port": (k) => <>{B(k, "dusk", { sun: [1300, 300, 90] })}{Sea({ k, level: 700 })}<Ship k={k} x={1000} y={680} s={0.8} />{P(k, 400, { s: 0.8 })}<k.Ground color="#5a4a3a" y={800} /></>,
  "yn-laden": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Sea({ k, level: 690 })}<Ship k={k} x={800} y={670} s={1} />{T(k, "a ship loaded to the brim", { y: 160 })}</>,
  "yn-storm": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} />{Sea({ k, level: 640, storm: true })}<Rain k={k} n={80} heavy /><Ship k={k} x={800} y={620} s={0.9} cls="st-bob-hard" tilt={-10} /><Flash /></>,
  "yn-lots": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} />{Dim(0.3)}{Lots(k, 800, 680)}{People(k, 800, 5, { s: 0.45, gap: 220, y: 860, fill: FOLK })}{T(k, "they drew lots", { y: 170 })}</>,
  "yn-lost": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} />{Dim(0.2)}{Lots(k, 800, 680)}{T(k, "it fell on Yunus, three times, some reports say", { y: 170, size: 28 })}</>,
  "yn-sea": (k) => <>{B(k, "storm", { stars: 0 })}{Sea({ k, level: 600, storm: true })}<Ship k={k} x={1200} y={600} s={0.6} tilt={-8} />{P(k, 600, { s: 0.6, y: 640, cls: "st-fall-down" })}</>,

  "yn-swallow": (k) => <>{B(k, "night", { stars: 60, seed: 2131 })}{Sea({ k, level: 520, color: "#08243a" })}<Whale k={k} x={800} y={680} s={1.2} open />{T(k, "swallowed by a great fish", { y: 170 })}</>,
  "yn-blame": (k) => <>{B(k, "night", { stars: 0, seed: 2132 })}{Sea({ k, level: 300, color: "#061a2a" })}<Whale k={k} x={800} y={560} s={1.3} glowIn />{AR(k, "وَهُوَ مُلِيمٌ", { y: 180, size: 120 })}</>,
  "yn-three": (k) => <>{B(k, "night", { stars: 120, seed: 2133 })}{Sea({ k, level: 400, color: "#061a2a" })}<Whale k={k} x={800} y={620} s={1.1} glowIn />{Darks(k)}{T(k, "night · the deep sea · the whale", { y: 170 })}</>,
  "yn-alive": (k) => <>{B(k, "night", { stars: 0, seed: 2134 })}<rect width="1600" height="900" fill="#05080c" />{Glow(k, 800, 520, 200)}{P(k, 800, { pose: "kneel", s: 0.8 })}{T(k, "alive, in the darkness", { y: 200 })}</>,
  "yn-sounds": (k) => <>{B(k, "night", { stars: 0, seed: 2135 })}<rect width="1600" height="900" fill="#05080c" />{[0, 1, 2].map((i) => <circle key={i} cx={k.X(800)} cy="480" r="300" fill="none" stroke="#9fd8ff" strokeWidth="2" className="st-ripple" style={{ animationDelay: `${i * 0.8}s` }} />)}{T(k, "the sea itself praising Allah", { y: 200 })}</>,
  "yn-allah": (k) => <>{B(k, "night", { stars: 0, seed: 2136 })}<rect width="1600" height="900" fill="#05080c" />{P(k, 800, { pose: "kneel", s: 0.8 })}{Glow(k, 800, 620, 160)}{T(k, "but Allah hears in every darkness", { y: 200 })}</>,

  "yn-dua": (k) => <>{B(k, "night", { stars: 0, seed: 2141 })}<rect width="1600" height="900" fill="#05080c" />{P(k, 800, { pose: "kneel", s: 0.8 })}<path d={`M${k.X(800)} 560 L${k.X(800)} 0`} stroke="#f3d58e" strokeWidth="4" strokeDasharray="1600" className="st-draw" />{AR(k, "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ", { y: 220, size: 100 })}</>,
  "yn-wronged": (k) => <>{B(k, "night", { stars: 0, seed: 2142 })}<rect width="1600" height="900" fill="#05080c" />{P(k, 800, { pose: "bow", s: 0.8 })}{Glow(k, 800, 640, 180)}{AR(k, "إِنِّي كُنتُ مِنَ الظَّالِمِينَ", { y: 220, size: 100 })}</>,
  "yn-answer": (k) => <>{B(k, "gold", { stars: 200, seed: 2143, rays: 0.2 })}{Glow(k, 800, 500, 320)}{AR(k, "فَاسْتَجَبْنَا لَهُ", { y: 260, size: 130 })}<Flash /></>,
  "yn-saved": (k) => <>{B(k, "dawn", { stars: 160, seed: 2144, rays: 0.16 })}{Sea({ k, level: 620 })}<Whale k={k} x={800} y={720} s={0.8} cls="st-float" />{AR(k, "وَنَجَّيْنَاهُ مِنَ الْغَمِّ", { y: 220, size: 110 })}</>,
  "yn-believers": (k) => <>{B(k, "dawn", { stars: 200, seed: 2145, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 9, { s: 0.42, gap: 150, pose: "kneel", fill: ISR })}{AR(k, "وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ", { y: 220, size: 100 })}</>,
  "yn-anyone": (k) => <>{B(k, "night", { stars: 320, seed: 2146, rays: 0.12 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 5, { s: 0.5, gap: 220, pose: "kneel", fill: ISR })}{T(k, "the du'a of Dhun-Nun, for anyone in distress", { y: 170, size: 28 })}</>,

  "yn-tasbih": (k) => <>{B(k, "night", { stars: 0, seed: 2151 })}<rect width="1600" height="900" fill="#05080c" />{P(k, 800, { pose: "kneel", s: 0.8 })}{AR(k, "فَلَوْلَا أَنَّهُ كَانَ مِنَ الْمُسَبِّحِينَ", { y: 220, size: 90 })}</>,
  "yn-forever": (k) => <>{B(k, "night", { stars: 30, seed: 2152 })}{Sea({ k, level: 400, color: "#061a2a" })}<Whale k={k} x={800} y={620} s={1} />{T(k, "he would have stayed there until the Day of Resurrection", { y: 170, size: 26 })}</>,
  "yn-shore": (k) => <>{B(k, "dawn", { sun: [1350, 300, 90] })}{Sea({ k, level: 720 })}{Shore(k, 780)}{P(k, 700, { pose: "kneel", s: 0.7, y: 820 })}<Whale k={k} x={1300} y={760} s={0.4} /></>,
  "yn-sick": (k) => <>{B(k, "desert", { sun: [1300, 200, 120] })}{Shore(k, 760)}{P(k, 800, { pose: "kneel", s: 0.7, y: 820 })}{T(k, "weak and sick, on an empty shore", { y: 170 })}</>,
  "yn-gourd": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Shore(k, 760)}{Gourd(k, 1100, 820)}{P(k, 800, { pose: "kneel", s: 0.7, y: 820 })}{T(k, "a gourd plant, grown for him", { y: 170 })}</>,
  "yn-heal": (k) => <>{B(k, "dawn", { stars: 120, seed: 2156, rays: 0.16 })}{Shore(k, 760)}{Gourd(k, 1100, 820)}{P(k, 800, { s: 0.75, y: 820 })}{Glow(k, 800, 620, 200)}</>,

  "yn-return": (k) => <>{B(k, "dawn", { sun: [1350, 200] })}<k.Ground color="#a8743f" y={800} /><City k={k} x={1100} w={800} n={8} />{P(k, 400, { cls: "st-walk" })}{T(k, "back to Nineveh", { y: 170 })}</>,
  "yn-repented": (k) => <>{B(k, "dawn", { stars: 200, seed: 2162, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{People(k, 800, 14, { s: 0.38, gap: 100, y: 850, pose: "kneel", fill: ISR })}{T(k, "they had all believed", { y: 180 })}</>,
  "yn-only": (k) => <>{NIGHT(k, 2163, 0.16)}{AR(k, "إِلَّا قَوْمَ يُونُسَ لَمَّا آمَنُوا", { y: 280, size: 100 })}<City k={k} x={800} w={1300} n={10} /></>,
  "yn-lifted": (k) => <>{B(k, "storm", { stars: 0 })}<Clouds k={k} y={60} /><City k={k} x={800} w={1300} n={10} />{Glow(k, 800, 300, 300, "st-fade")}{T(k, "the punishment was lifted", { y: 480 })}</>,
  "yn-enjoy": (k) => <>{B(k, "day", { sun: [1350, 160] })}{Palms(k, [200, 400, 1200, 1400])}<City k={k} x={800} w={900} n={8} />{AR(k, "فَمَتَّعْنَاهُمْ إِلَىٰ حِينٍ", { y: 200, size: 100 })}</>,
  "yn-chosen": (k) => <>{B(k, "gold", { stars: 220, seed: 2166, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{P(k, 800)}{Shine(k, 800, 540, 240)}{AR(k, "فَاجْتَبَاهُ رَبُّهُ", { y: 200, size: 120 })}</>,

  "yn-nevergive": (k) => <>{B(k, "dusk", { stars: 60, seed: 2171 })}<k.Ground color="#2a2018" y={800} />{P(k, 500)}{People(k, 1100, 6, { s: 0.5, gap: 80, fill: FOLK })}{T(k, "don't give up on people too soon", { y: 170 })}</>,
  "yn-admit": (k) => <>{NIGHT(k, 2172, 0.14)}{P(k, 800, { pose: "bow" })}{Glow(k, 800, 660, 200)}{T(k, "he blamed himself, not Allah", { y: 180 })}</>,
  "yn-dark": (k) => <>{B(k, "night", { stars: 0, seed: 2173 })}<rect width="1600" height="900" fill="#05080c" />{Glow(k, 800, 500, 140)}{T(k, "no darkness is too deep for Allah", { y: 200 })}</>,
  "yn-ease": (k) => <>{B(k, "dawn", { stars: 200, seed: 2174, rays: 0.18 })}<k.Ground color="#0c1712" y={820} />{AR(k, "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", { y: 280, size: 120 })}</>,
  "yn-taif": (k) => <>{B(k, "dusk", { stars: 80, seed: 2175 })}<Hill k={k} x={800} h={300} w={1500} color="#4a3a2a" />{Palms(k, [300, 1300])}{Glow(k, 600, 600, 120)}{P(k, 1000, { s: 0.75 })}{T(k, "\"from the town of the righteous man Yunus\"", { y: 170, size: 28 })}</>,
  "yn-endwhale": (k) => <>{B(k, "night", { stars: 300, seed: 2176, rays: 0.14 })}{Sea({ k, level: 620 })}<Whale k={k} x={800} y={720} s={0.9} glowIn />{AR(k, "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ", { y: 220, size: 100 })}</>,
  "yn-endpeople": (k) => <>{B(k, "dawn", { sun: [1350, 200] })}<City k={k} x={800} w={1300} n={10} />{People(k, 800, 12, { s: 0.36, gap: 120, y: 860, fill: ISR })}{T(k, "a whole city, saved by turning back", { y: 170 })}</>,
  "yn-endnext": (k) => <>{B(k, "night", { stars: 320, seed: 2177, rays: 0.16 })}<k.Ground color="#0c1712" y={820} />{P(k, 800, { pose: "kneel", s: 0.8 })}{Glow(k, 800, 640, 220)}{T(k, "an old man in the mihrab, praying in secret", { y: 170, size: 30 })}</>,
  nextzakariyya: (k) => <>{B(k, "gold", { stars: 220, seed: 2178, rays: 0.18 })}<k.Ground color="#1a1406" y={820} />{P(k, 800, { pose: "kneel" })}{E(k, "🍇", 1150, 520, { size: 70, d: 1 })}{E(k, "🍎", 1250, 600, { size: 60, d: 1.3 })}{AR(k, "ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُ زَكَرِيَّا", { y: 200, size: 90 })}</>,
};

export { Ship, Whale, Shore };
