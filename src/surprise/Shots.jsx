// The animated shots of the Surprise videos (see videos.js for the words).
// Each entry: [camera move, drawing]. Camera moves are CSS classes in
// surprise.css: in, out, left, right, up, down, still.
import {
  AngelLight, Bowl, Camel, Dog, Dunes, Glow, Ground, Grow, In, Kaaba, Lamp, Moon, Mv, Orbs, Out, Palm, Particles,
  Person, Presence, Rays, Ridge, Rot, Sea, Sheep, Sky, Sun, Town, W, H,
} from "./Kit.jsx";

// People's colours, so the same person looks the same in every shot.
const C = {
  khadijah: { woman: true, robe: "#5a3a4a", cloth: "#3a2433" },
  saad: { robe: "#e6dccb", cloak: "#6a4a2a", cloth: "#f4efe4" },
  walker: { robe: "#cdb896", cloak: "#7a5634", cloth: "#efe3c8" },
  t1: { robe: "#c9b48e", cloak: "#5d4128", cloth: "#eee2c6" },
  t2: { robe: "#a9b9c4", cloak: "#33424e", cloth: "#e8edf0" },
  t3: { robe: "#c7a88a", cloak: "#6a3a2a", cloth: "#f3e9da" },
  yunus: { robe: "#d8ccb4", cloak: "#3f5a5a", cloth: "#eee6d4" },
  musa: { robe: "#d6c6a8", cloak: "#4a3a6a", cloth: "#efe7d6" },
  man: { robe: "#d9cdb6", cloak: "#2f4a3e", cloth: "#f2ecdf" },
};

const Hira = ({ glow = 0.7 }) => (
  <>
    <Ridge y={430} amp={160} seed={4} color="#0b0d14" jag={7} peak={[1050, 250]} />
    <Ridge y={600} amp={90} seed={8} color="#07080d" jag={10} />
    <g transform="translate(1040 300)">
      <Glow x={0} y={0} r={90} o={glow} />
      <path d="M-22 12 C-24 -10 -10 -24 4 -24 C18 -24 26 -8 24 12 Z" fill="#ffe8b0" opacity={glow} />
    </g>
  </>
);

// Pharaoh's chariots: a horse, a wheel and a rider, all in shadow.
const Chariot = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#1a0e08">
    <g className="a-bob">
      <path d="M20 -70 C30 -96 70 -100 100 -92 L128 -128 C134 -138 150 -136 152 -124 L150 -100 C150 -90 140 -86 132 -88 L124 -76 C118 -62 108 -58 96 -58 L96 0 L86 0 L80 -52 L40 -52 L30 0 L20 0 L22 -56 C16 -58 16 -64 20 -70 Z" />
      <path d="M-70 -60 L10 -60 L10 -54 L-70 -54 Z" />
      <path d="M-80 -110 L-20 -110 L-14 -40 L-80 -40 Z" />
      <circle cx="-56" cy="-112" r="12" />
    </g>
    <circle cx="-46" cy="-24" r="26" fill="none" stroke="#1a0e08" strokeWidth="7" />
    <path d="M-46 -50 L-46 2 M-72 -24 L-20 -24" stroke="#1a0e08" strokeWidth="4" />
  </g>
);
const Staff = <path d="M0 64 L0 -170" stroke="#5a3a1e" strokeWidth="7" strokeLinecap="round" />;
const Shoe = <path d="M-12 60 C-14 80 -4 92 10 92 C18 92 20 84 16 76 L10 60 Z" fill="#6a4426" />;

