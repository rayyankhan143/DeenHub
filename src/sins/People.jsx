// The people of the Sins videos: a family today, with child and adult
// proportions and modern clothes. Faces stay plain (skin and a soft light
// only, no eyes or mouth: the app's no-faces rule).
//
// Every person is worked out fresh for each frame from the time t:
//   - the body travels with a smooth start and stop (motion.js travel)
//   - each foot is planted on the floor while the body passes over it, and
//     the knee is found by inverse kinematics, so feet never slide
//   - poses blend into each other (stand, sit, kneel, cover, give, ...)
//   - turning round squeezes the body through side-on, like a real turn
// The hand positions are returned too, so props can be held.
import { clamp, ease, easeIn, ik, steps, lerp, num, plan, rad, span, timeline, travel, wobble } from "../anim/motion.js";

const SKIN = ["#c68b62", "#b07850", "#d9a27a", "#8d5a3b"];

// h = height in px. garment: shirt (to the hip), tunic / kurta (to the knee),
// dress (to the ankle).
export const LOOKS = {
  boy: { h: 340, kid: true, skin: SKIN[0], hair: "#2a1a10", top: "#3f7fc4", bottom: "#2e3a52", shoe: "#f4f4f4", sole: "#c9c9c9", garment: "shirt", stripe: "#f4f4f4" },
  boy2: { h: 330, kid: true, skin: SKIN[1], hair: "#1a120c", top: "#e0843a", bottom: "#4a4f5a", shoe: "#3a6ac4", sole: "#e8e8e8", garment: "shirt" },
  girl: { h: 334, kid: true, girl: true, skin: SKIN[2], top: "#c8557a", bottom: "#f2d6df", scarf: "#f3b2c6", shoe: "#7a3a4a", sole: "#5a2a3a", garment: "tunic" },
  boy3: { h: 336, kid: true, skin: SKIN[2], hair: "#3a2414", top: "#4f9a5a", bottom: "#3a3f4a", shoe: "#e8e8e8", sole: "#bbb", garment: "shirt" },
  little: { h: 236, kid: true, skin: SKIN[0], hair: "#2a1a10", top: "#f0c040", bottom: "#4a6a9a", shoe: "#e84a4a", sole: "#fff", garment: "shirt" },
  girl3: { h: 330, kid: true, girl: true, skin: SKIN[3], top: "#e0a03a", bottom: "#f4ead2", scarf: "#3f8a8a", shoe: "#3a2a2a", sole: "#1a1010", garment: "tunic" },
  girl2: { h: 326, kid: true, girl: true, skin: SKIN[1], top: "#5f9a50", bottom: "#efe3c0", scarf: "#ead28a", shoe: "#4a3a2a", sole: "#2a1e14", garment: "tunic" },
  mum: { h: 470, girl: true, skin: SKIN[2], top: "#35577a", bottom: "#2a4462", scarf: "#22384f", shoe: "#2a2a2a", sole: "#111", garment: "dress" },
  teacher: { h: 466, girl: true, skin: SKIN[0], top: "#7a5a8a", bottom: "#4a3458", scarf: "#e4d8ea", shoe: "#2a2a2a", sole: "#111", garment: "dress", jacket: "#4f3a5e" },
  dad: { h: 500, skin: SKIN[0], hair: "#1e140c", top: "#ebe4d6", bottom: "#ebe4d6", shoe: "#3a2414", sole: "#1a1008", garment: "kurta", vest: "#3f5a46" },
  grandpa: { h: 480, skin: SKIN[2], hair: "#e2ded6", cap: "#ffffff", top: "#f2ede2", bottom: "#f2ede2", shoe: "#4a3220", sole: "#1a1008", garment: "kurta", vest: "#7a6248", cane: true },
  shopkeeper: { h: 492, skin: SKIN[3], hair: "#14100c", cap: "#f2efe6", top: "#9fb6c4", bottom: "#3a3f48", shoe: "#2a1a10", sole: "#111", garment: "kurta", apron: "#f2efe6" },
};

// People of long ago, for the Surprise videos: ankle-length robes, a cloak,
// a head-cloth (men) or khimar (women), sandals. Where the face would be
// there is only a soft, warm light (light: true). Prophets and companions are
// never drawn as people at all (only as light, in the videos themselves).
const OLD = (top, cloak, cloth, o = {}) => ({ h: 480, skin: SKIN[o.sk ?? 1], top, bottom: top, cloak, cloth, shoe: "#6a4426", sole: "#3a2414", garment: "dress", light: true, ...o });
Object.assign(LOOKS, {
  walker: OLD("#cdb896", "#7a5634", "#efe3c8"),
  t1: OLD("#c9b48e", "#5d4128", "#eee2c6"),
  t2: OLD("#a9b9c4", "#33424e", "#e8edf0", { sk: 2 }),
  t3: OLD("#c7a88a", "#6a3a2a", "#f3e9da", { sk: 3 }),
  man: OLD("#d9cdb6", "#2f4a3e", "#f2ecdf"),
  worker: OLD("#8a7a5a", null, "#d8cfbc", { sk: 3 }),
  folk: OLD("#7a6a5a", "#4a3e32", "#b8ad9a"),
  folk2: OLD("#8a6e58", null, "#cbbfa8", { sk: 2 }),
  sailor: OLD("#8a7a5a", null, "#cfc4ae", { sk: 3 }),
  oldman: OLD("#b6a68a", "#5a4a3a", "#e8e0cf", { sk: 2, h: 468 }),
  woman: OLD("#6a5a4a", null, null, { girl: true, scarf: "#4a3a2e", h: 452 }),
  woman2: OLD("#6e5a6a", null, null, { girl: true, scarf: "#3e3040", sk: 2, h: 448 }),
  // more people of long ago, for the Gift videos and the newer Surprise videos
  scholar: OLD("#2f3e5a", "#1d2638", "#f4efe2", { sk: 2 }),
  sultan: OLD("#7a2a3a", "#c9a24a", "#fbf3dc"),
  guard: OLD("#5a4a3a", "#2a2018", "#8a7a64", { sk: 3, h: 492 }),
  merchant: OLD("#4f6a3a", "#c98a3a", "#f2e6c8", { sk: 0 }),
  traveller: OLD("#a8885a", "#4a5a6a", "#e8dcc0"),
  admiral: OLD("#2a4a6a", "#8a2a2a", "#f0ead8", { sk: 0 }),
  crew: OLD("#4a5a6a", null, "#c8c0b0", { sk: 0 }),
  doctor: OLD("#e8e2d2", "#3a5a4a", "#ffffff", { sk: 1 }),
  lady: OLD("#3f5a6a", null, null, { girl: true, scarf: "#e8dcc4", sk: 2, h: 452 }),
  lady2: OLD("#7a4a3a", null, null, { girl: true, scarf: "#2a3a4a", sk: 1, h: 448 }),
  oldkid: OLD("#c8b890", null, "#efe6d0", { kid: true, h: 330, garment: "tunic" }),
  oldkid2: OLD("#8aa0b0", null, "#e4e8ea", { kid: true, h: 320, sk: 2, garment: "tunic" }),
  oldgirl: OLD("#9a5a6a", null, null, { kid: true, girl: true, scarf: "#e8c8a8", h: 318, garment: "tunic" }),
});

