// /life: the walk-around village of My Life, seen from above (a top-down
// 3/4 view, like a storybook map). You move your character with the thumb
// stick (or WASD / arrow keys, or by tapping the ground), walk up to the
// palms, the oven, the stall, people and your pet, and press the big button
// to play. Built for a phone held sideways, full screen.
// Everything is drawn in one SVG from a game loop: the camera follows you,
// things lower on the map are drawn in front, nobody has a face (only a soft
// light where it would be).
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { rng } from "../surprise/Kit.jsx";
import { num, clamp } from "../anim/motion.js";
import { BUILDINGS, JOBS, PETS, SEASONS, buildOpen } from "./rules.js";
import { skyNow } from "./Village.jsx";
import { startSound, step, stopSound } from "./sound.js";

const VW = 2200, VH = 1238;          // camera window (world units)
const WW = 2700, WH = 1750;         // the whole village
const SPEED = 290;                  // walking speed, units per second
const REACH = 120;                  // how close you must be to use something

/* ---------- where everything stands ---------- */
// x, y = the front edge of a building on the ground; w = width, d = depth.
const SPOTS = {
  house: { x: 700, y: 560, w: 280, d: 150 },
  stable: { x: 1010, y: 560, w: 170, d: 110 },
  masjid: { x: 1330, y: 400, w: 330, d: 190 },
  stall: { x: 1880, y: 620, w: 220, d: 110 },
  oven: { x: 2190, y: 620, w: 170, d: 120 },
  school: { x: 1880, y: 1180, w: 290, d: 160 },
  library: { x: 2240, y: 1180, w: 240, d: 150 },
  madrasa: { x: 2300, y: 380, w: 260, d: 170 },
  inn: { x: 1700, y: 1520, w: 320, d: 170 },
  mill: { x: 950, y: 1500, w: 180, d: 130 },
  orchard: { x: 520, y: 1520, w: 300, d: 120 },
  channel: { x: 1060, y: 1080, w: 230, d: 60 },
};
const POND = { x: 1330, y: 830, rx: 240, ry: 120 };
const FIELD = { x0: 220, x1: 640, y0: 860, y1: 1260 };
const SQUARE = { x: 1010, y: 820 };    // where the village elder waits with today's choice
const FAIR = { x: 2420, y: 900 };
const BOARD = { x: 1600, y: 980 };
const GATE = { x: 120, y: 700 };

/* ---------- colours by time of day ---------- */
const LIGHT = {
  dawn: { tint: "#ff9a5a", o: 0.16, night: 0 },
  day: { tint: "#fff3c0", o: 0.04, night: 0 },
  dusk: { tint: "#ff7a3a", o: 0.2, night: 0.12 },
  night: { tint: "#0a1440", o: 0.58, night: 1 },
};

/* ---------- drawing pieces ---------- */
const Shadow = ({ x, y, rx, ry = rx * 0.32, o = 0.22 }) => <ellipse cx={num(x)} cy={num(y)} rx={num(rx)} ry={num(ry)} fill="#3a2410" opacity={o} />;

// A building block in 3/4 view: the roof seen from above, the front wall below it.
function Block({ x, y, w, d, h, wall = "#e2c395", wallD = "#c9a46e", roof = "#efdcb4", roofD = "#d8bf8e", children, lit }) {
  const L = x - w / 2;
  return (
    <g>
      <rect x={L - 10} y={y - 8} width={w + 20} height="26" rx="13" fill="#3a2410" opacity=".18" />
      {/* front wall */}
      <rect x={L} y={y - h} width={w} height={h} fill={wall} stroke="#7a5634" strokeWidth="3" />
      <rect x={L} y={y - 10} width={w} height="10" fill={wallD} />
      {/* roof from above */}
      <rect x={L - 6} y={y - h - d} width={w + 12} height={d} rx="6" fill={roof} stroke="#7a5634" strokeWidth="3" />
      <rect x={L - 6} y={y - h - d} width={(w + 12) * 0.45} height={d} rx="6" fill="#fff" opacity=".12" />
      <rect x={L - 6} y={y - h - 12} width={w + 12} height="12" fill={roofD} />
      <rect x={L} y={y - h} width={w * 0.18} height={h} fill="#000" opacity=".06" />
      <rect x={L + 10} y={y - h - d + 10} width={w - 20} height={d - 30} rx="4" fill="none" stroke={roofD} strokeWidth="4" opacity=".7" />
      {Array.from({ length: Math.floor(w / 34) }, (_, i) => <rect key={i} x={L + 4 + i * 34} y={y - h - d - 10} width="18" height="12" rx="2" fill={roof} stroke="#7a5634" strokeWidth="2" />)}
      {children}
      {lit && <circle cx={x} cy={y - h / 2} r={w * 0.7} fill="url(#wd-lamp)" opacity=".55" />}
    </g>
  );
}
const Door = ({ x, y, w = 40, h = 62, c = "#7a5232" }) => <path d={`M${x - w / 2} ${y} V${y - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y - h + w / 2} V${y} Z`} fill={c} stroke="#3a2414" strokeWidth="3" />;
const Win = ({ x, y, w = 24, h = 30, night }) => <path d={`M${x - w / 2} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y + w / 2} V${y + h} Z`} fill={night ? "#ffd27a" : "#5a3e2a"} />;

function House({ s, lvl, night }) {
  const h = 80 + lvl * 22;
  return (
    <Block x={s.x} y={s.y} w={s.w} d={s.d} h={h} lit={night}>
      <Door x={s.x} y={s.y} />
      <Win x={s.x - 80} y={s.y - h + 26} night={night} /><Win x={s.x + 80} y={s.y - h + 26} night={night} />
      {lvl >= 2 && <><Win x={s.x - 40} y={s.y - h + 26} night={night} /><Win x={s.x + 40} y={s.y - h + 26} night={night} /></>}
      {/* washing line and a plant on the roof */}
      <path d={`M${s.x - 100} ${s.y - h - 100} Q${s.x - 30} ${s.y - h - 80} ${s.x + 40} ${s.y - h - 100}`} stroke="#8a6a44" strokeWidth="2" fill="none" />
      {["#c8463c", "#3a6ab0", "#e8c060"].map((c, i) => <rect key={c} x={s.x - 86 + i * 40} y={s.y - h - 96} width="22" height="26" fill={c} />)}
      {lvl >= 3 && <rect x={s.x + 70} y={s.y - h - s.d - 40} width="70" height="40" fill="#e2c395" stroke="#c9a46e" strokeWidth="3" />}
    </Block>
  );
}

function Masjid({ s, night, t }) {
  const h = 120;
  return (
    <g>
      <Block x={s.x} y={s.y} w={s.w} d={s.d} h={h} wall="#f2e6cc" wallD="#d8c49a" roof="#f8efd8" roofD="#e2d2ac" lit={night}>
        <Door x={s.x} y={s.y} w={54} h={84} c="#2f6f50" />
        {[-110, -60, 60, 110].map((dx) => <Win key={dx} x={s.x + dx} y={s.y - 86} w={26} h={40} night={night} />)}
        {/* dome on the roof */}
        <ellipse cx={s.x} cy={s.y - h - s.d / 2 + 6} rx="78" ry="46" fill="#1d6a4a" />
        <ellipse cx={s.x - 18} cy={s.y - h - s.d / 2 - 6} rx="34" ry="16" fill="#3a9a6e" opacity=".6" />
        <path d={`M${s.x} ${s.y - h - s.d / 2 - 46} v-22`} stroke="#e8c060" strokeWidth="5" />
      </Block>
      {/* minaret */}
      <rect x={s.x + s.w / 2 - 6} y={s.y - 290} width="44" height="290" fill="#f2e6cc" stroke="#d8c49a" strokeWidth="3" />
      <rect x={s.x + s.w / 2 - 14} y={s.y - 230} width="60" height="14" fill="#d8c49a" />
      <path d={`M${s.x + s.w / 2 - 6} ${s.y - 290} L${s.x + s.w / 2 + 16} ${s.y - 340} L${s.x + s.w / 2 + 38} ${s.y - 290} Z`} fill="#1d6a4a" />
      {night && <circle cx={s.x + s.w / 2 + 16} cy={s.y - 260} r={num(20 + Math.sin(t * 2) * 3)} fill="#ffe7a0" opacity=".7" />}
    </g>
  );
}

function Stall({ s, t, closed, night }) {
  const h = 70;
  const flap = Math.sin(t * 2.4) * 3;
  return (
    <g>
      <Shadow x={s.x} y={s.y + 4} rx={s.w * 0.6} />
      <rect x={s.x - s.w / 2} y={s.y - h} width={s.w} height={h} fill="#8a5a32" />
      <rect x={s.x - s.w / 2 + 10} y={s.y - h - 8} width={s.w - 20} height="18" fill="#a8743e" />
      {/* goods on the counter */}
      {!closed && [["#a8441e", -70], ["#e0a040", -24], ["#3a6ab0", 22], ["#c84a3a", 66]].map(([c, dx]) => <ellipse key={dx} cx={s.x + dx} cy={s.y - h - 10} rx="20" ry="12" fill={c} />)}
      {/* striped awning from above */}
      <g transform={`translate(0 ${num(flap)})`}>
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={s.x - s.w / 2 - 14 + i * ((s.w + 28) / 8)} y={s.y - h - s.d - 30} width={(s.w + 28) / 8 + 1} height={s.d} fill={i % 2 ? "#f4efe2" : closed ? "#8a8a8a" : "#c8463c"} />)}
        <path d={`M${s.x - s.w / 2 - 14} ${s.y - h - 30} ${Array.from({ length: 8 }, (_, i) => `q${(s.w + 28) / 16} 18 ${(s.w + 28) / 8} 0`).join(" ")}`} fill={closed ? "#8a8a8a" : "#c8463c"} />
      </g>
      {closed && <text x={s.x} y={s.y - 24} textAnchor="middle" fontSize="26" fontWeight="800" fill="#fff6dc" fontFamily="Inter, sans-serif">Closed</text>}
      {night && <circle cx={s.x} cy={s.y - 60} r="90" fill="url(#wd-lamp)" opacity=".5" />}
    </g>
  );
}

