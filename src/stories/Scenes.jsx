// Animated scenes for the stories, drawn with SVG and CSS (no video, no images).
// People are shown only as faceless silhouettes; angels only as light;
// Iblis only as fire and smoke.
import { useMemo } from "react";

const W = 1600, H = 900;

// On tall phone screens only the middle of the 16:9 scene is visible, so the
// "actors" are pulled towards the centre and made a little smaller.
let NARROW = false;
const X = (x) => (NARROW ? 800 + (x - 800) * 0.34 : x);
const S = (s) => (NARROW ? s * 0.62 : s);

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
      <filter id="st-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
      <filter id="st-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
  );
}

function Stars({ n = 140, seed = 1, h = H }) {
  const stars = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: n }, () => ({ x: r() * W, y: r() * h, s: r() * 2.2 + 0.4, d: r() * 5 }));
  }, [n, seed, h]);
  return <g>{stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" className="st-tw" style={{ animationDelay: `${s.d}s` }} />)}</g>;
}

// A faceless figure. Origin is at the feet. pose: stand | kneel | bow
export function Figure({ x, y, s = 1, pose = "stand", fill = "url(#st-figure)", className = "", glow = true }) {
  x = X(x); s = S(s);
  return (
    <g className={className}><g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow && <ellipse cx="0" cy={pose === "stand" ? -140 : -80} rx="120" ry="170" fill="url(#st-glow)" opacity=".35" />}
      {pose === "stand" && (
        <>
          <circle cx="0" cy="-262" r="26" fill={fill} />
          <path d="M-18 -232 C-50 -226 -64 -198 -68 -156 L-84 0 L84 0 L68 -156 C64 -198 50 -226 18 -232 Z" fill={fill} />
        </>
      )}
      {pose === "kneel" && (
        <>
          <circle cx="6" cy="-170" r="25" fill={fill} />
          <path d="M-14 -142 C-48 -136 -60 -110 -62 -70 C-64 -40 -80 -20 -84 0 L76 0 C70 -24 60 -40 58 -70 C56 -110 44 -136 24 -142 Z" fill={fill} />
          <path d="M-40 -120 C-60 -150 -58 -190 -40 -205 M48 -120 C66 -150 64 -190 48 -205" stroke={fill} strokeWidth="16" strokeLinecap="round" fill="none" />
        </>
      )}
      {pose === "bow" && (
        <>
          <circle cx="70" cy="-62" r="24" fill={fill} />
          <path d="M-70 0 C-74 -60 -40 -110 20 -100 C60 -94 70 -70 60 -40 L50 0 Z" fill={fill} />
        </>
      )}
    </g></g>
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
  return <path d={`M0 ${y} C300 ${y - 40} 600 ${y + 20} 900 ${y - 10} C1200 ${y - 40} 1400 ${y} ${W} ${y - 20} L${W} ${H} L0 ${H} Z`} fill={color} />;
}

function Tree({ x, y, s = 1, glow = false, className = "" }) {
  x = X(x); s = S(s);
  return (
    <g className={className}><g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow && <circle cx="0" cy="-230" r="260" fill="url(#st-glow)" opacity=".45" className="st-pulse" />}
      <path d="M-14 0 C-10 -80 -18 -140 -6 -200 L6 -200 C18 -140 10 -80 14 0 Z" fill="#3a2516" />
      <path d="M-4 -150 C-50 -170 -80 -200 -100 -230 M4 -170 C50 -190 80 -220 96 -250" stroke="#3a2516" strokeWidth="10" fill="none" strokeLinecap="round" />
      <g className="st-sway">
        <circle cx="-90" cy="-260" r="80" fill="#1f6f50" />
        <circle cx="70" cy="-280" r="90" fill="#22805c" />
        <circle cx="-10" cy="-330" r="100" fill="#2a9468" />
        <circle cx="-40" cy="-220" r="70" fill="#1b5e44" />
        <circle cx="60" cy="-210" r="66" fill="#1f6f50" />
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
};

function Sky({ kind = "night" }) {
  const [a, b] = SKIES[kind];
  return (
    <>
      <linearGradient id={`st-sky-${kind}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
      <rect width={W} height={H} fill={`url(#st-sky-${kind})`} />
    </>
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
          <path d="M-20 780 C300 740 520 820 820 780 C1120 740 1300 820 1620 770" stroke="#8fe0ff" strokeWidth="26" fill="none" strokeDasharray="40 30" className="st-river" opacity=".85" />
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
    default:
      return <Sky kind="night" />;
  }
}

export default function Scene({ art, narrow }) {
  NARROW = narrow ?? (typeof window !== "undefined" && window.innerWidth < 700);
  return (
    <svg className="st-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Art art={art} />
    </svg>
  );
}