// Arms: [shoulder, elbow] in degrees for the back arm (b) and the front
// arm (f). 0 hangs straight down, -90 points forward, -180 straight up.
const ARMS = {
  stand: { b: [7, -10], f: [-5, -12], free: 1 },
  talk: { b: [7, -10], f: [-26, -64] },
  sad: { b: [2, -2], f: [0, -4], tilt: 22, lean: 4, free: 0.4 },
  cover: { b: [-62, -108], f: [-66, -104], tilt: 26, lean: 9 },
  dua: { b: [-22, -116], f: [-26, -110], tilt: 10 },
  pray: { b: [-10, -108], f: [-16, -100], tilt: 14 },
  reach: { b: [8, -8], f: [-80, -6], lean: 7 },
  reachup: { b: [6, -8], f: [-158, -4], lean: -5 },
  give: { b: [7, -8], f: [-52, -36] },
  hold: { b: [7, -8], f: [-14, -80] },
  holdtwo: { b: [-14, -80], f: [-18, -76] },
  carry: { b: [5, -4], f: [3, -4], lean: -3 },
  raise: { b: [-160, -12], f: [-168, -8] },
  point: { b: [7, -10], f: [-92, -2] },
  pocket: { b: [7, -10], f: [8, -28] },
  hug: { b: [-72, -48], f: [-76, -42], lean: 6 },
  dribble: { b: [7, -10], f: [-36, -28], osc: "dribble" },
  pump: { b: [-36, -64], f: [-40, -60], lean: 22, osc: "pump" },
  write: { b: [-30, -70], f: [-42, -56], tilt: 26, lean: 8, osc: "write" },
  tablet: { b: [-22, -96], f: [-26, -92], tilt: 30 },
  lap: { b: [-16, -56], f: [-22, -50] },
  sadlap: { b: [-14, -54], f: [-20, -48], tilt: 26, lean: 9 },
  chest: { b: [6, -10], f: [-10, -128], tilt: 16 },
  down: { b: [-30, -10], f: [-44, -6] },
  wave: { b: [7, -10], f: [-150, 30], osc: "wave" },
  shrug: { b: [12, -80], f: [8, -84], tilt: -6 },
  run: { b: [10, -85], f: [-10, -85], free: 2.2 },
  whisper: { b: [7, -10], f: [-40, -118], lean: 14, tilt: 10 },
  giggle: { b: [-40, -110], f: [-46, -106], tilt: -4, osc: "giggle" },
  ruku: { b: [-72, 2], f: [-76, 2], lean: 78 },
  cheer: { b: [-150, -20], f: [-160, -14], osc: "cheer" },
  kick: { b: [-30, -20], f: [20, -10], lean: -6 },
  stretch: { b: [-70, -10], f: [-84, -6], lean: 12 },
};

// Poses: how the legs are placed, plus the arms that go with it.
const POSES = {
  stand: { legs: "stand", arms: "stand" },
  sit: { legs: "chair", arms: "lap" },
  floor: { legs: "floor", arms: "lap" },
  kneel: { legs: "kneel", arms: "stand", lean: 4 },
  crouch: { legs: "crouch", arms: "down", lean: 26 },
  kick: { legs: "kick", arms: "kick" },
};
const poseOf = (name) => POSES[name] || { legs: "stand", arms: name };
const armsOf = (name) => ARMS[name] || ARMS.stand;

// Body measurements as parts of the height.
function frame(L, H) {
  const kid = !!L.kid;
  const r = H * (kid ? 0.118 : 0.088);
  const hipH = H * (kid ? 0.47 : 0.5);
  const ankle = H * 0.034;
  const Lg = ((hipH - ankle) / 2) * 1.012;
  const shUp = H - hipH - r * 1.96 - H * 0.032;
  return {
    kid, r, hipH, ankle, L1: Lg, L2: Lg, Lsum: 2 * Lg, shUp,
    up: H * (kid ? 0.165 : 0.172), fore: H * (kid ? 0.16 : 0.17),
    aw: H * (kid ? 0.064 : 0.054), lw: H * (kid ? 0.084 : 0.07),
    sw: H * (kid ? 0.1 : 0.088), hw: H * (kid ? 0.084 : 0.076),
    step: H * (kid ? 0.28 : 0.27), vmax: H * (kid ? 0.66 : 0.6),
  };
}

// Leg targets for each way of standing or sitting, relative to the floor
// under the body (feet = ankle points).
function legModes(mode, F, H, g) {
  const { ankle, hipH, Lsum, L2 } = F;
  switch (mode) {
    case "chair": { const seat = (L2 + ankle) * 0.97; return { hip: [-0.03 * H, -(seat + 0.03 * H)], a: [0.17 * H, -ankle, 0], b: [0.22 * H, -ankle, 0], seat }; }
    case "floor": return { hip: [0, -0.125 * H], a: [-0.06 * H, -ankle * 0.9, 70], b: [-0.02 * H, -ankle * 0.9, 70] };
    case "kneel": return { hip: [0, -(F.L1 + ankle * 1.3)], a: [-L2 * 0.96, -ankle * 1.05, 64], b: [0.25 * H, -ankle, 0] };
    case "kick": return { hip: [-0.02 * H, -hipH * 0.98], a: [-0.03 * H, -ankle, 0], b: [0.3 * H, -0.16 * H, -30] };
    case "crouch": return { hip: [-0.07 * H, -0.27 * H], a: [-0.03 * H, -ankle, 0], b: [0.05 * H, -ankle, 0] };
    default: {
      const ra = g.a.rel, rb = g.b.rel;
      const reach = Math.max(g.a.up < 1 ? Math.abs(ra) : 0, g.b.up < 1 ? Math.abs(rb) : 0);
      const hh = Math.min(hipH, ankle + Math.sqrt(Math.max(0, (Lsum * 0.996) ** 2 - reach * reach)));
      return { hip: [0, -hh], a: [ra, -ankle - g.a.up, g.a.pitch], b: [rb, -ankle - g.b.up, g.b.pitch] };
    }
  }
}

