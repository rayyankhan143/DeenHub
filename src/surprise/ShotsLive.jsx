// The Surprise shots that have people, animals or things that move, drawn in
// JavaScript from t (seconds into the shot) and T (the shot's length), like
// the Sins videos: feet that carry people forward, rocks that roll and
// settle, arrows and drops that fall with gravity, quiet still moments.
// Each entry: [camera, (t, T) => drawing]. Camera "none" = the shot moves its
// own camera (camera() from the Sins videos), otherwise a CSS camera.
//
// Rules: unnamed people of the stories are drawn with a soft light where the
// face would be. Prophets (Musa, Yunus) and companions (Khadijah, Sa'd and
// the men around his bier) are never drawn as people, only as a gentle light
// (Soul). The Prophet ﷺ is only ever Presence. Angels are only light.
import { Bowl, Dog, Dunes, Glow, Ground, Grow, In, Lamp, Moon, Orbs, Palm, Particles, Person, Presence, Rays, Ridge, Sea, Sky, Sun, Town, W, H } from "./Kit.jsx";
import { Boulder, Camel, Chariot, Drips, Dust, Folk, Sheep, Soul, camera, cast, clamp, ease, easeIn, easeOut, fade, lerp, num, smooth, span } from "./Live.jsx";
import { arcs } from "../anim/motion.js";

const Shoe = ({ x, y, r = 0 }) => <path transform={`translate(${num(x)} ${num(y)}) rotate(${num(r)})`} d="M-12 -16 C-14 4 -4 16 10 16 C18 16 20 8 16 0 L10 -16 Z" fill="#6a4426" />;
const shake = (t, t0, k = 14) => { const u = t - t0; if (u < 0 || u > 0.6) return ""; const a = (1 - u / 0.6) * k; return `translate(${num(Math.sin(u * 70) * a)} ${num(Math.cos(u * 53) * a * 0.6)})`; };
// An arrow on a gravity arc, pointing the way it flies.
function Arrow({ t, pts }) {
  if (t < pts[0][0]) return null;
  const p = arcs(pts, t), q = arcs(pts, t + 0.02);
  const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
  const end = t >= pts[pts.length - 1][0];
  return <g transform={`translate(${num(p.x)} ${num(p.y)}) rotate(${num(end ? 200 : ang)})`}><path d="M-34 0 L30 0" stroke="#d8c8a8" strokeWidth="3" /><path d="M30 0 l-10 -5 l0 10 Z M-34 0 l-8 -5 M-34 0 l-8 5" stroke="#d8c8a8" strokeWidth="2" fill="#d8c8a8" /></g>;
}
// A hand-over-hand climb: moves from a to b with a pause at every pull.
const climb = (t, t0, d, a, b, pulls = 5) => { const k = clamp((t - t0) / d); const c = k + Math.sin(k * Math.PI * 2 * pulls) / (Math.PI * 2 * pulls) * 0.9; return lerp(a, b, clamp(c)); };

