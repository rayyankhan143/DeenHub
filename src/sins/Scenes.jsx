// The animated scenes of the Sins videos. Each shot in lessons.js says where
// it is (at), who is there (cast), what things (props) and a few effects (fx);
// this file draws that with the Surprise drawing kit (src/surprise/Kit.jsx).
// People have a soft light where the face would be, as everywhere in the app.
import { Glow, Ground, Moon, Mv, Particles, Rays, Sky, Stars, Sun, Town, W, H } from "../surprise/Kit.jsx";
import { Figure } from "./People.jsx";

const FLOOR = 820;
// People are drawn a little larger than the old robed figures, so the camera feels closer.
const FIG = 1.28;

// Everyone keeps the same colours in every shot.
const WHO = {
  boy: { s: 0.72, robe: "#4a86c5", cloth: "#f2efe6" },
  boy2: { s: 0.72, robe: "#c9783a", cloth: "#efe6d2" },
  girl: { s: 0.72, woman: true, robe: "#c05a7a", cloth: "#e9a3b8" },
  girl2: { s: 0.72, woman: true, robe: "#5f8a4a", cloth: "#d9c27a" },
  mum: { s: 1, woman: true, robe: "#3a5a7a", cloth: "#24384d" },
  dad: { s: 1.02, robe: "#e6dccb", cloak: "#4a3a2a", cloth: "#f4efe4" },
  teacher: { s: 1, robe: "#d8d0c0", cloak: "#2f4a3e", cloth: "#f2ecdf" },
  grandpa: { s: 0.98, robe: "#f0ece2", cloak: "#6a5a4a", cloth: "#ffffff" },
  shopkeeper: { s: 1, robe: "#b8a37a", cloak: "#5a3a1e", cloth: "#efe3c8" },
};

/* ---------- places ---------- */
const Window = ({ x, y, w = 260, h = 200, night = false }) => (
  <g>
    <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx="8" fill="#7a5a3a" />
    <rect x={x} y={y} width={w} height={h} fill={night ? "#0d1838" : "#9fd0ee"} />
    {night ? <><circle cx={x + w * 0.7} cy={y + h * 0.3} r="18" fill="#fff3d0" />{[0.2, 0.4, 0.55, 0.85].map((f, i) => <circle key={i} cx={x + w * f} cy={y + h * (0.2 + (i % 2) * 0.35)} r="2.4" fill="#fff" className="a-tw" />)}</>
      : <><circle cx={x + w * 0.78} cy={y + h * 0.28} r="22" fill="#fff4c4" /><path d={`M${x} ${y + h * 0.8} q${w * 0.3} -40 ${w * 0.6} -10 t${w * 0.4} 0 V${y + h} H${x} Z`} fill="#8cbf7a" /></>}
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke="#7a5a3a" strokeWidth="8" />
  </g>
);
const Room = ({ wall, floor, children }) => (
  <g>
    <rect x="-300" y="-300" width={W + 600} height={FLOOR + 300} fill={wall} />
    <rect x="-300" y="-300" width={W + 600} height={FLOOR + 300} fill="url(#sv-shade-v)" opacity=".5" />
    <rect x="-300" y={FLOOR} width={W + 600} height={H} fill={floor} />
    <rect x="-300" y={FLOOR - 14} width={W + 600} height="14" fill="#000" opacity=".18" />
    {children}
  </g>
);

