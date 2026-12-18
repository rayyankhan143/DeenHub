// The animated scenes of the Sins videos. Each shot in lessons.js says where
// it is (at), who is there (cast), what things (props) and a few effects
// (fx). Everything is drawn from the time into the shot, so people, props
// and the camera move together and stay where they should be.
// People have a soft light where the face would be, as everywhere in the app.
import { Glow, Moon, Particles, Rays, Sky, Stars, Sun, W, H, rng } from "../surprise/Kit.jsx";
import { Bike, Figure, Seat, solve } from "./People.jsx";
import { G, arcs, backOut, clamp, ease, easeIn, easeOut, keys, lerp, num, smooth, span } from "../anim/motion.js";

const FLOOR = 820; // where feet touch the floor, indoors and out
const WALL = 640; // where the back wall meets the floor

// How long a shot lasts (the same estimate the player uses).
const words = (t = "") => t.trim().split(/\s+/).filter(Boolean);
export const estShot = (s) => Math.max(s.min || 4, (s.say ? words(s.say).length / 2.3 + 0.8 : 0) + (s.ar ? (s.ar.ayat ? s.ar.ayat.length * 7 : words(s.ar.text).length * 0.75 + 1.5) : 0)) + 0.3;

/* ---------- rooms ---------- */
// A wooden floor in perspective, boards running towards the back wall.
function Floor({ c1 = "#a77b52", c2 = "#8c6440", lines = "#6e4c2e" }) {
  const vx = 800, vy = 240;
  const xs = Array.from({ length: 26 }, (_, i) => -900 + i * 135);
  return (
    <g>
      <defs><linearGradient id={`sn-floor-${c1.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c2} /><stop offset="1" stopColor={c1} /></linearGradient></defs>
      <rect x="-300" y={WALL} width={W + 600} height={H - WALL + 300} fill={`url(#sn-floor-${c1.slice(1)})`} />
      {xs.map((x) => { const k = (WALL - vy) / (1200 - vy); return <path key={x} d={`M${num(vx + (x - vx) * k)} ${WALL} L${x} 1200`} stroke={lines} strokeWidth="2" opacity=".35" />; })}
      {[700, 780, 880].map((y) => <path key={y} d={`M-300 ${y} H${W + 300}`} stroke={lines} strokeWidth="1.5" opacity=".18" />)}
      <rect x="-300" y={WALL} width={W + 600} height="60" fill="#000" opacity=".12" />
    </g>
  );
}
function Wall({ color, pattern = "#000", stripes = true }) {
  return (
    <g>
      <rect x="-300" y="-300" width={W + 600} height={WALL + 300} fill={color} />
      {stripes && Array.from({ length: 34 }, (_, i) => <rect key={i} x={-300 + i * 70} y="-300" width="34" height={WALL + 300} fill={pattern} opacity=".025" />)}
      <rect x="-300" y="-300" width={W + 600} height={WALL + 300} fill="url(#sv-shade-v)" opacity=".45" />
      <rect x="-300" y={WALL - 26} width={W + 600} height="26" fill="#f4ecdc" opacity=".8" />
      <rect x="-300" y={WALL - 4} width={W + 600} height="6" fill="#000" opacity=".15" />
    </g>
  );
}
// Window: sky = day | dusk | night. Curtains on both sides.
function Window({ x, y, w = 300, h = 250, sky = "day", curtain = "#b5523e", t = 0 }) {
  const grad = { day: ["#7fb8e6", "#cfe8f6"], dusk: ["#3a2a5a", "#f29a5a"], night: ["#050b22", "#1a2a52"] }[sky];
  const id = `sn-win-${sky}`;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={grad[0]} /><stop offset="1" stopColor={grad[1]} /></linearGradient></defs>
      <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx="6" fill="#f3ead8" />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {sky === "day" && <>
        <g transform={`translate(${num(((t * 6) % 120) - 40)} 0)`}><ellipse cx={x + w * 0.3} cy={y + h * 0.3} rx="48" ry="16" fill="#fff" opacity=".85" /><ellipse cx={x + w * 0.42} cy={y + h * 0.26} rx="30" ry="14" fill="#fff" opacity=".85" /></g>
        <path d={`M${x} ${y + h * 0.82} q${w * 0.25} -34 ${w * 0.5} -14 t${w * 0.5} 4 V${y + h} H${x} Z`} fill="#7fb06a" />
        <path d={`M${x} ${y + h * 0.9} q${w * 0.3} -20 ${w * 0.6} -6 t${w * 0.4} 0 V${y + h} H${x} Z`} fill="#5f9450" />
      </>}
      {sky === "dusk" && <><circle cx={x + w * 0.7} cy={y + h * 0.78} r="30" fill="#ffd28a" /><path d={`M${x} ${y + h * 0.86} H${x + w} V${y + h} H${x} Z`} fill="#2a1a2a" /></>}
      {sky === "night" && <><path d={`M${x + w * 0.74} ${y + h * 0.18} a22 22 0 1 0 14 38 a17 22 0 0 1 -14 -38 Z`} fill="#fff3d0" />{[0.15, 0.3, 0.5, 0.62, 0.86, 0.2, 0.44].map((f, i) => <circle key={i} cx={x + w * f} cy={y + h * (0.15 + ((i * 37) % 50) / 100)} r={1.6 + (i % 2)} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}</>}
      <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.45} H${x + w}`} stroke="#f3ead8" strokeWidth="10" />
      <rect x={x - 30} y={y + h + 10} width={w + 60} height="16" rx="4" fill="#e9dcc4" />
      {[-1, 1].map((sd) => (
        <path key={sd} d={sd < 0 ? `M${x - 60} ${y - 34} H${x + 40} C${x + 20} ${y + h * 0.5} ${x + 30} ${y + h} ${x + 10} ${y + h + 60} H${x - 70} Z` : `M${x + w + 60} ${y - 34} H${x + w - 40} C${x + w - 20} ${y + h * 0.5} ${x + w - 30} ${y + h} ${x + w - 10} ${y + h + 60} H${x + w + 70} Z`} fill={curtain} />
      ))}
      {[-1, 1].map((sd) => <path key={`f${sd}`} d={sd < 0 ? `M${x - 40} ${y - 30} C${x - 30} ${y + h * 0.5} ${x - 40} ${y + h} ${x - 30} ${y + h + 56}` : `M${x + w + 40} ${y - 30} C${x + w + 30} ${y + h * 0.5} ${x + w + 40} ${y + h} ${x + w + 30} ${y + h + 56}`} stroke="#000" strokeOpacity=".15" strokeWidth="6" fill="none" />)}
      <rect x={x - 90} y={y - 44} width={w + 180} height="12" rx="6" fill="#6a4a2a" />
    </g>
  );
}
const Frame = ({ x, y, w = 150, h = 110 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="4" fill="#7a5a3a" /><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="#2f5a4a" />
    <path d={`M${x + w / 2} ${y + 22} l${w * 0.18} ${h * 0.3} l${-w * 0.18} ${h * 0.3} l${-w * 0.18} ${-h * 0.3} Z`} fill="none" stroke="#e8c071" strokeWidth="3" />
    <circle cx={x + w / 2} cy={y + h / 2 + 2} r={h * 0.12} fill="none" stroke="#e8c071" strokeWidth="2" />
  </g>
);
const Plant = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-40, -15, 10, 35, -28, 22].map((a, i) => <path key={i} d={`M0 -60 Q${a} ${-120 - i * 8} ${a * 1.8} ${-150 - (i % 3) * 20}`} stroke="#3f7a3a" strokeWidth="14" fill="none" strokeLinecap="round" />)}
    <path d="M-40 -64 H40 L30 0 H-30 Z" fill="#c9763a" /><rect x="-44" y="-70" width="88" height="12" rx="4" fill="#d98a4a" />
  </g>
);
const Lamp = ({ x, on = true }) => (
  <g>
    {on && <circle cx={x} cy="380" r="180" fill="url(#sv-lamp)" opacity=".55" />}
    <path d={`M${x} ${WALL + 10} V400`} stroke="#3a2a1a" strokeWidth="7" />
    <ellipse cx={x} cy={WALL + 12} rx="40" ry="8" fill="#3a2a1a" />
    <path d={`M${x - 50} 400 L${x - 30} 320 H${x + 30} L${x + 50} 400 Z`} fill="#f3d58e" />
  </g>
);
// Light from the window across the room, with dust in it, and a vignette.
function RoomLight({ x, w = 300, night = false }) {
  return (
    <g style={{ pointerEvents: "none" }}>
      <path d={`M${x} 190 L${x + w} 190 L${x + w + 120} ${FLOOR + 80} L${x - 300} ${FLOOR + 80} Z`} fill={night ? "#a9c0ff" : "#fff3c8"} opacity={night ? 0.07 : 0.13} filter="url(#sv-blur)" />
      <Particles n={18} seed={x} color={night ? "#cfd9ff" : "#fff6dc"} cls="a-drift" r0={1} r1={2.2} y0={200} y1={FLOOR} />
    </g>
  );
}

const PLACES = {
  living: ({ t, sky = "day" }) => (
    <g>
      <Wall color="#ecdcc0" pattern="#7a4a2a" />
      <rect x="-200" y="210" width="180" height="430" fill="#8a5a3a" /><rect x="-190" y="220" width="160" height="410" fill="#6e4628" />
      {[290, 380, 470, 560].map((y, i) => <g key={y}><rect x="-190" y={y} width="160" height="10" fill="#8a5a3a" />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={-180 + j * 28} y={y - 52 + ((i + j) % 3) * 8} width="22" height={52 - ((i + j) % 3) * 8} fill={["#c9553a", "#3a6ab0", "#e8c071", "#5f8f4c", "#8a4a7a"][(i + j) % 5]} />)}</g>)}
      <Frame x={330} y={250} />
      <Window x={860} y={200} sky={sky} t={t} />
      <g>
        <rect x="140" y="520" width="540" height="130" rx="30" fill="#7a4a3a" /><rect x="170" y="470" width="480" height="90" rx="28" fill="#8f5a46" />
        <rect x="160" y="560" width="500" height="44" rx="16" fill="#9e6650" /><rect x="120" y="520" width="56" height="130" rx="22" fill="#6a3a2c" /><rect x="644" y="520" width="56" height="130" rx="22" fill="#6a3a2c" />
        <rect x="230" y="500" width="90" height="70" rx="18" fill="#e8c071" transform="rotate(-8 275 535)" /><rect x="520" y="500" width="90" height="70" rx="18" fill="#5f8f7a" transform="rotate(7 565 535)" />
      </g>
      <Lamp x={1380} />
      <Plant x={1540} y={WALL + 20} s={1.1} />
      <Floor />
      <ellipse cx="760" cy="790" rx="560" ry="70" fill="#b4483c" opacity=".55" />
      <ellipse cx="760" cy="790" rx="500" ry="56" fill="none" stroke="#e8c071" strokeWidth="5" opacity=".5" />
      <RoomLight x={860} />
    </g>
  ),
  kitchen: ({ t, sky = "day" }) => (
    <g>
      <Wall color="#f1e6cf" stripes={false} />
      {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-300 + (i % 15) * 150} y={430 + Math.floor(i / 15) * 70} width="148" height="68" fill="#d9eaf0" opacity=".55" stroke="#fff" strokeWidth="2" />)}
      <Window x={640} y={150} w={300} h={220} sky={sky} t={t} curtain="#e8b04a" />
      <rect x="-100" y="130" width="520" height="190" rx="6" fill="#9a6a44" />{[0, 1, 2].map((i) => <rect key={i} x={-88 + i * 172} y="142" width="160" height="166" rx="4" fill="#ad7a50" />)}
      <rect x="1080" y="130" width="420" height="190" rx="6" fill="#9a6a44" />{[0, 1].map((i) => <rect key={i} x={1092 + i * 205} y="142" width="196" height="166" rx="4" fill="#ad7a50" />)}
      <rect x="-200" y="500" width="1800" height="140" fill="#9a6a44" /><rect x="-210" y="484" width="1820" height="24" fill="#e6dccb" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-190 + i * 200} y="516" width="190" height="112" rx="4" fill="#ad7a50" />)}
      <rect x="1180" y="440" width="150" height="46" rx="6" fill="#3a3f48" /><circle cx="1220" cy="438" r="20" fill="#222" /><circle cx="1290" cy="438" r="20" fill="#222" />
      <path d="M700 484 v-30 h200 v30" fill="#c9d4dc" />
      <rect x="1560" y="150" width="200" height="490" rx="14" fill="#e8eef2" /><rect x="1560" y="330" width="200" height="6" fill="#b8c4cc" />
      {[40, 110, 190, 260].map((x, i) => <rect key={x} x={x} y={438 - (i % 2) * 14} width="44" height={46 + (i % 2) * 14} rx="10" fill={["#e8a04a", "#7ab0d8", "#d86a6a", "#8ac07a"][i]} />)}
      <Floor c1="#d2bc96" c2="#bba57e" lines="#9a8664" />
      <RoomLight x={640} />
    </g>
  ),
  bedroom: ({ t, sky = "night" }) => (
    <g>
      <Wall color={sky === "night" ? "#2e3760" : "#cfd9ec"} pattern="#fff" />
      <Window x={980} y={180} w={260} h={230} sky={sky} t={t} curtain="#4a5a9a" />
      <rect x="120" y="230" width="300" height="12" fill="#7a5a3a" />{[150, 210, 290, 350].map((x, i) => <rect key={x} x={x} y={180 - (i % 2) * 18} width="40" height={50 + (i % 2) * 18} rx="6" fill={["#e86a6a", "#6ab0e8", "#f3c34a", "#8ad07a"][i]} />)}
      <rect x="420" y="300" width="170" height="220" rx="10" fill="#f3c34a" opacity=".85" /><path d="M505 340 l40 70 h-80 Z" fill="#fff" opacity=".7" />
      <rect x="1360" y="470" width="260" height="20" fill="#8a5a3a" /><rect x="1380" y="490" width="16" height="150" fill="#6a4a2a" /><rect x="1590" y="490" width="16" height="150" fill="#6a4a2a" />
      <circle cx="1420" cy="430" r="150" fill="url(#sv-lamp)" opacity={sky === "night" ? 0.7 : 0.3} /><path d="M1420 470 v-50 M1395 420 h50 l-10 -36 h-30 Z" stroke="#3a2a1a" strokeWidth="5" fill="#f3d58e" />
      <Floor c1="#5a4038" c2="#4a3430" lines="#2e201c" />
      <ellipse cx="800" cy="800" rx="460" ry="60" fill="#6a5aa0" opacity=".45" />
      <RoomLight x={980} w={260} night={sky === "night"} />
    </g>
  ),
  classroom: ({ t }) => (
    <g>
      <Wall color="#e9e3cc" stripes={false} />
      <rect x="380" y="140" width="840" height="330" rx="10" fill="#7a5a3a" /><rect x="398" y="158" width="804" height="294" fill="#2f5a46" />
      <path d="M450 230 q50 -30 100 0 t100 0 M450 300 h240 M450 360 h170 M800 220 h300 M800 290 h230 M800 360 h260" stroke="#e8f0e0" strokeWidth="6" opacity=".6" fill="none" strokeLinecap="round" />
      <rect x="400" y="452" width="800" height="14" fill="#9a7a5a" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-60 + i * 140} 60 l60 40 l60 -40`} fill={["#e86a6a", "#f3c34a", "#6ab0e8", "#8ad07a"][i % 4]} opacity=".9" />)}
      <path d="M-120 60 Q760 120 1720 60" stroke="#7a5a3a" strokeWidth="3" fill="none" />
      <g transform="translate(1380 250)"><circle r="54" fill="#fff" stroke="#3a2a1a" strokeWidth="8" /><path d={`M0 0 L${num(Math.sin(t * 0.5) * 30)} ${num(-Math.cos(t * 0.5) * 30)}`} stroke="#3a2a1a" strokeWidth="6" strokeLinecap="round" /><path d={`M0 0 L${num(Math.sin(t * 6) * 42)} ${num(-Math.cos(t * 6) * 42)}`} stroke="#c03a3a" strokeWidth="3" /></g>
      <rect x="-260" y="160" width="220" height="300" rx="6" fill="#f3ead8" /><rect x="-246" y="174" width="192" height="272" fill="#9fd0ee" />
      {[1490, 1560].map((x, i) => <rect key={x} x={x - 30} y={380 + i * 20} width="60" height={260 - i * 20} rx="4" fill={i ? "#c9553a" : "#3a6ab0"} />)}
      <Floor c1="#c4a878" c2="#b0946a" lines="#8a7050" />
      {[200, 600, 1000, 1400].map((x) => <g key={x} opacity=".55"><rect x={x - 80} y={WALL + 10} width="160" height="12" fill="#9a6a3a" /><rect x={x - 70} y={WALL + 22} width="8" height="50" fill="#6a4a2a" /><rect x={x + 62} y={WALL + 22} width="8" height="50" fill="#6a4a2a" /></g>)}
      <RoomLight x={-240} w={200} />
    </g>
  ),
  shop: ({ t }) => (
    <g>
      <Wall color="#f3e2c0" stripes={false} />
      {[160, 300, 440].map((y, r) => (
        <g key={y}>
          <rect x="-120" y={y} width="1000" height="16" fill="#7a5a3a" />
          {Array.from({ length: 12 }, (_, i) => {
            const col = ["#e86a8a", "#f3b84a", "#6ab0e8", "#8ad07a", "#c08ae8"][(i + r) % 5];
            return <g key={i}><rect x={-100 + i * 82} y={y - 76 + ((i + r) % 3) * 8} width="62" height={76 - ((i + r) % 3) * 8} rx="12" fill="#fff" opacity=".55" stroke="#ddd" strokeWidth="2" />{[0, 1, 2].map((j) => <circle key={j} cx={-82 + i * 82 + j * 13} cy={y - 18 - (j % 2) * 18} r="9" fill={col} />)}</g>;
          })}
        </g>
      ))}
      <rect x="1500" y="120" width="260" height="520" rx="10" fill="#cfe3ea" /><rect x="1516" y="136" width="228" height="488" fill="#e8f4f8" opacity=".7" />{[220, 340, 460].map((y) => <rect key={y} x="1520" y={y} width="220" height="8" fill="#9ab" />)}
      <rect x="1100" y="200" width="300" height="60" rx="8" fill="#2f6a4a" /><text x="1250" y="243" textAnchor="middle" fontSize="34" fontWeight="700" fill="#f3d58e" fontFamily="Inter, sans-serif">SWEETS</text>
      <Floor c1="#b8aa98" c2="#a69886" lines="#7a6e60" />
      <RoomLight x={1100} w={200} />
    </g>
  ),
  yard: ({ t }) => (
    <g>
      <Sky kind="day" />
      <Clouds t={t} />
      <Sun x={1380} y={120} r={40} />
      <rect x="120" y="300" width="760" height="380" fill="#e0bf8f" /><rect x="100" y="280" width="800" height="34" fill="#b4523e" />
      <path d="M100 280 L500 170 L900 280 Z" fill="#9a4434" />
      {[180, 340, 500, 660, 780].map((x) => <rect key={x} x={x} y="360" width="80" height="100" rx="4" fill="#9fd0ee" stroke="#fff" strokeWidth="6" />)}
      <rect x="450" y="520" width="100" height="160" rx="6" fill="#6a4a2a" />
      <Tree x={1250} y={690} s={1} t={t} />
      <rect x="-300" y="680" width={W + 600} height="400" fill="#6aa04a" />
      <rect x="-300" y="680" width={W + 600} height="400" fill="url(#sv-shade-v)" opacity=".5" />
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-280 + i * 100} y="600" width="10" height="84" fill="#f2efe6" />)}
      <rect x="-300" y="620" width={W + 600} height="8" fill="#f2efe6" /><rect x="-300" y="650" width={W + 600} height="8" fill="#f2efe6" />
      <path d="M-300 760 H1900" stroke="#fff" strokeWidth="6" opacity=".55" strokeDasharray="40 30" />
      <Grass seed={4} />
    </g>
  ),
  street: ({ t }) => (
    <g>
      <Sky kind="day" />
      <Clouds t={t} />
      <Sun x={260} y={120} r={40} />
      {[-260, 120, 500, 880, 1260, 1640].map((x, i) => (
        <g key={x}>
          <rect x={x} y={300 + (i % 2) * 40} width="360" height={380 - (i % 2) * 40} fill={["#e6c79a", "#d9a27a", "#efd8b0", "#c9b08a"][i % 4]} />
          <rect x={x - 10} y={290 + (i % 2) * 40} width="380" height="20" fill="#9a6a4a" />
          {[40, 160, 260].map((dx) => <rect key={dx} x={x + dx} y={360 + (i % 2) * 40} width="60" height="80" fill="#8ab8d8" stroke="#f4efe4" strokeWidth="5" />)}
          <rect x={x + 150} y="560" width="70" height="120" rx="4" fill="#7a4a2a" />
        </g>
      ))}
      <rect x="-300" y="680" width={W + 600} height="80" fill="#cfc8bc" />
      <rect x="-300" y="680" width={W + 600} height="8" fill="#e8e2d6" />
      <rect x="-300" y="840" width={W + 600} height="300" fill="#7c7c7c" />
      <rect x="-300" y="828" width={W + 600} height="14" fill="#b9b3a8" />
      <path d="M-300 900 H1900" stroke="#f2efe6" strokeWidth="8" strokeDasharray="70 60" opacity=".7" />
      <rect x="-300" y="760" width={W + 600} height="70" fill="#bdb6aa" />
      {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-300 + i * 120} 760 V830`} stroke="#a8a196" strokeWidth="3" />)}
    </g>
  ),
  garden: ({ t }) => (
    <g>
      <Sky kind="day" />
      <Clouds t={t} />
      <Sun x={240} y={120} r={40} />
      <rect x="-300" y="430" width={W + 600} height="260" fill="#d9b48a" /><rect x="-300" y="420" width={W + 600} height="20" fill="#b48a62" />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-300 + i * 90} 430 V690`} stroke="#c49c72" strokeWidth="3" />)}
      <rect x="-300" y="680" width={W + 600} height="400" fill="#5f9a44" />
      <rect x="-300" y="680" width={W + 600} height="400" fill="url(#sv-shade-v)" opacity=".5" />
      <Tree x={1180} y={760} s={1.25} t={t} branch />
      {Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(${-80 + i * 90} ${700 + (i % 3) * 10})`}><path d="M0 0 v-34" stroke="#3a6a2a" strokeWidth="4" /><circle cy="-38" r="10" fill={["#f3d58e", "#e86a8a", "#fff", "#c08ae8"][i % 4]} /></g>)}
      <Grass seed={7} />
    </g>
  ),
  mosque: ({ t, sun = [520, 760] }) => {
    const sy = lerp(sun[0], sun[1], ease(t / 7));
    const k = clamp((sy - 500) / 260);
    return (
      <g>
        <defs><linearGradient id="sn-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={k > 0.6 ? "#0c1230" : "#2a2a5a"} /><stop offset=".6" stopColor={k > 0.6 ? "#3a2a4a" : "#c26a4a"} /><stop offset="1" stopColor={k > 0.6 ? "#7a4a4a" : "#f7b064"} /></linearGradient></defs>
        <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="url(#sn-dusk)" />
        <Stars n={60} seed={33} h={420} />
        <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="#0a0a20" opacity={k * 0.35} />
        <circle cx="1180" cy={num(sy)} r="64" fill="#ffd28a" /><circle cx="1180" cy={num(sy)} r="200" fill="url(#sv-sun)" opacity={0.7 - k * 0.4} />
        <g fill="#1d1420">
          <rect x="520" y="430" width="560" height="340" /><path d="M590 432 Q800 140 1010 432 Z" /><rect x="1130" y="190" width="56" height="580" /><path d="M1118 196 l40 -86 l40 86 Z" /><rect x="410" y="300" width="50" height="470" /><path d="M400 306 l35 -70 l35 70 Z" />
          <path d="M800 196 v-46" stroke="#f3d58e" strokeWidth="6" />
          <circle cx="800" cy="138" r="14" fill="#f3d58e" /><circle cx="806" cy="133" r="12" fill={k > 0.6 ? "#0c1230" : "#2a2a5a"} />
        </g>
        {[600, 720, 840, 960].map((x) => <path key={x} d={`M${x} 760 v-110 q30 -44 60 0 v110 Z`} fill="#f3c36a" opacity={0.35 + k * 0.4} />)}
        <rect x="-300" y="770" width={W + 600} height="400" fill="#140e18" />
        {[-200, 250, 1400, 1700].map((x, i) => <path key={x} d={`M${x} 770 v-${120 + i * 20} q40 -60 80 0 v${120 + i * 20}`} fill="#100a12" />)}
      </g>
    );
  },
  prayer: ({ t }) => (
    <g>
      <Wall color="#e6d6b8" pattern="#7a4a2a" />
      <Window x={980} y={200} sky="dusk" t={t} curtain="#3f5a46" />
      <path d="M380 640 V320 Q520 170 660 320 V640 Z" fill="#d9c6a0" /><path d="M410 640 V330 Q520 210 630 330 V640 Z" fill="#c9b48a" />
      <circle cx="520" cy="420" r="160" fill="url(#sv-lamp)" opacity=".4" />
      <Lamp x={1450} />
      <Floor c1="#a77b52" c2="#8c6440" />
      <RoomLight x={980} />
      <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="#ff9a4a" opacity=".07" />
    </g>
  ),
  glow: ({ t }) => (
    <g>
      <Sky kind="deep" stars={90} seed={51} />
      <circle cx="800" cy="430" r={num(430 + Math.sin(t * 0.8) * 20)} fill="url(#sv-glow)" opacity=".42" />
      <g transform={`rotate(${num(t * 2)} 800 -60)`}><Rays x={800} y={-60} n={11} o={0.06} /></g>
      <Particles n={46} seed={52} color="#fff1cc" cls="a-rise" r1={3} />
    </g>
  ),
};
PLACES.night = (o) => PLACES.bedroom({ ...o, sky: "night" });

function Clouds({ t }) {
  return (
    <g opacity=".92">
      {[[200, 120, 1], [760, 80, 0.8], [1240, 170, 1.1], [1700, 110, 0.9]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${num(x + t * (6 + i * 2))} ${y}) scale(${s})`}>
          <ellipse cx="0" cy="0" rx="90" ry="30" fill="#fff" /><ellipse cx="-40" cy="-18" rx="50" ry="30" fill="#fff" /><ellipse cx="40" cy="-24" rx="60" ry="36" fill="#fff" />
          <ellipse cx="0" cy="12" rx="90" ry="14" fill="#dfe8f0" />
        </g>
      ))}
    </g>
  );
}
function Tree({ x, y, s = 1, t = 0, branch = false }) {
  const sway = Math.sin(t * 0.9) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-28 0 C-22 -160 -34 -260 -12 -360 L22 -360 C14 -260 26 -160 34 0 Z" fill="#6a4a2a" />
      <path d="M-28 0 C-22 -160 -34 -260 -12 -360" stroke="#4a321a" strokeWidth="6" fill="none" />
      {branch && <path d="M-10 -250 C-60 -262 -120 -262 -190 -256" stroke="#6a4a2a" strokeWidth="18" fill="none" strokeLinecap="round" />}
      <g transform={`rotate(${num(sway)} 0 -360)`}>
        <circle cx="0" cy="-450" r="160" fill="#3f7a3a" /><circle cx="-140" cy="-390" r="110" fill="#4a8a42" /><circle cx="130" cy="-380" r="110" fill="#3a6e34" /><circle cx="40" cy="-540" r="100" fill="#4a8a42" />
        <circle cx="-60" cy="-470" r="80" fill="#5a9a4e" opacity=".6" />
      </g>
    </g>
  );
}
function Grass({ seed }) {
  const r = rng(seed);
  const blades = Array.from({ length: 70 }, () => [r() * (W + 400) - 200, 870 + r() * 60, 8 + r() * 14]);
  return <g>{blades.map(([x, y, h], i) => <path key={i} d={`M${num(x)} ${num(y)} q2 ${-h} ${num(4 + (i % 3))} ${-h * 1.4}`} stroke="#4a8a3a" strokeWidth="3" fill="none" />)}</g>;
}