function Oven({ s, t }) {
  const smoke = Array.from({ length: 4 }, (_, i) => { const k = ((t * 0.4 + i / 4) % 1); return { y: -k * 160, o: 0.5 * (1 - k), r: 14 + k * 30, x: Math.sin(k * 6 + i) * 18 }; });
  return (
    <g>
      <Shadow x={s.x} y={s.y + 4} rx={s.w * 0.6} />
      <path d={`M${s.x - s.w / 2} ${s.y} C${s.x - s.w / 2} ${s.y - 170} ${s.x + s.w / 2} ${s.y - 170} ${s.x + s.w / 2} ${s.y} Z`} fill="#c8804a" />
      <path d={`M${s.x - s.w / 2 + 20} ${s.y - 40} C${s.x - 30} ${s.y - 120} ${s.x + 20} ${s.y - 130} ${s.x + s.w / 2 - 30} ${s.y - 90}`} stroke="#e0a070" strokeWidth="8" fill="none" opacity=".6" />
      <path d={`M${s.x - 30} ${s.y} V${s.y - 36} A30 30 0 0 1 ${s.x + 30} ${s.y - 36} V${s.y} Z`} fill="#2a1408" />
      <ellipse cx={s.x} cy={s.y - 14} rx="22" ry="10" fill="#ff9a3a" opacity={num(0.7 + Math.sin(t * 9) * 0.2)} />
      <circle cx={s.x} cy={s.y - 20} r="60" fill="url(#wd-fire)" opacity=".6" />
      {smoke.map((m, i) => <circle key={i} cx={num(s.x + 20 + m.x)} cy={num(s.y - 150 + m.y)} r={num(m.r)} fill="#e8e0d8" opacity={num(m.o)} />)}
    </g>
  );
}

function Stable({ s }) {
  return (
    <g>
      <Shadow x={s.x} y={s.y + 4} rx={s.w * 0.6} />
      {[-70, 70].map((dx) => <rect key={dx} x={s.x + dx - 5} y={s.y - 90} width="10" height="90" fill="#7a5232" />)}
      <rect x={s.x - s.w / 2 - 6} y={s.y - 90 - s.d} width={s.w + 12} height={s.d} rx="10" fill="#d8b860" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${s.x - s.w / 2 + i * 21} ${s.y - 90 - s.d + 8} v${s.d - 16}`} stroke="#b8983a" strokeWidth="3" />)}
      <rect x={s.x - 40} y={s.y - 36} width="80" height="30" rx="6" fill="#e8c860" />
    </g>
  );
}

function School({ s, night }) {
  const h = 110;
  return (
    <Block x={s.x} y={s.y} w={s.w} d={s.d} h={h} wall="#e8d2a8" roof="#c87a4a" roofD="#a8603a" lit={night}>
      <Door x={s.x} y={s.y} c="#3a6ab0" />
      {[-100, -56, 56, 100].map((dx) => <Win key={dx} x={s.x + dx} y={s.y - 84} night={night} />)}
      <rect x={s.x - 64} y={s.y - h + 8} width="128" height="30" rx="6" fill="#2a3a2a" />
      <text x={s.x} y={s.y - h + 30} textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff6dc" fontFamily="Amiri, serif">ا ب ت</text>
    </Block>
  );
}

function Library({ s, night }) {
  const h = 120;
  return (
    <Block x={s.x} y={s.y} w={s.w} d={s.d} h={h} wall="#d8c0a0" roof="#6a4a8a" roofD="#4a3070" lit={night}>
      <Door x={s.x} y={s.y} c="#4a3070" />
      {[-80, -40, 40, 80].map((dx) => <Win key={dx} x={s.x + dx} y={s.y - 96} w={20} h={44} night={night} />)}
    </Block>
  );
}

function Madrasa({ s, night }) {
  const h = 130;
  return (
    <Block x={s.x} y={s.y} w={s.w} d={s.d} h={h} wall="#f0e0c0" roof="#2a7a8a" roofD="#1a5a6a" lit={night}>
      <path d={`M${s.x - 40} ${s.y} V${s.y - 80} C${s.x - 40} ${s.y - 130} ${s.x + 40} ${s.y - 130} ${s.x + 40} ${s.y - 80} V${s.y} Z`} fill={night ? "#ffd27a" : "#2a1a10"} />
      <ellipse cx={s.x} cy={s.y - h - s.d / 2} rx="50" ry="30" fill="#2a7a8a" />
    </Block>
  );
}

function Inn({ s, night }) {
  const h = 110;
  return (
    <Block x={s.x} y={s.y} w={s.w} d={s.d} h={h} wall="#e0bc8a" roof="#b85a3a" roofD="#8a3a2a" lit={night}>
      <Door x={s.x} y={s.y} w={70} h={80} />
      {[-120, -70, 70, 120].map((dx) => <Win key={dx} x={s.x + dx} y={s.y - 86} night={night} />)}
      <rect x={s.x - 60} y={s.y - h + 6} width="120" height="26" rx="6" fill="#5a3a20" />
      <text x={s.x} y={s.y - h + 25} textAnchor="middle" fontSize="18" fontWeight="800" fill="#f3d58e" fontFamily="Inter, sans-serif">INN</text>
    </Block>
  );
}

function Mill({ s, t }) {
  const a = t * 50;
  return (
    <g>
      <Block x={s.x} y={s.y} w={s.w} d={s.d} h={120} wall="#d8c0a0" roof="#b8a080" roofD="#988060" />
      <g transform={`translate(${s.x} ${s.y - 200}) rotate(${num(a)})`}>
        {[0, 90, 180, 270].map((r) => <rect key={r} x="-10" y="-120" width="20" height="120" fill="#f4efe2" stroke="#8a6a44" strokeWidth="3" transform={`rotate(${r})`} />)}
        <circle r="14" fill="#5a3a20" />
      </g>
    </g>
  );
}

// A date palm in 3/4 view: a short trunk and a star of fronds that sways.
function Palm({ x, y, s = 1, t, seed = 0, ripe = true, thirsty, me }) {
  const hide = me && Math.abs(me.x - x) < 130 * s && me.y < y + 10 && me.y > y - 260 * s;
  const sw = Math.sin(t * 0.9 + seed * 1.3) * 3;
  const H = 150 * s;
  const leaf = thirsty ? "#9a9a4a" : "#3f8a42";
  const leaf2 = thirsty ? "#aaa65a" : "#58a24c";
  return (
    <g>
      <Shadow x={x + 30 * s} y={y + 4} rx={110 * s} ry={40 * s} o={0.2} />
      <path d={`M${x - 10 * s} ${y} C${x - 6 * s} ${y - H * 0.5} ${x + 10 * s} ${y - H * 0.8} ${x + 6 * s} ${y - H}`} stroke="#8a6038" strokeWidth={num(18 * s)} fill="none" strokeLinecap="round" />
      <g transform={`translate(${num(x + 6 * s)} ${num(y - H)}) rotate(${num(sw)})`} opacity={hide ? 0.4 : 1}>
        {Array.from({ length: 9 }, (_, i) => {
          const a = (i / 9) * 360 + seed * 20;
          return <path key={i} transform={`rotate(${a}) scale(${s})`} d="M0 0 C30 -18 80 -20 118 6 C78 -2 32 6 0 8 Z" fill={i % 2 ? leaf : leaf2} />;
        })}
        {ripe && [[-12, 6], [12, 8], [0, 16]].map(([dx, dy], i) => <circle key={i} cx={dx * s} cy={dy * s} r={9 * s} fill="#a8441e" />)}
        <circle r={10 * s} fill="#6a4a2a" />
      </g>
    </g>
  );
}

function Bush({ x, y, s = 1, c = "#5a9a4a" }) {
  return <g><Shadow x={x} y={y + 2} rx={44 * s} o={0.18} /><g stroke="#3a5a2a" strokeWidth="2.5"><circle cx={x - 18 * s} cy={y - 14 * s} r={22 * s} fill={c} /><circle cx={x + 14 * s} cy={y - 18 * s} r={26 * s} fill={c} /><circle cx={x} cy={y - 30 * s} r={22 * s} fill="#78b85a" /></g><circle cx={x - 6 * s} cy={y - 38 * s} r={7 * s} fill="#a8d880" opacity=".7" /></g>;
}

function Tent({ x, y, c = "#c8463c", t }) {
  const f = Math.sin(t * 3 + x) * 4;
  return (
    <g>
      <Shadow x={x} y={y + 4} rx={90} />
      <path d={`M${x - 80} ${y} L${x} ${y - 140} L${x + 80} ${y} Z`} fill={c} />
      <path d={`M${x - 26} ${y} L${x} ${y - 100} L${x + 26} ${y} Z`} fill="#2a1408" />
      <path d={`M${x} ${y - 140} v-30`} stroke="#5a3a20" strokeWidth="4" />
      <path d={`M${x} ${y - 170} l${num(34 + f)} 8 l${num(-34 - f)} 8 Z`} fill="#e8c060" />
    </g>
  );
}

function Plot({ x, y, w, label }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 70} width={w} height="80" rx="14" fill="#fff6e0" opacity=".45" stroke="#8a6a3a" strokeWidth="4" strokeDasharray="14 10" />
      <rect x={x - Math.max(w, label.length * 15 + 40) / 2} y={y - 54} width={Math.max(w, label.length * 15 + 40)} height="44" rx="16" fill="#fff6e0" opacity=".9" />
      <text x={x} y={y - 23} textAnchor="middle" fontSize="24" fontWeight="800" fill="#5a3a1a" fontFamily="Inter, sans-serif">＋ {label}</text>
    </g>
  );
}

function FamilyWell({ x, y, name }) {
  return (
    <g>
      <Shadow x={x} y={y + 4} rx={60} />
      <ellipse cx={x} cy={y - 20} rx="50" ry="22" fill="#9a8a7a" />
      <rect x={x - 50} y={y - 20} width="100" height="34" fill="#b8a898" />
      <ellipse cx={x} cy={y - 20} rx="36" ry="14" fill="#2a4a6a" />
      <path d={`M${x - 44} ${y - 20} V${y - 90} H${x + 44} V${y - 20}`} stroke="#7a5232" strokeWidth="8" fill="none" />
      <rect x={x - 70} y={y + 18} width="140" height="26" rx="13" fill="#fff7e6" opacity=".92" />
      <text x={x} y={y + 36} textAnchor="middle" fontSize="15" fontWeight="700" fill="#5a3a1a" fontFamily="Inter, sans-serif">Well of {name}</text>
    </g>
  );
}

/* ---------- people and pets, seen from above ---------- */
const PEOPLE = {
  man: { robe: "#f4efe4", robeD: "#d8cfbe", head: "#f4efe4", band: "#2a2a2a", cloth: "#c8463c" },
  woman: { robe: "#2f6f50", robeD: "#215a40", head: "#2f6f50", band: null, cloth: null },
};
const FOLK = [
  { robe: "#c9a47a", robeD: "#a8845a", head: "#e8dcc4", band: "#5a3a20" },
  { robe: "#5a4a8a", robeD: "#463870", head: "#5a4a8a" },
  { robe: "#e8e0d0", robeD: "#c8c0b0", head: "#e8e0d0", band: "#2a2a2a" },
  { robe: "#a8443a", robeD: "#8a342a", head: "#a8443a" },
  { robe: "#3a6ab0", robeD: "#2a5090", head: "#dcd0b8", band: "#3a3a3a" },
  { robe: "#8a6a3a", robeD: "#6a502a", head: "#6a502a" },
];

// One person: shadow, two feet stepping, a robe, arms swinging and a head
// covered with a cloth. Faces are only a soft light, never drawn.
function Person({ x, y, look, dir = { x: 0, y: 1 }, phase = 0, moving, s = 1, kid, mark }) {
  const sc = s * (kid ? 0.72 : 1);
  const side = Math.abs(dir.x) > Math.abs(dir.y);
  const flip = dir.x < 0 ? -1 : 1;
  const back = !side && dir.y < 0;
  const sw = moving ? Math.sin(phase) : 0;
  const bob = moving ? Math.abs(Math.cos(phase)) * 4 : 0;
  return (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${num(side ? flip * sc : sc)} ${num(sc)})`}>
      <ellipse cx="0" cy="2" rx="30" ry="10" fill="#3a2410" opacity=".25" />
      {/* feet */}
      {side
        ? <><ellipse cx={num(-4 + sw * 14)} cy="-2" rx="11" ry="6" fill="#4a3020" /><ellipse cx={num(4 - sw * 14)} cy="0" rx="11" ry="6" fill="#5a3a26" /></>
        : <><ellipse cx="-11" cy={num(-2 + sw * 6)} rx="8" ry="7" fill="#4a3020" /><ellipse cx="11" cy={num(-2 - sw * 6)} rx="8" ry="7" fill="#4a3020" /></>}
      <g transform={`translate(0 ${num(-bob)})`}>
        {/* arms behind */}
        {!side && <><rect x="-30" y={num(-62 + sw * 5)} width="11" height="34" rx="6" fill={look.robeD} /><rect x="19" y={num(-62 - sw * 5)} width="11" height="34" rx="6" fill={look.robeD} /></>}
        {/* robe */}
        <path d="M-22 -70 C-28 -60 -30 -30 -26 -6 C-10 0 10 0 26 -6 C30 -30 28 -60 22 -70 Z" fill={look.robe} stroke="#4a2e18" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-26 -6 C-10 0 10 0 26 -6 L26 -14 C10 -8 -10 -8 -26 -14 Z" fill={look.robeD} />
        <path d="M6 -70 C14 -50 16 -24 14 -4 C20 -4 24 -5 26 -6 C30 -30 28 -60 22 -70 Z" fill="#000" opacity=".08" />
        <path d="M-24 -44 C-8 -40 8 -40 24 -44" stroke={look.robeD} strokeWidth="5" fill="none" />
        {side && <rect x={num(-6 + sw * 10)} y="-64" width="12" height="36" rx="6" fill={look.robeD} transform={`rotate(${num(sw * 22)} 0 -62)`} />}
        {/* head */}
        <ellipse cx="0" cy="-84" rx="19" ry="20" fill={look.head} stroke="#4a2e18" strokeWidth="2.5" />
        {look.band && <ellipse cx="0" cy="-92" rx="18" ry="6" fill="none" stroke={look.band} strokeWidth="4" />}
        {look.cloth && <path d="M-19 -84 C-22 -70 -26 -64 -30 -58 L-18 -66 Z M19 -84 C22 -70 26 -64 30 -58 L18 -66 Z" fill={look.cloth} opacity=".85" />}
        {!back && <ellipse cx={side ? 8 : 0} cy="-80" rx="10" ry="11" fill="#fff4dc" opacity=".55" />}
      </g>
      {mark && <g transform={side && flip < 0 ? "scale(-1 1)" : undefined}><circle cx="0" cy="-140" r="22" fill="#f6c443" stroke="#8a5a10" strokeWidth="3" /><text x="0" y="-130" textAnchor="middle" fontSize="30" fontWeight="900" fill="#5a3a10" fontFamily="Inter, sans-serif">!</text></g>}
    </g>
  );
}

