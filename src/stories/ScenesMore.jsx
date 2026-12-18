// Animated scenes for the stories of Idris and Nuh. Same rules as Scenes.jsx:
// people only as faceless silhouettes, no faces anywhere. The shared pieces
// (Figure, Sky, Stars…) are passed in as `k` so this file doesn't import
// Scenes.jsx back.
import { useGait } from "./Live.jsx";

const FONT = "Plus Jakarta Sans, sans-serif";
const AR = "Amiri Quran, Amiri, serif";

/* ---------------- Building blocks ---------------- */
function Label({ k, x, y, children, size = 30, fill = "#fff4d6", d = 0, anchor = "middle" }) {
  return <text x={k.X(x)} y={y} textAnchor={anchor} fill={fill} fontSize={k.narrow ? size * 0.75 : size} fontFamily={FONT} fontWeight="700" className="st-appear" style={{ animationDelay: `${d}s` }}>{children}</text>;
}

function Glyph({ k, text, y = 300, size = 110, fill = "#f3d58e", d = 0.6 }) {
  return <text x="800" y={y} textAnchor="middle" direction="rtl" fill={fill} fontSize={k.narrow ? size * 0.62 : size} fontFamily={AR} className="st-salam" style={{ animationDelay: `${d}s` }}>{text}</text>;
}

// A row of people. Walking, running and stepping back are done per person
// (each with its own feet and a small delay), so a crowd never slides as one.
const MOVE = /\b(st-walk|st-run-lr|st-pushback)\b/;
function Crowd({ k, x, y = 780, n = 5, s = 0.55, gap = 90, fill = "#2a2422", pose = "stand", className = "", d = 0, from }) {
  const m = className.match(MOVE);
  const rest = className.replace(MOVE, "").trim();
  const dir = x > 800 ? -1 : 1;
  return (
    <g className={rest}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} className={m ? "" : "st-appear"} style={m ? undefined : { animationDelay: `${d + i * 0.12}s` }}>
          <k.Figure x={x + (i - (n - 1) / 2) * gap} y={y + (i % 2) * 14} s={s * (0.92 + (i % 3) * 0.06)} pose={pose} fill={fill} glow={false} className={m ? m[1] : ""} from={from} dir={from != null ? (from > 0 ? -1 : 1) : dir} d={d + (dir > 0 ? n - 1 - i : i) * 0.18 + ((i * 37) % 10) / 40} />
        </g>
      ))}
    </g>
  );
}

function Statue({ k, x, y = 780, s = 1, label, d = 0 }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className="st-appear" style={{ animationDelay: `${d}s` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-70" y="-30" width="140" height="30" fill="#4b4f57" />
        <path d="M-40 -30 L-48 -200 C-48 -230 48 -230 48 -200 L40 -30 Z" fill="url(#st-stone)" />
        <ellipse cx="0" cy="-250" rx="34" ry="40" fill="url(#st-stone)" />
        {label && <text y="44" textAnchor="middle" fill="#cfd4dc" fontSize="34" fontFamily={FONT} fontWeight="700">{label}</text>}
      </g>
    </g>
  );
}

function House({ k, x, y = 780, s = 1, lit = true }) {
  x = k.X(x); s = k.S(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-70" y="-110" width="140" height="110" fill="#2b2118" />
      <path d="M-86 -108 L0 -170 L86 -108 Z" fill="#3a2c1f" />
      <rect x="-18" y="-70" width="36" height="40" rx="4" fill={lit ? "#ffd27a" : "#1a140e"} className={lit ? "st-tw" : ""} />
    </g>
  );
}

function Lamp({ k, x, y, s = 1, d = 0 }) {
  x = k.X(x); s = k.S(s);
  return (
    <g className="st-appear" style={{ animationDelay: `${d}s` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cx="0" cy="-60" r="110" fill="url(#st-glow)" opacity=".7" className="st-pulse" />
        <path d="M-60 0 C-60 -30 60 -30 60 0 C40 20 -40 20 -60 0 Z" fill="#b8893a" />
        <path d="M50 -8 L95 -26 L60 6 Z" fill="#b8893a" />
        <path className="st-flicker" d="M88 -30 C100 -60 96 -80 90 -100 C80 -80 74 -60 88 -30 Z" fill="#ffd27a" />
      </g>
    </g>
  );
}

function Book({ k, x = 800, y = 600, s = 1, glow = true, faded = false }) {
  x = k.X(x); s = k.S(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={faded ? 0.45 : 1}>
      {glow && <circle cx="0" cy="-80" r="300" fill="url(#st-glow)" opacity=".55" className="st-pulse" />}
      <path d="M0 0 C-80 -30 -200 -30 -280 0 L-280 -220 C-200 -250 -80 -250 0 -220 Z" fill="#f6ead0" />
      <path d="M0 0 C80 -30 200 -30 280 0 L280 -220 C200 -250 80 -250 0 -220 Z" fill="#efe0bf" />
      <path d="M0 0 L0 -220" stroke="#c9ad78" strokeWidth="4" />
      {!faded && [0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <path d={`M-240 ${-180 + i * 34} L-40 ${-184 + i * 34}`} stroke="#8a6a3a" strokeWidth="5" strokeLinecap="round" strokeDasharray="220" className="st-draw" style={{ animationDelay: `${0.4 + i * 0.3}s` }} />
          <path d={`M40 ${-184 + i * 34} L240 ${-180 + i * 34}`} stroke="#8a6a3a" strokeWidth="5" strokeLinecap="round" strokeDasharray="220" className="st-draw" style={{ animationDelay: `${1.9 + i * 0.3}s` }} />
        </g>
      ))}
    </g>
  );
}

function Heavens({ k, level = 0, figure = false }) {
  const cx = 800, cy = 1000;
  return (
    <g>
      {Array.from({ length: 7 }, (_, i) => {
        const r = 230 + i * 105;
        const on = i + 1 === level;
        return (
          <g key={i} className="st-appear" style={{ animationDelay: `${i * 0.25}s` }}>
            <path d={`M${cx - r * (k.narrow ? 0.5 : 1.25)} ${cy} A ${r * (k.narrow ? 0.5 : 1.25)} ${r} 0 0 1 ${cx + r * (k.narrow ? 0.5 : 1.25)} ${cy}`} fill="none" stroke={on ? "#f3d58e" : "#9fd8ff"} strokeOpacity={on ? 0.95 : 0.25} strokeWidth={on ? 6 : 2} className={on ? "st-pulse" : ""} />
            <text x={cx} y={cy - r + 30} textAnchor="middle" fill={on ? "#f3d58e" : "#9fd8ff"} fillOpacity={on ? 1 : 0.4} fontSize={on ? 30 : 20} fontFamily={FONT} fontWeight="700">{i + 1}</text>
          </g>
        );
      })}
      {figure && level > 0 && (
        <g className="st-rise-star"><circle cx={cx} cy={cy - (230 + (level - 1) * 105) - 60} r="10" fill="#fff" /><circle cx={cx} cy={cy - (230 + (level - 1) * 105) - 60} r="90" fill="url(#st-glow)" className="st-pulse" /></g>
      )}
    </g>
  );
}

function Scale({ k, tilt = 0, x = 800, y = 640, s = 1, left = "", right = "" }) {
  x = k.X(x); s = k.S(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-14 0 L14 0 L6 -330 L-6 -330 Z" fill="#c9a24a" />
      <rect x="-90" y="0" width="180" height="22" rx="8" fill="#a5823a" />
      <g className="st-tilt" style={{ "--tilt": `${tilt}deg`, transformOrigin: "0 -320px" }}>
        <rect x="-300" y="-326" width="600" height="12" rx="6" fill="#e0bf6a" />
        {[[-280, left, "#fff4d6"], [280, right, "#cfd4dc"]].map(([px, t, c]) => (
          <g key={px}>
            <path d={`M${px} -320 L${px - 70} -190 M${px} -320 L${px + 70} -190`} stroke="#e0bf6a" strokeWidth="3" />
            <path d={`M${px - 90} -190 C${px - 60} -150 ${px + 60} -150 ${px + 90} -190 Z`} fill="#e0bf6a" />
            {t && <text x={px} y="-210" textAnchor="middle" fill={c} fontSize="28" fontFamily={FONT} fontWeight="700">{t}</text>}
          </g>
        ))}
      </g>
    </g>
  );
}

function Sea({ k, level = 700, storm = false, rising = false, color = "#0e3a52" }) {
  const wave = (y, amp, c, o, cls, d) => {
    let p = `M-1600 ${y}`;
    for (let x = -1600; x < 3200; x += 200) p += ` Q${x + 50} ${y - amp} ${x + 100} ${y} T${x + 200} ${y}`;
    p += ` L3200 1200 L-1600 1200 Z`;
    return <path d={p} fill={c} opacity={o} className={cls} style={{ animationDelay: `${d}s` }} />;
  };
  const a = storm ? 70 : 18;
  return (
    <g className={rising ? "st-water-rise" : ""}>
      {wave(level - (storm ? 60 : 20), a * 1.3, "#1b5673", 0.6, storm ? "st-wave st-wave-slow" : "st-wave st-wave-slow", 0)}
      {wave(level, a, color, 0.9, "st-wave", -1.5)}
      {wave(level + (storm ? 70 : 30), a * 0.8, "#082436", 1, "st-wave st-wave-fast", -0.7)}
    </g>
  );
}

function Rain({ k, n = 90, heavy = false, seed = 7 }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const r = k.rng(i + seed * 100);
        const x = r() * 1700 - 50, y = -200 + r() * 300;
        return <path key={i} d={`M${x} ${y} l${heavy ? -22 : -10} ${heavy ? 90 : 60}`} stroke="#bfe3ff" strokeOpacity={heavy ? 0.6 : 0.4} strokeWidth={heavy ? 3 : 2} className="st-rain" style={{ animationDelay: `${r() * 1.2}s`, animationDuration: `${(heavy ? 0.6 : 1) + r() * 0.4}s` }} />;
      })}
    </g>
  );
}