const mixPt = (p, q, k) => p.map((v, i) => lerp(v, q[i] ?? v, k));
const rot = ([x, y], deg, [cx, cy] = [0, 0]) => {
  const c = Math.cos(rad(deg)), s = Math.sin(rad(deg));
  const dx = x - cx, dy = y - cy;
  return [cx + dx * c - dy * s, cy + dx * s + dy * c];
};
const dirOf = (deg) => [-Math.sin(rad(deg)), Math.cos(rad(deg))];
const add = (p, d, len) => [p[0] + d[0] * len, p[1] + d[1] * len];

// Work out one person at time t. c = the cast entry from lessons.js:
//   k who, x start, go [[t, x, faceAfter?], ...] (or to + at), run,
//   pose / arms, do [[t, pose, arms?], ...], flip (start facing left),
//   turn [[t, 1 | -1], ...], fall (time), s (size), talk [[t0, t1], ...]
export function solve(c, t, ctx = {}) {
  const L = LOOKS[c.k] || LOOKS.boy;
  const H = L.h * (c.s || 1);
  const F = frame(L, H);
  const go = c.go || (c.to != null ? [[c.at ?? 0.3, c.to, c.face]] : []);
  const run = !!c.run;
  const ride = !!c.ride;
  const vmax = c.speed ? F.vmax * c.speed : ride ? H * 1.05 : run ? H * 1.55 : F.vmax;
  const mv = travel(c.x, go, t, vmax, run || ride ? 0.6 : 0.42);
  const w = ride ? 0 : clamp(Math.abs(mv.v) / (vmax * 0.45));
  const sf = c.speed && !run ? Math.sqrt(c.speed) : 1;
  const step = run ? H * 0.34 : F.step * sf;

  // Which way they face, with a short turn.
  const base = c.flip ? -1 : 1;
  const ev = [[0, base]];
  for (const s of plan(c.x, go, vmax, run || ride ? 0.6 : 0.42)) {
    ev.push([s.start - 0.12, s.dir]);
    if (s.after != null) ev.push([s.end, s.after]);
  }
  for (const tt of c.turn || []) ev.push(tt);
  ev.sort((p, q) => p[0] - q[0]);
  const fc = timeline(ev, t, 0.3);
  let face = lerp(fc.prev, fc.cur, fc.k);
  if (Math.abs(face) < 0.14) face = (face < 0 ? -1 : 1) * 0.14;

  // Feet placed step by step (world x), then turned into leg targets.
  const ta = run || ride ? 0.6 : 0.42;
  const faceAt = (tt) => { const q = timeline(ev, tt, 0.3); return q.k < 0.5 ? q.prev : q.cur; };
  const bodyAt = (tt) => { const m = travel(c.x, go, tt, vmax, ta); return { x: m.x, v: Math.abs(m.v), dir: m.v > 5 || m.v < -5 ? m.dir : faceAt(tt) }; };
  const ft = ride || c.fall != null && t > c.fall ? [{ x: mv.x, up: 0, pitch: 0 }, { x: mv.x, up: 0, pitch: 0 }] : steps(bodyAt, t, { H, step, swing: run ? 0.15 : (F.kid ? 0.25 : 0.27) / (sf * sf), lift: run ? H * 0.12 : H * 0.05, kid: F.kid });
  const sgn = face < 0 ? -1 : 1;
  const g = { a: { rel: (ft[0].x - mv.x) * sgn, up: ft[0].up, pitch: ft[0].pitch }, b: { rel: (ft[1].x - mv.x) * sgn, up: ft[1].up, pitch: ft[1].pitch }, phase: 0 };
  const spread = (g.b.rel - g.a.rel) / step;

  // Pose blend.
  const list = [[0, c.pose || "stand", c.arms], ...(c.do || [])];
  const tl = timeline(list.map(([tt, p, a]) => [tt, [p, a]]), t, 0.6);
  const P0 = poseOf(tl.prev[0]), P1 = poseOf(tl.cur[0]);
  const A0 = armsOf(tl.prev[1] || P0.arms), A1 = armsOf(tl.cur[1] || P1.arms);
  const k = tl.k;
  const runA = run && w > 0.05 ? ARMS.run : null;
  const lm0 = legModes(P0.legs, F, H, g), lm1 = legModes(P1.legs, F, H, g);
  const walkLegs = legModes("stand", F, H, g);
  const useWalk = P1.legs === "stand" && (P0.legs === "stand" || k >= 1);
  const lm = useWalk ? walkLegs : { hip: mixPt(lm0.hip, lm1.hip, k), a: mixPt(lm0.a, lm1.a, k), b: mixPt(lm0.b, lm1.b, k) };

  const speaking = (c.talk || []).some(([a, b]) => t >= a && t <= b) || ctx.speaking;
  let lean = lerp(P0.lean ?? A0.lean ?? 0, P1.lean ?? A1.lean ?? 0, k) + (run ? 9 * w : 2 * w);
  let tilt = lerp(A0.tilt ?? 0, A1.tilt ?? 0, k) + (speaking ? Math.sin(t * 5.1) * 2.5 : 0);
  let ab = mixPt(A0.b, A1.b, k), af = mixPt(A0.f, A1.f, k);
  if (runA) { ab = mixPt(ab, runA.b, w); af = mixPt(af, runA.f, w); }
  const free = lerp(A0.free ?? 0.2, A1.free ?? 0.2, k);
  const sw = clamp(spread, -1.2, 1.2) * 24 * (run ? 1.8 : free > 0 ? Math.min(1, free) : 0.15);
  ab = [ab[0] - sw, ab[1] - Math.abs(sw) * 0.3];
  af = [af[0] + sw, af[1] - Math.abs(sw) * 0.3];
  // idle life: breathing and a little weight shift
  const seed = (c.x % 97) + (c.k.length * 13);
  const breath = Math.sin(t * 1.7 + seed) * H * 0.003;
  af = [af[0] + wobble(t, seed, 0.18) * 2.5, af[1]];
  if (speaking && tl.cur[1] !== "cover") { af = [af[0] + Math.sin(t * 2.2) * 9, af[1] - 14 + Math.sin(t * 3.4 + 1) * 14]; }
  const osc = (A1.osc && k > 0.5) ? A1.osc : null;
  if (osc === "dribble") { const u = (t * 1.6) % 1; af = [af[0], af[1] + Math.sin(u * Math.PI * 2) * 16]; ab = ab; }
  if (osc === "pump") { const u = Math.sin(t * 6); ab = [ab[0] + u * 22, ab[1] - u * 18]; af = [af[0] + u * 22, af[1] - u * 18]; lean += u * 5; }
  if (osc === "write") { af = [af[0] + Math.sin(t * 9) * 3, af[1] + Math.sin(t * 13) * 4]; }
  if (osc === "giggle") { const u = Math.sin(t * 14); ab = [ab[0] + u * 3, ab[1]]; af = [af[0] + u * 3, af[1]]; tilt += u * 3; }
  if (osc === "cheer") { const u = Math.sin(t * 8); ab = [ab[0] + u * 12, ab[1]]; af = [af[0] - u * 12, af[1]]; }
  if (osc === "wave") { af = [af[0], af[1] + Math.sin(t * 7) * 22]; }

  // Hip and lean.
  let hip = [lm.hip[0], lm.hip[1] + breath];
  if (ride) { hip = [-0.13 * H, -0.47 * H]; lean = 16; }
  const R = (p) => rot(p, lean, hip);
  const sh = R([hip[0] + 0.01 * H, hip[1] - F.shUp]);
  const neck = R([hip[0] + 0.016 * H, hip[1] - F.shUp - 0.02 * H]);
  const head = R([hip[0] + 0.02 * H, hip[1] - F.shUp - 0.03 * H - F.r * 0.96]);

  // Legs.
  const legPts = (side, foot) => {
    const hp = [hip[0] + side * 0.012 * H, hip[1]];
    const [kx, ky, ax, ay] = ik(hp[0], hp[1], foot[0], foot[1], F.L1, F.L2, 1);
    return { hip: hp, knee: [kx, ky], ankle: [ax, ay], pitch: foot[2] || 0 };
  };
  let footA = lm.a, footB = lm.b, crank = 0;
  if (ride) {
    crank = (mv.dist / (H * 0.155)) * 0.55;
    const cc = [-0.02 * H, -0.155 * H], cr = 0.06 * H;
    footA = [cc[0] + Math.cos(crank + Math.PI) * cr, cc[1] + Math.sin(crank + Math.PI) * cr, 0];
    footB = [cc[0] + Math.cos(crank) * cr, cc[1] + Math.sin(crank) * cr, 0];
  }
  const legA = legPts(-1, footA), legB = legPts(1, footB);

  // Arms from angles (relative to the body, so add the lean).
  const armPts = (side, [a1, a2]) => {
    const s0 = [sh[0] + side * 0.014 * H, sh[1] + 0.012 * H];
    const e = add(s0, dirOf(a1 + lean), F.up);
    const h = add(e, dirOf(a1 + a2 + lean), F.fore);
    return { sh: s0, el: e, hand: h };
  };
  let armB = armPts(-1, ab), armF = armPts(1, af);
  if (ride) {
    const bar = [0.21 * H, -0.62 * H];
    const solveArm = (side) => { const s0 = [sh[0] + side * 0.014 * H, sh[1] + 0.012 * H]; const [ex, ey, hx, hy] = ik(s0[0], s0[1], bar[0] - side * 0.01 * H, bar[1], F.up, F.fore, 1, "y"); return { sh: s0, el: [ex, ey], hand: [hx, hy] }; };
    armB = solveArm(-1); armF = solveArm(1);
  }

  // Falling over: the whole person tips forward around the front foot.
  const fallA = c.fall != null ? easeIn(span(t, c.fall, 0.55)) * 80 : 0;
  const pivot = [Math.max(legA.ankle[0], legB.ankle[0]) + 0.05 * H, 0];

  const toWorld = (p) => {
    const q = fallA ? rot(p, fallA, pivot) : p;
    return [mv.x + q[0] * face, (ctx.floor ?? 820) + q[1]];
  };
  return {
    c, L, H, F, x: mv.x, face, lean, tilt, hip, sh, neck, head, legA, legB, armB, armF, fallA, pivot, ride, crank,
    wheel: mv.dist / (H * 0.155), moving: w > 0.05, speaking,
    ctxFloor: ctx.floor ?? 820, handF: toWorld(armF.hand), handB: toWorld(armB.hand), headW: toWorld(head), toWorld,
    seat: P1.legs === "chair" ? lm1.seat : P0.legs === "chair" ? lm0.seat : null,
  };
}

