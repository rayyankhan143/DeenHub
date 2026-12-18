// The animated shots of the Surprise videos (see videos.js for the words).
// Each entry: [camera move, drawing]. Camera moves are CSS classes in
// surprise.css: in, out, left, right, up, down, still.
import {
  AngelLight, Dunes, Glow, Ground, In, Kaaba, Moon, Mv, Out, Particles, Presence, Rays, Ridge, Sea, Sky, Sun, Town, W, H,
} from "./Kit.jsx";
import { LIVE_SHOTS } from "./ShotsLive.jsx";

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


export const SHOTS = {
  ...LIVE_SHOTS,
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
  dawnMakkah: ["out", <>
    <Sky kind="dawn" />
    <Mv fy={120} ty={-40}><Sun x={800} y={560} r={70} /></Mv>
    <Ridge y={600} amp={110} seed={4} color="#2a1c24" jag={7} />
    <Town y={800} seed={3} n={14} color="#22170f" lit={0.15} gap={[640, 900]} />
    <Kaaba x={770} y={810} s={1.1} />
    <In dl={1}><Rays x={800} y={720} n={13} spread={180} o={0.08} len={1000} /></In>
  </>],

  /* ---------- 2. The Day the Throne Shook ---------- */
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
  passing: ["out", <>
    <Sky kind="night" stars={200} seed={26} />
    <Ground y={760} color="#120c08" />
    <path d="M560 760 L800 440 L1040 760 Z" fill="#d8c8a8" opacity=".55" />
    <Out dl={1.5} d={3}><Glow x={800} y={680} r={200} o={0.7} /></Out>
    <In dl={3}><Particles n={40} seed={27} color="#fff6dc" cls="a-rise" r1={3} y0={300} y1={700} /></In>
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
  every: ["still", <>
    <Sky kind="dusk" />
    <Dunes y={760} color="#6a3a1e" seed={35} />
    <Particles n={50} seed={36} color="#ffe6b0" cls="a-rise" r1={3} />
  </>],
  /* ---------- 4. Three Men and a Rock ---------- */
  freed: ["in", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#040304" />
    <Glow x={800} y={450} r={420} o={0.35} />
    <Particles n={40} seed={47} color="#fff1cc" cls="a-rise" r1={3} />
  </>],
  /* ---------- 5. A Call from the Darkness ---------- */
  yunusDua: ["still", <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#010203" />
    <Glow x={800} y={450} r={420} o={0.35} />
    <Particles n={50} seed={54} color="#fff1cc" cls="a-rise" r1={3} />
  </>],
  promise: ["up", <>
    <Sky kind="night" stars={200} seed={55} />
    <Sea y={720} dark />
    <Moon x={800} y={220} r={50} />
    <Rays x={800} y={220} n={11} spread={360} o={0.05} len={900} />
  </>],

  /* ---------- 6. The Sea Splits ---------- */
  trust: ["still", <>
    <Sky kind="dawn" />
    <Sea y={560} />
    <Glow x={800} y={450} r={420} o={0.35} />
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