function Clouds({ k, dark = true, y = 120 }) {
  return (
    <g className="st-cloud-drift">
      {[[200, 0, 1.2], [620, 30, 1.5], [1060, -10, 1.3], [1420, 40, 1.1]].map(([x, dy, s], i) => (
        <g key={i} transform={`translate(${x} ${y + dy}) scale(${s})`}>
          {[[-80, 10, 70], [0, -20, 95], [90, 5, 75], [30, 30, 80]].map(([cx, cy, r], j) => <circle key={j} cx={cx} cy={cy} r={r} fill={dark ? "#1c2430" : "#e8eef5"} opacity={dark ? 0.95 : 0.25} />)}
        </g>
      ))}
    </g>
  );
}

function Mountain({ k, x, y = 900, w = 700, h = 520, color = "#1b2420", snow = false }) {
  x = k.X(x); w = k.narrow ? w * 0.6 : w;
  return (
    <g>
      <path d={`M${x - w / 2} ${y} L${x - w * 0.08} ${y - h} L${x + w * 0.06} ${y - h + 30} L${x + w / 2} ${y} Z`} fill={color} />
      {snow && <path d={`M${x - w * 0.15} ${y - h + 110} L${x - w * 0.08} ${y - h} L${x + w * 0.06} ${y - h + 30} L${x + w * 0.12} ${y - h + 100} Z`} fill="#cfd8d4" opacity=".5" />}
    </g>
  );
}