const PLACES = {
  living: () => (
    <Room wall="#eadcc2" floor="#a77b52">
      <Window x={980} y={200} />
      <rect x="300" y="200" width="160" height="120" rx="6" fill="#7a5a3a" /><rect x="312" y="212" width="136" height="96" fill="#5f8f7a" />
      <path d="M180 820 v-120 q0 -40 40 -40 h360 q40 0 40 40 v120 Z" fill="#7a4a3a" opacity=".85" />
      <rect x="150" y="700" width="40" height="120" rx="16" fill="#6a3a2c" /><rect x="610" y="700" width="40" height="120" rx="16" fill="#6a3a2c" />
      <ellipse cx="800" cy="860" rx="520" ry="34" fill="#c25a4a" opacity=".5" />
      <path d="M1460 820 v-300 M1420 520 h80 l-20 -60 h-40 Z" stroke="#4a3a2a" strokeWidth="8" fill="#f3d58e" />
      <circle cx="1460" cy="500" r="120" fill="url(#sv-lamp)" opacity=".5" />
    </Room>
  ),
  kitchen: () => (
    <Room wall="#f1e6cf" floor="#c9b28e">
      <rect x="-300" y="560" width={W + 600} height="60" fill="#d9eaf0" opacity=".6" />
      <Window x={640} y={180} w={300} h={210} />
      <rect x="1120" y="620" width="520" height="200" fill="#8a5a3a" /><rect x="1100" y="600" width="560" height="26" fill="#e2d6c2" />
      <rect x="-40" y="620" width="400" height="200" fill="#8a5a3a" /><rect x="-60" y="600" width="440" height="26" fill="#e2d6c2" />
      <rect x="40" y="250" width="300" height="16" fill="#7a5a3a" />
      {[70, 140, 220, 290].map((x, i) => <rect key={x} x={x} y={200 - (i % 2) * 16} width="40" height={50 + (i % 2) * 16} rx="8" fill={["#e8a04a", "#7ab0d8", "#d86a6a", "#8ac07a"][i]} />)}
      <path d="M1250 600 v-60 h80 v60" fill="#5a6a7a" />
    </Room>
  ),
  bedroom: () => (
    <Room wall="#2e365a" floor="#4a3a3a">
      <Window x={980} y={180} night />
      <rect x="120" y="640" width="560" height="140" rx="20" fill="#5a7ab0" /><rect x="120" y="720" width="560" height="100" fill="#3a4a7a" />
      <rect x="100" y="540" width="40" height="280" rx="10" fill="#6a4a3a" /><rect x="140" y="610" width="150" height="70" rx="30" fill="#f2efe6" />
      <circle cx="1420" cy="560" r="150" fill="url(#sv-lamp)" opacity=".6" />
      <path d="M1420 820 v-200 M1380 620 h80 l-16 -50 h-48 Z" stroke="#3a2a1a" strokeWidth="6" fill="#f3d58e" />
    </Room>
  ),
  classroom: () => (
    <Room wall="#e7e2cf" floor="#b89a6a">
      <rect x="380" y="150" width="840" height="320" rx="10" fill="#7a5a3a" /><rect x="400" y="170" width="800" height="280" fill="#2f5a46" />
      <path d="M460 250 q60 -30 120 0 t120 0 M460 330 h260 M820 240 h300 M820 320 h220" stroke="#e8f0e0" strokeWidth="6" opacity=".7" fill="none" />
      <circle cx="1380" cy="230" r="50" fill="#fff" stroke="#3a2a1a" strokeWidth="8" /><path d="M1380 230 v-32 M1380 230 h24" stroke="#3a2a1a" strokeWidth="6" />
      {[160, 1400].map((x) => <g key={x}><rect x={x - 90} y="600" width="180" height="20" fill="#9a6a3a" /><rect x={x - 80} y="620" width="12" height="200" fill="#6a4a2a" /><rect x={x + 68} y="620" width="12" height="200" fill="#6a4a2a" /></g>)}
    </Room>
  ),
  shop: () => (
    <Room wall="#f3e2c0" floor="#9a8a7a">
      {[180, 360, 540].map((y, r) => (
        <g key={y}>
          <rect x="60" y={y} width="760" height="16" fill="#7a5a3a" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={80 + i * 82} y={y - 70 + ((i + r) % 3) * 10} width="60" height={70 - ((i + r) % 3) * 10} rx="10" fill={["#e86a8a", "#f3b84a", "#6ab0e8", "#8ad07a", "#c08ae8"][(i + r) % 5]} />)}
        </g>
      ))}
      <rect x="1100" y="600" width="520" height="220" fill="#7a4a2a" /><rect x="1080" y="580" width="560" height="26" fill="#c9a86a" />
      <rect x="1160" y="520" width="100" height="60" rx="6" fill="#3a3a3a" />
    </Room>
  ),
  yard: () => (
    <g>
      <Sky kind="day" />
      <Sun x={1340} y={130} r={44} />
      <rect x="160" y="420" width="700" height="360" fill="#d8b88a" /><rect x="160" y="400" width="700" height="30" fill="#a8483a" />
      {[240, 420, 600, 760].map((x) => <rect key={x} x={x} y="480" width="80" height="90" fill="#8ac0e0" stroke="#fff" strokeWidth="6" />)}
      <Ground y={780} color="#6aa04a" />
      <g transform="translate(1260 790)"><rect x="-18" y="-260" width="36" height="260" fill="#6a4a2a" /><circle cx="0" cy="-300" r="130" fill="#3f7a3a" /><circle cx="-80" cy="-250" r="90" fill="#4a8a42" /><circle cx="80" cy="-240" r="90" fill="#3a6e34" /></g>
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-40 + i * 110} y="720" width="10" height="70" fill="#f2efe6" opacity=".8" />)}
      <rect x="-40" y="735" width={W + 80} height="8" fill="#f2efe6" opacity=".8" />
    </g>
  ),
  street: () => (
    <g>
      <Sky kind="day" />
      <Sun x={300} y={140} r={44} />
      <Town y={760} seed={21} n={14} color="#c9a07a" lit={0} />
      <rect x="-300" y="770" width={W + 600} height="200" fill="#8a8a8a" />
      <rect x="-300" y="770" width={W + 600} height="16" fill="#cfcfcf" />
    </g>
  ),
  mosque: () => (
    <g>
      <Sky kind="dusk" stars={40} seed={33} />
      <Sun x={1240} y={700} r={60} />
      <g fill="#1d1420">
        <rect x="560" y="520" width="480" height="300" /><path d="M620 520 q180 -260 360 0 Z" /><rect x="1080" y="300" width="50" height="520" /><path d="M1070 300 l35 -70 l35 70 Z" />
        <path d="M795 260 v-40 M780 236 q15 -20 30 0" stroke="#f3d58e" strokeWidth="6" fill="none" />
      </g>
      {[640, 760, 880].map((x) => <path key={x} d={`M${x} 820 v-90 q30 -40 60 0 v90 Z`} fill="#f3c36a" opacity=".55" className="a-flick" />)}
      <Ground y={820} color="#140e14" />
    </g>
  ),
  garden: () => (
    <g>
      <Sky kind="day" />
      <Sun x={260} y={140} r={44} />
      <Ground y={780} color="#5f9a44" />
      <g transform="translate(1180 790)">
        <path d="M-30 0 C-24 -200 -40 -330 -10 -460 L30 -460 C20 -330 34 -200 40 0 Z" fill="#6a4a2a" />
        <path d="M0 -400 C-60 -410 -110 -410 -160 -400" stroke="#6a4a2a" strokeWidth="18" fill="none" />
        <circle cx="0" cy="-540" r="190" fill="#3f7a3a" /><circle cx="-160" cy="-470" r="120" fill="#4a8a42" /><circle cx="140" cy="-450" r="120" fill="#3a6e34" />
      </g>
      {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${60 + i * 80} ${800 + (i % 3) * 14})`}><path d="M0 0 v-30" stroke="#3a6a2a" strokeWidth="4" /><circle cy="-34" r="9" fill={["#f3d58e", "#e86a8a", "#fff"][i % 3]} /></g>)}
    </g>
  ),
  night: () => (
    <g>
      <Sky kind="night" stars={160} seed={41} />
      <Moon x={1250} y={160} />
      <Town y={800} seed={42} n={16} color="#120e18" lit={0.4} />
      <rect x="-300" y="800" width={W + 600} height="200" fill="#0c0a12" />
    </g>
  ),
  glow: () => (
    <g>
      <Sky kind="deep" stars={90} seed={51} />
      <Glow x={800} y={450} r={420} o={0.45} />
      <Particles n={46} seed={52} color="#fff1cc" cls="a-rise" r1={3} />
    </g>
  ),
};

/* ---------- things ---------- */
const Bike = () => (
  <g>
    {[-70, 70].map((x) => <g key={x}><circle cx={x} cy="-42" r="42" fill="none" stroke="#222" strokeWidth="9" /><circle cx={x} cy="-42" r="6" fill="#888" /></g>)}
    <path d="M-70 -42 L-10 -100 L50 -100 L70 -42 M-10 -100 L10 -42 L-70 -42 M50 -100 L56 -130 M40 -130 h34 M-14 -108 h-30" stroke="#d84a5a" strokeWidth="9" fill="none" strokeLinecap="round" />
    <rect x="58" y="-160" width="44" height="30" rx="6" fill="none" stroke="#c9a86a" strokeWidth="5" />
  </g>
);
const PROPS = {
  ball: (o) => <g className={o.bounce ? "sn-bounce" : ""}><circle cy="-24" r="24" fill="#e84a4a" /><path d="M-24 -24 h48" stroke="#fff" strokeWidth="5" /></g>,
  vase: () => <g><rect x="-60" y="-10" width="120" height="16" fill="#7a5a3a" /><rect x="-50" y="6" width="10" height="214" fill="#6a4a2a" /><rect x="40" y="6" width="10" height="214" fill="#6a4a2a" /><path d="M-24 -10 C-44 -50 -40 -90 -14 -110 L-14 -130 L14 -130 L14 -110 C40 -90 44 -50 24 -10 Z" fill="#3a7ac5" /><path d="M-30 -60 h60" stroke="#f3d58e" strokeWidth="6" /></g>,
  broken: () => <g fill="#3a7ac5">{[[-70, -4, 20], [-20, -2, -30], [30, -6, 50], [80, -3, 10], [0, -14, 80]].map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M-18 0 L0 -20 L22 -4 L6 6 Z" />)}<path d="M-40 -10 h20 M40 -8 h16" stroke="#f3d58e" strokeWidth="5" /></g>,
  cat: () => <g fill="#e08a3a"><ellipse cy="-40" rx="50" ry="40" /><circle cx="40" cy="-90" r="30" /><path d="M20 -112 l8 -26 l14 20 Z M48 -112 l12 -24 l8 26 Z" /><path d="M-48 -30 q-50 -10 -40 -70" stroke="#e08a3a" strokeWidth="12" fill="none" strokeLinecap="round" className="a-sway" style={{ "--sw": "8deg", transformOrigin: "-48px -30px" }} /><circle cx="34" cy="-92" r="4" fill="#222" /><circle cx="52" cy="-92" r="4" fill="#222" /></g>,
  coins: () => <g>{[[-30, 0], [0, -6], [30, 0], [-12, -16], [16, -20]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="18" ry="8" fill="#e8c071" stroke="#9a6c1c" strokeWidth="3" />)}</g>,
  sweets: () => <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 90} 0)`}><rect x="-34" y="-90" width="68" height="90" rx="12" fill="#fff" opacity=".6" stroke="#ccc" strokeWidth="3" />{[0, 1, 2, 3].map((j) => <circle key={j} cx={-14 + (j % 2) * 28} cy={-24 - Math.floor(j / 2) * 30} r="12" fill={["#e86a8a", "#f3b84a", "#6ab0e8"][(i + j) % 3]} />)}</g>)}</g>,
  wrapper: () => <g><path d="M-30 -10 l-16 -12 v24 Z M30 -10 l16 -12 v24 Z" fill="#e86a8a" /><ellipse cy="-10" rx="30" ry="16" fill="#e86a8a" /></g>,
  piggy: () => <g><ellipse cy="-36" rx="52" ry="38" fill="#f0a0b8" /><circle cx="50" cy="-40" r="16" fill="#e88aa8" /><rect x="-10" y="-76" width="24" height="6" fill="#7a3a4a" /><path d="M-30 -2 v-10 M24 -2 v-10" stroke="#e88aa8" strokeWidth="10" /></g>,
  tablet: () => <g><rect x="-40" y="-30" width="80" height="56" rx="8" fill="#222" /><rect x="-34" y="-24" width="68" height="44" rx="4" fill="#6ad0ff" className="a-flick" /><circle cy="-2" r="60" fill="#6ad0ff" opacity=".18" /></g>,
  bags: () => <g>{[-34, 34].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><path d="M-30 0 L-26 -90 H26 L30 0 Z" fill={i ? "#e8d0a0" : "#c9a86a"} /><path d="M-14 -90 q14 -30 28 0" stroke="#7a5a3a" strokeWidth="5" fill="none" /><circle cx="-6" cy="-100" r="10" fill="#8ad07a" /></g>)}</g>,
  tea: () => <g><path d="M-22 -30 h44 l-6 30 h-32 Z" fill="#fff" /><path d="M22 -24 q16 0 12 14 q-4 8 -14 6" stroke="#fff" strokeWidth="5" fill="none" /><path d="M-6 -40 q6 -12 0 -24 M8 -40 q6 -12 0 -24" stroke="#fff" strokeWidth="3" opacity=".6" className="a-rise" /></g>,
  phone: () => <g><rect x="-20" y="-40" width="40" height="70" rx="8" fill="#222" /><rect x="-15" y="-34" width="30" height="56" rx="4" fill="#8ad0ff" /></g>,
  book: () => <g><rect x="-50" y="-34" width="100" height="34" rx="4" fill="#3a7a5a" /><rect x="-50" y="-34" width="14" height="34" fill="#2a5a40" /><rect x="-30" y="-24" width="60" height="6" fill="#f3d58e" /></g>,
  paper: () => <g><rect x="-50" y="-36" width="100" height="70" fill="#fff" transform="skewX(-10)" /><path d="M-34 -20 h60 M-36 -6 h66 M-38 8 h50" stroke="#7a8aa0" strokeWidth="4" /></g>,
  star: () => <g className="a-float"><path d="M0 -60 L16 -18 L60 -18 L24 8 L38 50 L0 24 L-38 50 L-24 8 L-60 -18 L-16 -18 Z" fill="#f3c34a" stroke="#9a6c1c" strokeWidth="4" /></g>,
  blocks: (o) => <g>{[["#e84a4a", -60, 0, 0], ["#4a86c5", 0, 0, 0], ["#f3b84a", 60, 0, 0], ["#8ad07a", -30, -60, 0], ["#c08ae8", 30, -60, 0], ["#e86a8a", 0, -120, 0]].map(([c, x, y], i) => (
    <rect key={i} x={x - 28} y={y - 56} width="56" height="56" rx="6" fill={c} className={o.fall ? "sn-tumble" : ""} style={o.fall ? { "--tx": `${(i % 3 - 1) * 120 + 30}px`, "--ty": `${-y}px`, "--r": `${(i % 2 ? 1 : -1) * (40 + i * 20)}deg`, animationDelay: `${0.4 + i * 0.08}s` } : undefined} />
  ))}</g>,
  clock: () => <g><circle r="60" fill="#fff" stroke="#7a5a3a" strokeWidth="10" /><g className="sn-spin"><path d="M0 0 v-44" stroke="#c03a3a" strokeWidth="5" /></g><path d="M0 0 h28" stroke="#222" strokeWidth="7" /></g>,
  mat: () => <g><path d="M-160 0 L-120 -40 H160 L120 0 Z" fill="#2f6a4a" /><path d="M-120 -8 L-96 -32 H130 L106 -8 Z" fill="none" stroke="#f3d58e" strokeWidth="4" /></g>,
  bike: () => <Bike />,
  nest: () => <g><ellipse cy="0" rx="70" ry="26" fill="#7a5a3a" /><path d="M-70 -4 q70 30 140 0" stroke="#5a3a1e" strokeWidth="6" fill="none" />{[-22, 22].map((x) => <g key={x} className="a-bob"><circle cx={x} cy="-20" r="16" fill="#e8d0a0" /><path d={`M${x + 8} -24 l14 4 l-14 4 Z`} fill="#f3a03a" /></g>)}</g>,
  bird: (o) => <g className={o.circle ? "sn-circle" : "a-float"}><ellipse rx="30" ry="18" fill="#7a5a4a" /><circle cx="28" cy="-12" r="13" fill="#7a5a4a" /><path d="M40 -12 l14 4 l-14 4 Z" fill="#f3a03a" /><path d="M-6 -6 q-20 -40 -50 -30 q20 10 30 36" fill="#5a3a2a" className="sn-flap" /></g>,
  box: () => <g><path d="M-70 0 L-60 -60 H60 L70 0 Z" fill="#c9a06a" /><rect x="-64" y="-72" width="128" height="16" fill="#a8804a" /></g>,
  water: () => <g><ellipse cy="-6" rx="50" ry="16" fill="#9a9a9a" /><ellipse cy="-12" rx="40" ry="9" fill="#6ad0ff" /></g>,
};