export const SHOTS = {
  /* ---------- 1. The First Word ---------- */
  makkahNight: ["down", <>
    <Sky kind="night" stars={220} seed={2} /><Moon x={300} y={140} />
    <Hira glow={0.55} />
    <Town y={800} seed={3} n={14} color="#17110c" lit={0.35} gap={[640, 900]} />
    <Kaaba x={770} y={810} s={1.1} />
    <Particles n={30} seed={4} color="#ffe6b0" r1={2.5} y0={400} />
  </>],
  caveGlow: ["in", <>
    <Sky kind="night" stars={160} seed={5} />
    <Ridge y={380} amp={80} seed={6} color="#0a0b12" jag={8} />
    <path d="M200 900 L460 420 C560 300 1040 300 1140 420 L1400 900 Z" fill="#100d10" />
    <path d="M620 900 C620 620 700 520 800 520 C900 520 980 620 980 900 Z" fill="#1c1410" />
    <Glow x={800} y={720} r={260} o={0.55} />
    <Presence x={800} y={880} s={0.9} o={0.85} />
    <Particles n={24} seed={7} color="#ffe9c0" r1={2} y0={520} />
  </>],
  angelLight: ["in", <>
    <Sky kind="deep" stars={80} seed={8} />
    <path d="M200 900 L460 420 C560 300 1040 300 1140 420 L1400 900 Z" fill="#100d10" />
    <In dl={0.6} d={2.4}><AngelLight x={800} y={560} s={1.1} /></In>
    <path d="M620 900 C620 620 700 520 800 520 C900 520 980 620 980 900 Z" fill="#1c1410" opacity=".55" />
    <Presence x={800} y={880} s={0.9} />
    <In dl={2} d={1}><Rays x={800} y={520} n={15} spread={300} o={0.1} /></In>
  </>],
  threeTimes: ["still", <>
    <Sky kind="deep" />
    <g className="a-thrice"><AngelLight x={800} y={450} s={0.9} /></g>
    <Presence x={800} y={820} s={0.8} />
    {[0, 1, 2].map((i) => <circle key={i} cx="800" cy="450" r="120" fill="none" stroke="#fff6dc" strokeWidth="3" className="a-ring" style={{ animationDelay: `${0.6 + i * 2}s` }} />)}
  </>],
  iqra: ["in", <>
    <Sky kind="deep" stars={60} seed={9} />
    <AngelLight x={800} y={450} s={0.7} />
    <Particles n={60} seed={10} color="#fff6dc" cls="a-rise" r1={3} />
  </>],
  descent: ["left", <>
    <Sky kind="predawn" stars={90} seed={11} />
    <Ridge y={420} amp={160} seed={4} color="#14121c" jag={7} />
    <path d="M1100 330 C1000 420 1060 470 900 540 C760 600 820 660 640 720 C520 760 420 780 300 820" stroke="#3a3040" strokeWidth="10" fill="none" opacity=".6" />
    <Ridge y={680} amp={60} seed={12} color="#0d0b12" jag={9} />
    <Mv fx={300} fy={-470} tx={-500} ty={-80} ease="ease-in-out"><g transform="translate(800 840)"><Glow x={0} y={-60} r={110} o={0.9} /><ellipse cx="0" cy="-60" rx="12" ry="40" fill="#fff6dc" opacity=".7" /></g></Mv>
  </>],
  khadijah: ["in", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#1e140d" />
    <rect x="-100" y="640" width={W + 200} height="400" fill="#2c1d12" />
    <path d="M980 180 h140 v220 h-140 z" fill="#0d1428" />{[[1010, 220], [1060, 260], [1090, 210], [1030, 330]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#fff" className="a-tw" />)}
    <Lamp x={560} y={560} s={1.1} />
    <rect x="-100" y="560" width="660" height="10" fill="#3a2614" />
    <Presence x={1020} y={800} s={0.8} o={0.75} />
    <path d="M940 600 C960 520 1080 520 1100 600 L1120 800 L920 800 Z" fill="#7a5a3a" opacity=".55" />
    <Person x={760} y={800} {...C.khadijah} pose="cover" />
  </>],
  dawnMakkah: ["out", <>
    <Sky kind="dawn" />
    <Mv fy={120} ty={-40}><Sun x={800} y={560} r={70} /></Mv>
    <Ridge y={600} amp={110} seed={4} color="#2a1c24" jag={7} />
    <Town y={800} seed={3} n={14} color="#22170f" lit={0.15} gap={[640, 900]} />
    <Kaaba x={770} y={810} s={1.1} />
    <In dl={1}><Rays x={800} y={720} n={13} spread={180} o={0.08} len={1000} /></In>
  </>],

  /* ---------- 2. The Day the Throne Shook ---------- */
  madinahDusk: ["right", <>
    <Sky kind="dusk" stars={40} seed={20} />
    <Sun x={1200} y={640} r={60} />
    <Ridge y={560} amp={70} seed={21} color="#3a1e26" o={0.7} />
    <Palm x={180} y={760} s={1.3} /><Palm x={1380} y={760} s={1.1} /><Palm x={1500} y={760} s={0.9} />
    <Town y={770} seed={22} n={16} color="#22140f" lit={0.4} x0={260} x1={1300} />
    <Ground y={790} color="#1a0f0a" />
    <Person x={760} y={840} s={0.9} {...C.saad} />
  </>],
  trench: ["left", <>
    <Sky kind="storm" />
    <Ground y={600} color="#2a1e14" />
    <path d="M-100 690 C400 660 1200 720 1800 680 L1800 760 C1200 800 400 740 -100 770 Z" fill="#0c0805" />
    <Particles n={50} seed={23} color="#b08a5a" cls="a-wind" r1={3} y0={300} y1={800} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1="1700" y1={250 + i * 60} x2="1760" y2={240 + i * 60} stroke="#d8c8a8" strokeWidth="3" className="a-arrow" style={{ animationDelay: `${0.4 + i * 0.7}s` }} />)}
    <Person x={520} y={860} s={1} {...C.saad} />
    <circle cx="590" cy="600" r="16" fill="#ff8a6a" opacity="0" className="a-hit" />
  </>],
  tent: ["in", <>
    <Sky kind="night" stars={160} seed={24} />
    <Ground y={760} color="#1c140d" />
    {[200, 380, 1220, 1400].map((x) => <path key={x} d={`M${x} 760 L${x} 470`} stroke="#3a2a1a" strokeWidth="16" />)}
    <path d="M150 470 L1450 470 L1450 490 L150 490 Z" fill="#2a1e12" />
    <path d="M560 760 L800 440 L1040 760 Z" fill="#d8c8a8" opacity=".9" />
    <path d="M800 440 L1040 760 L800 760 Z" fill="#000" opacity=".25" />
    <Glow x={800} y={680} r={200} o={0.7} cls="a-flick" />
    <path d="M760 760 L800 600 L840 760 Z" fill="#ffd690" opacity=".7" />
    <Mv fx={-520} tx={-60} d={5}><Presence x={600} y={800} s={0.75} o={0.85} /></Mv>
  </>],
  saadDua: ["in", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#2a2016" />
    <path d="M200 900 L800 120 L1400 900 Z" fill="#d8c8a8" opacity=".25" />
    <Lamp x={1180} y={760} />
    <rect x="460" y="740" width="560" height="40" rx="10" fill="#5a3e22" />
    <Person x={720} y={760} {...C.saad} pose="sit" arms="dua" />
    <Particles n={30} seed={25} color="#ffe6b0" cls="a-rise" r1={2.5} y0={300} y1={700} />
  </>],
  passing: ["out", <>
    <Sky kind="night" stars={200} seed={26} />
    <Ground y={760} color="#120c08" />
    <path d="M560 760 L800 440 L1040 760 Z" fill="#d8c8a8" opacity=".55" />
    <Out dl={1.5} d={3}><Glow x={800} y={680} r={200} o={0.7} /></Out>
    <In dl={3}><Particles n={40} seed={27} color="#fff6dc" cls="a-rise" r1={3} y0={300} y1={700} /></In>
  </>],
  bier: ["right", <>
    <Sky kind="day" />
    <Sun x={1300} y={160} r={50} />
    <Palm x={140} y={780} s={1.2} /><Palm x={1460} y={780} s={1.1} />
    <Ground y={780} color="#8a6a44" />
    <Mv fx={-260} tx={160}>
      {[560, 700, 840, 980].map((x, i) => <Person key={x} x={x} y={820} s={0.85} walk robe={["#e6dccb", "#cdbb98", "#d9cdb6", "#c9b48e"][i]} cloak={["#4a3a2a", "#2f4a3e", "#5a4a3a", "#3a3a4a"][i]} cloth="#f2ecdf" />)}
      <rect x="560" y="560" width="440" height="34" rx="10" fill="#e9e2d2" />
      <rect x="580" y="530" width="400" height="34" rx="16" fill="#f8f4ea" />
      <Orbs list={[[600, 470], [700, 430], [820, 450], [940, 420], [1020, 480]]} r={14} />
    </Mv>
  </>],
  throne: ["up", <>
    <Sky kind="deep" stars={240} seed={28} />
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx="800" cy="300" rx={200 + i * 150} ry={60 + i * 45} fill="none" stroke="#f3d58e" strokeOpacity={0.35 - i * 0.05} strokeWidth="3" className="a-quake" style={{ animationDelay: `${i * 0.15}s` }} />)}
    <Glow x={800} y={300} r={300} o={0.5} />
  </>],
  silk: ["in", <>
    <Sky kind="gold" />
    <Particles n={50} seed={29} color="#fff0c0" cls="a-drift" r1={3} />
    <g className="a-float-slow">
      <path d="M520 360 C640 300 760 420 880 360 C1000 300 1080 380 1120 340 L1100 560 C1040 600 980 520 880 580 C760 640 640 520 540 580 Z" fill="#f5e6c8" opacity=".9" />
      <path d="M520 360 C640 300 760 420 880 360 C1000 300 1080 380 1120 340 L1100 560 C1040 600 980 520 880 580 C760 640 640 520 540 580 Z" fill="url(#sv-shade)" />
    </g>
    <Glow x={800} y={460} r={380} o={0.45} />
  </>],

  /* ---------- 3. A Drink for a Dog ---------- */
  desertRoad: ["left", <>
    <Sky kind="heat" />
    <Sun x={1240} y={170} r={80} />
    <Dunes y={660} color="#c27a3a" seed={30} />
    <g className="a-heat"><rect x="-100" y="560" width={W + 200} height="40" fill="#fff0c8" opacity=".12" /></g>
    <Mv fx={-500} tx={160}><Person x={700} y={820} {...C.walker} walk /></Mv>
  </>],
  well: ["in", <>
    <Sky kind="heat" />
    <Dunes y={700} color="#b86e32" seed={31} />
    <ellipse cx="800" cy="780" rx="220" ry="50" fill="#5a3a22" />
    <ellipse cx="800" cy="770" rx="170" ry="34" fill="#0a0604" />
    <path d="M580 780 C580 830 1020 830 1020 780 L1020 900 L580 900 Z" fill="#6a4a2e" />
    <g clipPath="url(#sv-well-clip)"><Mv fy={0} ty={260} d={4} dl={0.5}><Person x={800} y={770} s={0.9} {...C.walker} /></Mv></g>
    <clipPath id="sv-well-clip"><rect x="0" y="0" width={W} height="775" /></clipPath>
  </>],
  dog: ["right", <>
    <Sky kind="heat" />
    <Dunes y={700} color="#b86e32" seed={32} />
    <ellipse cx="460" cy="780" rx="200" ry="44" fill="#5a3a22" /><ellipse cx="460" cy="772" rx="150" ry="28" fill="#0a0604" />
    <Person x={760} y={840} {...C.walker} />
    <Dog x={1120} y={830} s={1.3} flip />
    <ellipse cx="1000" cy="836" rx="60" ry="8" fill="#5a3a22" opacity=".6" />
  </>],
  thinks: ["in", <>
    <Sky kind="heat" />
    <Dunes y={720} color="#b86e32" seed={33} />
    <Person x={620} y={840} s={1.15} {...C.walker} />
    <Dog x={1040} y={840} s={1.3} flip />
    <In dl={1}><Glow x={620} y={520} r={180} o={0.35} /></In>
  </>],
  shoe: ["down", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#1a110b" />
    <ellipse cx="800" cy="40" rx="260" ry="70" fill="#ffd9a0" opacity=".85" />
    <path d="M520 0 L520 900 M1080 0 L1080 900" stroke="#2c1d12" strokeWidth="60" />
    <rect x="550" y="0" width="500" height={H} fill="#24180f" />
    <rect x="550" y="740" width="500" height="160" fill="url(#sv-water)" />
    <Mv fy={180} ty={-200} d={4} dl={1}><Person x={800} y={760} {...C.walker} pose="cover" hold={Shoe} /></Mv>
  </>],
  drink: ["in", <>
    <Sky kind="dusk" />
    <Sun x={300} y={640} r={70} />
    <Dunes y={720} color="#8a4e26" seed={34} />
    <Person x={720} y={830} s={1.1} {...C.walker} pose="give" hold={Shoe} />
    <Dog x={980} y={830} s={1.25} flip drink />
    <In dl={2.5} d={2}><Glow x={800} y={560} r={400} o={0.45} /><Rays x={800} y={-60} n={9} o={0.08} /></In>
  </>],
  every: ["still", <>
    <Sky kind="dusk" />
    <Dunes y={760} color="#6a3a1e" seed={35} />
    <Particles n={50} seed={36} color="#ffe6b0" cls="a-rise" r1={3} />
  </>],
  sunsetWell: ["out", <>
    <Sky kind="dusk" stars={30} seed={37} />
    <Sun x={1100} y={660} r={80} />
    <Dunes y={720} color="#5a2e18" seed={38} />
    <ellipse cx="560" cy="790" rx="160" ry="36" fill="#3a2414" /><ellipse cx="560" cy="784" rx="120" ry="22" fill="#0a0604" />
    <Dog x={820} y={820} s={0.9} pant={false} />
    <Mv tx={300}><Person x={1060} y={820} s={0.85} {...C.walker} walk /></Mv>
  </>],

  /* ---------- 4. Three Men and a Rock ---------- */
  travellers: ["right", <>
    <Sky kind="dusk" stars={40} seed={40} />
    <Ridge y={360} amp={140} seed={41} color="#2a1a22" jag={6} />
    <path d="M900 900 L1060 470 C1120 400 1300 400 1360 480 L1600 900 Z" fill="#1c1218" />
    <path d="M1150 900 L1150 620 C1150 560 1250 560 1250 620 L1250 900 Z" fill="#050305" />
    <Ground y={800} color="#140c10" />
    <Mv fx={-600} tx={0}>
      <Person x={720} y={860} s={0.85} {...C.t1} walk />
      <Person x={860} y={860} s={0.85} {...C.t2} walk />
      <Person x={1000} y={860} s={0.85} {...C.t3} walk />
    </Mv>
  </>],
  boulder: ["still", <>
    <Sky kind="night" stars={100} seed={42} />
    <path d="M200 900 L500 360 C620 220 980 220 1100 360 L1400 900 Z" fill="#1c1218" />
    <path d="M680 900 L680 600 C680 520 920 520 920 600 L920 900 Z" fill="#050305" />
    <g className="a-roll"><g transform="translate(800 720)"><circle r="190" fill="#5a4e46" /><circle r="190" fill="url(#sv-shade)" /><path d="M-90 -60 L-40 -20 M40 60 L90 20 M-20 90 L20 120" stroke="#2a221e" strokeWidth="8" /></g></g>
    <Particles n={30} seed={43} color="#8a7a6a" cls="a-fall" r1={5} y0={0} y1={300} />
  </>],
  darkCave: ["in", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#030203" />
    <Person x={560} y={820} s={0.9} {...C.t1} pose="sit" faceGlow={0.8} />
    <Person x={800} y={820} s={0.9} {...C.t2} pose="sit" faceGlow={0.8} />
    <Person x={1040} y={820} s={0.9} {...C.t3} pose="sit" faceGlow={0.8} />
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#000" opacity=".45" />
  </>],
  milk: ["in", <>
    <Sky kind="predawn" stars={80} seed={44} />
    <path d="M-100 900 L-100 380 L560 300 L700 380 L700 900 Z" fill="#24160e" />
    <path d="M-100 380 L560 300 L700 380" stroke="#3a2414" strokeWidth="12" fill="none" />
    <Ground y={800} color="#1a1008" />
    <rect x="40" y="780" width="560" height="26" rx="8" fill="#4a3020" />
    <Person x={520} y={782} s={0.7} robe="#b6a68a" cloth="#d8cfbc" pose="lie" faceGlow={0.7} />
    <Person x={520} y={716} s={0.7} woman robe="#6a5a4a" cloth="#4a3a2e" pose="lie" faceGlow={0.7} />
    <Person x={980} y={840} s={1.05} {...C.t1} pose="carry" hold={<Bowl x={-24} y={74} />} />
    <In dl={3} d={4}><Glow x={1400} y={760} r={300} o={0.5} cls="" /></In>
    <Sheep x={1300} y={830} s={0.8} /><Sheep x={1420} y={820} s={0.7} />
  </>],
  rockMoves: ["in", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#050304" />
    <path d="M420 900 L420 420 C420 160 1180 160 1180 420 L1180 900 Z" fill="#fff1cc" opacity=".9" />
    <Glow x={800} y={420} r={500} o={0.35} cls="" />
    <g className="a-nudge"><path d="M400 900 L400 420 C400 140 1200 140 1200 420 L1200 900 Z" fill="#3a302a" /><path d="M400 900 L400 420 C400 140 1200 140 1200 420 L1200 900 Z" fill="url(#sv-shade)" />
      <path d="M560 380 L640 460 M900 300 L960 380 M700 640 L780 700" stroke="#1e1814" strokeWidth="8" /></g>
    <path d="M-100 -100 L1700 -100 L1700 1000 L-100 1000 Z M420 900 L420 420 C420 160 1180 160 1180 420 L1180 900 Z" fill="#0a0708" fillRule="evenodd" />
    <Person x={420} y={1000} s={1.3} {...C.t1} pose="sit" faceGlow={0.6} />
    <Person x={1200} y={1000} s={1.3} {...C.t3} pose="sit" faceGlow={0.6} />
  </>],
  gold: ["left", <>
    <Sky kind="night" stars={60} seed={45} />
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#1a1010" opacity=".6" />
    <Ground y={800} color="#140c0a" />
    <Mv tx={380} d={5} dl={1.5}><Person x={900} y={840} {...C.t2} walk /></Mv>
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={560 + (i % 7) * 16} cy={790 - Math.floor(i / 7) * 10} r="9" fill="url(#sv-gold)" />)}
    <Glow x={600} y={780} r={90} o={0.5} />
  </>],
  herd: ["right", <>
    <Sky kind="day" />
    <Ridge y={560} amp={60} seed={46} color="#8a7a5a" o={0.6} />
    <Ground y={760} color="#8a6a3a" />
    <Person x={320} y={820} {...C.t3} pose="give" />
    <Mv fx={0} tx={240}>
      <Camel x={700} y={790} /><Camel x={920} y={770} s={0.9} /><Camel x={1140} y={800} s={1.05} />
      {[620, 760, 860, 1000, 1080, 1240, 1320].map((x, i) => <Sheep key={x} x={x} y={840 + (i % 2) * 18} s={0.75} />)}
    </Mv>
    <Person x={1420} y={830} s={0.95} robe="#8a7a5a" cloth="#d8cfbc" flip />
  </>],
  freed: ["in", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#040304" />
    <Glow x={800} y={450} r={420} o={0.35} />
    <Particles n={40} seed={47} color="#fff1cc" cls="a-rise" r1={3} />
  </>],
  walkOut: ["out", <>
    <Sky kind="dawn" />
    <Sun x={800} y={620} r={70} />
    <path d="M-100 -100 L1700 -100 L1700 1000 L-100 1000 Z M400 900 L400 520 C400 300 1200 300 1200 520 L1200 900 Z" fill="#120a0e" fillRule="evenodd" />
    <Mv fx={-500} tx={1600} d={5} dl={0.6}><g className="a-roll-fast"><circle cx="-200" cy="720" r="180" fill="#3a302a" /></g></Mv>
    <Mv fy={60} ty={0} d={3} dl={1.5}>
      <Person x={660} y={900} s={0.9} {...C.t1} walk />
      <Person x={800} y={900} s={0.9} {...C.t2} walk />
      <Person x={940} y={900} s={0.9} {...C.t3} walk />
    </Mv>
    <In dl={1}><Rays x={800} y={620} n={15} spread={200} o={0.1} len={900} /></In>
  </>],

  /* ---------- 5. A Call from the Darkness ---------- */
  storm: ["right", <>
    <Sky kind="storm" />
    <g className="a-lightning"><rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#dfe8ff" /></g>
    <Particles n={90} seed={50} color="#9fb4c8" cls="a-rain" r0={1} r1={2} />
    <g className="a-rock"><g transform="translate(800 640)">
      <path d="M-300 0 L300 0 L240 80 L-240 80 Z" fill="#3a2618" />
      <path d="M-6 0 L-6 -300 M-6 -280 L-200 -40 M-6 -280 L180 -40" stroke="#5a3e22" strokeWidth="8" />
      <path d="M0 -280 L170 -50 L0 -50 Z" fill="#cbbf9e" opacity=".8" />
      {[-200, -130, -60, 60, 130, 200].map((x) => <g key={x} transform={`translate(${x} 4) scale(.35)`}><Person x={0} y={0} robe="#8a7a5a" cloth="#cfc4ae" /></g>)}
      <g transform="translate(-20 4) scale(.38)"><Person x={0} y={0} {...C.yunus} /></g>
    </g></g>
    <Sea y={680} rough dark />
  </>],
  lots: ["in", <>
    <Sky kind="storm" />
    <Particles n={90} seed={51} color="#9fb4c8" cls="a-rain" r0={1} r1={2} />
    <Sea y={700} rough dark />
    <Mv fy={-220} ty={180} d={2.4} dl={2.4} ease="cubic-bezier(.5,0,.9,.6)"><Rot r0={0} r1={-60} o="50% 50%" d={2.4} dl={2.4}><Person x={800} y={560} s={0.7} {...C.yunus} /></Rot></Mv>
    <In dl={4.6} d={0.4}><ellipse cx="800" cy="720" rx="140" ry="26" fill="#d8eaf4" opacity=".6" className="a-splash" /></In>
  </>],
  whale: ["in", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#041520" />
    <Particles n={60} seed={52} color="#7fb4cf" cls="a-rise" r0={2} r1={6} />
    <Mv fx={900} tx={-200} d={6}>
      <path d="M700 450 C760 300 1100 260 1400 330 C1560 360 1640 420 1700 380 L1760 300 L1780 520 L1700 470 C1620 520 1500 580 1300 600 C1000 630 760 600 700 450 Z" fill="#0c2a3a" />
      <path d="M700 450 C760 300 1100 260 1400 330 C1560 360 1640 420 1700 380 L1760 300 L1780 520 L1700 470 C1620 520 1500 580 1300 600 C1000 630 760 600 700 450 Z" fill="url(#sv-shade-v)" />
      <circle cx="820" cy="420" r="8" fill="#9fd0e8" />
    </Mv>
    <Out dl={2.6} d={0.6}><Person x={500} y={540} s={0.45} {...C.yunus} /></Out>
  </>],
  belly: ["in", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#010203" />
    <g transform="translate(800 0)"><Person x={0} y={720} s={1} {...C.yunus} pose="dua" faceGlow={0.9} /></g>
    <In dl={1.5} d={3}><Glow x={800} y={420} r={360} o={0.3} /></In>
    <Particles n={24} seed={53} color="#cfe6f2" cls="a-rise" r1={2} />
  </>],
  yunusDua: ["still", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#010203" />
    <Glow x={800} y={450} r={420} o={0.35} />
    <Particles n={50} seed={54} color="#fff1cc" cls="a-rise" r1={3} />
  </>],
  shore: ["out", <>
    <Sky kind="dawn" />
    <Sun x={1200} y={620} r={60} />
    <Sea y={660} />
    <path d="M-100 760 C300 700 700 720 1000 760 C1200 790 1500 760 1700 780 L1700 1000 L-100 1000 Z" fill="#c9a06a" />
    <Person x={640} y={800} s={0.9} {...C.yunus} pose="lie" />
    <Grow o="0% 100%" d={3} dl={1.5}><g transform="translate(560 780)">
      <path d="M0 0 C10 -120 80 -200 220 -220" stroke="#2e6a32" strokeWidth="8" fill="none" />
      {[[60, -120], [110, -170], [170, -200], [200, -150], [30, -60]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="46" ry="26" fill="#3f8a44" transform={`rotate(${-20 + i * 12} ${x} ${y})`} />)}
    </g></Grow>
  </>],
  promise: ["up", <>
    <Sky kind="night" stars={200} seed={55} />
    <Sea y={720} dark />
    <Moon x={800} y={220} r={50} />
    <Rays x={800} y={220} n={11} spread={360} o={0.05} len={900} />
  </>],

  /* ---------- 6. The Sea Splits ---------- */
  exodus: ["left", <>
    <Sky kind="night" stars={180} seed={60} /><Moon x={1300} y={130} />
    <Dunes y={720} color="#2a2030" seed={61} />
    <Mv fx={-300} tx={300}>
      {Array.from({ length: 12 }, (_, i) => <Person key={i} x={200 + i * 95} y={820 + (i % 3) * 14} s={0.42 + (i % 3) * 0.05} robe="#7a6a5a" cloth="#b8ad9a" walk woman={i % 3 === 1} />)}
      <Person x={1380} y={830} s={0.62} {...C.musa} pose="staff" hold={Staff} walk />
    </Mv>
  </>],
  army: ["right", <>
    <Sky kind="dawn" />
    <Sun x={300} y={640} r={60} />
    <Dunes y={720} color="#6a3a24" seed={62} />
    <Mv fx={-400} tx={200}>
      <ellipse cx="500" cy="690" rx="620" ry="140" fill="#c08a5a" opacity=".6" filter="url(#sv-blur)" />
      {Array.from({ length: 9 }, (_, i) => <Chariot key={i} x={40 + i * 120 + (i % 2) * 30} y={760 - (i % 2) * 24} s={0.75 - (i % 2) * 0.12} />)}
      {Array.from({ length: 30 }, (_, i) => <path key={`s${i}`} d={`M${20 + i * 36} ${700 - (i % 3) * 10} l6 -${110 + (i % 4) * 12}`} stroke="#1a0e08" strokeWidth="3" />)}
    </Mv>
  </>],
  trapped: ["in", <>
    <Sky kind="dawn" />
    <Sea y={520} />
    <path d="M-100 700 C400 660 1200 690 1700 670 L1700 1000 L-100 1000 Z" fill="#a8784a" />
    <ellipse cx="80" cy="640" rx="300" ry="80" fill="#c08a5a" opacity=".6" filter="url(#sv-blur)" className="a-pulse" />
    {Array.from({ length: 10 }, (_, i) => <Person key={i} x={500 + i * 80} y={800 + (i % 2) * 20} s={0.5} robe="#7a6a5a" cloth="#b8ad9a" woman={i % 3 === 0} />)}
    <Person x={1280} y={830} s={0.75} {...C.musa} pose="staff" hold={Staff} />
  </>],
  trust: ["still", <>
    <Sky kind="dawn" />
    <Sea y={560} />
    <Glow x={800} y={450} r={420} o={0.35} />
  </>],
  split: ["in", <>
    <Sky kind="sea" />
    <g className="a-part-l"><path d="M-300 900 L-300 120 C100 80 500 140 720 200 L720 900 Z" fill="url(#sv-wall)" /><path d="M700 200 L720 900" stroke="#cfeaf6" strokeWidth="6" opacity=".5" /></g>
    <g className="a-part-r"><path d="M1900 900 L1900 120 C1500 80 1100 140 880 200 L880 900 Z" fill="url(#sv-wall)" /><path d="M900 200 L880 900" stroke="#cfeaf6" strokeWidth="6" opacity=".5" /></g>
    <path d="M720 900 L760 300 L840 300 L880 900 Z" fill="#c9a06a" className="a-in" style={{ "--dl": "1.2s", "--d": "2s" }} />
    <Person x={800} y={900} s={0.9} {...C.musa} pose="raise" hold={Staff} />
    <Particles n={40} seed={63} color="#dff2fa" cls="a-fall" r1={4} y0={100} y1={500} />
  </>],
  crossing: ["up", <>
    <Sky kind="sea" />
    <path d="M-300 900 L-300 80 C200 60 520 120 640 160 L700 900 Z" fill="url(#sv-wall)" />
    <path d="M1900 900 L1900 80 C1400 60 1080 120 960 160 L900 900 Z" fill="url(#sv-wall)" />
    <path d="M700 900 L760 240 L840 240 L900 900 Z" fill="#c9a06a" />
    <Mv fy={0} ty={-320} ease="linear">
      {Array.from({ length: 9 }, (_, i) => <Person key={i} x={760 + (i % 3) * 40} y={900 - Math.floor(i / 3) * 70} s={0.4 - Math.floor(i / 3) * 0.06} robe="#7a6a5a" cloth="#b8ad9a" walk woman={i % 2 === 0} />)}
    </Mv>
    <Particles n={30} seed={64} color="#9fd8ff" cls="a-drift" r1={4} />
  </>],
  close: ["still", <>
    <Sky kind="storm" />
    <g className="a-close-l"><path d="M-300 900 L-300 120 C100 80 500 140 720 200 L720 900 Z" fill="url(#sv-wall)" /></g>
    <g className="a-close-r"><path d="M1900 900 L1900 120 C1500 80 1100 140 880 200 L880 900 Z" fill="url(#sv-wall)" /></g>
    <In dl={2.4}><Sea y={420} rough dark /></In>
  </>],
  ashura: ["out", <>
    <Sky kind="dawn" stars={30} seed={65} />
    <Sun x={800} y={660} r={70} />
    <Sea y={640} />
    <In dl={1}><Rays x={800} y={660} n={13} spread={180} o={0.08} len={900} /></In>
  </>],

  /* ---------- 7. The Master of Forgiveness ---------- */
  dawnRoof: ["right", <>
    <Sky kind="predawn" stars={90} seed={70} />
    <Town y={760} seed={71} n={18} color="#141018" lit={0.25} />
    <rect x="-100" y="760" width={W + 200} height="200" fill="#0c0a10" />
    <Person x={800} y={780} {...C.man} pose="dua" />
    <Moon x={1240} y={150} r={30} />
  </>],
  dayWork: ["left", <>
    <Sky kind="day" />
    <Sun x={1300} y={150} r={50} />
    <Ridge y={600} amp={80} seed={72} color="#7a8a6a" o={0.6} />
    <Ground y={760} color="#4a6a3a" />
    {[300, 520, 1100, 1300].map((x, i) => <Palm key={x} x={x} y={770} s={0.8 + (i % 2) * 0.2} color="#1e3a24" />)}
    <Person x={780} y={830} {...C.man} />
    <Sheep x={940} y={840} s={0.8} /><Sheep x={1020} y={830} s={0.7} />
  </>],
  nightDua: ["in", <>
    <Sky kind="night" stars={240} seed={73} />
    <Ridge y={700} amp={60} seed={74} color="#08090f" />
    <Person x={800} y={820} {...C.man} pose="dua" />
    <In dl={2}><Rays x={800} y={-80} n={9} o={0.06} /></In>
  </>],
  duaWords: ["still", <>
    <Sky kind="night" stars={160} seed={75} />
    <Glow x={800} y={450} r={420} o={0.3} />
    <Particles n={50} seed={76} color="#fff1cc" cls="a-rise" r1={3} />
  </>],
  gates: ["in", <>
    <Sky kind="gold" />
    <Glow x={800} y={470} r={500} o={0.6} />
    <path d="M520 900 L520 420 C520 260 1080 260 1080 420 L1080 900 Z" fill="none" stroke="#f3d58e" strokeWidth="10" />
    <g className="a-door-l"><path d="M530 900 L530 420 C530 300 800 268 800 268 L800 900 Z" fill="#3a2a10" opacity=".85" /></g>
    <g className="a-door-r"><path d="M1070 900 L1070 420 C1070 300 800 268 800 268 L800 900 Z" fill="#3a2a10" opacity=".85" /></g>
    <Particles n={40} seed={77} color="#fff1cc" cls="a-rise" r1={3} />
  </>],
  tonight: ["out", <>
    <Sky kind="night" stars={200} seed={78} />
    <Moon x={1200} y={170} />
    <Town y={780} seed={79} n={20} color="#0e0c12" lit={0.5} />
    <rect x="-100" y="780" width={W + 200} height="200" fill="#0a080e" />
  </>],
};

// The title card at the start of every video.
export const OPENING = ["in", <>
  <Sky kind="deep" stars={160} seed={99} />
  <Glow x={800} y={450} r={360} o={0.5} />
  <Particles n={60} seed={98} color="#ffe6b0" cls="a-rise" r1={3} />
</>];

export { W, H };