function PetTop({ kind, x, y, dir, phase, moving, wear, t }) {
  const flip = dir.x < 0 ? -1 : 1;
  const sw = moving ? Math.sin(phase * 1.2) : 0;
  const scarf = { red: "#c8463c", blue: "#3a6ab0", green: "#3a8a5a", bell: "#e8c060", gold: "#e8c060" }[wear];
  if (kind === "falcon") {
    const a = t * 1.6;
    const fx = x + Math.cos(a) * 60, fy = y - 120 + Math.sin(a * 2) * 14;
    return (
      <g>
        <ellipse cx={num(fx)} cy={num(y + 4)} rx="20" ry="6" fill="#3a2410" opacity=".15" />
        <g transform={`translate(${num(fx)} ${num(fy)}) scale(${Math.cos(a) > 0 ? -1 : 1} 1)`}>
          <path d={`M0 0 C-30 ${num(-20 - Math.sin(t * 9) * 16)} -60 ${num(-6 - Math.sin(t * 9) * 20)} -72 ${num(4 - Math.sin(t * 9) * 10)} C-44 6 -20 8 0 6 Z`} fill="#8a6a44" />
          <ellipse cx="6" cy="2" rx="22" ry="11" fill="#a8845a" />
          <circle cx="26" cy="-4" r="9" fill="#a8845a" /><path d="M34 -4 l8 3 l-8 3 Z" fill="#e8c060" />
          {scarf && <circle cx="18" cy="2" r="5" fill={scarf} />}
        </g>
      </g>
    );
  }
  if (kind === "cat") {
    return (
      <g transform={`translate(${num(x)} ${num(y)}) scale(${flip} 1)`}>
        <ellipse cy="2" rx="26" ry="8" fill="#3a2410" opacity=".22" />
        {[-14, 12].map((dx, i) => <ellipse key={dx} cx={dx} cy={num(-3 + (i ? sw : -sw) * 3)} rx="5" ry="4" fill="#c87a3a" />)}
        <ellipse cx="0" cy="-16" rx="24" ry="13" fill="#e8963e" />
        <path d={`M-22 -16 C-40 ${num(-26 + sw * 6)} -44 -44 -34 -50`} stroke="#e8963e" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="22" cy="-28" r="12" fill="#e8963e" />
        <path d="M14 -38 l3 -12 l7 9 Z M26 -38 l5 -11 l4 11 Z" fill="#c87a3a" />
        {scarf && <path d="M14 -18 q8 6 16 0" stroke={scarf} strokeWidth="5" fill="none" />}
      </g>
    );
  }
  return (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${flip} 1)`}>
      <ellipse cy="2" rx="62" ry="14" fill="#3a2410" opacity=".22" />
      {[-34, -18, 24, 40].map((dx, i) => <rect key={dx} x={dx - 5} y={num(-50 + ((i % 2) ? sw : -sw) * 4)} width="10" height="48" rx="5" fill="#a8743e" />)}
      <ellipse cx="0" cy="-62" rx="52" ry="24" fill="#c8945a" stroke="#6a4424" strokeWidth="2.5" />
      <ellipse cx="-6" cy="-84" rx="24" ry="18" fill="#c8945a" stroke="#6a4424" strokeWidth="2.5" />
      <path d="M40 -66 C56 -84 58 -104 62 -116" stroke="#c8945a" strokeWidth="16" fill="none" strokeLinecap="round" />
      <ellipse cx="72" cy="-118" rx="18" ry="10" fill="#c8945a" />
      {scarf && <path d="M50 -90 q10 8 20 -2" stroke={scarf} strokeWidth="7" fill="none" />}
      <path d="M-12 -82 h12" stroke="#a8743e" strokeWidth="18" opacity=".35" />
    </g>
  );
}

/* ---------- the map: things that block your way ---------- */
function blockers(b) {
  const out = [];
  const add = (k, pad = 0) => { const s = SPOTS[k]; out.push({ x0: s.x - s.w / 2 - pad, x1: s.x + s.w / 2 + pad, y0: s.y - s.d * 0.7, y1: s.y + 6 }); };
  add("house");
  if (b.masjid) add("masjid");
  if (b.school) add("school");
  if (b.library) add("library");
  if (b.inn) add("inn");
  if (b.madrasa) add("madrasa");
  if (b.mill) add("mill");
  if (b.oven) add("oven");
  if (b.stall) add("stall");
  return out;
}
function blocked(x, y, rects) {
  if (x < 60 || x > WW - 60 || y < 230 || y > WH - 40) return true;
  const dx = (x - POND.x) / (POND.rx + 10), dy = (y - POND.y) / (POND.ry + 10);
  if (dx * dx + dy * dy < 1) return true;
  return rects.some((r) => x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1);
}

/* ---------- villagers walk between spots ---------- */
const STOPS = [[820, 680], [1150, 640], [1580, 700], [1880, 700], [2180, 720], [1600, 1060], [1900, 1290], [1100, 980], [900, 760], [2200, 1290], [1500, 1600], [700, 700]];
function folkAt(i, t) {
  const r = rng(i * 37 + 11);
  const order = Array.from({ length: 5 }, () => STOPS[Math.floor(r() * STOPS.length)]);
  // walk, pause, walk... one loop through the stops
  const legs = order.map((p, k) => [p, order[(k + 1) % order.length]]);
  const lens = legs.map(([a, c]) => Math.hypot(c[0] - a[0], c[1] - a[1]) / 70 + 4);
  const total = lens.reduce((a, c) => a + c, 0);
  let u = (t + r() * total) % total;
  for (let k = 0; k < legs.length; k++) {
    if (u < lens[k]) {
      const [a, c] = legs[k];
      const walkT = lens[k] - 4;
      const f = clamp(u / walkT);
      const moving = u < walkT;
      const d = { x: c[0] - a[0], y: c[1] - a[1] };
      const m = Math.hypot(d.x, d.y) || 1;
      let px = a[0] + d.x * f, py = a[1] + d.y * f;
      // walk round the pond, not through it
      const ex = (px - POND.x) / (POND.rx + 50), ey = (py - POND.y) / (POND.ry + 50), e = Math.hypot(ex, ey);
      if (e < 1) { px = POND.x + (ex / (e || 1)) * (POND.rx + 50); py = POND.y + (ey / (e || 1)) * (POND.ry + 50); }
      return { x: px, y: py, dir: moving ? { x: d.x / m, y: d.y / m } : { x: 0, y: 1 }, moving, phase: u * 9 };
    }
    u -= lens[k];
  }
  return { x: STOPS[0][0], y: STOPS[0][1], dir: { x: 0, y: 1 }, moving: false, phase: 0 };
}

/* ---------- the joystick ---------- */
function Stick({ vec }) {
  const base = useRef(null);
  const [knob, setKnob] = useState(null);
  const move = (e) => {
    const b = base.current;
    if (!b) return;
    const dx = e.clientX - b.x, dy = e.clientY - b.y;
    const m = Math.hypot(dx, dy), R = 56;
    const k = m > R ? R / m : 1;
    vec.current = { x: (dx * k) / R, y: (dy * k) / R };
    setKnob({ x: dx * k, y: dy * k, bx: b.x, by: b.y });
  };
  return (
    <div className="wd-stick-zone"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); base.current = { x: e.clientX, y: e.clientY }; setKnob({ x: 0, y: 0, bx: e.clientX, by: e.clientY }); }}
      onPointerMove={(e) => { if (base.current) move(e); }}
      onPointerUp={() => { base.current = null; vec.current = { x: 0, y: 0 }; setKnob(null); }}
      onPointerCancel={() => { base.current = null; vec.current = { x: 0, y: 0 }; setKnob(null); }}>
      {knob ? (
        <div className="wd-stick" style={{ left: knob.bx, top: knob.by }}><span style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} /></div>
      ) : <div className="wd-stick-hint"><span /></div>}
    </div>
  );
}

/* ---------- the world ---------- */
export default function World({ L, ui }) {
  const { game, events, setEvents, act, busy, err, setErr } = L;
  const { ChoiceModal, EventCard, BuildPanel, PetPanel, Modal, LegacyCard } = ui;
  const nav = useNavigate();
  const svgRef = useRef(null);
  const [, setFrame] = useState(0);
  const st = useRef(null);
  if (!st.current) st.current = { x: SPOTS.house.x, y: SPOTS.house.y + 70, dir: { x: 0, y: 1 }, moving: false, phase: 0, pet: { x: SPOTS.house.x - 90, y: SPOTS.house.y + 90, dir: { x: 1, y: 0 }, moving: false, phase: 0 }, cam: { x: SPOTS.house.x - VW / 2, y: SPOTS.house.y - VH / 2 }, t: 0, target: null, keys: {}, puffs: [] };
  const stick = useRef({ x: 0, y: 0 });
  const [sound, setSound] = useState(() => localStorage.getItem("deenhub_life_sound") !== "off");
  const soundOn = useRef(sound);
  soundOn.current = sound;
  useEffect(() => () => stopSound(), []);
  const wake = () => { if (soundOn.current) startSound(skyNow() === "night"); };
  const [panel, setPanel] = useState(null);
  const [choiceOpen, setChoiceOpen] = useState(false);
  const [after, setAfter] = useState(false);
  const [say, setSay] = useState(null);
  const [coinHelp, setCoinHelp] = useState(false);
  const [goalsOpen, setGoalsOpen] = useState(false);
  const [gain, setGain] = useState(null);
  useEffect(() => {
    const k = "deenhub_life_coins";
    const before = Number(sessionStorage.getItem(k));
    if (sessionStorage.getItem(k) !== null && game.coins > before) { setGain(game.coins - before); const id = setTimeout(() => setGain(null), 2600); sessionStorage.setItem(k, String(game.coins)); return () => clearTimeout(id); }
    sessionStorage.setItem(k, String(game.coins));
  }, [game.coins]);
  const [tut, setTut] = useState(() => !localStorage.getItem("deenhub_life_tut"));
  const sky = useMemo(() => (typeof location !== "undefined" && new URLSearchParams(location.search).get("sky")) || skyNow(), []);
  const light = LIGHT[sky] || LIGHT.day;
  const b = game.b || {};
  const rects = useMemo(() => blockers(b), [JSON.stringify(b)]); // eslint-disable-line react-hooks/exhaustive-deps

  /* things you can walk up to */
  const spots = useMemo(() => {
    const list = [];
    const can = (k) => !(b[k] > 0) && buildOpen(BUILDINGS[k], game.chapter, game.gen || 1);
    if (game.choice) list.push({ id: "choice", x: SQUARE.x, y: SQUARE.y + 10, icon: game.choice.big ? "⭐" : "💬", label: game.choice.big ? "A Big Decision" : "Talk", go: () => setChoiceOpen(true) });
    if (game.jobs.includes("farmer")) list.push({ id: "farmer", x: (FIELD.x0 + FIELD.x1) / 2, y: FIELD.y1 + 30, icon: "🌴", label: "Farm the palms", go: () => work("farmer") });
    if (game.jobs.includes("baker")) list.push({ id: "baker", x: SPOTS.oven.x, y: SPOTS.oven.y + 40, icon: "🍞", label: "Bake bread", go: () => work("baker") });
    if (game.jobs.includes("merchant")) list.push({ id: "merchant", x: SPOTS.stall.x, y: SPOTS.stall.y + 40, icon: "⚖️", label: "Sell at the stall", go: () => work("merchant") });
    list.push({ id: "house", x: SPOTS.house.x, y: SPOTS.house.y + 30, icon: "📔", label: "Your house", go: () => setPanel({ house: true }) });
    list.push({ id: "board", x: BOARD.x, y: BOARD.y + 20, icon: "🏆", label: "This week's towns", go: () => nav("/life/board") });
    list.push({ id: "gate", x: GATE.x + 40, y: GATE.y, icon: "🧭", label: "Visit friends", go: () => nav("/life/friends") });
    if (game.fair) list.push({ id: "fair", x: FAIR.x, y: FAIR.y + 40, icon: "🏁", label: `Race ${game.pet.name}`, go: () => (game.energy.left > 0 ? nav("/life/fair") : setErr("No energy left for the race today.")) });
    if (b.masjid) list.push({ id: "masjid", x: SPOTS.masjid.x, y: SPOTS.masjid.y + 30, icon: "🕌", label: "The masjid", go: () => setSay(game.mood.lines[0]) });
    if ((b.palms || 0) < BUILDINGS.palms.max) list.push({ id: "plant", x: FIELD.x1 + 40, y: FIELD.y0 + 60, icon: "🌱", label: "Plant a palm", go: () => setPanel({ build: "palms" }) });
    for (const k of ["stable", "masjid", "stall", "oven", "school", "library", "madrasa", "inn", "mill", "orchard", "channel"]) {
      if (can(k)) list.push({ id: `lot-${k}`, x: SPOTS[k].x, y: SPOTS[k].y + 20, icon: "🔨", label: `Build: ${BUILDINGS[k].label}`, go: () => setPanel({ build: k }), lot: k });
    }
    if (buildOpen(BUILDINGS.homes, game.chapter, game.gen || 1) && (b.homes || 0) < BUILDINGS.homes.max) list.push({ id: "homes", x: 2050, y: 330, icon: "🏡", label: "Build a home for a new family", go: () => setPanel({ build: "homes" }) });
    return list;
  }, [game, b]); // eslint-disable-line react-hooks/exhaustive-deps

  const work = useCallback((job) => {
    if (game.energy.left <= 0) { setErr("No energy left today. Finish a lesson in DeenNest for more, or come back tomorrow."); return; }
    nav(`/life/work/${job}`);
  }, [game.energy.left, nav, setErr]);

  const s = st.current;
  const petSpot = { id: "pet", x: s.pet.x, y: s.pet.y, icon: PETS[game.pet.kind].emoji, label: game.pet.name, go: () => setPanel({ pet: true }) };
  const all = [...spots, petSpot];
  let near = null, best = REACH;
  for (const p of spots) { const d = Math.hypot(p.x - s.x, p.y - s.y); if (d < best) { best = d; near = p; } }

  /* today's three goals, and where each one is */
  const today = game.today || {};
  const jobSpot = spots.find((p) => ["farmer", "baker", "merchant"].includes(p.id));
  const goals = [
    { id: "talked", done: today.talked, icon: "💬", label: game.choice?.big ? "Make the Big Decision" : "Talk to the elder", spot: spots.find((p) => p.id === "choice") },
    { id: "worked", done: today.worked, icon: "🌴", label: "Work one shift", spot: jobSpot },
    { id: "fed", done: today.fed, icon: PETS[game.pet.kind].emoji, label: `Feed ${game.pet.name}`, spot: petSpot },
  ];
  const nextGoal = goals.find((g) => !g.done && g.spot);
  const goTo = (g) => { if (!g.spot) return; if (g.id === "fed") { setPanel({ pet: true }); return; } s.target = { x: g.spot.x, y: g.spot.y, then: () => g.spot.go() }; };
  const modalOpen = !!(panel || choiceOpen || after || events.length || tut || coinHelp);
  const paused = useRef(false);
  paused.current = modalOpen;

  /* the game loop */
  useEffect(() => {
    let raf = 0, last = performance.now();
    const down = (e) => { if (soundOn.current) startSound(skyNow() === "night"); s.keys[e.key.toLowerCase()] = true; if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(e.key.toLowerCase())) e.preventDefault(); };
    const up = (e) => { s.keys[e.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      s.t += dt;
      let vx = 0, vy = 0;
      if (!paused.current) {
        const k = s.keys;
        vx = (k.d || k.arrowright ? 1 : 0) - (k.a || k.arrowleft ? 1 : 0) + stick.current.x;
        vy = (k.s || k.arrowdown ? 1 : 0) - (k.w || k.arrowup ? 1 : 0) + stick.current.y;
        if (vx || vy) s.target = null;
        else if (s.target) {
          const dx = s.target.x - s.x, dy = s.target.y - s.y, m = Math.hypot(dx, dy);
          if (m < 14) { const tg = s.target; s.target = null; if (tg.then) tg.then(); }
          else { vx = dx / m; vy = dy / m; }
        }
      }
      const m = Math.hypot(vx, vy);
      if (m > 1) { vx /= m; vy /= m; }
      s.moving = m > 0.08;
      if (s.moving) {
        const nx = s.x + vx * SPEED * dt, ny = s.y + vy * SPEED * dt;
        let moved = false;
        if (!blocked(nx, s.y, rects)) { s.x = nx; moved = true; }
        if (!blocked(s.x, ny, rects)) { s.y = ny; moved = true; }
        if (!moved && s.target) s.target = null;
        s.dir = { x: vx, y: vy };
        s.phase += dt * 11 * Math.min(1, m);
        if (Math.floor(s.phase / Math.PI) !== Math.floor((s.phase - dt * 11) / Math.PI)) { s.puffs.push({ x: s.x, y: s.y, t: s.t }); if (soundOn.current) step(); }
      }
      s.puffs = s.puffs.filter((p) => s.t - p.t < 0.7);
      // the pet follows a little behind
      const p = s.pet;
      const behind = { x: s.x - (s.dir.x || 0) * 90 - 40, y: s.y - (s.dir.y || 0) * 50 + 20 };
      const pdx = behind.x - p.x, pdy = behind.y - p.y, pm = Math.hypot(pdx, pdy);
      p.moving = pm > 30;
      if (p.moving) {
        const sp = Math.min(SPEED * 1.05, pm * 2.2) * dt;
        const nx = p.x + (pdx / pm) * sp, ny = p.y + (pdy / pm) * sp;
        if (!blocked(nx, p.y, rects)) p.x = nx;
        if (!blocked(p.x, ny, rects)) p.y = ny;
        p.dir = { x: pdx / pm, y: pdy / pm };
        p.phase += dt * 9;
      }
      // the camera follows smoothly
      const cx = clamp(s.x - VW / 2, 0, WW - VW), cy = clamp(s.y - VH / 2 - 40, 0, WH - VH);
      s.cam.x += (cx - s.cam.x) * Math.min(1, dt * 4);
      s.cam.y += (cy - s.cam.y) * Math.min(1, dt * 4);
      setFrame((f) => (f + 1) % 1e6);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [rects, s]);

  // Space / Enter uses what is near.
  useEffect(() => {
    const h = (e) => { if ((e.key === " " || e.key === "Enter") && !paused.current && near) { e.preventDefault(); near.go(); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  // Tap the ground to walk there; tap something to walk to it and use it.
  const tap = (e) => {
    if (paused.current || !svgRef.current) return;
    const pt = svgRef.current.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const w = pt.matrixTransform(svgRef.current.getScreenCTM().inverse());
    let hit = null, hb = 110;
    for (const p of all) { const d = Math.hypot(p.x - w.x, p.y - 40 - w.y); if (d < hb) { hb = d; hit = p; } }
    if (hit) s.target = { x: hit.x, y: hit.y + 30, then: () => hit.go() };
    else s.target = { x: w.x, y: w.y };
  };

  // events (results of earlier choices) shown one by one
  const showable = events.filter((x) => x.kind !== "work" && x.kind !== "build" && x.kind !== "pet");
  const ev = events[0];
  useEffect(() => { if (ev && !showable.includes(ev)) setEvents((q) => q.slice(1)); });
  const pick = async (i) => {
    const d = await act("choose", { id: game.choice.id, option: i });
    if (d) { setChoiceOpen(false); setAfter(true); setEvents((q) => q.filter((x) => x.kind !== "choice")); }
  };
  useEffect(() => { if (!say) return undefined; const id = setTimeout(() => setSay(null), 3500); return () => clearTimeout(id); }, [say]);

  const full = () => {
    const el = document.documentElement;
    const p = el.requestFullscreen ? el.requestFullscreen() : null;
    Promise.resolve(p).then(() => screen.orientation?.lock?.("landscape")).catch(() => {});
  };

  /* drawing */
  const t = s.t;
  const cam = s.cam;
  const night = light.night > 0.5;
  const folkN = Math.min(10, 2 + Math.floor((game.pop || 6) / 3));
  const folk = Array.from({ length: folkN }, (_, i) => ({ ...folkAt(i, t), look: FOLK[i % FOLK.length], kid: i % 4 === 3 }));
  const plots = [];
  const lot = (k) => { const sp = spots.find((p) => p.lot === k); if (sp) plots.push(<Plot key={`lot-${k}`} x={SPOTS[k].x} y={SPOTS[k].y} w={Math.min(260, SPOTS[k].w)} label={BUILDINGS[k].label} />); return null; };
  const items = [];
  const put = (y, el) => items.push({ y, el });
  put(SPOTS.house.y, <House key="house" s={SPOTS.house} lvl={b.house || 1} night={night} />);
  for (const k of ["stable", "masjid", "stall", "oven", "school", "library", "madrasa", "inn", "mill"]) {
    const S = SPOTS[k];
    if (b[k] > 0) {
      const el = { stable: <Stable s={S} />, masjid: <Masjid s={S} night={night} t={t} />, stall: <Stall s={S} t={t} closed={game.closed} night={night} />, oven: <Oven s={S} t={t} />, school: <School s={S} night={night} />, library: <Library s={S} night={night} />, madrasa: <Madrasa s={S} night={night} />, inn: <Inn s={S} night={night} />, mill: <Mill s={S} t={t} /> }[k];
      put(S.y, <g key={k}>{el}</g>);
    } else { const l = lot(k); if (l) put(l.y, l.el); }
  }
  if (b.orchard > 0) for (let i = 0; i < b.orchard * 3; i++) put(SPOTS.orchard.y - 40 + (i % 2) * 40, <Bush key={`o${i}`} x={SPOTS.orchard.x - 130 + i * 30} y={SPOTS.orchard.y - 40 + (i % 2) * 40} s={1.3} c="#4a8a3a" />);
  else { const l = lot("orchard"); if (l) put(l.y, l.el); }
  if (!b.channel) { const l = lot("channel"); if (l) put(l.y, l.el); }
  // the palm field
  const palms = Math.min(10, b.palms || 0);
  for (let i = 0; i < palms; i++) {
    const px = FIELD.x0 + 50 + (i % 4) * 110 + (Math.floor(i / 4) % 2) * 50, py = FIELD.y0 + 80 + Math.floor(i / 4) * 140;
    put(py, <Palm key={`p${i}`} x={px} y={py} s={0.85} t={t} seed={i} me={s} />);
  }
  // oasis palms round the pond
  [[-230, -40], [240, -30], [60, -140], [-120, 120]].forEach(([dx, dy], i) => put(POND.y + dy, <Palm key={`op${i}`} x={POND.x + dx} y={POND.y + dy} s={0.95} t={t} seed={i + 30} ripe={false} me={s} />));
  // the homes of families who moved in (a row along the top)
  for (let i = 0; i < Math.min(16, 6 + (b.homes || 0)); i++) {
    const hx = 260 + i * 150 + (i % 2) * 20, hy = 300 + (i % 3) * 16;
    if (Math.abs(hx - SPOTS.masjid.x) < 230 || Math.abs(hx - SPOTS.madrasa.x) < 180) continue;
    put(hy, <Block key={`h${i}`} x={hx} y={hy} w={110} d={70} h={70} wall={["#d8b688", "#e2c49a", "#cfa878"][i % 3]}><Door x={hx} y={hy} w={26} h={40} /></Block>);
  }
  // decorations
  const r = rng(77);
  for (let i = 0; i < 26; i++) { const bx = 120 + r() * (WW - 240), by = 260 + r() * (WH - 320); if (!blocked(bx, by, rects) && !(bx > FIELD.x0 - 40 && bx < FIELD.x1 + 40 && by > FIELD.y0 && by < FIELD.y1 + 40)) put(by, <Bush key={`b${i}`} x={bx} y={by} s={0.6 + r() * 0.5} c={r() < 0.5 ? "#6a9a4a" : "#8aa85a"} />); }
  // the fair
  if (game.fair) {
    put(FAIR.y - 80, <Tent key="t1" x={FAIR.x - 120} y={FAIR.y - 80} t={t} c="#c8463c" />);
    put(FAIR.y - 60, <Tent key="t2" x={FAIR.x + 120} y={FAIR.y - 60} t={t} c="#3a6ab0" />);
  }
  // lamp posts along the main path
  [[420, 640], [860, 700], [1240, 650], [1620, 640], [2050, 690], [1300, 1040], [1500, 1250]].forEach(([lx, ly], i) => put(ly, <g key={`lp${i}`}><Shadow x={lx} y={ly} rx={16} /><rect x={lx - 4} y={ly - 120} width="8" height="120" fill="#5a3a20" /><path d={`M${lx - 16} ${ly - 120} h32 l-6 -26 h-20 Z`} fill={night ? "#ffd27a" : "#e8c060"} stroke="#5a3a20" strokeWidth="3" />{night && <circle cx={lx} cy={ly - 130} r="110" fill="url(#wd-lamp)" opacity=".8" />}</g>));
  // the board and the gate
  put(BOARD.y, <g key="board"><rect x={BOARD.x - 6} y={BOARD.y - 110} width="12" height="110" fill="#7a5232" /><rect x={BOARD.x - 80} y={BOARD.y - 150} width="160" height="70" rx="8" fill="#a8743e" stroke="#5a3a20" strokeWidth="4" /><text x={BOARD.x} y={BOARD.y - 106} textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff6dc" fontFamily="Inter, sans-serif">🏆 Towns</text></g>);
  put(GATE.y, <g key="gate">{[-60, 60].map((dx) => <rect key={dx} x={GATE.x + dx - 14} y={GATE.y - 180} width="28" height="180" fill="#c9a46e" stroke="#8a6a44" strokeWidth="3" />)}<path d={`M${GATE.x - 74} ${GATE.y - 180} Q${GATE.x} ${GATE.y - 250} ${GATE.x + 74} ${GATE.y - 180}`} stroke="#c9a46e" strokeWidth="24" fill="none" /></g>);
  // legacy wells
  (game.legacy || []).forEach((w, i) => { const wx = [880, 1720, 1300, 600, 2000][i % 5], wy = [1000, 1000, 1080, 780, 860][i % 5]; put(wy, <FamilyWell key={`w${i}`} x={wx} y={wy} name={w.name} />); });
  // people, the pet and you
  const GREET = ["As-salamu alaykum!", "Wa alaykum as-salam!", ...(game.mood?.lines || []), "Nice day for the market.", "Have you fed your pet today?", "The dates look good this year."];
  folk.forEach((f, i) => { if (Math.hypot(f.x - s.x, f.y - s.y) < 110) put(f.y + 1, <g key={`gb${i}`}><rect x={f.x - 120} y={f.y - 190} width="240" height="50" rx="16" fill="#fff8e8" stroke="#c9a24a" strokeWidth="3" /><path d={`M${f.x - 10} ${f.y - 141} l10 16 l10 -16 Z`} fill="#fff8e8" /><text x={f.x} y={f.y - 158} textAnchor="middle" fontSize="19" fontWeight="700" fill="#3a2410" fontFamily="Inter, sans-serif">{(GREET[(i + Math.floor(t / 6)) % GREET.length] || "").slice(0, 26)}</text></g>); });
  folk.forEach((f, i) => put(f.y, <Person key={`f${i}`} x={f.x} y={f.y} look={f.look} dir={f.dir} phase={f.phase} moving={f.moving} kid={f.kid} s={1.05} />));
  if (game.choice) put(SQUARE.y, <Person key="elder" x={SQUARE.x} y={SQUARE.y} look={{ robe: "#7a6a5a", robeD: "#5a4a3a", head: "#f4efe4", band: "#2a2a2a" }} dir={{ x: Math.sign(s.x - SQUARE.x) || 1, y: 0.3 }} mark s={1.1} />);
  put(s.pet.y, <PetTop key="pet" kind={game.pet.kind} x={s.pet.x} y={s.pet.y} dir={s.pet.dir} phase={s.pet.phase} moving={s.pet.moving} wear={game.pet.wear} t={t} />);
  put(s.y, <Person key="me" x={s.x} y={s.y} look={PEOPLE[game.look === "woman" ? "woman" : "man"]} dir={s.dir} phase={s.phase} moving={s.moving} s={1.15} />);
  items.sort((a, c) => a.y - c.y);

  const tr = rng(311);
  const tufts = Array.from({ length: 90 }, (_, i) => { const x = tr() * WW, y = 240 + tr() * (WH - 280), k = tr(); return k < 0.6 ? <path key={`g${i}`} d={`M${num(x)} ${num(y)} l-6 -14 M${num(x)} ${num(y)} l0 -18 M${num(x)} ${num(y)} l7 -13`} stroke={k < 0.3 ? "#9ab45a" : "#b8b060"} strokeWidth="3" strokeLinecap="round" /> : <ellipse key={`g${i}`} cx={num(x)} cy={num(y)} rx={num(5 + k * 8)} ry={num(3 + k * 4)} fill="#c9a874" />; });
  const motes = Array.from({ length: 22 }, (_, i) => { const rr = rng(i * 7 + 1); const sp = 8 + rr() * 16; return { x: (rr() * VW + t * sp) % VW, y: (rr() * VH + Math.sin(t * 0.5 + i) * 30) % VH, r: 1.5 + rr() * 2.5, o: 0.25 + rr() * 0.35 }; });
  const season = game.season;

  return (
    <div className="wd-root" onPointerDownCapture={wake} onContextMenu={(e) => e.preventDefault()}>
      <svg ref={svgRef} className="wd-svg" viewBox={`${num(cam.x)} ${num(cam.y)} ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice" onPointerDown={tap} role="application" aria-label={`The village of ${game.town}. Walk with the arrow keys or the stick.`}>
        <defs>
          <radialGradient id="wd-lamp"><stop offset="0" stopColor="#ffd27a" stopOpacity=".9" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
          <radialGradient id="wd-fire"><stop offset="0" stopColor="#ffb04a" stopOpacity=".9" /><stop offset="1" stopColor="#ff7a2a" stopOpacity="0" /></radialGradient>
          <radialGradient id="wd-vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#2a1408" stopOpacity=".55" /></radialGradient>
          <pattern id="wd-sand" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#e9cf9c" /><circle cx="20" cy="30" r="3" fill="#d8b984" /><circle cx="80" cy="70" r="2" fill="#d8b984" /><circle cx="60" cy="10" r="2.5" fill="#f2dcb0" /><path d="M10 100 q12 -6 24 0" stroke="#dcc08a" strokeWidth="3" fill="none" /></pattern>
          <pattern id="wd-soil" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#a8743e" /><path d="M0 30 h60" stroke="#946234" strokeWidth="6" /></pattern>
        </defs>
        {/* ground */}
        <rect x="-400" y="-400" width={WW + 800} height={WH + 800} fill="#d9b57c" />
        <rect x="0" y="200" width={WW} height={WH - 200} fill="url(#wd-sand)" />
        {Array.from({ length: 18 }, (_, i) => { const q = rng(i * 13 + 5); return <ellipse key={`sp${i}`} cx={num(q() * WW)} cy={num(260 + q() * (WH - 300))} rx={num(160 + q() * 260)} ry={num(70 + q() * 110)} fill={q() < 0.5 ? "#dcbc84" : "#f2deb4"} opacity=".45" />; })}
        {/* dunes at the top edge (the desert beyond) */}
        <path d={`M-400 230 C200 120 500 260 900 170 C1300 90 1700 240 2100 150 C2400 90 2700 200 ${WW + 400} 140 L${WW + 400} -400 L-400 -400 Z`} fill="#e2b474" />
        <path d={`M-400 140 C300 60 700 150 1200 80 C1700 20 2200 120 ${WW + 400} 40 L${WW + 400} -400 L-400 -400 Z`} fill="#d9a05e" />
        
        <path d={`M${GATE.x} ${GATE.y} C600 720 900 700 ${SQUARE.x} ${SQUARE.y} S1500 680 1880 700 S2300 760 ${FAIR.x} ${FAIR.y}`} stroke="#dcc08a" strokeWidth="108" fill="none" strokeLinecap="round" />
        <path d={`M${SQUARE.x} ${SQUARE.y} C1100 1000 1500 1100 1880 1260 M1330 960 V1500`} stroke="#dcc08a" strokeWidth="88" fill="none" strokeLinecap="round" />
        <path d={`M${SPOTS.house.x} ${SPOTS.house.y} V700`} stroke="#dcc08a" strokeWidth="78" fill="none" />
        {/* paths: a darker edge under each */}
        <path d={`M${GATE.x} ${GATE.y} C600 720 900 700 ${SQUARE.x} ${SQUARE.y} S1500 680 1880 700 S2300 760 ${FAIR.x} ${FAIR.y}`} stroke="#f3e2bc" strokeWidth="90" fill="none" strokeLinecap="round" />
        <path d={`M${SQUARE.x} ${SQUARE.y} C1100 1000 1500 1100 1880 1260 M1330 960 V1500`} stroke="#f3e2bc" strokeWidth="70" fill="none" strokeLinecap="round" />
        <path d={`M${SPOTS.house.x} ${SPOTS.house.y} V700`} stroke="#f3e2bc" strokeWidth="60" fill="none" />
        {/* grass round the oasis */}
        <ellipse cx={POND.x} cy={POND.y} rx={POND.rx + 150} ry={POND.ry + 90} fill="#8ab860" opacity=".75" />
        <ellipse cx={POND.x} cy={POND.y} rx={POND.rx + 60} ry={POND.ry + 40} fill="#78a850" />
        {/* the pond */}
        {Array.from({ length: 34 }, (_, i) => { const a = (i / 34) * Math.PI * 2; return <ellipse key={`st${i}`} cx={num(POND.x + Math.cos(a) * (POND.rx + 6))} cy={num(POND.y + Math.sin(a) * (POND.ry + 6))} rx={14 + (i % 3) * 4} ry={9 + (i % 2) * 3} fill={i % 2 ? "#c8b89a" : "#b8a888"} stroke="#8a7a5a" strokeWidth="2" />; })}
        <ellipse cx={POND.x} cy={POND.y} rx={POND.rx} ry={POND.ry} fill="#2f7aa0" />
        <ellipse cx={POND.x - 30} cy={POND.y - 20} rx={POND.rx - 50} ry={POND.ry - 40} fill="#5aa8cc" />
        {Array.from({ length: 6 }, (_, i) => { const k = (t * 0.25 + i / 6) % 1; return <ellipse key={i} cx={POND.x + Math.cos(i * 2.1) * 120} cy={POND.y + Math.sin(i * 1.7) * 50} rx={num(10 + k * 50)} ry={num(4 + k * 18)} fill="none" stroke="#d8f0fa" strokeWidth="3" opacity={num(0.6 * (1 - k))} />; })}
        {/* the field */}
        <rect x={FIELD.x0} y={FIELD.y0} width={FIELD.x1 - FIELD.x0} height={FIELD.y1 - FIELD.y0} rx="30" fill="url(#wd-soil)" />
        <rect x={FIELD.x0} y={FIELD.y0} width={FIELD.x1 - FIELD.x0} height={FIELD.y1 - FIELD.y0} rx="30" fill="none" stroke="#8a5a2a" strokeWidth="8" strokeDasharray="4 18" />
        {/* the water channel, once built */}
        {b.channel > 0 && <path d={`M${POND.x - POND.rx + 20} ${POND.y + 40} C1000 1000 800 980 ${FIELD.x1} ${FIELD.y0 + 160}`} stroke="#3a8ab0" strokeWidth="28" fill="none" strokeLinecap="round" />}
        {b.channel > 0 && <path d={`M${POND.x - POND.rx + 20} ${POND.y + 40} C1000 1000 800 980 ${FIELD.x1} ${FIELD.y0 + 160}`} stroke="#bfe6f4" strokeWidth="5" fill="none" strokeDasharray="20 30" strokeDashoffset={num(-t * 60)} />}
        {/* grass tufts and pebbles */}
        {tufts}
        {/* empty plots you can build on */}
        {plots}
        {/* footsteps */}
        {s.puffs.map((p, i) => { const k = (t - p.t) / 0.7; return <circle key={i} cx={num(p.x - 10 + i * 3)} cy={num(p.y)} r={num(6 + k * 16)} fill="#f2dcb0" opacity={num(0.6 * (1 - k))} />; })}
        {/* everything that stands, back to front */}
        {items.map((it) => it.el)}
        {/* you, faintly, when something stands in front of you */}
        <g opacity=".28" pointerEvents="none"><Person x={s.x} y={s.y} look={PEOPLE[game.look === "woman" ? "woman" : "man"]} dir={s.dir} phase={s.phase} moving={s.moving} s={1.15} /></g>
        {/* what you can use, glowing */}
        {near && <g transform={`translate(${num(near.x)} ${num(near.y - 150 + Math.sin(t * 4) * 6)})`}><circle r="34" fill="#fff6dc" stroke="#c9a24a" strokeWidth="4" /><text y="12" textAnchor="middle" fontSize="34">{near.icon}</text></g>}
        {/* an arrow at your feet pointing to the next goal */}
        {nextGoal && nextGoal.id !== "fed" && Math.hypot(nextGoal.spot.x - s.x, nextGoal.spot.y - s.y) > 260 && (() => { const a = Math.atan2(nextGoal.spot.y - s.y, nextGoal.spot.x - s.x); const r = 95 + Math.sin(t * 5) * 8; return <g transform={`translate(${num(s.x + Math.cos(a) * r)} ${num(s.y - 30 + Math.sin(a) * r * 0.7)}) rotate(${num(a * 180 / Math.PI)})`} pointerEvents="none"><path d="M-18 -16 L20 0 L-18 16 L-8 0 Z" fill="#ffd25a" stroke="#7a4a10" strokeWidth="4" strokeLinejoin="round" /></g>; })()}
        {/* Ramadan and Eid lanterns over the main path */}
        {(season === "ramadan" || season === "eid") && Array.from({ length: 14 }, (_, i) => { const lx = 500 + i * 140, ly = 600 + Math.sin(i) * 30; return <g key={`l${i}`}><path d={`M${lx} ${ly - 60} v40`} stroke="#5a3a1a" strokeWidth="2" /><rect x={lx - 12} y={ly - 22} width="24" height="34" rx="6" fill={season === "eid" ? ["#c84a3a", "#e8c060", "#3a8a5a"][i % 3] : "#e8a040"} /><circle cx={lx} cy={ly} r="40" fill="url(#wd-lamp)" opacity={night ? 0.8 : 0.3} /></g>; })}
        {/* birds flying over (their shadows) */}
        {!night && [0, 1, 2].map((i) => { const k = ((t * 0.04 + i * 0.33) % 1); const bx = cam.x - 100 + k * (VW + 200), by = cam.y + 200 + i * 220 + Math.sin(t + i) * 30; const f = Math.sin(t * 8 + i) * 8; return <path key={`bd${i}`} d={`M${num(bx - 26)} ${num(by + f)} Q${num(bx - 12)} ${num(by - 6)} ${num(bx)} ${num(by)} Q${num(bx + 12)} ${num(by - 6)} ${num(bx + 26)} ${num(by + f)}`} stroke="#3a2410" strokeWidth="5" fill="none" opacity=".18" strokeLinecap="round" />; })}
        {/* light of the hour */}
        <rect x={cam.x} y={cam.y} width={VW} height={VH} fill={light.tint} opacity={light.o} pointerEvents="none" style={{ mixBlendMode: night ? "normal" : "soft-light" }} />
        {night && <g pointerEvents="none" style={{ mixBlendMode: "screen" }}>
          {[[420, 640], [860, 700], [1240, 650], [1620, 640], [2050, 690], [1300, 1040], [1500, 1250]].map(([lx, ly], i) => <circle key={`ng${i}`} cx={lx} cy={ly - 120} r="150" fill="url(#wd-lamp)" opacity=".55" />)}
          {[SPOTS.house, ...["masjid", "school", "library", "inn", "madrasa", "stall"].filter((k) => b[k] > 0).map((k) => SPOTS[k])].map((S, i) => <circle key={`nw${i}`} cx={S.x} cy={S.y - 60} r={S.w * 0.55} fill="url(#wd-lamp)" opacity=".5" />)}
          <circle cx={s.x} cy={s.y - 60} r="200" fill="url(#wd-lamp)" opacity=".35" />
        </g>}
        {motes.map((m, i) => <circle key={`m${i}`} cx={num(cam.x + m.x)} cy={num(cam.y + m.y)} r={m.r} fill={night ? "#fff6c0" : "#fff8e0"} opacity={m.o} pointerEvents="none" />)}
        <rect x={cam.x} y={cam.y} width={VW} height={VH} fill="url(#wd-vig)" pointerEvents="none" />
      </svg>

      {/* top bar */}
      <div className="wd-top">
        <button type="button" className="wd-chip" onClick={() => nav("/home")} aria-label="Leave the game">✕</button>
        <div className="wd-name"><b>{game.town}</b><small>Day {game.g}{game.gen > 1 ? ` · Generation ${game.gen}` : ""}</small></div>
        <button type="button" className="wd-chip gold" onClick={() => setCoinHelp(true)} aria-label={`${game.coins} coins. How do I earn more?`}>🪙 {game.coins} <small className="wd-q">?</small></button>
        {gain && <span className="wd-gain" aria-live="polite">+{gain} 🪙</span>}
        <span className="wd-chip" aria-label={`${game.energy.left} energy left`}>⚡ {game.energy.left}</span>
        {season && <span className="wd-chip">{SEASONS[season].emoji} {SEASONS[season].label}</span>}
        <button type="button" className="wd-chip" onClick={() => setPanel({ pet: true })} aria-label={`Your pet ${game.pet.name}`}>{PETS[game.pet.kind].emoji} {game.pet.name}</button>
        <span className="wd-grow" />
        <button type="button" className="wd-chip" onClick={() => nav("/life/journal")}>📔 Journal</button>
        <button type="button" className="wd-chip" onClick={() => { const v = !sound; setSound(v); localStorage.setItem("deenhub_life_sound", v ? "on" : "off"); if (v) startSound(skyNow() === "night"); else stopSound(); }} aria-label={sound ? "Sound off" : "Sound on"}>{sound ? "🔊" : "🔈"}</button>
        <button type="button" className="wd-chip" onClick={full} aria-label="Full screen">⛶</button>
      </div>
      {say && <div className="wd-say">{say}</div>}
      {err && !panel && <div className="wd-say err" onClick={() => setErr("")}>{err}</div>}

      {/* controls */}
      <Stick vec={stick} />
      <button type="button" className={"wd-act" + (near ? " on" : "")} disabled={!near} onClick={() => near?.go()}>
        <span>{near ? near.icon : "✋"}</span>
        <small>{near ? near.label : "Walk up to something"}</small>
      </button>
      {false && <div className="wd-hint">💬 Someone is waiting for you at the village square</div>}

      {!goalsOpen ? <button type="button" className="wd-chip wd-goals-chip" onClick={() => setGoalsOpen(true)}>🎯 {goals.filter((g) => g.done).length}/3{goals.every((g) => g.done) && !today.claimed ? " 🎁" : ""}</button> :
      <div className="wd-goals" aria-label="Today's goals">
        <b onClick={() => setGoalsOpen(false)} style={{ cursor: "pointer" }}>🎯 Today ▾</b>
        {goals.map((g) => <button type="button" key={g.id} className={"wd-goal" + (g.done ? " done" : "")} disabled={g.done || !g.spot} onClick={() => goTo(g)}><span>{g.done ? "✅" : g.icon}</span>{g.label}</button>)}
        {today.claimed ? <span className="wd-goal done"><span>🔥</span>{today.streak} day{today.streak === 1 ? "" : "s"} in a row</span>
          : goals.every((g) => g.done) ? <button type="button" className="wd-claim" disabled={busy} onClick={() => act("daily", {})}>🎁 Collect +{today.reward} 🪙</button>
          : <small className="wd-goal-note">All 3 = +{today.reward || 5} 🪙{today.streak ? ` · 🔥 ${today.streak}` : ""}</small>}
      </div>}

      {tut && !events.length && (
        <div className="wd-tut" onClick={() => { setTut(false); localStorage.setItem("deenhub_life_tut", "1"); }}>
          <div>
            <h2>Welcome to {game.town}!</h2>
            <p>🕹️ Move with the stick on the left (or the arrow keys), or tap where you want to go.</p>
            <p>✨ Walk up to the palms, the oven, the stall, people and your pet. Press the big button to use them.</p>
            <p>💬 Someone with a <b>!</b> over their head has a choice for you today.</p>
            <p className="wd-works">📱 💻 Works on phone, iPad and laptop. On a laptop use the arrow keys or WASD, and Space to use things.</p>
            <button type="button" className="btn btn-primary">Let's go</button>
          </div>
        </div>
      )}
      {coinHelp && (
        <Modal onClose={() => setCoinHelp(false)}>
          <h2>🪙 How to earn coins</h2>
          <div className="wd-house wd-earn">
            {goals[1].spot ? <button type="button" className="wd-row" onClick={() => { setCoinHelp(false); goTo(goals[1]); }}><span>🌴</span><span><b>Work a shift</b> (best way): walk to the palms{game.jobs.includes("baker") ? ", the oven" : ""}{game.jobs.includes("merchant") ? " or the stall" : ""} and press the big button. The better you play, the more you earn: about 12 to 45 coins. Tap here to walk there.</span></button> : null}
            <div className="wd-row"><span>🏗️</span><span><b>Build to earn more each shift.</b> Every palm adds +1 to the farm, an orchard +2, an oven +4, a mill +3, a stall or inn more for selling.</span></div>
            <div className="wd-row"><span>🎯</span><span><b>Finish today's 3 goals</b> (top left) for +{today.reward || 5} coins. Do it every day for a streak: up to +10.</span></div>
            <div className="wd-row"><span>🏁</span><span><b>The fair</b> comes every 7th day. Race {game.pet.name}: a happy, well-fed pet runs faster.</span></div>
            <div className="wd-row"><span>🤝</span><span><b>Your good name.</b> People pay and help more when they trust you. Some choices pay more today, but think about later.</span></div>
          </div>
          <details className="lf-energy-help"><summary>⚡ Out of energy?</summary><p>You get 3 actions a day. Each real lesson you finish in DeenNest today adds 1 more, up to 3 extra: pass an Academy lesson, read a Quran page properly, or watch a Sins video and answer its questions.</p></details>
        </Modal>
      )}
      <div className="wd-rotate"><div className="wd-phone" /><p>Turn your phone sideways to play</p></div>

      {ev && showable.includes(ev) && !choiceOpen && <EventCard ev={ev} left={showable.length - 1} onNext={() => setEvents((q) => q.slice(1))} />}
      {choiceOpen && game.choice && <ChoiceModal choice={game.choice} busy={busy} onPick={pick} onClose={() => setChoiceOpen(false)} />}
      {after && !ev && (
        <Modal onClose={() => setAfter(false)}>
          <div className="lf-event">
            <p className="lf-event-icon" aria-hidden="true">✍️</p>
            <h2>Your choice is made</h2>
            <p className="lf-event-text">Life goes on. What comes of it, you'll see.</p>
            <button type="button" className="btn btn-primary" onClick={() => setAfter(false)}>OK</button>
          </div>
        </Modal>
      )}
      {panel?.build !== undefined && <BuildPanel game={game} act={async (...a) => { const d = await act(...a); if (d) setPanel(null); }} busy={busy} focus={panel.build} onClose={() => { setPanel(null); setErr(""); }} />}
      {panel?.house && (
        <Modal onClose={() => setPanel(null)}>
          <h2>🏠 Your house</h2>
          <p className="small muted">Chapter {game.chapter}: {game.choicesMade} of {game.choicesTotal} choices made · +30 XP when the chapter ends</p>
          {game.lifeDone && <LegacyCard game={game} act={act} busy={busy} err={err} />}
          <div className="wd-house">
            <button type="button" className="wd-row" onClick={() => setPanel({ build: "house" })}><span>🔨</span>Make your house bigger</button>
            <button type="button" className="wd-row" onClick={() => nav("/life/journal")}><span>📔</span>Your journal and this week's reflection</button>
            <button type="button" className="wd-row" onClick={() => nav("/life/board")}><span>🏆</span>This week's towns</button>
            <button type="button" className="wd-row" onClick={() => nav("/life/friends")}><span>🧭</span>Visit friends' towns</button>
          </div>
          <details className="lf-energy-help"><summary>⚡ How do I get more energy?</summary><p>You get 3 actions a day. Each real lesson you finish in DeenNest today adds 1 more, up to 3 extra: pass an Academy lesson, read a Quran page properly, or watch a Sins video and answer its questions. Salah and dhikr never give energy.</p></details>
        </Modal>
      )}
      {panel?.pet && <PetPanel game={game} act={act} busy={busy} onClose={() => { setPanel(null); setErr(""); }} />}
      {panel && err && <div className="lf-toast">{err}</div>}
      <span className="sr-only">{JOBS.farmer.label}</span>
    </div>
  );
}