/* ---------- effects ---------- */
const Think = ({ x, y, icon }) => (
  <g className="a-in" style={{ "--dl": ".6s" }}>
    <g className="a-float" transform={`translate(${x} ${y})`}>
      <circle cx="-30" cy="90" r="8" fill="#fff" opacity=".9" /><circle cx="-14" cy="66" r="13" fill="#fff" opacity=".9" />
      <ellipse cx="20" cy="0" rx="90" ry="62" fill="#fff" />
      <text x="20" y="22" textAnchor="middle" fontSize="64">{icon}</text>
    </g>
  </g>
);
const Speak = ({ x, y }) => (
  <g className="a-in" style={{ "--dl": ".3s" }} transform={`translate(${x} ${y - 150})`}>
    <rect x="-56" y="-40" width="112" height="70" rx="30" fill="#fff" />
    <path d="M-10 28 L-24 56 L14 28 Z" fill="#fff" />
    {[-26, 0, 26].map((dx, i) => <circle key={dx} cx={dx} cy="-5" r="8" fill="#3a3a3a" className="sn-dot" style={{ animationDelay: `${i * 0.18}s` }} />)}
  </g>
);
const Hearts = () => (
  <g>{[[560, 640], [760, 600], [980, 660], [1120, 620], [660, 700], [880, 560]].map(([x, y], i) => (
    <text key={i} x={x} y={y} fontSize={40 + (i % 3) * 12} className="a-rise" style={{ animationDelay: `-${i * 0.9}s`, animationDuration: `${5 + (i % 3)}s` }}>💛</text>
  ))}</g>
);
const Rain = () => (
  <g>
    <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="#203a5a" opacity=".22" />
    <Particles n={60} seed={61} color="#9fc6e8" cls="a-fall" r0={1.2} r1={2.6} />
  </g>
);