/* ---------- drawing ---------- */
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.round(clamp(f < 0 ? v * (1 + f) : v + (255 - v) * f, 0, 255));
  return `rgb(${ch(n >> 16)},${ch((n >> 8) & 255)},${ch(n & 255)})`;
}
const P = (p) => `${num(p[0])} ${num(p[1])}`;
const line = (pts) => `M${pts.map(P).join(" L")}`;

function Shoe({ at, pitch, H, color, sole }) {
  const len = H * 0.085, back = H * 0.026, h = H * 0.04;
  return (
    <g transform={`translate(${num(at[0])} ${num(at[1])}) rotate(${num(pitch)})`}>
      <path d={`M${-back} ${-h * 0.35} C${-back} ${-h * 0.9} ${len * 0.3} ${-h * 0.95} ${len * 0.62} ${-h * 0.4} C${len} ${-h * 0.25} ${len} ${h * 0.98} ${len * 0.75} ${h} L${-back} ${h} Z`} fill={color} />
      <rect x={-back} y={h * 0.72} width={len + back * 0.6} height={h * 0.3} rx={h * 0.15} fill={sole} />
    </g>
  );
}

function Leg({ leg, F, H, L, dark, dress }) {
  const col = shade(L.bottom, dark ? -0.22 : 0);
  return (
    <g>
      {!dress && <path d={line([leg.hip, leg.knee, leg.ankle])} stroke="#000" strokeOpacity=".16" strokeWidth={F.lw + 3} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      <path d={line([leg.hip, leg.knee, leg.ankle])} stroke={col} strokeWidth={F.lw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Shoe at={[leg.ankle[0], leg.ankle[1] + F.ankle * 0.4]} pitch={leg.pitch} H={H} color={dark ? shade(L.shoe, -0.25) : L.shoe} sole={L.sole} />
    </g>
  );
}

function Arm({ arm, F, L, dark, kid, cane, H }) {
  const sleeve = shade(L.jacket || L.top, dark ? -0.2 : 0);
  const skin = shade(L.skin, dark ? -0.18 : 0);
  const short = kid && !L.girl;
  const mid = [lerp(arm.el[0], arm.hand[0], 0.75), lerp(arm.el[1], arm.hand[1], 0.75)];
  return (
    <g>
      <path d={line([arm.sh, arm.el, arm.hand])} stroke="#000" strokeOpacity=".16" strokeWidth={F.aw + 3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {short ? (
        <>
          <path d={line([arm.el, arm.hand])} stroke={skin} strokeWidth={F.aw * 0.82} fill="none" strokeLinecap="round" />
          <path d={line([arm.sh, [lerp(arm.sh[0], arm.el[0], 0.62), lerp(arm.sh[1], arm.el[1], 0.62)]])} stroke={sleeve} strokeWidth={F.aw * 1.12} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={line([mid, arm.hand])} stroke={skin} strokeWidth={F.aw * 0.8} fill="none" strokeLinecap="round" />
          <path d={line([arm.sh, arm.el, mid])} stroke={sleeve} strokeWidth={F.aw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      <circle cx={num(arm.hand[0])} cy={num(arm.hand[1])} r={F.aw * 0.56} fill={skin} />
      {cane && <path d={`M${P(arm.hand)} L${num(arm.hand[0] + H * 0.05)} ${num(-H * 0.005)}`} stroke="#5a3a1e" strokeWidth={F.aw * 0.36} strokeLinecap="round" />}
    </g>
  );
}

// Where the face would be: only a soft, warm light (no eyes, no mouth).
function FaceLight({ r, cx = 0 }) {
  return (
    <g>
      <ellipse cx={cx} cy={r * 0.05} rx={r * 1.5} ry={r * 1.6} fill="url(#sv-halo)" />
      <ellipse cx={cx} cy={r * 0.05} rx={r * 0.62} ry={r * 0.76} fill="url(#sv-face)" opacity=".95" />
    </g>
  );
}

function Head({ s }) {
  const { L, F, H, head, neck, tilt, lean } = s;
  const r = F.r;
  const girl = !!L.girl;
  return (
    <g transform={`rotate(${num(tilt + lean * 0.4)} ${P(neck)})`}>
      <g transform={`translate(${P(head)})`}>
        <rect x={-r * 0.3} y={r * 0.45} width={r * 0.6} height={r * 0.75} rx={r * 0.2} fill={shade(L.skin, -0.12)} />
        {girl ? (
          <>
            <path d={`M${-r * 0.2} ${-r * 1.16} C${r * 1.15} ${-r * 1.2} ${r * 1.38} ${r * 0.2} ${r * 1.12} ${r * 1.3} C${r * 0.6} ${r * 1.72} ${-r * 1.05} ${r * 1.78} ${-r * 1.38} ${r * 1.36} C${-r * 1.55} ${r * 0.3} ${-r * 1.3} ${-r * 1.08} ${-r * 0.2} ${-r * 1.16} Z`} fill={L.scarf} />
            {L.light ? <FaceLight r={r} cx={r * 0.26} /> : <>
              <ellipse cx={r * 0.26} cy={r * 0.02} rx={r * 0.7} ry={r * 0.82} fill={L.skin} />
              <ellipse cx={r * 0.38} cy={r * 0.02} rx={r * 0.5} ry={r * 0.62} fill="url(#sv-face)" opacity=".5" />
            </>}
            <path d={`M${-r * 0.2} ${-r * 1.16} C${r * 1.15} ${-r * 1.2} ${r * 1.38} ${r * 0.2} ${r * 1.12} ${r * 1.3} C${r * 0.95} ${r * 0.4} ${r * 0.95} ${-r * 0.78} ${r * 0.1} ${-r * 0.86} C${-r * 0.6} ${-r * 0.8} ${-r * 0.9} ${-r * 0.2} ${-r * 0.85} ${r * 0.5} C${-r * 1.2} ${-r * 0.4} ${-r * 1.0} ${-r * 1.1} ${-r * 0.2} ${-r * 1.16} Z`} fill={L.scarf} />
            <path d={`M${-r * 1.3} ${r * 0.2} C${-r * 1.2} ${r * 1.2} ${r * 0.2} ${r * 1.7} ${r * 1.1} ${r * 1.3}`} stroke="#000" strokeOpacity=".12" strokeWidth={r * 0.08} fill="none" />
          </>
        ) : L.cloth ? (
          <>
            {/* head-cloth over the head, falling behind to the shoulders */}
            <path d={`M${-r * 0.1} ${-r * 1.2} C${r * 1.05} ${-r * 1.22} ${r * 1.2} ${-r * 0.3} ${r * 1.02} ${r * 0.1} C${r * 0.9} ${r * 0.6} ${r * 0.7} ${r * 1.2} ${r * 0.35} ${r * 1.45} L${-r * 1.55} ${r * 1.7} C${-r * 1.4} ${r * 0.8} ${-r * 1.35} ${r * 0.1} ${-r * 1.2} ${-r * 0.4} C${-r * 1.0} ${-r * 1.0} ${-r * 0.6} ${-r * 1.18} ${-r * 0.1} ${-r * 1.2} Z`} fill={L.cloth} />
            <FaceLight r={r} cx={r * 0.32} />
            <path d={`M${-r * 0.1} ${-r * 1.2} C${r * 1.05} ${-r * 1.22} ${r * 1.2} ${-r * 0.3} ${r * 1.02} ${r * 0.1} C${r * 0.72} ${-r * 0.7} ${-r * 0.1} ${-r * 0.82} ${-r * 0.5} ${-r * 0.3} C${-r * 0.7} ${r * 0.2} ${-r * 0.7} ${r * 0.8} ${-r * 0.45} ${r * 1.5} L${-r * 1.55} ${r * 1.7} C${-r * 1.4} ${r * 0.8} ${-r * 1.35} ${r * 0.1} ${-r * 1.2} ${-r * 0.4} C${-r * 1.0} ${-r * 1.0} ${-r * 0.6} ${-r * 1.18} ${-r * 0.1} ${-r * 1.2} Z`} fill={L.cloth} />
            <path d={`M${-r * 1.1} ${-r * 0.62} C${-r * 0.5} ${-r * 1.0} ${r * 0.5} ${-r * 1.0} ${r * 1.0} ${-r * 0.62}`} stroke="#1a1410" strokeWidth={r * 0.16} fill="none" strokeLinecap="round" />
            <path d={`M${-r * 0.1} ${-r * 1.2} C${r * 1.05} ${-r * 1.22} ${r * 1.2} ${-r * 0.3} ${r * 1.02} ${r * 0.1} L${-r * 1.55} ${r * 1.7} C${-r * 1.4} ${r * 0.8} ${-r * 1.35} ${r * 0.1} ${-r * 1.2} ${-r * 0.4} Z`} fill="url(#sv-shade)" opacity=".45" />
          </>
        ) : (
          <>
            <circle r={r} fill={L.skin} />
            <ellipse cx={-r * 0.12} cy={r * 0.08} rx={r * 0.16} ry={r * 0.24} fill={shade(L.skin, -0.12)} />
            <ellipse cx={r * 0.34} cy={r * 0.04} rx={r * 0.56} ry={r * 0.66} fill="url(#sv-face)" opacity=".42" />
            <path d={`M${-r * 1.02} ${r * 0.3} C${-r * 1.18} ${-r * 0.9} ${-r * 0.2} ${-r * 1.28} ${r * 0.5} ${-r * 1.02} C${r * 0.95} ${-r * 0.86} ${r * 1.08} ${-r * 0.5} ${r * 1.02} ${-r * 0.3} C${r * 0.6} ${-r * 0.62} ${r * 0.1} ${-r * 0.66} ${-r * 0.32} ${-r * 0.34} C${-r * 0.5} ${-r * 0.1} ${-r * 0.62} ${r * 0.24} ${-r * 0.64} ${r * 0.5} Z`} fill={L.hair} />
            {L.cap && <path d={`M${-r * 0.98} ${-r * 0.3} C${-r * 0.92} ${-r * 1.22} ${r * 0.92} ${-r * 1.22} ${r * 0.98} ${-r * 0.3} Q0 ${-r * 0.42} ${-r * 0.98} ${-r * 0.3} Z`} fill={L.cap} />}
            <circle r={r} fill="url(#sv-shade)" opacity=".6" />
          </>
        )}
        {s.c.glasses && (
          <g fill="#cfeaff" fillOpacity=".4" stroke="#1a1a1a" strokeWidth={r * 0.09}>
            <circle cx={r * 0.5} cy={-r * 0.05} r={r * 0.36} />
            <path d={`M${r * 0.14} ${-r * 0.1} L${-r * 0.5} ${-r * 0.18}`} fill="none" />
          </g>
        )}
      </g>
    </g>
  );
}

// The body: torso with clothes reaching to the hip, knee or ankle.
function Torso({ s }) {
  const { L, F, H, hip, lean, legA, legB } = s;
  const R = (p) => rot(p, lean, hip);
  const top = hip[1] - F.shUp;
  const sw = F.sw, hw = F.hw;
  const shB = R([hip[0] - sw * 0.9, top + F.r * 0.15]), shF = R([hip[0] + sw * 0.95, top + F.r * 0.1]);
  const nB = R([hip[0] - sw * 0.35, top - 0.004 * H]), nF = R([hip[0] + sw * 0.5, top - 0.002 * H]);
  const wB = R([hip[0] - hw, hip[1] - 0.06 * H]), wF = R([hip[0] + hw * 1.02, hip[1] - 0.06 * H]);
  let d;
  if (L.garment === "shirt") {
    const bB = R([hip[0] - hw * 1.04, hip[1] + 0.035 * H]), bF = R([hip[0] + hw * 1.06, hip[1] + 0.035 * H]);
    d = `M${P(shB)} C${P(R([hip[0] - sw * 1.08, top + 0.07 * H]))} ${P(wB)} ${P(bB)} L${P(bF)} C${P(wF)} ${P(R([hip[0] + sw * 1.12, top + 0.07 * H]))} ${P(shF)} Q${P(nF)} ${P(nB)} Z`;
  } else {
    const knees = [legA.knee, legB.knee];
    const dress = L.garment === "dress";
    const kneeY = Math.max(knees[0][1], knees[1][1]);
    const feetY = Math.max(legA.ankle[1], legB.ankle[1]);
    const hemY = dress ? feetY - 0.008 * H : kneeY + 0.045 * H;
    const flare = dress ? 1.75 : 1.4;
    const fx = dress ? [legA.ankle[0], legB.ankle[0]] : [];
    const backX = Math.min(knees[0][0] - 0.04 * H, knees[1][0] - 0.04 * H, hip[0] - hw * flare, ...fx.map((v) => v - 0.04 * H));
    const frontX = Math.max(knees[0][0] + 0.05 * H, knees[1][0] + 0.05 * H, hip[0] + hw * flare, ...fx.map((v) => v + 0.09 * H));
    const kneeMax = Math.max(knees[0][0], knees[1][0]);
    const lap = hip[1] > -F.hipH * 0.8; // sitting or kneeling: the cloth goes over the thighs
    const hipB = R([hip[0] - hw * 1.08, hip[1]]), hipF = R([hip[0] + hw * 1.12, hip[1]]);
    const hemB = [backX, hemY], hemF = [frontX, hemY];
    const front = lap
      ? `L${P([kneeMax + 0.05 * H, kneeY - 0.03 * H])} Q${P([lerp(kneeMax, hip[0], 0.5), Math.min(kneeY, hip[1]) - 0.06 * H])} ${P(hipF)}`
      : `Q${P([lerp(hemF[0], hipF[0], 0.75), lerp(hemY, hipF[1], 0.55)])} ${P(hipF)}`;
    d = `M${P(shB)} C${P(R([hip[0] - sw * 1.08, top + 0.07 * H]))} ${P(wB)} ${P(hipB)} Q${P([lerp(hemB[0], hipB[0], 0.75), lerp(hemY, hipB[1], 0.55)])} ${P(hemB)} Q${P([lerp(hemB[0], hemF[0], 0.5), hemY + 0.014 * H])} ${P(hemF)} ${front} C${P(wF)} ${P(R([hip[0] + sw * 1.12, top + 0.07 * H]))} ${P(shF)} Q${P(nF)} ${P(nB)} Z`;
  }
  const vest = L.vest && (() => {
    const a = R([hip[0] - sw * 0.92, top + 0.02 * H]), b = R([hip[0] - hw * 1.02, hip[1] + 0.02 * H]), c = R([hip[0] + hw * 1.08, hip[1] + 0.02 * H]), e = R([hip[0] + sw * 0.96, top + 0.02 * H]), m = R([hip[0] + sw * 0.25, top + 0.12 * H]);
    return `M${P(a)} L${P(b)} L${P(c)} L${P(e)} L${P(m)} Z`;
  })();
  const apron = L.apron && (() => {
    const a = R([hip[0] + hw * 0.1, top + 0.08 * H]), b = R([hip[0] + hw * 1.2, top + 0.08 * H]);
    return `M${P(a)} L${P(b)} L${P([Math.max(legA.knee[0], legB.knee[0]) + 0.05 * H, Math.max(legA.knee[1], legB.knee[1])])} L${P([hip[0], Math.max(legA.knee[1], legB.knee[1])])} Z`;
  })();
  const jacket = L.jacket && (() => {
    const a = R([hip[0] - sw * 0.95, top + 0.02 * H]), b = R([hip[0] - hw * 1.1, hip[1] + 0.06 * H]), c = R([hip[0] + hw * 1.2, hip[1] + 0.06 * H]), e = R([hip[0] + sw, top + 0.02 * H]), m = R([hip[0] + sw * 0.2, top + 0.16 * H]);
    return `M${P(a)} L${P(b)} L${P(c)} L${P(e)} L${P(m)} Z`;
  })();
  const cloak = L.cloak && L.garment === "dress" && (() => {
    const feetY = Math.max(legA.ankle[1], legB.ankle[1]) - 0.012 * H;
    const bx = Math.min(legA.ankle[0], legB.ankle[0], hip[0] - hw * 1.5) - 0.05 * H;
    const fx = Math.max(legA.ankle[0], legB.ankle[0], hip[0]) - 0.01 * H;
    const shb = R([hip[0] - sw * 1.0, top + F.r * 0.1]), shf = R([hip[0] + sw * 0.55, top - 0.005 * H]);
    return `M${P(shb)} C${P(R([hip[0] - sw * 1.25, top + 0.12 * H]))} ${P([bx, lerp(hip[1], feetY, 0.4)])} ${P([bx, feetY])} L${P([lerp(bx, fx, 0.6), feetY + 0.006 * H])} C${P([hip[0] + hw * 0.2, lerp(hip[1], feetY, 0.5)])} ${P(R([hip[0] + sw * 0.25, top + 0.2 * H]))} ${P(shf)} Z`;
  })();
  return (
    <g>
      <path d={d} fill={L.top} stroke="#000" strokeOpacity=".14" strokeWidth="2.5" strokeLinejoin="round" />
      {cloak && <><path d={cloak} fill={L.cloak} /><path d={cloak} fill="url(#sv-shade)" opacity=".5" /></>}
      {L.stripe && <path d={`M${P(R([hip[0] - hw * 1.02, top + 0.11 * H]))} L${P(R([hip[0] + hw * 1.12, top + 0.11 * H]))}`} stroke={L.stripe} strokeWidth={0.018 * H} opacity=".85" />}
      {jacket && <path d={jacket} fill={L.jacket} />}
      {vest && <path d={vest} fill={L.vest} />}
      {apron && <path d={apron} fill={L.apron} opacity=".95" />}
      <path d={d} fill="url(#sv-shade)" opacity=".75" />
    </g>
  );
}

// A bicycle under a rider (or parked: rider = null). Wheels turn with the
// distance travelled, the crank with the pedals.
export function Bike({ H, wheel = 0, crank = 0, flat = 0, color = "#d84a5a" }) {
  const r = 0.155 * H, wx = 0.34 * H;
  const fr = r * (1 - flat * 0.35);
  const cc = [-0.02 * H, -0.155 * H], cr = 0.06 * H;
  const saddle = [-0.15 * H, -0.47 * H + 0.02 * H], bar = [0.22 * H, -0.62 * H];
  const spokes = (cx, cy, rr) => Array.from({ length: 6 }, (_, i) => { const a = wheel + (i * Math.PI) / 3; return `M${num(cx)} ${num(cy)} L${num(cx + Math.cos(a) * rr)} ${num(cy + Math.sin(a) * rr)}`; }).join(" ");
  const p1 = [cc[0] + Math.cos(crank) * cr, cc[1] + Math.sin(crank) * cr], p2 = [cc[0] - Math.cos(crank) * cr, cc[1] - Math.sin(crank) * cr];
  return (
    <g>
      <ellipse cx="0" cy="3" rx={wx * 1.5} ry={H * 0.018} fill="#000" opacity=".22" />
      {[[-wx, -r, r], [wx, -fr, fr]].map(([x, y, rr], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + (i ? (r - fr) * 0 : 0)} rx={rr * (i ? 1 + flat * 0.12 : 1)} ry={rr} fill="none" stroke="#1d1d1d" strokeWidth={H * 0.026} />
          <ellipse cx={x} cy={y} rx={rr * 0.86} ry={rr * 0.86} fill="none" stroke="#9aa3ad" strokeWidth={H * 0.006} />
          <path d={spokes(x, y, rr * 0.84)} stroke="#c9ced4" strokeWidth={H * 0.004} />
          <circle cx={x} cy={y} r={H * 0.012} fill="#6a6f76" />
        </g>
      ))}
      <path d={`M${-wx} ${-r} L${num(cc[0])} ${num(cc[1])} L${num(saddle[0] + 0.02 * H)} ${num(saddle[1] + 0.03 * H)} Z M${num(cc[0])} ${num(cc[1])} L${num(bar[0] - 0.05 * H)} ${num(-0.47 * H)} L${num(saddle[0] + 0.02 * H)} ${num(saddle[1] + 0.03 * H)} M${num(bar[0] - 0.05 * H)} ${num(-0.47 * H)} L${wx} ${num(-fr)} M${num(bar[0] - 0.05 * H)} ${num(-0.47 * H)} L${num(bar[0] - 0.02 * H)} ${num(bar[1])}`} stroke={color} strokeWidth={H * 0.022} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${num(bar[0] - 0.06 * H)} ${num(bar[1])} L${num(bar[0] + 0.03 * H)} ${num(bar[1] - 0.01 * H)}`} stroke="#222" strokeWidth={H * 0.02} strokeLinecap="round" />
      <path d={`M${num(saddle[0] - 0.05 * H)} ${num(saddle[1])} L${num(saddle[0] + 0.05 * H)} ${num(saddle[1] - 0.004 * H)}`} stroke="#222" strokeWidth={H * 0.024} strokeLinecap="round" />
      <path d={`M${num(bar[0] + 0.02 * H)} ${num(bar[1] + 0.03 * H)} h${num(0.08 * H)} l${num(-0.01 * H)} ${num(0.07 * H)} h${num(-0.06 * H)} Z`} fill="none" stroke="#c9a86a" strokeWidth={H * 0.008} />
      <path d={`M${P(p1)} L${P(p2)}`} stroke="#333" strokeWidth={H * 0.01} />
      <circle cx={num(cc[0])} cy={num(cc[1])} r={H * 0.02} fill="#555" />
      {[p1, p2].map((p, i) => <rect key={i} x={num(p[0] - 0.02 * H)} y={num(p[1] - 0.006 * H)} width={num(0.04 * H)} height={num(0.012 * H)} fill="#222" />)}
    </g>
  );
}

export function Figure({ s, layer = "all" }) {
  const { L, F, H, x, face, fallA, pivot, c, ctxFloor } = s;
  const dress = L.garment === "dress";
  const tr = `translate(${num(x)} ${num(ctxFloor)}) scale(${num(face)} 1)${fallA ? ` rotate(${num(fallA)} ${P(pivot)})` : ""}`;
  const legsBehind = L.garment === "dress" || L.garment === "kurta" || L.garment === "tunic";
  return (
    <g transform={tr}>
      {!fallA && <ellipse cx={num(s.ride ? 0 : (s.legA.ankle[0] + s.legB.ankle[0]) / 2 + 0.02 * H)} cy="2" rx={num(H * (s.seat ? 0.2 : 0.16) + Math.abs(s.legA.ankle[0] - s.legB.ankle[0]) * 0.5)} ry={num(H * 0.022)} fill="#000" opacity=".26" />}
      <Arm arm={s.armB} F={F} L={L} dark kid={F.kid} H={H} />
      <Leg leg={s.legA} F={F} H={H} L={L} dark dress={dress} />
      {s.ride && <Bike H={H} wheel={s.wheel} crank={s.crank} color={c.bike || "#d84a5a"} />}
      {legsBehind && <Leg leg={s.legB} F={F} H={H} L={L} dress={dress} />}
      <Torso s={s} />
      {!legsBehind && <Leg leg={s.legB} F={F} H={H} L={L} dress={dress} />}
      <Head s={s} />
      <Arm arm={s.armF} F={F} L={L} kid={F.kid} cane={L.cane && !s.ride} H={H} />
    </g>
  );
}

// Seats people sit on, drawn behind them at the place they sit.
export function Seat({ kind = "chair", x, y, H, face = 1, seat }) {
  const sh = seat;
  const w = 0.24 * H;
  if (kind === "none") return null;
  if (kind === "sofa") return (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${face} 1)`}>
      <rect x={-w * 1.6} y={-sh - 0.34 * H} width={w * 1.3} height={0.4 * H} rx={0.05 * H} fill="#7a4a3a" />
      <rect x={-w * 1.5} y={-sh - 0.04 * H} width={w * 3.2} height={0.12 * H} rx={0.04 * H} fill="#8f5a46" />
      <rect x={-w * 1.5} y={-sh + 0.06 * H} width={w * 3.2} height={sh - 0.08 * H} fill="#6a3a2c" />
      <rect x={-w * 1.5} y={-sh + 0.06 * H} width={w * 3.2} height={sh - 0.08 * H} fill="url(#sv-shade-v)" />
    </g>
  );
  if (kind === "bed") return (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${face} 1)`}>
      <rect x={-w * 3.1} y={-sh - 0.42 * H} width={0.06 * H} height={sh + 0.42 * H} rx="8" fill="#6a4a3a" />
      <rect x={-w * 3.1} y={-sh - 0.42 * H} width={0.2 * H} height={0.05 * H} rx="8" fill="#7a5a44" />
      <rect x={w * 1.25} y={-sh - 0.1 * H} width={0.05 * H} height={sh + 0.1 * H} rx="6" fill="#6a4a3a" />
      <rect x={-w * 3.0} y={-sh + 0.05 * H} width={w * 4.3} height={sh - 0.08 * H} rx="6" fill="#7a5a44" />
      <rect x={-w * 3.0} y={-sh - 0.04 * H} width={w * 4.3} height={0.11 * H} rx={0.03 * H} fill="#f2efe6" />
      <path d={`M${-w * 1.3} ${-sh - 0.045 * H} H${w * 1.2} Q${w * 1.36} ${-sh} ${w * 1.2} ${-sh + 0.16 * H} H${-w * 1.3} Z`} fill="#5a7ab0" />
      <path d={`M${-w * 1.3} ${-sh - 0.045 * H} H${-w * 3.0} V${-sh + 0.07 * H} H${-w * 1.3} Z`} fill="#4a6aa0" />
      <ellipse cx={-w * 2.55} cy={-sh - 0.07 * H} rx={0.1 * H} ry={0.045 * H} fill="#fffaf0" />
      <rect x={-w * 3.0} y={-sh + 0.05 * H} width={w * 4.3} height={sh - 0.08 * H} fill="url(#sv-shade-v)" />
    </g>
  );
  if (kind === "cushion") return <ellipse cx={num(x)} cy={num(y - 0.02 * H)} rx={0.2 * H} ry={0.04 * H} fill="#b8584a" />;
  if (kind === "bench") return (
    <g transform={`translate(${num(x)} ${num(y)})`}>
      <rect x={-w * 1.8} y={-sh - 0.02 * H} width={w * 3.6} height={0.04 * H} rx="4" fill="#8a5a2a" />
      <rect x={-w * 1.6} y={-sh} width={0.03 * H} height={sh} fill="#5a3a1a" /><rect x={w * 1.5} y={-sh} width={0.03 * H} height={sh} fill="#5a3a1a" />
    </g>
  );
  return (
    <g transform={`translate(${num(x)} ${num(y)}) scale(${face} 1)`}>
      <path d={`M${-w * 0.55} ${-sh} L${-w * 0.62} ${-sh - 0.36 * H}`} stroke="#6a4424" strokeWidth={0.03 * H} strokeLinecap="round" />
      <rect x={-w * 0.7} y={-sh - 0.34 * H} width={0.05 * H} height={0.16 * H} rx="4" fill="#8a5a2e" />
      <rect x={-w * 0.62} y={-sh - 0.015 * H} width={w * 1.35} height={0.035 * H} rx="5" fill="#9a6a3a" />
      {[-w * 0.5, w * 0.62].map((lx) => <rect key={lx} x={lx} y={-sh + 0.02 * H} width={0.022 * H} height={sh - 0.02 * H} fill="#6a4424" />)}
    </g>
  );
}