// The ark, drawn simply: a hull of planks with a house on top.
// stage 0 = ribs only, 1 = half-planked, 2 = finished.
function Ark({ k, x = 800, y = 700, s = 1, stage = 2, className = "" }) {
  x = k.X(x); s = k.S(s);
  const hull = "M-420 -120 L420 -120 C400 -40 330 0 240 10 L-240 10 C-330 0 -400 -40 -420 -120 Z";
  return (
    <g className={className}><g transform={`translate(${x} ${y}) scale(${s})`}>
      {stage === 0 && Array.from({ length: 9 }, (_, i) => {
        const px = -360 + i * 90;
        return <path key={i} d={`M${px} -120 C${px} -60 ${px * 0.7} 0 ${px * 0.55} 10`} stroke="#8a5a35" strokeWidth="12" fill="none" strokeLinecap="round" className="st-appear" style={{ animationDelay: `${i * 0.2}s` }} />;
      })}
      {stage === 0 && <path d="M-260 10 L260 10" stroke="#6b4426" strokeWidth="16" strokeLinecap="round" />}
      {stage >= 1 && <path d={hull} fill="#5d3b22" />}
      {stage >= 1 && Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={`M${-410 + i * 14} ${-100 + i * 24} L${410 - i * 14} ${-100 + i * 24}`} stroke="#3d2616" strokeWidth="4" className={stage === 1 ? "st-appear" : ""} style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      {stage >= 1 && Array.from({ length: 12 }, (_, i) => <circle key={`n${i}`} cx={-330 + i * 60} cy={-60 + (i % 2) * 24} r="5" fill="#c9cfd6" className="st-tw" style={{ animationDelay: `${i * 0.25}s` }} />)}
      {stage === 2 && (
        <>
          <rect x="-200" y="-260" width="400" height="140" fill="#6b4426" />
          <path d="M-230 -258 L0 -330 L230 -258 Z" fill="#4a2e1a" />
          {[-130, -40, 50, 140].map((wx) => <rect key={wx} x={wx - 18} y="-220" width="36" height="34" rx="4" fill="#ffd27a" opacity=".85" />)}
        </>
      )}
    </g></g>
  );
}

function SunMoon({ k, x = 1300, y = 200, moon = false, r = 70 }) {
  x = k.X(x);
  return moon ? (
    <g><circle cx={x} cy={y} r={r * 2.2} fill="url(#st-orb)" opacity=".35" /><circle cx={x} cy={y} r={r} fill="#f4f1e6" /><circle cx={x + r * 0.4} cy={y - r * 0.2} r={r * 0.9} fill="#0b1a33" opacity=".9" /></g>
  ) : (
    <g><circle cx={x} cy={y} r={r * 2.6} fill="url(#st-glow)" opacity=".6" className="st-pulse" /><circle cx={x} cy={y} r={r} fill="#ffd89a" /></g>
  );
}

function Path({ k }) {
  return (
    <g>
      <path d={`M${k.X(560)} 900 L${k.X(770)} 430 L${k.X(830)} 430 L${k.X(1040)} 900 Z`} fill="#2b3a33" />
      <path d={`M${k.X(800)} 900 L${k.X(800)} 440`} stroke="#f3d58e" strokeOpacity=".5" strokeWidth="5" strokeDasharray="24 26" className="st-dash" />
      <circle cx="800" cy="400" r="160" fill="url(#st-glow)" className="st-pulse" />
    </g>
  );
}

const Rings = ({ x = 800, y = 450, c = "#f3d58e", n = 3 }) => Array.from({ length: n }, (_, i) => <circle key={i} cx={x} cy={y} r="300" fill="none" stroke={c} strokeWidth="2" className="st-ripple" style={{ animationDelay: `${i * 1.2}s` }} />);

// An animal drawn as one picture rises and falls a little with each step.
function Plod({ children }) {
  const g = useGait(0.3);
  if (!g) return children;
  const u = Math.max(g.feet[0].up, g.feet[1].up);
  return <g transform={`translate(0 ${-Math.round(u * 0.25 * 10) / 10})`}>{children}</g>;
}

function Animals({ k, items, y = 800, fromX = 1500, toX = 900 }) {
  return (
    <g>
      {items.map((e, i) => (
        <k.Walk key={i} from={k.X(fromX) - k.X(toX) + i * 40} delay={0.3 + i * 0.5} speed={k.narrow ? 70 : 130}>
          <Plod><text x={k.X(toX) + (i % 2) * 60 - (i >> 1) * 4} y={y - (i % 2) * 6} fontSize={k.narrow ? 46 : 64} textAnchor="middle" transform={fromX > toX ? undefined : `scale(-1 1) translate(${-2 * (k.X(toX) + (i % 2) * 60 - (i >> 1) * 4)} 0)`}>{e}</text></Plod>
        </k.Walk>
      ))}
    </g>
  );
}

const Nuh = (k, props) => <k.Figure x={props.x ?? 600} y={props.y ?? 780} s={props.s ?? 0.95} pose={props.pose || "stand"} className={props.className || ""} />;

/* ---------------- The scenes ---------------- */
export const MORE = {
  /* ===== Idris ===== */
  generations: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Stars n={80} seed={101} h={420} />
      <SunMoon k={k} x={1300} y={220} />
      <k.Ground color="#1d1a12" y={760} />
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i} className="st-appear" style={{ animationDelay: `${(i % 6) * 0.4 + Math.floor(i / 6) * 1.4}s` }}>
          <k.Figure x={140 + i * 75} y={760 + (i % 3) * 20} s={0.26 + (i % 4) * 0.05} fill={i % 3 ? "#d9c59a" : "#f2dfb4"} glow={false} />
        </g>
      ))}
    </>
  ),
  onecommunity: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={140} seed={102} /><k.Rays y={-80} o={0.08} />
      <k.Ground color="#0c1712" y={790} />
      <circle cx="800" cy="520" r="150" fill="url(#st-glow)" className="st-pulse" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = Math.PI + (i / 9) * Math.PI;
        return <k.Figure key={i} x={800 + Math.cos(a) * 560} y={790 + Math.sin(a) * -60} s={0.4} pose="bow" glow={false} fill="#f2dfb4" />;
      })}
    </>
  ),
  centuries: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={180} seed={103} />
      <k.Ground color="#0b130f" y={800} />
      {Array.from({ length: 10 }, (_, i) => <Lamp key={i} k={k} x={160 + i * 142} y={720 - i * 34} s={0.75 - i * 0.04} d={i * 0.45} />)}
      <Label k={k} x={800} y={160} size={46} fill="#f3d58e" d={4.6}>10 centuries</Label>
    </>
  ),
  lamp: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={120} seed={104} /><k.Ground color="#0c1712" y={790} />
      <k.Figure x={430} y={790} s={0.85} /><k.Figure x={1170} y={790} s={0.65} />
      <path d={`M${k.X(500)} 520 C${k.X(700)} 380 ${k.X(900)} 380 ${k.X(1100)} 560`} stroke="#f3d58e" strokeOpacity=".5" strokeWidth="3" strokeDasharray="10 14" fill="none" className="st-dash" />
      <g className="st-float"><Lamp k={k} x={800} y={460} s={0.8} /></g>
    </>
  ),
  book: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={100} seed={105} /><k.Rays y={-80} o={0.1} />
      <Book k={k} y={720} s={1.1} />
      <Glyph k={k} text="إِدْرِيس" y={290} size={130} />
    </>
  ),
  when: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={150} seed={106} />
      <path d={`M${k.X(160)} 470 L${k.X(1440)} 470`} stroke="#f3d58e" strokeOpacity=".5" strokeWidth="4" strokeDasharray="1300" className="st-draw" />
      {[["Adam", 160, 0], ["?", 620, 1], ["Idris", 900, 1.6], ["Nuh", 1440, 2.4]].map(([n, x, d]) => (
        <g key={n} className="st-appear" style={{ animationDelay: `${0.4 + d}s` }}>
          <circle cx={k.X(x)} cy="470" r={n === "Idris" ? 22 : 14} fill={n === "?" ? "#7aa0c4" : "#fff4d6"} className={n === "Idris" ? "st-pulse" : ""} />
          {n === "Idris" && <circle cx={k.X(x)} cy="470" r="90" fill="url(#st-glow)" />}
          <text x={k.X(x)} y="550" textAnchor="middle" fill="#fff4d6" fontSize={k.narrow ? 24 : 34} fontFamily={FONT} fontWeight="700">{n}</text>
        </g>
      ))}
      <Label k={k} x={900} y={380} size={26} fill="#9fd8ff" d={3}>Allah knows best</Label>
    </>
  ),
  scroll: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={107} /><k.Rays y={-80} n={11} o={0.1} />
      <Book k={k} y={740} s={1.05} />
      <Glyph k={k} text="صِدِّيقًا نَّبِيًّا" y={280} size={100} />
    </>
  ),
  twoplaces: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={100} seed={108} />
      <Book k={k} x={k.narrow ? 160 : 480} y={700} s={0.7} /><Book k={k} x={k.narrow ? 1440 : 1120} y={700} s={0.7} />
      <Label k={k} x={k.narrow ? 160 : 480} y={420} size={36} fill="#f3d58e" d={0.8}>Maryam</Label>
      <Label k={k} x={k.narrow ? 1440 : 1120} y={420} size={36} fill="#f3d58e" d={1.4}>al-Anbiya</Label>
    </>
  ),
  company: (k) => {
    const names = ["Zakariyya", "Yahya", "'Isa", "Ibrahim", "Musa", "Harun", "Isma'il", "Idris"];
    return (
      <>
        <k.Sky kind="night" /><k.Stars n={160} seed={109} />
        {names.map((n, i) => {
          const x = k.narrow ? 800 + (i % 2 ? 120 : -120) : 160 + i * 182;
          const y = k.narrow ? 170 + i * 80 : 470 + Math.sin(i * 0.9) * 60;
          const me = n === "Idris";
          return (
            <g key={n} className="st-appear" style={{ animationDelay: `${0.3 + i * 0.45}s` }}>
              <circle cx={x} cy={y} r={me ? 20 : 12} fill="#fff4d6" className={me ? "st-pulse" : ""} />
              {me && <circle cx={x} cy={y} r="100" fill="url(#st-glow)" />}
              <text x={x} y={y + (k.narrow ? 8 : 60)} dx={k.narrow ? (i % 2 ? 30 : -30) : 0} textAnchor={k.narrow ? (i % 2 ? "start" : "end") : "middle"} fill={me ? "#f3d58e" : "#fff4d6"} fontSize={me ? 32 : 24} fontFamily={FONT} fontWeight="700">{n}</text>
            </g>
          );
        })}
      </>
    );
  },
  silence: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={200} seed={110} />
      <Book k={k} y={740} s={1} faded glow={false} />
      {Array.from({ length: 7 }, (_, i) => { const r = k.rng(i + 1100); return <text key={i} x={k.X(300 + r() * 1000)} y={250 + r() * 250} fill="#9fd8ff" fontSize={40 + r() * 40} fontFamily={FONT} className="st-cycle" style={{ animationDelay: `${r() * 5}s` }}>?</text>; })}
    </>
  ),
  honest: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={140} seed={111} /><k.Ground color="#0c1712" y={790} />
      <Book k={k} x={800} y={640} s={0.75} />
      <Lamp k={k} x={360} y={760} s={0.8} /><Lamp k={k} x={1240} y={760} s={0.8} d={0.4} />
    </>
  ),
  siddiq: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={120} seed={112} /><k.Rays y={-80} o={0.12} />
      <k.Ground color="#1a1406" y={800} />
      <k.Figure x={800} y={800} s={0.9} />
      <Glyph k={k} text="صِدِّيق" y={250} size={140} />
    </>
  ),
  path: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Stars n={100} seed={113} h={380} />
      <k.Ground color="#14201b" y={600} />
      <Path k={k} />
      <g className="st-approach-rev"><k.Figure x={800} y={860} s={0.6} /></g>
      <Label k={k} x={800} y={200} size={30} fill="#f3d58e" d={1}>truth → righteousness → Paradise</Label>
    </>
  ),
  withtruthful: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={140} seed={114} /><k.Ground color="#0c1712" y={790} />
      <circle cx="800" cy="560" r="330" fill="url(#st-glow)" opacity=".5" className="st-pulse" />
      <Crowd k={k} x={800} y={790} n={5} s={0.6} gap={130} fill="url(#st-figure)" />
    </>
  ),
  blessed: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={160} seed={115} /><k.Rays y={-80} n={11} o={0.1} />
      {["Prophets", "Truthful", "Martyrs", "Righteous"].map((n, i) => {
        const x = k.narrow ? 800 : 320 + i * 320, y = k.narrow ? 220 + i * 150 : 440;
        return (
          <g key={n} className="st-appear" style={{ animationDelay: `${0.4 + i * 0.6}s` }}>
            <circle cx={x} cy={y} r="110" fill="url(#st-glow)" className="st-pulse" />
            <circle cx={x} cy={y} r="16" fill="#fff" />
            <text x={x} y={y + 70} textAnchor="middle" fill="#fff4d6" fontSize="30" fontFamily={FONT} fontWeight="700">{n}</text>
          </g>
        );
      })}
    </>
  ),
  dayoftruth: (k) => (
    <>
      <k.Sky kind="garden" /><k.Rays y={-80} n={13} o={0.12} />
      <path d="M0 640 C400 600 800 680 1200 620 C1400 600 1500 630 1600 620 L1600 900 L0 900 Z" fill="#14563f" />
      {[0, 1].map((i) => <path key={i} d={`M-50 ${720 + i * 60} C400 ${680 + i * 60} 800 ${780 + i * 60} 1650 ${700 + i * 60}`} stroke="#9fd8ff" strokeOpacity=".6" strokeWidth="10" fill="none" strokeDasharray="30 20" className="st-river" />)}
      <k.Tree x={300} y={660} s={0.8} /><k.Tree x={1300} y={650} s={0.9} glow />
    </>
  ),
  patient: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={150} seed={116} /><k.Ground color="#0c1712" y={790} />
      <k.Figure x={800} y={790} s={0.9} pose="kneel" />
      <Glyph k={k} text="صَبْر" y={260} size={150} />
    </>
  ),
  steady: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Ground color="#1d1a12" y={790} />
      {Array.from({ length: 24 }, (_, i) => { const r = k.rng(i + 1160); return <path key={i} d={`M${-200 - r() * 400} ${200 + r() * 500} l220 ${-10 + r() * 20}`} stroke="#cfe3ef" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" className="st-wind" style={{ animationDelay: `${r() * 3}s` }} />; })}
      <k.Figure x={800} y={790} s={1} />
      <circle cx={k.X(800)} cy="560" r="230" fill="none" stroke="#f3d58e" strokeOpacity=".4" strokeWidth="3" />
    </>
  ),
  withpatient: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={117} /><k.Ground color="#0c1712" y={790} />
      <path d={`M${k.X(760)} -20 L${k.X(840)} -20 L${k.X(960)} 790 L${k.X(640)} 790 Z`} fill="#f3d58e" opacity=".14" className="st-beam" />
      <k.Figure x={800} y={790} s={1} pose="bow" />
    </>
  ),
  tested: (k) => (
    <>
      <k.Sky kind="storm" /><Clouds k={k} /><Rain k={k} n={70} />
      <k.Ground color="#14110c" y={790} />
      <k.Tree x={300} y={790} s={0.6} className="st-tremble" />
      <k.Figure x={900} y={790} s={0.9} />
    </>
  ),
  return: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={118} /><k.Ground color="#0c1712" y={790} />
      <k.Figure x={800} y={790} s={0.85} pose="kneel" />
      <path d={`M${k.X(800)} 560 L${k.X(800)} 80`} stroke="#f3d58e" strokeOpacity=".4" strokeWidth="4" strokeDasharray="6 18" className="st-dash" />
      <Glyph k={k} text="إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" y={200} size={70} />
    </>
  ),
  measure: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={60} seed={119} />
      <k.Ground color="#1a1406" y={800} />
      {Array.from({ length: 80 }, (_, i) => { const r = k.rng(i + 1190); return <circle key={i} cx={k.X(500 + r() * 600)} cy={-20 - r() * 200} r={3 + r() * 5} fill="#ffe9a8" className="st-lightrain" style={{ animationDelay: `${r() * 4}s` }} />; })}
      <k.Figure x={800} y={800} s={0.85} pose="kneel" />
    </>
  ),
  mercy: (k) => (
    <>
      <k.Sky kind="garden" /><k.Rays y={-80} n={11} o={0.14} />
      <k.Ground color="#0f2e22" y={800} />
      {[520, 800, 1080].map((x, i) => <g key={x}><circle cx={k.X(x)} cy="620" r="170" fill="url(#st-glow)" className="st-pulse" style={{ animationDelay: `${i * 0.6}s` }} /><k.Figure x={x} y={800} s={0.6} glow={false} /></g>)}
      <Glyph k={k} text="رَحْمَة" y={240} size={120} />
    </>
  ),
  righteous: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={140} seed={120} /><k.Rays y={-80} o={0.1} />
      <k.Ground color="#0c1712" y={790} />
      <Crowd k={k} x={800} y={790} n={6} s={0.55} gap={170} fill="url(#st-figure)" pose="bow" />
    </>
  ),
  favoured: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={140} seed={121} />
      <path d={`M${k.X(140)} 470 C${k.X(500)} 380 ${k.X(1100)} 380 ${k.X(1460)} 470`} stroke="#f3d58e" strokeWidth="4" fill="none" strokeDasharray="1600" className="st-draw" />
      {[["Adam", 140, 470], ["Nuh", 560, 410], ["Ibrahim", 1040, 410], ["Isra'il", 1460, 470]].map(([n, x, y], i) => (
        <g key={n} className="st-appear" style={{ animationDelay: `${0.5 + i * 0.8}s` }}>
          <circle cx={k.X(x)} cy={y} r="16" fill="#fff4d6" /><circle cx={k.X(x)} cy={y} r="80" fill="url(#st-glow)" />
          <text x={k.X(x)} y={y + 66} textAnchor="middle" fill="#fff4d6" fontSize={k.narrow ? 22 : 32} fontFamily={FONT} fontWeight="700">{n}</text>
        </g>
      ))}
    </>
  ),
  weeping: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={122} /><k.Ground color="#0c1712" y={790} />
      <Crowd k={k} x={800} y={790} n={4} s={0.7} gap={220} fill="url(#st-figure)" pose="bow" />
      {Array.from({ length: 30 }, (_, i) => { const r = k.rng(i + 1220); return <circle key={i} cx={k.X(400 + r() * 800)} cy={-20} r={3} fill="#bfe3ff" className="st-lightrain" style={{ animationDelay: `${r() * 4}s` }} />; })}
    </>
  ),
  sajdah: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={100} seed={123} /><k.Rays y={-80} n={13} o={0.12} />
      <k.Ground color="#1a1406" y={800} />
      <k.Figure x={800} y={800} s={1.1} pose="bow" />
      <Glyph k={k} text="سَجْدَة" y={260} size={130} />
    </>
  ),
  raised: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={240} seed={124} /><k.Rays y={-80} n={13} o={0.1} />
      <Rings y={300} />
      <g className="st-rise-star"><k.Figure x={800} y={560} s={0.55} /></g>
    </>
  ),
  night: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={220} seed={125} />
      <path d="M0 800 C400 780 800 820 1200 790 C1400 780 1500 800 1600 790 L1600 900 L0 900 Z" fill="#06100c" />
      {[[300, "#0b1712"], [1300, "#0b1712"]].map(([x]) => <g key={x}><rect x={k.X(x) - 90} y="700" width="180" height="100" fill="#0b1712" /><path d={`M${k.X(x) - 80} 700 C${k.X(x) - 80} 600 ${k.X(x) + 80} 600 ${k.X(x) + 80} 700 Z`} fill="#0f1f18" /><circle cx={k.X(x)} cy="640" r="60" fill="url(#st-glow)" opacity=".5" /></g>)}
      <path d={`M${k.X(300)} 620 C${k.X(600)} 380 ${k.X(1000)} 380 ${k.X(1300)} 620`} stroke="#fff4d6" strokeWidth="4" fill="none" strokeDasharray="1600" className="st-draw" />
      <path d={`M${k.X(1300)} 600 L${k.X(1300)} 60`} stroke="#fff4d6" strokeWidth="4" strokeDasharray="900" className="st-draw" style={{ animationDelay: "3s" }} />
    </>
  ),
  gates: (k) => (<><k.Sky kind="night" /><k.Stars n={200} seed={126} /><Heavens k={k} level={3} figure /></>),
  fourth: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={220} seed={127} /><Heavens k={k} level={4} figure />
      <Glyph k={k} text="مَكَانًا عَلِيًّا" y={140} size={70} />
    </>
  ),
  brother: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={240} seed={128} /><k.Rays y={-80} o={0.08} />
      <g className="st-meet-l"><circle cx={k.X(560)} cy="470" r="22" fill="#fff" /><circle cx={k.X(560)} cy="470" r="140" fill="url(#st-glow)" /></g>
      <g className="st-meet-r"><circle cx={k.X(1040)} cy="470" r="22" fill="#fff" /><circle cx={k.X(1040)} cy="470" r="140" fill="url(#st-glow)" /></g>
      <Glyph k={k} text="مَرْحَبًا" y={260} size={100} d={2} />
    </>
  ),
  station: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={200} seed={129} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={k.X(800) - (300 - i * 45)} y={800 - i * 70} width={(300 - i * 45) * 2} height="70" fill="#f3d58e" opacity={0.08 + i * 0.05} className="st-appear" style={{ animationDelay: `${i * 0.35}s` }} />)}
      <g className="st-rise-star"><circle cx="800" cy="330" r="16" fill="#fff" /><circle cx="800" cy="330" r="150" fill="url(#st-glow)" className="st-pulse" /></g>
    </>
  ),
  tales: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Stars n={80} seed={130} h={400} />
      {["first pen?", "first to sew?", "the stars?", "carried by an angel?"].map((t, i) => (
        <g key={t} className="st-drift" style={{ "--dx": `${(i % 2 ? 1 : -1) * 60}px`, animationDelay: `${i * 1.1}s`, animationDuration: "6s" }}>
          <text x={k.X(260 + i * 360)} y={700 - (i % 2) * 120} textAnchor="middle" fill="#e8d8b8" fontSize={k.narrow ? 26 : 36} fontFamily={FONT} fontWeight="700">{t}</text>
        </g>
      ))}
    </>
  ),
  sources: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={131} /><k.Ground color="#0c1712" y={800} />
      <Book k={k} x={800} y={760} s={0.8} />
      {[[330, 0], [1270, 1]].map(([x, i]) => <g key={x} opacity=".35">{[0, 1, 2].map((j) => <rect key={j} x={k.X(x) - 110 + j * 8} y={760 - j * 46 - 40} width="220" height="40" rx="4" fill={["#6a5a48", "#5a4a3a", "#7a6a58"][(i + j) % 3]} />)}</g>)}
      <Label k={k} x={800} y={260} size={32} fill="#f3d58e" d={1}>Quran and authentic Sunnah</Label>
      <Label k={k} x={330} y={560} size={22} fill="#9aa4ae" d={1.6}>Isra'iliyyat</Label>
      <Label k={k} x={1270} y={560} size={22} fill="#9aa4ae" d={1.8}>weak reports</Label>
    </>
  ),
  rule: (k) => (<><k.Sky kind="night" /><k.Stars n={160} seed={132} /><Scale k={k} tilt={0} left="believe?" right="deny?" /><Label k={k} x={800} y={160} size={30} fill="#f3d58e" d={1}>Allah knows best</Label></>),
  scale: (k) => (<><k.Sky kind="gold" /><k.Stars n={120} seed={133} /><Scale k={k} tilt={-9} left="Authentic" right="Tales" /></>),
  fewwords: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={200} seed={134} />
      <circle cx="800" cy="450" r="140" fill="url(#st-glow)" className="st-pulse" />
      {["Truthful", "Prophet", "Patient", "Righteous", "Raised high"].map((w, i) => {
        const a = -Math.PI / 2 + (i / 5) * Math.PI * 2, rx = k.narrow ? 220 : 470, ry = 260;
        return <Label key={w} k={{ ...k, X: (x) => x }} x={800 + Math.cos(a) * rx} y={460 + Math.sin(a) * ry} size={38} fill="#f3d58e" d={0.5 + i * 0.7}>{w}</Label>;
      })}
    </>
  ),
  remembered: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={260} seed={135} />
      {Array.from({ length: 8 }, (_, i) => <text key={i} x={k.X(250 + i * 160)} y={760} fontSize="46" textAnchor="middle" className="st-fade-down" style={{ animationDelay: `${i * 0.2}s` }}>{["👑", "💰", "🏰", "⚔️"][i % 4]}</text>)}
      <circle cx="800" cy="260" r="12" fill="#fff" className="st-rise-star" />
      <circle cx="800" cy="260" r="160" fill="url(#st-glow)" className="st-rise-star" />
    </>
  ),
  mention: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Stars n={100} seed={136} h={420} /><k.Ground color="#1a160f" y={780} />
      {Array.from({ length: 7 }, (_, i) => <g key={i} className="st-appear" style={{ animationDelay: `${i * 0.4}s` }}><k.Figure x={1300 - i * 150} y={780 - i * 30} s={0.75 - i * 0.08} glow={i === 0} fill={i === 0 ? "url(#st-figure)" : "#3a2f26"} /></g>)}
    </>
  ),
  written: (k) => (<><k.Sky kind="gold" /><k.Stars n={120} seed={137} /><Book k={k} y={760} s={1} /><Label k={k} x={800} y={250} size={46} fill="#f3d58e" d={2.5}>truthful</Label></>),
  idrisend: (k) => (<><k.Sky kind="night" /><k.Stars n={260} seed={138} /><k.Rays y={-80} n={13} o={0.1} /><Heavens k={k} level={4} figure /></>),
  honestend: (k) => (<><k.Sky kind="night" /><k.Stars n={200} seed={139} /><k.Ground color="#0a1511" y={800} /><Lamp k={k} x={800} y={720} s={1.3} /></>),
  nextnuh: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Stars n={80} seed={140} h={400} />
      <k.Ground color="#120e0c" y={800} />
      {[300, 550, 800, 1050, 1300].map((x, i) => <Statue key={x} k={k} x={x} y={800} s={0.7} d={0.6 + i * 0.4} />)}
      <Crowd k={k} x={800} y={860} n={7} s={0.4} gap={160} fill="#0b0806" pose="bow" d={2.6} />
    </>
  ),

  /* ===== Nuh ===== */
  village: (k) => (
    <>
      <k.Sky kind="dawn" /><SunMoon k={k} x={1250} y={260} /><k.Ground color="#1d1a12" y={780} />
      {[260, 520, 1100, 1360].map((x) => <House key={x} k={k} x={x} y={790} s={0.8} />)}
      <Crowd k={k} x={800} y={800} n={5} s={0.45} gap={90} fill="url(#st-figure)" pose="bow" />
    </>
  ),
  fivemen: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Stars n={80} seed={201} h={400} /><k.Ground color="#1d1a12" y={790} />
      {["Wadd", "Suwa'", "Yaghuth", "Ya'uq", "Nasr"].map((n, i) => (
        <g key={n} className="st-appear" style={{ animationDelay: `${i * 0.4}s` }}>
          <k.Figure x={320 + i * 240} y={790} s={0.62} />
          <Label k={k} x={320 + i * 240} y={400} size={28} fill="#f3d58e" d={0.4 + i * 0.4}>{n}</Label>
        </g>
      ))}
    </>
  ),
  statues: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Stars n={60} seed={202} h={360} /><k.Ground color="#1a1410" y={800} />
      {[320, 560, 800, 1040, 1280].map((x, i) => <Statue key={x} k={k} x={x} y={800} s={0.75} d={i * 0.5} />)}
      <k.Flame x={140} y={820} s={0.35} className="st-fade-down" />
      <k.Smoke from={[160, 640]} to={[800, 360]} d={0.5} />
    </>
  ),
  forgotten: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Ground color="#140f0c" y={800} />
      {[440, 800, 1160].map((x, i) => <Statue key={x} k={k} x={x} y={760} s={1} d={i * 0.3} />)}
      <Crowd k={k} x={800} y={880} n={8} s={0.4} gap={150} fill="#0b0806" pose="bow" d={1.2} />
      <g opacity=".45"><rect width="1600" height="900" fill="#000" className="st-darken" /></g>
    </>
  ),
  darkness: (k) => (
    <>
      <k.Sky kind="fire" /><g opacity=".5"><rect width="1600" height="900" fill="#000" className="st-darken" /></g>
      <k.Ground color="#080303" y={800} />
      {[500, 800, 1100].map((x) => <Statue key={x} k={k} x={x} y={800} s={1.1} />)}
      <g className="st-fade"><circle cx="800" cy="180" r="140" fill="url(#st-glow)" /></g>
    </>
  ),
  idolnames: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Ground color="#140f0c" y={790} />
      {["Wadd", "Suwa'", "Yaghuth", "Ya'uq", "Nasr"].map((n, i) => <Statue key={n} k={k} x={320 + i * 240} y={760} s={0.62} label={k.narrow ? "" : n} d={i * 0.35} />)}
    </>
  ),
  sent: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={180} seed={203} />
      <path d={`M${k.X(560)} -20 L${k.X(640)} -20 L${k.X(720)} 640 L${k.X(480)} 640 Z`} fill="#f3d58e" opacity=".16" className="st-beam" />
      <Mountain k={k} x={600} y={900} w={900} h={260} color="#13201a" />
      {Nuh(k, { x: 600, y: 650, s: 0.8 })}
      {[1050, 1250, 1450].map((x) => <House key={x} k={k} x={x} y={880} s={0.6} />)}
    </>
  ),
  warner: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Stars n={60} seed={204} h={360} /><k.Ground color="#1d1a12" y={790} />
      {Nuh(k, { x: 420, y: 790 })}
      <Rings x={k.X(420)} y={560} n={2} />
      <Crowd k={k} x={1100} y={800} n={6} s={0.5} gap={95} fill="#2a2422" />
    </>
  ),
  nodeity: (k) => (
    <>
      <k.Sky kind="gold" /><k.Stars n={100} seed={205} /><k.Rays y={-80} n={11} o={0.12} />
      <k.Ground color="#1a1406" y={800} />{Nuh(k, { x: 800, y: 800, s: 0.85 })}
      <Glyph k={k} text="لَا إِلَٰهَ إِلَّا اللَّهُ" y={240} size={96} />
    </>
  ),
  firstmsg: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={200} seed={206} />
      <path d={`M${k.X(260)} 520 L${k.X(1440)} 520`} stroke="#f3d58e" strokeOpacity=".4" strokeWidth="3" strokeDasharray="1300" className="st-draw" style={{ animationDelay: "1s" }} />
      {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={k.X(420 + i * 170)} cy="520" r="8" fill="#fff4d6" className="st-appear" style={{ animationDelay: `${1.5 + i * 0.3}s` }} />)}
      <circle cx={k.X(260)} cy="520" r="24" fill="#fff" /><circle cx={k.X(260)} cy="520" r="150" fill="url(#st-glow)" className="st-pulse" />
      <Label k={k} x={260} y={620} size={40} fill="#f3d58e">Nuh</Label>
      <Label k={k} x={900} y={430} size={26} fill="#9fd8ff" d={2.5}>the messengers after him</Label>
    </>
  ),
  trust: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Ground color="#1d1a12" y={790} />
      {Nuh(k, { x: 600, y: 790 })}
      <g opacity=".35" className="st-fade-down">{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={k.X(1100 + (i % 3) * 46)} cy={770 - Math.floor(i / 3) * 34} r="22" fill="#e0bf6a" />)}</g>
      <path d={`M${k.X(1060)} 640 L${k.X(1240)} 800 M${k.X(1240)} 640 L${k.X(1060)} 800`} stroke="#ff9a7a" strokeWidth="8" strokeLinecap="round" className="st-appear" style={{ animationDelay: "1.6s" }} />
      <k.Rays y={-80} o={0.08} />
    </>
  ),
  forgive: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={207} /><k.Ground color="#0c1712" y={790} />
      {Array.from({ length: 60 }, (_, i) => { const r = k.rng(i + 2070); return <circle key={i} cx={k.X(300 + r() * 1000)} cy={-20} r={3 + r() * 3} fill="#fff4d6" className="st-lightrain" style={{ animationDelay: `${r() * 4}s` }} />; })}
      <Crowd k={k} x={800} y={790} n={5} s={0.6} gap={150} fill="url(#st-figure)" pose="kneel" />
    </>
  ),
  nightday: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={208} />
      <g className="st-daycycle" style={{ transformOrigin: "800px 820px" }}>
        <SunMoon k={{ ...k, X: (x) => x }} x={800} y={300} />
        <SunMoon k={{ ...k, X: (x) => x }} x={800} y={1340} moon />
      </g>
      <k.Ground color="#0c1712" y={800} />
      {Nuh(k, { x: 800, y: 800, s: 0.8 })}
      <Rings x={800} y={600} n={3} />
    </>
  ),
  ears: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Ground color="#1a1410" y={790} />
      {Nuh(k, { x: 360, y: 790 })}
      {[0, 1, 2].map((i) => <path key={i} d={`M${k.X(470)} ${560 - i * 10} C${k.X(620)} ${520} ${k.X(760)} 520 ${k.X(880)} 560`} stroke="#f3d58e" strokeOpacity=".5" strokeWidth="3" fill="none" strokeDasharray="10 14" className="st-dash" style={{ animationDelay: `${i * 0.4}s` }} />)}
      <path d={`M${k.X(900)} 420 L${k.X(900)} 800`} stroke="#ff9a7a" strokeOpacity=".5" strokeWidth="6" />
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i} className="st-turn" style={{ animationDelay: `${i * 0.25}s` }}>
          <k.Figure x={1040 + i * 110} y={800} s={0.55} fill="#2a2422" glow={false} />
          <path d={`M${k.X(1040 + i * 110) - 36 * k.S(0.55)} ${800 - 262 * k.S(0.55)} a ${36 * k.S(0.55)} ${40 * k.S(0.55)} 0 0 1 ${72 * k.S(0.55)} 0 Z`} fill="#5a4636" />
        </g>
      ))}
    </>
  ),
  openly: (k) => (
    <>
      <k.Sky kind="dawn" /><SunMoon k={k} x={1300} y={200} /><k.Ground color="#1d1a12" y={790} />
      {Nuh(k, { x: 360, y: 790, s: 0.85 })}
      <Crowd k={k} x={700} y={800} n={5} s={0.45} gap={70} fill="#2a2422" />
      <circle cx={k.X(1250)} cy="690" r="150" fill="url(#st-glow)" opacity=".4" />
      {Nuh(k, { x: 1200, y: 800, s: 0.55 })}
      <k.Figure x={1320} y={800} s={0.5} fill="#2a2422" glow={false} />
    </>
  ),
  rain: (k) => (
    <>
      <k.Sky kind="storm" /><Clouds k={k} dark={false} /><Rain k={k} n={110} />
      <path d="M0 720 C400 690 800 740 1200 700 C1400 690 1500 710 1600 700 L1600 900 L0 900 Z" fill="#1e4a36" />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${60 + i * 52} 760 l0 -${20 + (i % 4) * 8}`} stroke="#4fd1a1" strokeWidth="5" strokeLinecap="round" className="st-grow" style={{ animationDelay: `${i * 0.08}s` }} />)}
    </>
  ),
  rivers: (k) => (
    <>
      <k.Sky kind="garden" /><SunMoon k={k} x={1300} y={180} />
      <path d="M0 600 C400 560 800 640 1200 590 C1400 570 1500 600 1600 590 L1600 900 L0 900 Z" fill="#165c43" />
      {[0, 1].map((i) => <path key={i} d={`M-50 ${700 + i * 70} C400 ${660 + i * 70} 800 ${760 + i * 70} 1650 ${680 + i * 70}`} stroke="#9fd8ff" strokeOpacity=".7" strokeWidth="12" fill="none" strokeDasharray="30 20" className="st-river" />)}
      <k.Tree x={260} y={620} s={0.75} /><k.Tree x={620} y={600} s={0.6} /><k.Tree x={1080} y={610} s={0.7} /><k.Tree x={1380} y={600} s={0.8} />
    </>
  ),
  signs: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={220} seed={209} />
      {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx="800" cy="900" rx={k.narrow ? 120 + i * 50 : 300 + i * 110} ry={160 + i * 95} fill="none" stroke="#9fd8ff" strokeOpacity={0.12 + i * 0.03} strokeWidth="2" className="st-appear" style={{ animationDelay: `${i * 0.25}s` }} />)}
      <SunMoon k={k} x={360} y={220} moon /><SunMoon k={k} x={1240} y={230} />
    </>
  ),
  growth: (k) => (
    <>
      <k.Sky kind="dawn" /><SunMoon k={k} x={1300} y={220} />
      <path d="M0 700 C400 680 800 720 1200 690 C1400 680 1500 700 1600 690 L1600 900 L0 900 Z" fill="#2b2216" />
      <path d={`M${k.X(200)} 900 C${k.X(500)} 800 ${k.X(1000)} 820 ${k.X(1400)} 700`} stroke="#c9a46a" strokeOpacity=".5" strokeWidth="24" fill="none" />
      {Array.from({ length: 12 }, (_, i) => <g key={i} className="st-grow" style={{ animationDelay: `${i * 0.2}s` }}><path d={`M${k.X(150 + i * 120)} 720 c-10 -40 -10 -70 0 -100 c10 30 10 60 0 100`} fill="#4fd1a1" /><path d={`M${k.X(150 + i * 120)} 660 c-30 -10 -40 -30 -40 -40 c20 0 36 14 40 40 c4 -26 20 -40 40 -40 c0 10 -10 30 -40 40`} fill="#36a87e" /></g>)}
    </>
  ),
  chiefs: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Ground color="#1a1410" y={790} />
      {[1000, 1200, 1400].map((x, i) => <k.Figure key={x} x={x} y={790} s={1.05 - i * 0.05} fill="#2a1f1c" glow={false} />)}
      {Nuh(k, { x: 420, y: 790, s: 0.8 })}
      <Crowd k={k} x={240} y={800} n={3} s={0.42} gap={60} fill="#e9d6ae" />
    </>
  ),
  weak: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Ground color="#1a1410" y={790} />
      {[1150, 1350].map((x) => <k.Figure key={x} x={x} y={790} s={1.05} fill="#2a1f1c" glow={false} />)}
      <path d={`M${k.X(1080)} 520 L${k.X(700)} 600`} stroke="#ff9a7a" strokeOpacity=".5" strokeWidth="4" strokeDasharray="10 12" className="st-dash" />
      <Crowd k={k} x={480} y={800} n={5} s={0.45} gap={80} fill="url(#st-figure)" />
    </>
  ),
  noreject: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={140} seed={210} /><k.Ground color="#0c1712" y={790} />
      <path d={`M${k.X(420)} 790 A ${k.narrow ? 220 : 420} 360 0 0 1 ${k.X(1180)} 790`} fill="#f3d58e" opacity=".1" stroke="#f3d58e" strokeOpacity=".5" strokeWidth="3" className="st-pulse" />
      <Crowd k={k} x={800} y={800} n={6} s={0.42} gap={100} fill="url(#st-figure)" />
      {Nuh(k, { x: 800, y: 760, s: 0.75 })}
    </>
  ),
  notreasures: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={140} seed={211} /><k.Ground color="#0c1712" y={790} />
      {Nuh(k, { x: 360, y: 790 })}
      {[["💰", "treasures"], ["🔭", "the unseen"], ["✨", "an angel"]].map(([e, t], i) => {
        const x = k.narrow ? 950 : 820 + i * 260, y = k.narrow ? 220 + i * 170 : 450;
        return (
          <g key={t} className="st-appear" style={{ animationDelay: `${0.5 + i * 0.6}s` }} opacity=".75">
            <circle cx={x} cy={y} r="70" fill="#ffffff" fillOpacity=".06" stroke="#9fd8ff" strokeOpacity=".4" />
            <text x={x} y={y + 18} textAnchor="middle" fontSize="52">{e}</text>
            <path d={`M${x - 60} ${y - 60} L${x + 60} ${y + 60}`} stroke="#ff9a7a" strokeWidth="6" />
            <text x={x} y={y + 110} textAnchor="middle" fill="#fff4d6" fontSize="24" fontFamily={FONT} fontWeight="700">{t}</text>
          </g>
        );
      })}
    </>
  ),
  error: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Ground color="#1a1410" y={790} />
      {Nuh(k, { x: 420, y: 790 })}
      <path d={`M${k.X(420)} 520 L${k.X(420)} 60`} stroke="#f3d58e" strokeWidth="5" strokeDasharray="900" className="st-draw" />
      {[1050, 1250].map((x) => <k.Figure key={x} x={x} y={790} s={0.95} fill="#2a1f1c" glow={false} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${k.X(1150)} 520 c${-80 + i * 40} -60 ${60 - i * 30} -120 ${-40 + i * 50} -200 s ${90 - i * 60} -80 ${-30 + i * 20} -160`} stroke="#ff9a7a" strokeOpacity=".4" strokeWidth="3" fill="none" />)}
    </>
  ),
  madman: (k) => (
    <>
      <k.Sky kind="fire" /><rect width="1600" height="900" fill="#000" opacity=".35" /><k.Ground color="#120605" y={790} />
      {Nuh(k, { x: 420, y: 790, s: 0.85, className: "st-pushback" })}
      <Crowd k={k} x={1100} y={800} n={6} s={0.6} gap={100} fill="#2a1612" className="st-tremble" />
    </>
  ),
  years: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={180} seed={212} />
      <g transform={`translate(${k.X(800)} 450) scale(${k.narrow ? 0.7 : 1})`}>
        <path d="M-130 -260 L130 -260 L20 0 L130 260 L-130 260 L-20 0 Z" fill="#ffffff" fillOpacity=".06" stroke="#f3d58e" strokeOpacity=".6" strokeWidth="5" />
        <path d="M-110 -240 L110 -240 L14 -10 L-14 -10 Z" fill="#e0bf6a" className="st-sand-top" />
        <path d="M-110 240 L110 240 L14 10 L-14 10 Z" fill="#e0bf6a" className="st-sand-bottom" />
        <rect x="-160" y="-290" width="320" height="30" rx="8" fill="#a5823a" /><rect x="-160" y="260" width="320" height="30" rx="8" fill="#a5823a" />
      </g>
      <Label k={k} x={k.narrow ? 800 : 1240} y={k.narrow ? 830 : 470} size={80} fill="#f3d58e" d={1}>950</Label>
      {!k.narrow && <Label k={k} x={1240} y={530} size={30} fill="#fff4d6" d={1.4}>years</Label>}
    </>
  ),
  seasons: (k) => (
    <>
      <k.Sky kind="dawn" />
      <g className="st-daycycle" style={{ transformOrigin: "800px 900px", animationDuration: "6s" }}><SunMoon k={{ ...k, X: (x) => x }} x={800} y={300} /></g>
      <k.Ground color="#1d1a12" y={790} />
      {Array.from({ length: 6 }, (_, i) => <g key={i} className="st-cycle" style={{ animationDelay: `${i * 0.9}s` }}><k.Figure x={1000 + (i % 3) * 160} y={800} s={0.45} fill="#3a2f26" glow={false} /></g>)}
      {Nuh(k, { x: 450, y: 790 })}
    </>
  ),
  plot: (k) => (
    <>
      <k.Sky kind="dusk" /><rect width="1600" height="900" fill="#000" opacity=".3" /><k.Ground color="#120e0c" y={790} />
      {[560, 800, 1040].map((x) => <Statue key={x} k={k} x={x} y={720} s={0.7} />)}
      <Crowd k={k} x={800} y={840} n={7} s={0.5} gap={110} fill="#0b0806" />
      {[0, 1, 2].map((i) => <text key={i} x={k.X(500 + i * 300)} y={360 + (i % 2) * 60} textAnchor="middle" fill="#ff9a7a" fontSize={k.narrow ? 22 : 30} fontFamily={FONT} fontStyle="italic" className="st-whisper-text" style={{ animationDelay: `${i * 1.2}s` }}>never leave your gods</text>)}
    </>
  ),
  stone: (k) => (
    <>
      <k.Sky kind="fire" /><rect width="1600" height="900" fill="#000" opacity=".4" /><k.Ground color="#120605" y={790} />
      {Nuh(k, { x: 420, y: 790 })}
      <Crowd k={k} x={1150} y={800} n={5} s={0.6} gap={100} fill="#2a1612" />
      {Array.from({ length: 6 }, (_, i) => <k.Throw key={i} tx={k.X(560) - k.X(1100) + (i % 3) * 40} ty={222 + (i % 2) * 8} delay={0.5 + i * 0.55} T={1.1} peak={150 + (i % 3) * 30}><circle cx={k.X(1100)} cy={560} r="16" fill="#6a5a4a" /></k.Throw>)}
    </>
  ),
  bringit: (k) => (
    <>
      <k.Sky kind="dusk" /><Clouds k={k} y={100} /><k.Ground color="#1a1410" y={790} />
      {[900, 1100, 1300].map((x) => <k.Figure key={x} x={x} y={790} s={1} fill="#2a1f1c" glow={false} />)}
      {Nuh(k, { x: 400, y: 790, s: 0.8 })}
    </>
  ),
  nomore: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={213} /><k.Ground color="#0c1712" y={790} />
      <path d={`M${k.X(760)} -20 L${k.X(840)} -20 L${k.X(940)} 790 L${k.X(660)} 790 Z`} fill="#f3d58e" opacity=".14" className="st-beam" />
      {Nuh(k, { x: 800, y: 790 })}
      <g className="st-fade"><Crowd k={k} x={800} y={820} n={8} s={0.4} gap={170} fill="#2a2422" /></g>
    </>
  ),
  overpowered: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={214} /><k.Ground color="#0c1712" y={790} />
      <Crowd k={k} x={800} y={800} n={8} s={0.55} gap={180} fill="#16110f" />
      {Nuh(k, { x: 800, y: 790, pose: "kneel" })}
      <path d={`M${k.X(780)} -20 L${k.X(820)} -20 L${k.X(880)} 600 L${k.X(720)} 600 Z`} fill="#f3d58e" opacity=".16" className="st-beam" />
    </>
  ),
  lord: (k) => (<><k.Sky kind="night" /><k.Stars n={200} seed={215} /><k.Rays y={-80} n={11} o={0.1} /><k.Ground color="#0c1712" y={790} />{Nuh(k, { x: 800, y: 790, pose: "kneel", s: 1.05 })}</>),
  nodisbeliever: (k) => (
    <>
      <k.Sky kind="storm" /><Clouds k={k} y={140} /><k.Ground color="#0c1210" y={790} />
      <path d="M1100 0 L1060 160 L1120 170 L1060 330" stroke="#e8f4ff" strokeWidth="6" fill="none" className="st-flash" />
      {Nuh(k, { x: 600, y: 790, pose: "kneel" })}
    </>
  ),
  forgiveme: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={216} /><k.Ground color="#0c1712" y={790} />
      <House k={k} x={1150} y={800} s={1} />
      <circle cx={k.X(1150)} cy="720" r="200" fill="url(#st-glow)" opacity=".5" className="st-pulse" />
      {Nuh(k, { x: 600, y: 790, pose: "kneel" })}
      <Crowd k={k} x={1150} y={810} n={3} s={0.38} gap={70} fill="url(#st-figure)" />
    </>
  ),
  answered: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={220} seed={217} /><k.Rays y={-80} n={13} o={0.12} />
      {[0, 1, 2].map((i) => <circle key={i} cx="800" cy="120" r="80" fill="none" stroke="#f3d58e" strokeWidth="3" className="st-wave-down" style={{ animationDelay: `${i * 1.3}s` }} />)}
      <k.Ground color="#0c1712" y={790} />{Nuh(k, { x: 800, y: 790, pose: "kneel" })}
    </>
  ),
  saved: (k) => (<><k.Sky kind="earth" /><SunMoon k={k} x={1250} y={240} /><Sea k={k} level={720} /><Ark k={k} x={760} y={730} s={0.7} className="st-bob" /></>),
  build: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Rays y={-80} o={0.08} /><k.Ground color="#2a2016" y={780} />
      <Ark k={k} x={900} y={760} s={0.95} stage={0} />
      {Nuh(k, { x: 300, y: 780, s: 0.8 })}
    </>
  ),
  planks: (k) => (
    <>
      <k.Sky kind="dawn" /><k.Ground color="#2a2016" y={780} />
      <Ark k={k} x={900} y={760} s={0.95} stage={1} />
      {Nuh(k, { x: 300, y: 780, s: 0.8 })}
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={k.X(600 + i * 80)} cy={640} r="5" fill="#fff" className="st-tw" style={{ animationDelay: `${i * 0.3}s` }} />)}
    </>
  ),
  mockship: (k) => (
    <>
      <k.Sky kind="dusk" /><k.Ground color="#2a2016" y={780} />
      <Ark k={k} x={700} y={760} s={0.85} stage={2} />
      <Crowd k={k} x={1360} y={790} n={3} s={0.6} gap={100} fill="#2a1f1c" className="st-tremble" />
      {["ha", "ha", "a ship, here?"].map((t, i) => <text key={i} x={k.X(1300 + i * 40)} y={420 - i * 50} textAnchor="middle" fill="#ff9a7a" fontSize={k.narrow ? 20 : 28} fontFamily={FONT} fontStyle="italic" className="st-whisper-text" style={{ animationDelay: `${i * 0.8}s` }}>{t}</text>)}
    </>
  ),
  know: (k) => (<><k.Sky kind="storm" /><Clouds k={k} y={120} /><k.Ground color="#1e1812" y={780} /><Ark k={k} x={800} y={760} s={0.95} /></>),
  oven: (k) => (
    <>
      <k.Sky kind="storm" /><Clouds k={k} y={100} /><k.Ground color="#1e1812" y={790} />
      <g transform={`translate(${k.X(800)} 790) scale(${k.narrow ? 0.8 : 1})`}>
        <path d="M-150 0 C-150 -180 150 -180 150 0 Z" fill="#7a4a2a" /><path d="M-50 0 C-50 -60 50 -60 50 0 Z" fill="#2a160c" />
        <path d="M-30 -110 C-60 -260 60 -260 30 -110 Z" fill="#9fd8ff" opacity=".85" className="st-gush" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-40 + (i % 7) * 13} cy={-150} r="6" fill="#bfe3ff" className="st-splash" style={{ "--dx": `${(i - 7) * 24}px`, animationDelay: `${i * 0.12}s` }} />)}
      </g>
    </>
  ),
  pairs: (k) => (
    <>
      <k.Sky kind="storm" /><Clouds k={k} y={90} /><k.Ground color="#1e1812" y={800} />
      <Ark k={k} x={560} y={760} s={0.75} />
      <path d={`M${k.X(820)} 700 L${k.X(1050)} 800`} stroke="#5d3b22" strokeWidth="18" />
      <Animals k={k} items={["🐪", "🐪", "🐘", "🐘", "🦁", "🦁", "🐑", "🐑"]} y={800} fromX={1600} toX={1050} />
    </>
  ),
  skygates: (k) => (
    <>
      <k.Sky kind="storm" /><Clouds k={k} y={80} /><Rain k={k} n={170} heavy />
      <path d="M380 0 L340 180 L400 190 L330 380" stroke="#e8f4ff" strokeWidth="6" fill="none" className="st-flash" />
      <Sea k={k} level={800} />
    </>
  ),
  springs: (k) => (
    <>
      <k.Sky kind="storm" /><Rain k={k} n={90} heavy />
      <k.Ground color="#1e1812" y={760} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${k.X(180 + i * 210) - 18} 770 C${k.X(180 + i * 210) - 40} 600 ${k.X(180 + i * 210) + 40} 600 ${k.X(180 + i * 210) + 18} 770 Z`} fill="#9fd8ff" opacity=".8" className="st-gush" style={{ animationDelay: `${i * 0.3}s` }} />)}
      <Sea k={k} level={820} rising />
    </>
  ),
  bismillah: (k) => (
    <>
      <k.Sky kind="storm" /><Rain k={k} n={100} heavy /><Sea k={k} level={740} />
      <Ark k={k} x={800} y={740} s={0.8} className="st-bob" />
      <Glyph k={k} text="بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا" y={180} size={70} />
    </>
  ),
  waves: (k) => (<><k.Sky kind="storm" /><Clouds k={k} y={60} /><Rain k={k} n={130} heavy /><Ark k={k} x={760} y={560} s={0.7} className="st-bob-hard" /><Sea k={k} level={640} storm /></>),
  mountain: (k) => (
    <>
      <k.Sky kind="storm" /><Rain k={k} n={110} heavy />
      <Mountain k={k} x={1150} y={900} w={800} h={560} color="#1b2420" />
      <k.Figure x={1110} y={360} s={0.3} fill="#6a5a50" glow={false} />
      <Ark k={k} x={320} y={600} s={0.38} className="st-bob" />
      <Sea k={k} level={620} storm rising />
    </>
  ),
  wife: (k) => (
    <>
      <k.Sky kind="storm" /><Rain k={k} n={80} />
      <path d={`M${k.X(800)} 160 L${k.X(800)} 760`} stroke="#9fd8ff" strokeOpacity=".3" strokeWidth="4" strokeDasharray="8 14" />
      <k.Figure x={500} y={760} s={0.75} />
      <k.Figure x={1100} y={760} s={0.7} fill="#5a4e48" glow={false} className="st-fade-down" />
      <Sea k={k} level={790} />
    </>
  ),
  swallow: (k) => (
    <>
      <k.Sky kind="dawn" /><SunMoon k={k} x={1250} y={240} />
      <Mountain k={k} x={800} y={900} w={1000} h={380} color="#1d2a22" />
      <Ark k={k} x={760} y={560} s={0.5} />
      <g className="st-water-sink"><Sea k={k} level={600} /></g>
    </>
  ),
  judi: (k) => (
    <>
      <k.Sky kind="earth" /><k.Rays y={-80} o={0.1} /><SunMoon k={k} x={1300} y={300} />
      <Mountain k={k} x={800} y={900} w={1100} h={400} color="#24372c" />
      <Ark k={k} x={760} y={520} s={0.5} />
      <Sea k={k} level={850} />
    </>
  ),
  plea: (k) => (
    <>
      <k.Sky kind="dusk" /><Mountain k={k} x={600} y={900} w={1000} h={300} color="#1d2a22" />
      {Nuh(k, { x: 640, y: 620, pose: "kneel", s: 0.7 })}
      <Sea k={k} level={760} color="#14394c" />
    </>
  ),
  notfamily: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={160} seed={218} /><k.Ground color="#0c1712" y={790} />
      <k.Figure x={520} y={790} s={0.85} />
      <g className="st-fade-down"><k.Figure x={1080} y={790} s={0.75} fill="#5a4e48" glow={false} /></g>
      <path d={`M${k.X(800)} 300 L${k.X(800)} 790`} stroke="#9fd8ff" strokeOpacity=".3" strokeWidth="3" strokeDasharray="8 12" />
    </>
  ),
  refuge: (k) => (<><k.Sky kind="night" /><k.Stars n={200} seed={219} /><k.Rays y={-80} n={11} o={0.12} /><k.Ground color="#0c1712" y={790} />{Nuh(k, { x: 800, y: 790, pose: "bow", s: 1.1 })}</>),
  descend: (k) => (
    <>
      <k.Sky kind="earth" /><SunMoon k={k} x={1300} y={240} /><k.Rays y={-80} o={0.1} />
      <path d="M0 900 L0 560 C300 520 600 600 900 760 C1100 860 1300 880 1600 880 L1600 900 Z" fill="#24372c" />
      <Ark k={k} x={300} y={540} s={0.4} />
      <Crowd k={k} x={760} y={760} n={4} s={0.42} gap={110} fill="url(#st-figure)" />
      <Animals k={k} items={["🐑", "🐎", "🕊️", "🐪"]} y={860} fromX={700} toX={1200} />
    </>
  ),
  sign: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={240} seed={220} />
      <Mountain k={k} x={800} y={900} w={1100} h={300} color="#0e1814" />
      <g opacity=".7"><Ark k={k} x={760} y={630} s={0.45} /></g>
      <Glyph k={k} text="فَهَلْ مِن مُّدَّكِرٍ" y={240} size={96} />
    </>
  ),
  descendants: (k) => (
    <>
      <k.Sky kind="earth" /><SunMoon k={k} x={800} y={200} />
      <Mountain k={k} x={800} y={900} w={600} h={300} color="#24372c" />
      {[[-1, 300], [0, 800], [1, 1300]].map(([dir, x], j) => Array.from({ length: 6 }, (_, i) => <circle key={`${j}-${i}`} cx={k.X(800 + dir * (i * 90))} cy={620 + i * 45} r="7" fill="#fff4d6" className="st-appear" style={{ animationDelay: `${0.5 + i * 0.35 + j * 0.15}s` }} />))}
      <Label k={k} x={800} y={110} size={36} fill="#fff4d6" d={2.5}>Peace be upon Nuh</Label>
    </>
  ),
  grateful: (k) => (<><k.Sky kind="gold" /><k.Stars n={140} seed={221} /><k.Rays y={-80} n={11} o={0.12} /><k.Ground color="#1a1406" y={800} />{Nuh(k, { x: 800, y: 800, pose: "kneel" })}<Glyph k={k} text="عَبْدًا شَكُورًا" y={240} size={110} /></>),
  witness: (k) => (
    <>
      <k.Sky kind="night" /><k.Stars n={240} seed={222} /><k.Rays y={-80} n={13} o={0.1} />
      <circle cx="800" cy="380" r="18" fill="#fff" /><circle cx="800" cy="380" r="170" fill="url(#st-glow)" className="st-pulse" />
      {Array.from({ length: 40 }, (_, i) => { const r = k.rng(i + 2220); return <circle key={i} cx={k.X(250 + r() * 1100)} cy={620 + r() * 220} r={5} fill="#fff4d6" className="st-spread" style={{ animationDelay: `${0.5 + r() * 2.5}s` }} />; })}
    </>
  ),
  nexthud: (k) => (
    <>
      <k.Sky kind="desert" /><k.Stars n={60} seed={223} h={300} />
      <path d="M0 720 C300 660 600 740 900 690 C1200 640 1400 700 1600 670 L1600 900 L0 900 Z" fill="#5a3a1e" />
      {[280, 480, 1120, 1320].map((x, i) => <rect key={x} x={k.X(x) - 26} y={380 + (i % 2) * 40} width="52" height={320 - (i % 2) * 40} fill="#3a2414" className="st-rise-tall" style={{ animationDelay: `${i * 0.3}s` }} />)}
      {[700, 860].map((x) => <k.Figure key={x} x={x} y={720} s={1.35} fill="#2a1a10" glow={false} />)}
    </>
  ),
};

// Shared with ScenesProphets.jsx.
export { Label, Glyph, Crowd, Statue, House, Lamp, Book, Scale, Sea, Rain, Clouds, Mountain, SunMoon, Rings, Animals };