const FX_UNDER = {
  glow: () => <><Glow x={800} y={420} r={420} o={0.35} /><Rays x={800} y={-60} n={9} o={0.07} /></>,
  stars: () => <Stars n={40} seed={71} h={300} />,
};
const FX_OVER = {
  rain: Rain,
  hearts: Hearts,
  sparkle: () => <Particles n={40} seed={81} color="#ffe6b0" cls="a-rise" r1={4} />,
};

// Light and depth for the rooms: a beam from the window with dust in it, warm
// lamp spill, and a soft vignette, drawn over the people so they sit in the room.
const INDOOR = new Set(["living", "kitchen", "bedroom", "classroom", "shop"]);
const BEAM = { living: [980, 200, 260], kitchen: [640, 180, 300], bedroom: [980, 180, 260], classroom: [1500, 120, 160], shop: [1300, 80, 200] };
function Light({ at }) {
  const [x, y, w] = BEAM[at];
  const night = at === "bedroom";
  return (
    <g style={{ pointerEvents: "none" }}>
      <path d={`M${x} ${y} L${x + w} ${y} L${x + w - 380} ${FLOOR + 60} L${x - 520} ${FLOOR + 60} Z`} fill={night ? "#9fb6ff" : "#fff3c8"} opacity={night ? 0.07 : 0.16} filter="url(#sv-blur)" />
      <Particles n={22} seed={x} color={night ? "#cfd9ff" : "#fff6dc"} cls="a-drift" r0={1} r1={2.2} y0={y} y1={FLOOR} />
      <rect x="-300" y="-300" width={W + 600} height={H + 600} fill="url(#sv-vig)" opacity=".75" />
      <rect x="-300" y={FLOOR - 40} width={W + 600} height="140" fill="#000" opacity=".06" />
    </g>
  );
}