export const LIVE_SHOTS = {
  /* ---------- 1. The First Word ---------- */
  khadijah: ["in", (t) => <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#1e140d" />
    <rect x="-100" y="640" width={W + 200} height="400" fill="#2c1d12" />
    <path d="M980 180 h140 v220 h-140 z" fill="#0d1428" />{[[1010, 220], [1060, 260], [1090, 210], [1030, 330]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#fff" className="a-tw" />)}
    <Lamp x={560} y={560} s={1.1} />
    <rect x="-100" y="560" width="660" height="10" fill="#3a2614" />
    <Presence x={1020} y={800} s={0.8} o={0.75} />
    <path d="M940 600 C960 520 1080 520 1100 600 L1120 800 L920 800 Z" fill="#7a5a3a" opacity=".55" />
    {/* Khadijah: a warm light that comes close to him */}
    <Soul x={lerp(700, 820, ease(span(t, 0.6, 3)))} y={800} s={0.85} t={t} warm />
  </>],

  /* ---------- 2. The Day the Throne Shook ---------- */
  madinahDusk: ["right", (t) => <>
    <Sky kind="dusk" stars={40} seed={20} />
    <Sun x={1200} y={640} r={60} />
    <Ridge y={560} amp={70} seed={21} color="#3a1e26" o={0.7} />
    <Palm x={180} y={760} s={1.3} /><Palm x={1380} y={760} s={1.1} /><Palm x={1500} y={760} s={0.9} />
    <Town y={770} seed={22} n={16} color="#22140f" lit={0.4} x0={260} x1={1300} />
    <Ground y={790} color="#1a0f0a" />
    <Soul x={760} y={840} s={0.9} t={t} />
  </>],
  trench: ["left", (t) => <>
    <Sky kind="storm" />
    <Ground y={600} color="#2a1e14" />
    <path d="M-100 690 C400 660 1200 720 1800 680 L1800 760 C1200 800 400 740 -100 770 Z" fill="#0c0805" />
    <Particles n={50} seed={23} color="#b08a5a" cls="a-wind" r1={3} y0={300} y1={800} />
    {[[0.4, 260, 980, 690], [1.0, 300, 760, 700], [1.7, 240, 560, 640], [2.4, 320, 1160, 680]].map(([t0, y0, x1, y1], i) => <Arrow key={i} t={t} pts={[[t0, 1760, y0], [t0 + 1.0, x1, y1]]} />)}
    <Soul x={520} y={860} s={1} t={t} />
    {/* the arrow that struck him: a red flicker at his arm */}
    <circle cx="560" cy="640" r={num(30 + 40 * fade(t, 2.7, 0.3))} fill="#ff8a6a" opacity={num(t > 2.7 ? 0.5 * Math.exp(-(t - 2.7) * 1.4) : 0)} />
  </>],
  saadDua: ["in", (t) => <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#2a2016" />
    <path d="M200 900 L800 120 L1400 900 Z" fill="#d8c8a8" opacity=".25" />
    <Lamp x={1180} y={760} />
    <rect x="460" y="740" width="560" height="40" rx="10" fill="#5a3e22" />
    <Soul x={720} y={750} s={0.72} t={t} o={0.7 + 0.3 * fade(t, 1, 4)} />
    <Particles n={30} seed={25} color="#ffe6b0" cls="a-rise" r1={2.5} y0={300} y1={700} />
  </>],
  bier: ["right", (t) => {
    // the bier moves gently forward, carried by soft lights (his companions),
    // with the angels' lights above
    const x = lerp(-200, 220, ease(span(t, 0, 7)));
    const sway = Math.sin(t * 2.4) * 2;
    return <>
      <Sky kind="day" />
      <Sun x={1300} y={160} r={50} />
      <Palm x={140} y={780} s={1.2} /><Palm x={1460} y={780} s={1.1} />
      <Ground y={780} color="#8a6a44" />
      <g transform={`translate(${num(x)} ${num(sway * 0.5)})`}>
        {[600, 720, 840, 960].map((cx, i) => <Soul key={cx} x={cx} y={820 + (i % 2) * 6} s={0.42} t={t + i} o={0.75} />)}
        <g transform={`rotate(${num(sway * 0.3)} 780 560)`}>
          <rect x="560" y="560" width="440" height="34" rx="10" fill="#e9e2d2" />
          <rect x="580" y="530" width="400" height="34" rx="16" fill="#f8f4ea" />
        </g>
        <Orbs list={[[600, 470], [700, 430], [820, 450], [940, 420], [1020, 480]]} r={14} />
      </g>
    </>;
  }],

  /* ---------- 3. A Drink for a Dog ---------- */
  desertRoad: ["none", (t, T) => {
    const a = cast([{ k: "walker", x: -160, y: 820, s: 0.66, go: [[0.2, 1500]], speed: 0.82, arms: "sad" }], t);
    return <g transform={camera({ follow: 0, z: 1.18, lead: 140, y: 560 }, t, T, a)}>
      <Sky kind="heat" />
      <Sun x={1240} y={170} r={80} />
      <Dunes y={660} color="#c27a3a" seed={30} />
      <g className="a-heat"><rect x="-300" y="560" width={W + 600} height="40" fill="#fff0c8" opacity=".12" /></g>
      <Folk list={a} />
    </g>;
  }],
  well: ["in", (t) => {
    // he walks to the well, kneels at the edge, and lowers himself in
    const a = cast([{ k: "walker", x: 260, y: 758, s: 0.6, go: [[0.2, 800]], speed: 0.85, do: [[2.6, "crouch", "down"], [3.2, "stand", "raise"]] }], t);
    const dy = t < 3.2 ? 0 : climb(t, 3.2, 2.6, 0, 300, 4);
    return <>
      <Sky kind="heat" />
      <Dunes y={700} color="#b86e32" seed={31} />
      <ellipse cx="800" cy="780" rx="220" ry="50" fill="#5a3a22" />
      <ellipse cx="800" cy="770" rx="170" ry="34" fill="#0a0604" />
      <clipPath id="sv-well-clip2"><rect x="-300" y="-300" width={W + 600} height="1072" /></clipPath>
      <g clipPath="url(#sv-well-clip2)"><g transform={`translate(0 ${num(dy)})`}><Folk list={a} /></g></g>
      <path d="M580 780 C580 830 1020 830 1020 780 L1020 900 L580 900 Z" fill="#6a4a2e" />
    </>;
  }],
  dog: ["right", (t) => {
    const a = cast([{ k: "walker", x: 470, y: 840, s: 0.66, pose: "crouch", arms: "down", do: [[0.5, "stand", "stand"]], go: [[1.1, 720]], speed: 0.8 }], t);
    return <>
      <Sky kind="heat" />
      <Dunes y={700} color="#b86e32" seed={32} />
      <ellipse cx="460" cy="780" rx="200" ry="44" fill="#5a3a22" /><ellipse cx="460" cy="772" rx="150" ry="28" fill="#0a0604" />
      <Folk list={a} />
      <Dog x={1120} y={830} s={1.3} flip />
      <ellipse cx="1000" cy="836" rx="60" ry="8" fill="#5a3a22" opacity=".6" />
    </>;
  }],
  thinks: ["in", (t) => {
    const a = cast([{ k: "walker", x: 620, y: 840, s: 0.74, arms: "stand", do: [[1.2, "stand", "chest"]] }], t);
    return <>
      <Sky kind="heat" />
      <Dunes y={720} color="#b86e32" seed={33} />
      <Folk list={a} />
      <Dog x={1040} y={840} s={1.3} flip />
      <In dl={1}><Glow x={620} y={520} r={180} o={0.35} /></In>
    </>;
  }],
  shoe: ["down", (t) => {
    // inside the well: he climbs up, the water-filled sock held in his teeth
    const a = cast([{ k: "walker", x: 800, y: 760, s: 0.62, arms: "raise" }], t);
    const dy = climb(t, 0.8, 4.2, 200, -230, 5);
    const h = a[0].headW;
    return <>
      <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#1a110b" />
      <ellipse cx="800" cy="40" rx="260" ry="70" fill="#ffd9a0" opacity=".85" />
      <path d="M520 0 L520 900 M1080 0 L1080 900" stroke="#2c1d12" strokeWidth="60" />
      <rect x="550" y="0" width="500" height={H} fill="#24180f" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M560 ${120 + i * 140} h480`} stroke="#1a110b" strokeWidth="6" opacity=".6" />)}
      <rect x="550" y="740" width="500" height="160" fill="url(#sv-water)" />
      <g transform={`translate(0 ${num(dy)})`}>
        <Folk list={a} />
        <Shoe x={h[0] + 34} y={h[1] + 26} r={12} />
        <Drips t={t} x={h[0] + 40} y={h[1] + 44} until={h[1] + 400} n={4} every={0.5} />
      </g>
    </>;
  }],
  drink: ["in", (t) => {
    const a = cast([{ k: "walker", x: 700, y: 830, s: 0.7, pose: "kneel", arms: "give" }], t);
    const hand = a[0].handF;
    const pour = fade(t, 0.8, 0.8);
    return <>
      <Sky kind="dusk" />
      <Sun x={300} y={640} r={70} />
      <Dunes y={720} color="#8a4e26" seed={34} />
      <Folk list={a} />
      <Shoe x={hand[0] + 8} y={hand[1] + 6} r={num(-20 - 70 * pour)} />
      {pour > 0.5 && <Drips t={t} t0={1.2} x={hand[0] + 26} y={hand[1] + 10} until={790} n={8} every={0.12} />}
      <Dog x={980} y={830} s={1.25} flip drink />
      <In dl={2.5} d={2}><Glow x={800} y={560} r={400} o={0.45} /><Rays x={800} y={-60} n={9} o={0.08} /></In>
    </>;
  }],
  sunsetWell: ["out", (t) => {
    const a = cast([{ k: "walker", x: 1000, y: 820, s: 0.56, go: [[0.8, 1820]] }], t);
    return <>
      <Sky kind="dusk" stars={30} seed={37} />
      <Sun x={1100} y={660} r={80} />
      <Dunes y={720} color="#5a2e18" seed={38} />
      <ellipse cx="560" cy="790" rx="160" ry="36" fill="#3a2414" /><ellipse cx="560" cy="784" rx="120" ry="22" fill="#0a0604" />
      <Dog x={820} y={820} s={0.9} pant={false} />
      <Folk list={a} />
    </>;
  }],

  /* ---------- 4. Three Men and a Rock ---------- */
  travellers: ["right", (t) => {
    const a = cast([
      { k: "t1", x: -120, y: 860, s: 0.56, go: [[0.2, 760]] },
      { k: "t2", x: -300, y: 868, s: 0.56, go: [[0.4, 900]], speed: 1.05 },
      { k: "t3", x: -470, y: 856, s: 0.55, go: [[0.3, 1030]], speed: 1.1 },
    ], t);
    return <>
      <Sky kind="dusk" stars={40} seed={40} />
      <Ridge y={360} amp={140} seed={41} color="#2a1a22" jag={6} />
      <path d="M900 900 L1060 470 C1120 400 1300 400 1360 480 L1600 900 Z" fill="#1c1218" />
      <path d="M1150 900 L1150 620 C1150 560 1250 560 1250 620 L1250 900 Z" fill="#050305" />
      <Ground y={800} color="#140c10" />
      <Folk list={a} />
    </>;
  }],
  boulder: ["still", (t) => <>
    <Sky kind="night" stars={100} seed={42} />
    <g transform={shake(t, 2.0, 18)}>
      <path d="M200 900 L500 360 C620 220 980 220 1100 360 L1400 900 Z" fill="#1c1218" />
      <path d="M680 900 L680 600 C680 520 920 520 920 600 L920 900 Z" fill="#050305" />
      <Boulder t={t} path={[[0.3, 1500, 240], [2.0, 800, 720], [2.6, 786, 720, "out"]]} />
      <Dust t={t} t0={2.0} x={800} y={900} n={18} />
      <Dust t={t} t0={2.05} x={640} y={900} n={10} spread={180} />
    </g>
  </>],
  darkCave: ["in", (t) => {
    const a = cast([
      { k: "t1", x: 560, y: 820, s: 0.56, pose: "floor" },
      { k: "t2", x: 800, y: 820, s: 0.56, pose: "floor", do: [[1.6, "floor", "dua"]] },
      { k: "t3", x: 1040, y: 820, s: 0.55, pose: "floor", flip: true },
    ], t);
    return <>
      <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#030203" />
      <Folk list={a} />
      <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#000" opacity=".45" />
    </>;
  }],
  milk: ["in", (t) => {
    // he stands still all night with the bowl; only the sky changes
    const a = cast([{ k: "t1", x: 980, y: 840, s: 0.66, arms: "holdtwo", flip: true }], t);
    const h = a[0].handF;
    return <>
      <Sky kind="predawn" stars={80} seed={44} />
      <path d="M-100 900 L-100 380 L560 300 L700 380 L700 900 Z" fill="#24160e" />
      <path d="M-100 380 L560 300 L700 380" stroke="#3a2414" strokeWidth="12" fill="none" />
      <Ground y={800} color="#1a1008" />
      <rect x="40" y="780" width="560" height="26" rx="8" fill="#4a3020" />
      <Person x={520} y={782} s={0.7} robe="#b6a68a" cloth="#d8cfbc" pose="lie" faceGlow={0.7} />
      <Person x={520} y={716} s={0.7} woman robe="#6a5a4a" cloth="#4a3a2e" pose="lie" faceGlow={0.7} />
      <Folk list={a} />
      <Bowl x={h[0] - 12} y={h[1] - 6} />
      <In dl={3} d={4}><Glow x={1400} y={760} r={300} o={0.5} cls="" /></In>
      <Sheep x={1300} y={830} s={0.8} t={t} /><Sheep x={1420} y={820} s={0.7} t={t} seed={2} />
    </>;
  }],
  rockMoves: ["in", (t) => {
    const nudge = 70 * easeOut(span(t, 1.0, 1.1));
    const wob = t > 2.1 ? Math.sin((t - 2.1) * 10) * Math.exp(-(t - 2.1) * 4) * 3 : 0;
    const a = cast([
      { k: "t1", x: 420, y: 1000, s: 0.8, pose: "floor" },
      { k: "t3", x: 1200, y: 1000, s: 0.8, pose: "floor", flip: true },
    ], t);
    return <>
      <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#050304" />
      <path d="M420 900 L420 420 C420 160 1180 160 1180 420 L1180 900 Z" fill="#fff1cc" opacity=".9" />
      <Glow x={800} y={420} r={500} o={num(0.2 + 0.2 * fade(t, 1, 1.2))} cls="" />
      <g transform={`translate(${num(nudge)} 0) rotate(${num(wob)} 800 900)`}><path d="M400 900 L400 420 C400 140 1200 140 1200 420 L1200 900 Z" fill="#3a302a" /><path d="M400 900 L400 420 C400 140 1200 140 1200 420 L1200 900 Z" fill="url(#sv-shade)" />
        <path d="M560 380 L640 460 M900 300 L960 380 M700 640 L780 700" stroke="#1e1814" strokeWidth="8" /></g>
      <path d="M-100 -100 L1700 -100 L1700 1000 L-100 1000 Z M420 900 L420 420 C420 160 1180 160 1180 420 L1180 900 Z" fill="#0a0708" fillRule="evenodd" />
      <Dust t={t} t0={1.05} x={460} y={900} n={10} spread={120} />
      <g opacity=".85"><Folk list={a} /></g>
      <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#000" opacity=".25" />
    </>;
  }],
  gold: ["left", (t) => {
    // he turns his back on it and walks away
    const a = cast([{ k: "t2", x: 820, y: 840, s: 0.64, flip: true, arms: "sad", turn: [[1.2, 1]], go: [[1.6, 1500]] }], t);
    return <>
      <Sky kind="night" stars={60} seed={45} />
      <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#1a1010" opacity=".6" />
      <Ground y={800} color="#140c0a" />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={560 + (i % 7) * 16} cy={790 - Math.floor(i / 7) * 10} r="9" fill="url(#sv-gold)" />)}
      <Glow x={600} y={780} r={90} o={0.5} />
      <Folk list={a} />
    </>;
  }],
  herd: ["right", (t) => {
    // the worker takes his herd and drives it off; the third man gives it all
    const a = cast([
      { k: "t3", x: 320, y: 820, s: 0.66, arms: "give", do: [[2.4, "stand", "stand"]] },
      { k: "worker", x: 1260, y: 830, s: 0.6, flip: true, do: [[0.6, "stand", "reach"], [1.6, "stand", "stand"]], go: [[2.0, 1900]], speed: 0.9 },
    ], t);
    const go = (x) => [[1.8, x + 900]];
    return <>
      <Sky kind="day" />
      <Ridge y={560} amp={60} seed={46} color="#8a7a5a" o={0.6} />
      <Ground y={760} color="#8a6a3a" />
      <Camel x={700} y={790} t={t} go={go(700)} /><Camel x={920} y={770} s={0.9} t={t} go={[[2.2, 1820]]} /><Camel x={1140} y={800} s={1.05} t={t} go={[[1.9, 2040]]} />
      {[620, 760, 860, 1000, 1080, 1240, 1320].map((x, i) => <Sheep key={x} x={x} y={840 + (i % 2) * 18} s={0.75} t={t} go={[[1.8 + (i % 3) * 0.2, x + 900]]} seed={i} />)}
      <Folk list={a} />
    </>;
  }],
  walkOut: ["out", (t) => {
    const a = cast([
      { k: "t1", x: 690, y: 900, s: 0.6, go: [[2.3, 1700]] },
      { k: "t2", x: 790, y: 906, s: 0.6, go: [[2.6, 1800]], speed: 1.05 },
      { k: "t3", x: 890, y: 896, s: 0.6, go: [[2.9, 1900]] },
    ], t);
    return <>
      <Sky kind="dawn" />
      <Sun x={800} y={620} r={70} />
      <Folk list={a} />
      <path d="M-100 -100 L1700 -100 L1700 1000 L-100 1000 Z M400 900 L400 520 C400 300 1200 300 1200 520 L1200 900 Z" fill="#120a0e" fillRule="evenodd" />
      <Boulder t={t} path={[[0.5, 800, 720], [2.6, 1500, 720, "out"]]} color="#3a302a" />
      <In dl={1}><Rays x={800} y={620} n={15} spread={200} o={0.1} len={900} /></In>
    </>;
  }],

  /* ---------- 5. A Call from the Darkness ---------- */
  storm: ["right", (t) => {
    const ppl = cast([-200, -130, -60, 60, 130, 200].map((x, i) => ({ k: i % 2 ? "sailor" : "folk", x, y: 4, s: 0.21, arms: i % 3 ? "stand" : "cover", flip: i > 2 })), t);
    return <>
      <Sky kind="storm" />
      <g className="a-lightning"><rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#dfe8ff" /></g>
      <Particles n={90} seed={50} color="#9fb4c8" cls="a-rain" r0={1} r1={2} />
      <g className="a-rock"><g transform="translate(800 640)">
        <path d="M-6 0 L-6 -300 M-6 -280 L-200 -40 M-6 -280 L180 -40" stroke="#5a3e22" strokeWidth="8" />
        <path d="M0 -280 L170 -50 L0 -50 Z" fill="#cbbf9e" opacity=".8" />
        <Folk list={ppl} />
        <Soul x={-10} y={4} s={0.3} t={t} />
        <path d="M-300 0 L300 0 L240 80 L-240 80 Z" fill="#3a2618" />
      </g></g>
      <Sea y={680} rough dark />
    </>;
  }],
  lots: ["in", (t) => {
    // thrown from the ship's side: a real arc, a splash, then he is under
    const p = arcs([[2.2, 700, 470], [3.3, 900, 720]], t);
    const under = t > 3.3;
    return <>
      <Sky kind="storm" />
      <Particles n={90} seed={51} color="#9fb4c8" cls="a-rain" r0={1} r1={2} />
      <g className="a-rock"><path d="M260 560 L760 560 L700 640 L320 640 Z" fill="#3a2618" /></g>
      <Sea y={700} rough dark />
      {!under && <Soul x={p.x} y={p.y} s={0.5} t={t} />}
      {under && <Soul x={900} y={720 + 120 * easeOut(span(t, 3.3, 1.2))} s={0.5} t={t} o={num(1 - span(t, 3.3, 1.2))} />}
      {under && [0, 1].map((i) => <ellipse key={i} cx="900" cy="720" rx={num(40 + 220 * easeOut(span(t, 3.3 + i * 0.25, 1.4)))} ry={num(8 + 30 * easeOut(span(t, 3.3 + i * 0.25, 1.4)))} fill="none" stroke="#d8eaf4" strokeWidth="4" opacity={num(0.8 * (1 - span(t, 3.3 + i * 0.25, 1.4)))} />)}
    </>;
  }],
  whale: ["in", (t) => {
    const k = ease(span(t, 0, 4.2));
    const off = lerp(900, -380, k);
    const mouth = 700 + off;
    const gulp = mouth < 560;
    const tail = Math.sin(t * 3) * 6;
    return <>
      <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#041520" />
      <Particles n={60} seed={52} color="#7fb4cf" cls="a-rise" r0={2} r1={6} />
      {!gulp && <Soul x={500 + Math.sin(t * 1.6) * 6} y={560 + Math.sin(t * 1.1) * 10} s={0.42} t={t} />}
      {gulp && <Soul x={lerp(500, mouth + 40, smooth(span(mouth, 560, -60)))} y={540} s={0.42} t={t} o={num(clamp((mouth - 380) / 180))} />}
      <g transform={`translate(${num(off)} ${num(Math.sin(t * 1.2) * 12)}) rotate(${num(Math.sin(t * 1.2 + 1) * 1.5)} 1200 450)`}>
        <path d="M700 450 C760 300 1100 260 1400 330 C1560 360 1640 420 1700 380 L1760 300 L1780 520 L1700 470 C1620 520 1500 580 1300 600 C1000 630 760 600 700 450 Z" fill="#0c2a3a" transform={`rotate(${num(tail * 0.2)} 1500 450)`} />
        <path d="M700 450 C760 300 1100 260 1400 330 C1560 360 1640 420 1700 380 L1760 300 L1780 520 L1700 470 C1620 520 1500 580 1300 600 C1000 630 760 600 700 450 Z" fill="url(#sv-shade-v)" />
        <circle cx="820" cy="420" r="8" fill="#9fd0e8" />
      </g>
    </>;
  }],
  belly: ["in", (t) => <>
    <rect x="-100" y="-100" width={W + 200} height={H + 200} fill="#010203" />
    <Soul x={800} y={720} s={1} t={t} o={num(0.55 + 0.45 * fade(t, 1, 3))} />
    <In dl={1.5} d={3}><Glow x={800} y={420} r={360} o={0.3} /></In>
    <Particles n={24} seed={53} color="#cfe6f2" cls="a-rise" r1={2} />
  </>],
  shore: ["out", (t) => <>
    <Sky kind="dawn" />
    <Sun x={1200} y={620} r={60} />
    <Sea y={660} />
    <path d="M-100 760 C300 700 700 720 1000 760 C1200 790 1500 760 1700 780 L1700 1000 L-100 1000 Z" fill="#c9a06a" />
    <Soul x={640} y={790} s={0.8} t={t} lie />
    <Grow o="0% 100%" d={3} dl={1.5}><g transform="translate(560 780)">
      <path d="M0 0 C10 -120 80 -200 220 -220" stroke="#2e6a32" strokeWidth="8" fill="none" />
      {[[60, -120], [110, -170], [170, -200], [200, -150], [30, -60]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="46" ry="26" fill="#3f8a44" transform={`rotate(${-20 + i * 12 + Math.sin(t * 1.4 + i) * 3} ${x} ${y})`} />)}
    </g></Grow>
  </>],

  /* ---------- 6. The Sea Splits ---------- */
  exodus: ["left", (t) => {
    const crowd = cast(Array.from({ length: 12 }, (_, i) => ({ k: i % 3 === 1 ? "woman" : i % 3 ? "folk2" : "folk", x: 60 + i * 95, y: 820 + (i % 3) * 14, s: 0.26 + (i % 3) * 0.03, go: [[0.2 + (i % 4) * 0.15, 360 + i * 95]], speed: 0.9 + (i % 3) * 0.06 })), t);
    const lead = lerp(1240, 1540, ease(span(t, 0.2, 5)));
    return <>
      <Sky kind="night" stars={180} seed={60} /><Moon x={1300} y={130} />
      <Dunes y={720} color="#2a2030" seed={61} />
      <Folk list={crowd} />
      <Soul x={lead} y={830} s={0.5} t={t} />
    </>;
  }],
  army: ["right", (t) => <>
    <Sky kind="dawn" />
    <Sun x={300} y={640} r={60} />
    <Dunes y={720} color="#6a3a24" seed={62} />
    <g transform={`translate(${num(lerp(-400, 200, ease(span(t, 0, 6))))} 0)`}><ellipse cx="500" cy="690" rx="620" ry="140" fill="#c08a5a" opacity=".6" filter="url(#sv-blur)" /></g>
    {Array.from({ length: 9 }, (_, i) => { const x = -360 + i * 120 + (i % 2) * 30; return <Chariot key={i} x={x} y={760 - (i % 2) * 24} s={0.75 - (i % 2) * 0.12} t={t} go={[[0.1 + (i % 3) * 0.12, x + 640]]} speed={240} />; })}
  </>],
  trapped: ["in", (t) => {
    const crowd = cast(Array.from({ length: 10 }, (_, i) => ({ k: i % 3 === 0 ? "woman" : i % 2 ? "folk2" : "folk", x: 500 + i * 80, y: 800 + (i % 2) * 20, s: 0.32, arms: i % 3 === 0 ? "cover" : i % 3 === 1 ? "sad" : "stand", flip: i % 2 === 0, turn: i % 4 === 1 ? [[1.4 + i * 0.1, -1]] : [] })), t);
    return <>
      <Sky kind="dawn" />
      <Sea y={520} />
      <path d="M-100 700 C400 660 1200 690 1700 670 L1700 1000 L-100 1000 Z" fill="#a8784a" />
      <ellipse cx="80" cy="640" rx="300" ry="80" fill="#c08a5a" opacity=".6" filter="url(#sv-blur)" className="a-pulse" />
      <Folk list={crowd} />
      <Soul x={1300} y={830} s={0.6} t={t} />
    </>;
  }],
  split: ["in", (t) => {
    // the staff comes down on the water, and the sea opens
    const ang = t < 0.3 ? -30 : lerp(-30, 40, easeIn(span(t, 0.3, 0.35)));
    return <>
      <Sky kind="sea" />
      <g className="a-part-l"><path d="M-300 900 L-300 120 C100 80 500 140 720 200 L720 900 Z" fill="url(#sv-wall)" /><path d="M700 200 L720 900" stroke="#cfeaf6" strokeWidth="6" opacity=".5" /></g>
      <g className="a-part-r"><path d="M1900 900 L1900 120 C1500 80 1100 140 880 200 L880 900 Z" fill="url(#sv-wall)" /><path d="M900 200 L880 900" stroke="#cfeaf6" strokeWidth="6" opacity=".5" /></g>
      <path d="M720 900 L760 300 L840 300 L880 900 Z" fill="#c9a06a" className="a-in" style={{ "--dl": "1.2s", "--d": "2s" }} />
      <Soul x={800} y={900} s={0.8} t={t} />
      <path transform={`rotate(${num(ang)} 830 760)`} d="M830 760 L830 520" stroke="#6a4426" strokeWidth="9" strokeLinecap="round" />
      {t > 0.65 && t < 1.4 && <ellipse cx="830" cy="530" rx={num(60 + 200 * span(t, 0.65, 0.7))} ry={num(14 + 40 * span(t, 0.65, 0.7))} fill="none" stroke="#dff2fa" strokeWidth="5" opacity={num(1 - span(t, 0.65, 0.7))} />}
      <Particles n={40} seed={63} color="#dff2fa" cls="a-fall" r1={4} y0={100} y1={500} />
    </>;
  }],
  crossing: ["none", (t, T) => {
    // seen from the side: walls of water behind, the dry sea bed, and the
    // people walking across, the light of Musa ahead of them
    const crowd = cast(Array.from({ length: 11 }, (_, i) => ({ k: i % 3 === 1 ? "woman" : i % 4 === 2 ? "oldman" : i % 2 ? "folk2" : "folk", x: -520 + i * 92, y: 830 + (i % 3) * 16, s: 0.34 + (i % 3) * 0.03, go: [[0.1 + (i % 3) * 0.2, 640 + i * 92]], speed: 0.95 + (i % 3) * 0.05 })), t);
    const lead = lerp(380, 1640, ease(span(t, 0.1, Math.max(5, T))));
    const cx = lerp(700, 980, smooth(t / Math.max(1, T)));
    return <g transform={camera({ from: [cx, 500, 1.12], to: [cx, 500, 1.12] }, t, T, crowd)}>
      <Sky kind="sea" />
      <path d="M-400 720 L-400 120 C0 90 400 140 800 110 C1200 80 1600 130 2000 100 L2000 720 Z" fill="url(#sv-wall)" />
      <path d="M-400 120 C0 90 400 140 800 110 C1200 80 1600 130 2000 100" stroke="#cfeaf6" strokeWidth="8" fill="none" opacity=".5" />
      <path d="M-400 720 L2000 720 L2000 1000 L-400 1000 Z" fill="#c9a06a" />
      <path d="M-400 720 L2000 720 L2000 760 L-400 760 Z" fill="#000" opacity=".12" />
      <Folk list={crowd} />
      <Soul x={lead} y={840} s={0.55} t={t} />
      <path d="M-400 1000 L-400 900 C0 880 400 920 800 896 C1200 872 1600 910 2000 890 L2000 1000 Z" fill="url(#sv-water)" opacity=".85" />
      <Particles n={30} seed={64} color="#9fd8ff" cls="a-drift" r1={4} />
    </g>;
  }],

  /* ---------- 7. The Master of Forgiveness ---------- */
  dawnRoof: ["right", (t) => {
    const a = cast([{ k: "man", x: 800, y: 780, s: 0.62, arms: "stand", do: [[0.8, "stand", "dua"]] }], t);
    return <>
      <Sky kind="predawn" stars={90} seed={70} />
      <Town y={760} seed={71} n={18} color="#141018" lit={0.25} />
      <rect x="-100" y="760" width={W + 200} height="200" fill="#0c0a10" />
      <Folk list={a} />
      <Moon x={1240} y={150} r={30} />
    </>;
  }],
  dayWork: ["left", (t) => {
    const a = cast([{ k: "man", x: 560, y: 830, s: 0.62, go: [[0.6, 820]], speed: 0.8, do: [[2.6, "crouch", "down"], [3.6, "stand", "stand"]] }], t);
    return <>
      <Sky kind="day" />
      <Sun x={1300} y={150} r={50} />
      <Ridge y={600} amp={80} seed={72} color="#7a8a6a" o={0.6} />
      <Ground y={760} color="#4a6a3a" />
      {[300, 520, 1100, 1300].map((x, i) => <Palm key={x} x={x} y={770} s={0.8 + (i % 2) * 0.2} color="#1e3a24" />)}
      <Folk list={a} />
      <Sheep x={960} y={840} s={0.8} t={t} /><Sheep x={1040} y={830} s={0.7} t={t} seed={3} go={[[1.5, 1120]]} speed={60} />
    </>;
  }],
  nightDua: ["in", (t) => {
    const a = cast([{ k: "man", x: 800, y: 820, s: 0.62, arms: "dua", do: [[2.8, "kneel", "dua"]] }], t);
    return <>
      <Sky kind="night" stars={240} seed={73} />
      <Ridge y={700} amp={60} seed={74} color="#08090f" />
      <Folk list={a} />
      <In dl={2}><Rays x={800} y={-80} n={9} o={0.06} /></In>
    </>;
  }],
};