/* ---------- things ---------- */
// Each prop: draw(o, t, ctx) in its own coordinates (0, 0 = where it stands)
// and grip = the point a hand holds it by.
// A bouncy ball with coloured panels that turn as it rolls.
const Ball = ({ r = 26, spin = 0 }) => (
  <g>
    <circle r={r} fill="#f4f1ea" />
    <g transform={`rotate(${num(spin)})`}>
      {["#e84a4a", "#f3c34a", "#3f7fc4"].map((c, i) => <path key={c} d={`M0 0 L${num(Math.cos((i * 2 * Math.PI) / 3) * r)} ${num(Math.sin((i * 2 * Math.PI) / 3) * r)} A${r} ${r} 0 0 1 ${num(Math.cos(((i * 2 + 1) * Math.PI) / 3) * r)} ${num(Math.sin(((i * 2 + 1) * Math.PI) / 3) * r)} Z`} fill={c} />)}
      <circle r={r * 0.2} fill="#f4f1ea" />
    </g>
    <circle cx={-r * 0.38} cy={-r * 0.4} r={r * 0.28} fill="#fff" opacity=".45" />
    <circle r={r} fill="url(#sv-shade)" opacity=".55" />
  </g>
);
const VaseArt = () => (
  <g>
    <path d="M-26 0 C-50 -40 -46 -88 -16 -110 L-16 -128 C-24 -134 -24 -140 -14 -142 H14 C24 -140 24 -134 16 -128 L16 -110 C46 -88 50 -40 26 0 Z" fill="#3a7ac5" />
    <path d="M-38 -60 H38" stroke="#f3d58e" strokeWidth="6" /><path d="M-34 -40 H34" stroke="#f3d58e" strokeWidth="3" />
    <path d="M-20 -100 C-36 -80 -36 -40 -18 -4" stroke="#fff" strokeOpacity=".35" strokeWidth="6" fill="none" />
    {[-14, 0, 14].map((x, i) => <g key={x}><path d={`M${x} -142 Q${x + (i - 1) * 16} -190 ${x + (i - 1) * 30} -214`} stroke="#3f7a3a" strokeWidth="4" fill="none" /><circle cx={x + (i - 1) * 30} cy="-218" r="11" fill={["#f3d58e", "#e86a8a", "#fff"][i]} /></g>)}
  </g>
);
const SHARDS = [[-1, -36, 30], [-0.6, -30, -40], [0.4, -40, 60], [0.9, -24, 20], [1.3, -30, -70], [-1.4, -20, 90], [0.1, -46, -20]];
const PROPS = {
  ball: { draw: (o, t, ctx, st) => <Ball spin={st.spin} /> },
  // A vase on its stand. topple = the time the ball hits it: it tips, falls
  // off the stand and breaks on the floor.
  vase: {
    draw: (o, t) => {
      const standH = 230;
      const t0 = o.topple ?? 1e9;
      const tip = span(t, t0, 0.32);
      const fallT = Math.max(0, t - t0 - 0.32);
      const drop = Math.sqrt((2 * (standH - 10)) / G);
      const broken = o.broken || fallT > drop;
      const vx = (o.dir || 1) * 120;
      return (
        <g>
          <rect x="-70" y={-standH - 14} width="140" height="16" rx="4" fill="#7a5a3a" />
          <rect x="-62" y={-standH} width="12" height={standH} fill="#6a4a2a" /><rect x="50" y={-standH} width="12" height={standH} fill="#6a4a2a" />
          <rect x="-58" y={-standH * 0.4} width="116" height="10" fill="#6a4a2a" />
          {!broken && (tip < 1 || fallT === 0
            ? <g transform={`translate(26 ${-standH - 14}) rotate(${num(ease(tip) * 34 * (o.dir || 1))}) translate(-26 0)`}><VaseArt /></g>
            : <g transform={`translate(${num(26 + vx * fallT)} ${num(-standH - 14 + 0.5 * G * fallT * fallT)}) rotate(${num(34 + fallT * 260)}) translate(-26 0)`}><VaseArt /></g>)}
          {broken && (() => {
            const s = o.broken ? 3 : fallT - drop;
            const hx = o.broken ? 26 + (o.dir || 1) * 120 * Math.sqrt((2 * (standH - 10)) / G) + 30 : 26 + vx * drop + 30;
            return (
              <g>
                <ellipse cx={hx} cy="-6" rx={num(40 + easeOut(s / 0.6) * 60)} ry="10" fill="#d8cbb8" opacity={num(0.5 * (1 - clamp(s / 1.4)))} />
                {SHARDS.map(([dx, up, r0], i) => {
                  const k = easeOut(clamp(s / (0.45 + i * 0.03)));
                  const sx = hx + dx * 80 * k, sy = -4 - Math.sin(Math.PI * Math.min(1, s / (0.45 + i * 0.03))) * -up * 1.6;
                  return <path key={i} transform={`translate(${num(sx)} ${num(sy)}) rotate(${num(r0 + k * 300 * (i % 2 ? 1 : -1))})`} d="M-16 0 L0 -18 L20 -4 L6 6 Z" fill={i % 3 ? "#3a7ac5" : "#2f6aac"} />;
                })}
                <path transform={`translate(${hx - 60} -4)`} d="M0 0 q10 -16 24 -2" stroke="#3f7a3a" strokeWidth="4" fill="none" />
                <circle cx={hx - 30} cy="-8" r="10" fill="#e86a8a" /><circle cx={hx + 50} cy="-6" r="10" fill="#f3d58e" />
              </g>
            );
          })()}
        </g>
      );
    },
  },
  cat: {
    draw: (o, t) => {
      const tail = Math.sin(t * 2.2) * 14;
      const look = o.look ? Math.sin(t * 0.7) * 6 : 0;
      return (
        <g>
          <ellipse cy="2" rx="70" ry="8" fill="#000" opacity=".2" />
          <path d={`M-52 -34 C-90 -40 -100 -80 -${num(84 + tail)} -120`} stroke="#d98238" strokeWidth="14" fill="none" strokeLinecap="round" />
          <ellipse cx="0" cy="-40" rx="56" ry="38" fill="#e08a3a" />
          <path d="M-30 -10 v10 M24 -10 v10" stroke="#c07030" strokeWidth="16" strokeLinecap="round" />
          <g transform={`rotate(${num(look)} 44 -78)`}>
            <circle cx="46" cy="-86" r="32" fill="#e08a3a" />
            <path d="M24 -108 l6 -30 l18 22 Z M54 -112 l14 -26 l8 30 Z" fill="#e08a3a" /><path d="M30 -112 l3 -16 l9 12 Z M58 -114 l8 -14 l4 16 Z" fill="#f3b08a" />
            <ellipse cx="58" cy="-82" rx="16" ry="14" fill="#f6c89a" opacity=".6" />
          </g>
          <path d="M-30 -60 q20 -10 40 0 M-36 -44 q20 -10 40 0" stroke="#c07030" strokeWidth="5" fill="none" />
        </g>
      );
    },
  },
  coins: { grip: [0, -8], draw: () => <g>{[[-18, 0], [0, -6], [18, 0], [-6, -14], [10, -18]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="14" ry="6" fill="#e8c071" stroke="#9a6c1c" strokeWidth="2.5" />)}</g> },
  jars: { draw: () => <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 84} 0)`}><rect x="-32" y="-96" width="64" height="96" rx="14" fill="#fff" opacity=".55" stroke="#cfcfcf" strokeWidth="3" /><rect x="-26" y="-108" width="52" height="16" rx="4" fill={["#e86a8a", "#f3b84a", "#6ab0e8"][i]} />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={-14 + (j % 3) * 14} cy={-20 - Math.floor(j / 3) * 26} r="11" fill={["#e86a8a", "#f3b84a", "#6ab0e8"][(i + j) % 3]} />)}</g>)}</g> },
  sweet: { grip: [0, 0], draw: () => <g><path d="M-14 0 l-10 -8 v16 Z M14 0 l10 -8 v16 Z" fill="#e86a8a" /><ellipse rx="14" ry="10" fill="#e86a8a" /><ellipse cx="-4" cy="-3" rx="5" ry="3" fill="#fff" opacity=".5" /></g> },
  wrapper: { grip: [0, 0], draw: () => <g><path d="M-22 0 l-14 -10 v20 Z M22 0 l14 -10 v20 Z" fill="#e86a8a" /><path d="M-22 -8 q22 -10 44 0 v16 q-22 10 -44 0 Z" fill="#f08aa4" /></g> },
  piggy: { grip: [0, -70], draw: () => <g><ellipse cy="-38" rx="54" ry="40" fill="#f0a0b8" /><circle cx="52" cy="-42" r="17" fill="#e88aa8" /><circle cx="48" cy="-44" r="3" fill="#a04a64" /><circle cx="56" cy="-44" r="3" fill="#a04a64" /><path d="M20 -74 l8 -18 l10 16 Z" fill="#e88aa8" /><rect x="-12" y="-80" width="24" height="5" rx="2" fill="#7a3a4a" /><path d="M-30 -2 v-12 M24 -2 v-12" stroke="#e88aa8" strokeWidth="11" strokeLinecap="round" /></g> },
  tablet: { grip: [0, 0], draw: (o, t) => <g><circle r="70" fill="#6ad0ff" opacity={num(0.16 + 0.06 * Math.sin(t * 7))} /><rect x="-42" y="-28" width="84" height="56" rx="8" fill="#1d1d1d" /><rect x="-36" y="-22" width="72" height="44" rx="4" fill="#4ab8f0" />{[0, 1, 2].map((i) => <rect key={i} x={-30 + i * 22} y={num(-4 - Math.abs(Math.sin(t * 3 + i)) * 12)} width="14" height="14" rx="3" fill={["#f3d58e", "#8ad07a", "#e86a8a"][i]} />)}</g> },
  bags: { grip: [0, -112], draw: (o, t) => <g transform={`rotate(${num(Math.sin(t * 5) * 2)} 0 -112)`}><path d="M-12 -112 q12 -22 24 0" stroke="#7a5a3a" strokeWidth="5" fill="none" /><path d="M-36 0 L-30 -100 H30 L36 0 Z" fill="#c9a86a" /><path d="M-36 0 L-30 -100 H30 L36 0 Z" fill="url(#sv-shade)" opacity=".5" /><circle cx="-10" cy="-106" r="12" fill="#8ad07a" /><rect x="6" y="-122" width="12" height="30" rx="4" fill="#e8a04a" /></g> },
  tea: { grip: [0, -12], draw: (o, t) => <g><path d="M-18 -26 h36 l-5 26 h-26 Z" fill="#fff" /><rect x="-15" y="-24" width="30" height="5" fill="#b8763a" /><path d="M18 -20 q14 0 10 12 q-3 6 -12 5" stroke="#fff" strokeWidth="4" fill="none" />{[-5, 6].map((x, i) => <path key={x} d={`M${x} -32 q${num(5 * Math.sin(t * 2 + i))} -10 0 -20`} stroke="#fff" strokeWidth="3" opacity={num(0.35 + 0.25 * Math.sin(t * 3 + i))} fill="none" />)}</g> },
  phone: { grip: [0, 0], draw: () => <g><rect x="-18" y="-32" width="36" height="64" rx="7" fill="#1d1d1d" /><rect x="-14" y="-27" width="28" height="52" rx="3" fill="#8ad0ff" /></g> },
  book: { grip: [0, -14], draw: (o) => <g><rect x="-46" y="-30" width="92" height="30" rx="4" fill={o.color || "#c9553a"} /><rect x="-46" y="-30" width="12" height="30" fill="#000" opacity=".2" /><rect x="-28" y="-20" width="56" height="5" fill="#f3d58e" /><rect x="40" y="-28" width="4" height="26" fill="#f3ead8" /></g> },
  paper: { grip: [0, 0], draw: (o) => <g><path d="M-44 -6 L40 -10 L46 8 L-38 12 Z" fill="#fff" /><path d="M-30 -2 h50 M-30 4 h60" stroke="#7a8aa0" strokeWidth="3" />{o.mark && <text x="24" y="2" fontSize="22" fill="#c03a3a" fontWeight="800" fontFamily="Inter, sans-serif">{o.mark}</text>}</g> },
  sheet: { draw: (o) => <g><rect x="-60" y="-80" width="120" height="160" rx="6" fill="#fff" /><path d="M-40 -50 h70 M-40 -26 h60 M-40 -2 h76 M-40 22 h50" stroke="#7a8aa0" strokeWidth="5" /><text x="0" y="66" textAnchor="middle" fontSize="44" fontWeight="800" fill={o.color || "#c03a3a"} fontFamily="Inter, sans-serif">{o.mark}</text></g> },
  star: { draw: (o, t) => <g transform={`scale(${num(backOut(span(t, o.pop ?? 0.4, 0.6)))}) rotate(${num(Math.sin(t * 2) * 6)})`}><circle r="90" fill="url(#sv-glow)" opacity=".5" /><path d="M0 -60 L16 -18 L60 -18 L24 8 L38 50 L0 24 L-38 50 L-24 8 L-60 -18 L-16 -18 Z" fill="#f3c34a" stroke="#9a6c1c" strokeWidth="4" /></g> },
  // A tower of blocks. knock = the time it is knocked over (they fly on real
  // arcs and land on the floor); build = the time it starts being built.
  blocks: {
    draw: (o, t) => {
      const B = [["#e84a4a", -56, 0], ["#4a86c5", 0, 0], ["#f3b84a", 56, 0], ["#8ad07a", -28, -56], ["#c08ae8", 28, -56], ["#e86a8a", 0, -112], ["#4ac5b8", 0, -168]];
      return <g>{B.map(([c, x, y], i) => {
        let px = x, py = y, r = 0, op = 1;
        if (o.knock != null && t > o.knock) {
          const d = (o.dir || 1);
          const land = [x + d * (60 + i * 38) * (i % 2 ? 1 : 0.6), 0];
          const T = 0.5 + i * 0.05;
          const u = Math.min(t - o.knock - i * 0.03, T);
          if (u > 0) { const k = u / T; const vy0 = (land[1] - y - 0.5 * G * T * T) / T; px = lerp(x, land[0], k); py = y + vy0 * u + 0.5 * G * u * u; r = d * k * (90 + i * 40); if (u >= T) { py = 0; r = Math.round(r / 90) * 90; } }
        }
        if (o.build != null) { const k = easeOut(span(t, o.build + i * 0.45, 0.4)); op = k; py = y - (1 - k) * 60; }
        return <rect key={i} x={num(px - 26)} y={num(py - 52)} width="52" height="52" rx="6" fill={c} opacity={op} stroke="#000" strokeOpacity=".15" strokeWidth="2" transform={r ? `rotate(${num(r)} ${num(px)} ${num(py - 26)})` : undefined} />;
      })}</g>;
    },
  },
  // A clock. fast = the hands race round (time passing).
  clock: { draw: (o, t) => { const m = o.fast ? t * 3 : t * 0.1, hr = m / 12; return <g><circle r="52" fill="#fff" stroke="#7a5a3a" strokeWidth="9" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 -42 v6`} stroke="#3a2a1a" strokeWidth="3" transform={`rotate(${i * 30})`} />)}<path d={`M0 0 L${num(Math.sin(hr) * 24)} ${num(-Math.cos(hr) * 24)}`} stroke="#3a2a1a" strokeWidth="6" strokeLinecap="round" /><path d={`M0 0 L${num(Math.sin(m) * 38)} ${num(-Math.cos(m) * 38)}`} stroke="#3a2a1a" strokeWidth="4" strokeLinecap="round" /><circle r="5" fill="#c03a3a" /></g>; } },
  mat: { draw: () => <g><path d="M-170 0 L-130 -34 H170 L130 0 Z" fill="#2f6a4a" /><path d="M-126 -6 L-100 -28 H140 L114 -6 Z" fill="none" stroke="#f3d58e" strokeWidth="4" /><path d="M100 -10 q14 -20 30 -14 q-6 8 -4 16" fill="#f3d58e" /></g> },
  bike: { draw: (o, t) => <g transform={`scale(${o.face || 1} 1)`}><Bike H={o.h || 294} wheel={0} crank={0.6} flat={o.deflate != null ? ease(span(t, o.deflate, 1.4)) : o.inflate != null ? 1 - ease(span(t, o.inflate, o.d || 4)) : o.flat || 0} color={o.color} />{o.hiss != null && t > o.hiss && t < o.hiss + 1.8 && <g opacity={num(1 - span(t, o.hiss, 1.8))}>{[0, 1, 2].map((i) => <path key={i} d={`M${100 + i * 8} ${-70 - i * 16} q16 -6 28 0`} stroke="#fff" strokeWidth="4" fill="none" transform={`translate(${num(span(t, o.hiss, 1.8) * 30)} 0)`} />)}</g>}</g> },
  pump: { grip: [0, -120], draw: (o, t, ctx, st) => <g><rect x="-8" y="-110" width="16" height="110" rx="4" fill="#3a6ac4" /><rect x="-30" y="-6" width="60" height="8" rx="3" fill="#222" /><path d="M0 -40 Q-60 -30 -90 -10" stroke="#222" strokeWidth="5" fill="none" /><rect x="-30" y={num(-150 + (st.pumpY || 0))} width="60" height="10" rx="5" fill="#222" /><rect x="-3" y={num(-142 + (st.pumpY || 0))} width="6" height="40" fill="#888" /></g> },
  nest: { draw: (o, t) => <g><path d="M-74 -6 Q0 34 74 -6 Q60 10 0 14 Q-60 10 -74 -6 Z" fill="#6a4a2a" /><path d="M-70 -4 q70 28 140 0 M-60 2 q60 20 120 0" stroke="#4a321a" strokeWidth="4" fill="none" />{(o.babies ?? 2) > 0 && [-22, 22].slice(0, o.babies ?? 2).map((x, i) => <g key={x} transform={`translate(${x} ${num(-8 - Math.abs(Math.sin(t * 4 + i)) * 6)})`}><circle r="15" fill="#e8d0a0" /><path d={`M${8 + i} -4 l14 3 l-14 5 Z`} fill="#f3a03a" /></g>)}</g> },
  chick: { grip: [0, -6], draw: (o, t) => <g transform={`translate(0 ${num(-Math.abs(Math.sin(t * 4)) * 3)})`}><circle cy="-12" r="14" fill="#e8d0a0" /><path d="M8 -16 l14 3 l-14 5 Z" fill="#f3a03a" /></g> },
  bird: { draw: (o, t) => { const fl = Math.sin(t * 18) ; return <g transform={o.face < 0 ? "scale(-1 1)" : undefined}><ellipse rx="30" ry="17" fill="#7a5a4a" /><circle cx="28" cy="-12" r="13" fill="#7a5a4a" /><path d="M40 -12 l14 4 l-14 4 Z" fill="#f3a03a" /><path d="M-30 -2 l-18 -6 l4 14 Z" fill="#5a3a2a" /><path d={`M-6 -6 Q-24 ${num(-40 * fl)} -54 ${num(-30 * fl)} Q-30 ${num(-8 * fl)} 8 -2 Z`} fill="#5a3a2a" /></g>; } },
  box: { grip: [0, -30], draw: (o) => <g><path d="M-70 0 L-64 -60 H64 L70 0 Z" fill="#c9a06a" /><path d="M-70 0 L-64 -60 H64 L70 0 Z" fill="url(#sv-shade)" opacity=".4" />{o.open !== false && <path d="M-64 -60 L-84 -84 H44 L64 -60 Z" fill="#b48a52" />}</g> },
  water: { grip: [0, -12], draw: (o, t) => <g><ellipse cy="-6" rx="52" ry="16" fill="#8a8f96" /><ellipse cy="-12" rx="42" ry="9" fill="#6ad0ff" /><ellipse cx={num(Math.sin(t * 2) * 10)} cy="-13" rx="12" ry="3" fill="#fff" opacity=".6" /></g> },
  lunch: { grip: [0, -20], draw: (o) => <g><rect x="-46" y="-34" width="92" height="34" rx="8" fill={o.color || "#4ab8a0"} /><rect x="-40" y="-30" width="38" height="24" rx="5" fill="#f3d58e" /><rect x="4" y="-30" width="36" height="24" rx="5" fill="#e8a04a" />{o.steam && [-10, 10].map((x) => <path key={x} d={`M${x} -40 q6 -10 0 -20`} stroke="#fff" strokeWidth="3" opacity=".5" fill="none" />)}</g> },
  table: { draw: (o) => <g><rect x={-(o.w || 300) / 2} y="-176" width={o.w || 300} height="18" rx="4" fill="#a8784a" /><rect x={-(o.w || 300) / 2 + 14} y="-158" width="14" height="158" fill="#7a5430" /><rect x={(o.w || 300) / 2 - 28} y="-158" width="14" height="158" fill="#7a5430" /></g> },
  desk: { draw: (o) => <g><rect x="-110" y={-(o.h || 170)} width="220" height="16" rx="4" fill="#a8784a" /><rect x="-100" y={-(o.h || 170) + 16} width="200" height="40" fill="#8a5c34" /><rect x="-96" y={-(o.h || 170) + 56} width="12" height={(o.h || 170) - 56} fill="#5a3a1a" /><rect x="84" y={-(o.h || 170) + 56} width="12" height={(o.h || 170) - 56} fill="#5a3a1a" /></g> },
  counter: { draw: () => <g><rect x="-280" y="-250" width="560" height="250" fill="#7a4a2a" /><rect x="-300" y="-268" width="600" height="26" fill="#c9a86a" />{[-200, 0, 200].map((x) => <rect key={x} x={x - 80} y="-220" width="160" height="190" rx="6" fill="#8a5a34" />)}<rect x="120" y="-330" width="100" height="62" rx="6" fill="#3a3a3a" /><rect x="130" y="-322" width="80" height="26" fill="#6ad07a" opacity=".7" /></g> },
  cushion: { draw: (o) => <ellipse cy="-14" rx={o.w || 110} ry="22" fill={o.color || "#b8584a"} /> },
  bowl: { draw: () => <g><ellipse cy="-6" rx="40" ry="12" fill="#c9553a" /></g> },
  shoes: { draw: () => <g><path d="M-40 0 q0 -16 20 -16 h20 q14 0 14 16 Z" fill="#6a4a3a" /><path d="M10 0 q0 -16 20 -16 h20 q14 0 14 16 Z" fill="#6a4a3a" /></g> },
  glasses: { grip: [0, 0], draw: () => <g fill="#cfeaff" fillOpacity=".4" stroke="#1a1a1a" strokeWidth="4"><circle cx="-16" r="13" /><circle cx="16" r="13" /><path d="M-3 0 h6" /></g> },
  goal: { draw: () => <g><path d="M-120 0 V-200 H120 V0" stroke="#fff" strokeWidth="10" fill="none" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-110 + i * 30} -195 L${-100 + i * 30} 0`} stroke="#fff" strokeWidth="2" opacity=".5" />)}</g> },
  tape: { draw: (o, t) => <g><rect x="-6" y="-120" width="10" height="120" fill="#fff" /><path d={`M0 -110 Q${(o.w || 200) / 2} ${num(-100 + Math.sin(t * 6) * 6)} ${o.w || 200} -110`} stroke="#e84a4a" strokeWidth="6" fill="none" /><rect x={(o.w || 200) - 4} y="-120" width="10" height="120" fill="#fff" /></g> },
  curse: { draw: (o, t) => { const k = backOut(span(t, o.from ?? 0, 0.3)); return <g transform={`scale(${num(k)}) rotate(${num(Math.sin(t * 9) * 4)})`}><path d="M-70 -40 L-40 -70 L0 -50 L40 -78 L66 -40 L80 0 L50 30 L0 20 L-40 40 L-80 10 Z" fill="#fff" stroke="#c03a3a" strokeWidth="4" /><text x="0" y="0" textAnchor="middle" fontSize="34" fontWeight="900" fill="#c03a3a" fontFamily="Inter, sans-serif">#@%!</text></g>; } },
  waves: { draw: (o, t) => <g>{[0, 1, 2].map((i) => { const u = ((t * 0.6 + i / 3) % 1); return <path key={i} d={`M${-40 - u * 120} ${-50 - u * 60} Q${-70 - u * 150} 0 ${-40 - u * 120} ${50 + u * 60}`} stroke="#f3d58e" strokeWidth="6" fill="none" opacity={num(1 - u)} strokeLinecap="round" />; })}<text x="0" y="16" textAnchor="middle" fontSize="44">🕌</text></g> },
  bed: { draw: (o) => <Seat kind="bed" x={0} y={0} H={o.h || 334} face={o.face || 1} seat={(o.h || 334) * 0.25} /> },
  medal: { grip: [0, -20], draw: () => <g><path d="M-10 -40 L0 -14 L10 -40" stroke="#3a6ac4" strokeWidth="8" fill="none" /><circle cy="0" r="16" fill="#f3c34a" stroke="#9a6c1c" strokeWidth="3" /></g> },
};

/* ---------- where a prop is at time t ---------- */
function propState(o, t, ctx) {
  const def = PROPS[o.p] || {};
  const grip = def.grip || [0, 0];
  const handOf = (i, which = "f") => { const a = ctx.actors[i]; return a ? (which === "b" ? a.handB : a.handF) : [o.x, o.y]; };
  const held = (spec) => { const [i, w] = Array.isArray(spec) ? spec : [spec, "f"]; const h = handOf(i, w); return [h[0] - grip[0], h[1] - grip[1]]; };
  let x = o.x, y = o.y, spin = 0, extra = {};
  if (o.hold != null) [x, y] = held(o.hold);
  if (o.track) {
    const pts = o.track.map(([tt, a, b]) => [tt, ...(a === "hand" ? held(b) : [a, b])]);
    [x, y] = keys(pts, t);
  }
  if (o.arc) { const s = arcs(o.arc, t); x = s.x; y = s.y; spin = (x / 24) * 57.3; }
  if (o.dribble != null) {
    const h = handOf(o.dribble);
    const u = (t * 1.6) % 1;
    const p = 1 - Math.abs(1 - 2 * u);
    const top = h[1] + 26, bottom = ctx.floor - 24;
    x = h[0] + 4; y = top + (bottom - top) * (p * p * 0.45 + p * 0.55); spin = t * 200;
  }
  if (o.p === "ball" && !o.arc && o.dribble == null) y = (o.y ?? ctx.floor) - 24;
  if (o.fly) { const [cx, cy, rx, ry, sp] = o.fly; const a = t * (sp || 1.6); x = cx + Math.cos(a) * rx; y = cy + Math.sin(a) * ry; extra.face = -Math.sin(a) >= 0 ? 1 : -1; }
  if (o.pump != null) extra.pumpY = Math.max(0, Math.sin(t * 6)) * 40;
  return { x, y, spin, ...extra };
}

/* ---------- effects ---------- */
function Bubble({ a, t, t0, t1, think, text }) {
  if (!a || t < t0 || t > t1) return null;
  const k = backOut(span(t, t0, 0.35)) * (1 - span(t, t1 - 0.25, 0.25));
  const [hx, hy] = a.headW;
  const side = a.face >= 0 ? 1 : -1;
  const bw = text ? Math.max(116, [...text].length * 19 + 36) : 116;
  const x = hx + side * Math.max(70, bw / 2 - 20), y = hy - a.F.r - 70;
  if (think) return (
    <g transform={`translate(${num(x)} ${num(y - 30)}) scale(${num(k)})`}>
      <circle cx={-side * 46} cy="78" r="8" fill="#fff" opacity=".95" /><circle cx={-side * 26} cy="54" r="13" fill="#fff" opacity=".95" />
      <ellipse cx="0" cy="-10" rx="86" ry="60" fill="#fff" /><ellipse cx="-50" cy="-30" rx="40" ry="34" fill="#fff" /><ellipse cx="46" cy="-36" rx="44" ry="36" fill="#fff" />
      <text x="0" y="12" textAnchor="middle" fontSize="60">{think}</text>
    </g>
  );
  return (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${num(k)})`}>
      <rect x={-bw / 2} y="-40" width={bw} height="70" rx="32" fill="#fff" />
      <path d={`M${-side * 20} 26 L${-side * 40} 58 L${side * 6} 28 Z`} fill="#fff" />
      {text ? <text x="0" y="8" textAnchor="middle" fontSize="30" fontWeight="800" fill={text === "#@%!" ? "#c03a3a" : "#3a3a3a"} fontFamily="Inter, sans-serif">{text}</text>
        : [-26, 0, 26].map((dx, i) => <circle key={dx} cx={dx} cy={num(-5 - Math.max(0, Math.sin(t * 6 - i * 0.8)) * 6)} r="8" fill="#3a3a3a" />)}
    </g>
  );
}
function Hearts({ t, t0 = 0, x = 800, y = 560 }) {
  return <g>{Array.from({ length: 7 }, (_, i) => {
    const s = t - t0 - i * 0.35;
    if (s < 0) return null;
    const u = (s % 3) / 3;
    const hx = x + (i - 3) * 60 + Math.sin(s * 2 + i) * 16, hy = y - u * 260;
    return <text key={i} x={num(hx)} y={num(hy)} fontSize={34 + (i % 3) * 10} opacity={num(Math.sin(u * Math.PI))} textAnchor="middle">💛</text>;
  })}</g>;
}
function Sparkle({ t, seed = 3 }) {
  const r = rng(seed);
  const list = Array.from({ length: 26 }, () => [r() * W, 120 + r() * 640, r() * 3, 3 + r() * 6]);
  return <g>{list.map(([x, y, ph, s], i) => { const k = Math.max(0, Math.sin(t * 2.2 + ph * 2)); return <path key={i} transform={`translate(${num(x)} ${num(y)}) scale(${num(k * s / 6)})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#fff4cf" />; })}</g>;
}

/* ---------- camera ---------- */
const CAMS = {
  in: [[800, 540, 1.1], [800, 520, 1.24]],
  out: [[800, 520, 1.26], [800, 500, 1.08]],
  left: [[880, 510, 1.16], [720, 510, 1.16]],
  right: [[720, 510, 1.16], [880, 510, 1.16]],
  up: [[800, 560, 1.14], [800, 440, 1.12]],
  down: [[800, 420, 1.12], [800, 540, 1.14]],
  still: [[800, 522, 1.12], [800, 516, 1.16]],
};
export function camera(spec, t, T, actors) {
  let cx, cy, z;
  const k = smooth(t / Math.max(1, T));
  if (spec && typeof spec === "object") {
    if (spec.follow != null) {
      const a = actors[spec.follow];
      z = spec.z || 1.2; cy = spec.y || 470;
      cx = (a ? a.x : 800) + (spec.lead || 0);
    } else {
      const [p, q] = [spec.from || spec.at, spec.to || spec.at];
      cx = lerp(p[0], q[0], k); cy = lerp(p[1], q[1], k); z = lerp(p[2], q[2], k);
    }
  } else {
    const [p, q] = CAMS[spec] || CAMS.still;
    cx = lerp(p[0], q[0], k); cy = lerp(p[1], q[1], k); z = lerp(p[2], q[2], k);
  }
  const hw = W / 2 / z, hh = H / 2 / z;
  cx = clamp(cx, -280 + hw, W + 280 - hw);
  cy = clamp(cy, -280 + hh, H + 120 - hh);
  return `translate(800 450) scale(${num(z * 1000) / 1000}) translate(${num(-cx)} ${num(-cy)})`;
}

export function renderSinShot(shot, t = 0) {
  const T = shot.est || estShot(shot);
  const place = PLACES[shot.at] || PLACES.glow;
  const fx = shot.fx || [];
  const floor = FLOOR;
  const ctx = { floor, actors: [] };
  const cast = shot.cast || [];
  // who is speaking (for gestures): bubbles say who and when
  const talking = cast.map((_, i) => fx.filter((f) => f.speak === i).map((f) => [f.t0 ?? 0.3, f.t1 ?? T - 0.4]));
  ctx.actors = cast.map((c, i) => solve({ ...c, talk: [...(c.talk || []), ...talking[i]] }, t, ctx));
  const props = (shot.props || []).map((o) => ({ o, st: propState(o, t, ctx) }));
  const drawProp = ({ o, st }, i) => {
    const def = PROPS[o.p];
    if (!def) return null;
    if (o.from != null && t < o.from) return null;
    if (o.until != null && t > o.until) return null;
    const rotA = o.rot || 0;
    return <g key={i} transform={`translate(${num(st.x)} ${num(st.y)})${o.s ? ` scale(${o.s})` : ""}${rotA ? ` rotate(${rotA})` : ""}`}>{o.p === "ball" && o.arc && <ellipse cx="0" cy={num(floor - st.y)} rx={num(22 * (1 - clamp((floor - st.y) / 500) * 0.6))} ry="5" fill="#000" opacity={num(0.25 * (1 - clamp((floor - st.y) / 500)))} />}{def.draw({ ...o, face: st.face ?? o.face }, t, ctx, st)}</g>;
  };
  // shake: [t0, strength]
  const shakes = fx.filter((f) => f.shake != null);
  let sx = 0, sy = 0;
  for (const s of shakes) { const u = t - s.shake; if (u > 0 && u < 0.6) { const a = (1 - u / 0.6) * (s.k || 14); sx += Math.sin(u * 70) * a; sy += Math.cos(u * 53) * a * 0.6; } }
  const mood = fx.includes("gloom") ? "gloom" : fx.includes("warm") ? "warm" : null;
  const seats = ctx.actors.filter((a) => a.seat && a.c.seat !== "none");
  const scene = (
    <g transform={camera(shot.cam || (shot.at === "glow" ? "in" : "still"), t, T, ctx.actors)}>
      <g transform={sx || sy ? `translate(${num(sx)} ${num(sy)})` : undefined}>
        {place({ t, ...(shot.place || {}) })}
        {fx.includes("glow") && <><Glow x={800} y={420} r={420} o={0.3} /><Rays x={800} y={-60} n={9} o={0.06} /></>}
        {props.filter(({ o }) => o.back).map(drawProp)}
        {seats.map((a, i) => <Seat key={i} kind={a.c.seat || "chair"} x={a.x} y={floor} H={a.H} face={a.face >= 0 ? 1 : -1} seat={a.seat} />)}
        {props.filter(({ o }) => !o.back && !o.top && o.hold == null && !o.track).map(drawProp)}
        {ctx.actors.map((a, i) => <Figure key={i} s={a} />)}
        {props.filter(({ o }) => !o.back && !o.top && (o.hold != null || o.track)).map(drawProp)}
        {props.filter(({ o }) => o.top).map(drawProp)}
        {fx.filter((f) => f.speak != null).map((f, i) => <Bubble key={`s${i}`} a={ctx.actors[f.speak]} t={t} t0={f.t0 ?? 0.3} t1={f.t1 ?? T - 0.4} text={f.text} />)}
        {fx.filter((f) => f.think != null).map((f, i) => <Bubble key={`t${i}`} a={ctx.actors[f.who]} t={t} t0={f.t0 ?? 0.5} t1={f.t1 ?? T - 0.3} think={f.think} />)}
        {fx.filter((f) => f.hearts != null).map((f, i) => <Hearts key={`h${i}`} t={t} t0={f.hearts} x={f.x} y={f.y} />)}
        {fx.includes("sparkle") && <Sparkle t={t} />}
        {fx.includes("stars") && <Stars n={30} seed={71} h={260} />}
      </g>
    </g>
  );
  return ["none", (
    <g>
      {scene}
      {mood === "gloom" && <rect x="0" y="0" width={W} height={H} fill="#1d3352" opacity={num(0.26 * smooth(t / 1.2))} />}
      {mood === "warm" && <rect x="0" y="0" width={W} height={H} fill="#ffb54d" opacity=".08" />}
      <rect x="0" y="0" width={W} height={H} fill="url(#sv-vig)" opacity=".7" />
    </g>
  )];
}