export function renderSinShot(shot) {
  const place = (PLACES[shot.at] || PLACES.glow)();
  const fx = shot.fx || [];
  const has = (k) => fx.includes(k);
  const floor = shot.at === "yard" || shot.at === "street" || shot.at === "garden" ? 800 : FLOOR;
  const scene = (
    <>
      {place}
      {fx.filter((f) => typeof f === "string" && FX_UNDER[f]).map((f) => <g key={f}>{FX_UNDER[f]()}</g>)}
      {(shot.props || []).map((o, i) => {
        const draw = PROPS[o.p];
        if (!draw) return null;
        const el = <g transform={`translate(${o.x} ${o.y}) scale(${o.s || 1})`}>{draw(o)}</g>;
        return o.to != null ? <Mv key={i} tx={o.to - o.x}>{el}</Mv> : <g key={i}>{el}</g>;
      })}
      {(shot.cast || []).map((c, i) => {
        const base = WHO[c.k] || WHO.boy;
        const el = <Figure who={c.k} x={c.x} y={floor} s={FIG * (c.s ? c.s / base.s : 1)} pose={c.pose || "stand"} arms={c.arms} flip={c.flip} walk={c.walk} glasses={c.glasses} sad={has("rain") && !c.walk} />;
        return c.to != null ? <Mv key={i} tx={c.to - c.x}>{el}</Mv> : <g key={i}>{el}</g>;
      })}
      {INDOOR.has(shot.at) && <Light at={shot.at} />}
      {fx.filter((f) => typeof f === "object").map((f, i) => (f.think ? <Think key={i} x={f.x} y={f.y} icon={f.think} /> : <Speak key={i} x={f.x} y={f.y} />))}
      {fx.filter((f) => typeof f === "string" && FX_OVER[f]).map((f) => <g key={f}>{FX_OVER[f]()}</g>)}
    </>
  );
  const cam = shot.cam || (shot.at === "glow" ? "in" : "still");
  return [cam, has("shake") ? <g className="a-quake">{scene}</g> : scene];
}
