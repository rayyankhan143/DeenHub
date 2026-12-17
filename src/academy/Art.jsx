import { useEffect, useRef, useState } from "react";

// Pictures for the Academy's interactive blocks. People are plain faceless
// figures, as in the Stories.

// Salah positions, side view, facing the qiblah (to the right). Joints:
// head, neck, hip, knee, ankle, toe, elbow, hand.
export const POSES = {
  qiyam:    { head: [100, 38], neck: [100, 56], hip: [100, 112], knee: [101, 146], ankle: [100, 178], toe: [114, 180], elbow: [98, 86], hand: [110, 100] },
  takbir:   { head: [100, 38], neck: [100, 56], hip: [100, 112], knee: [101, 146], ankle: [100, 178], toe: [114, 180], elbow: [112, 72], hand: [106, 44] },
  ruku:     { head: [160, 104], neck: [146, 108], hip: [98, 110], knee: [102, 146], ankle: [100, 178], toe: [114, 180], elbow: [132, 128], hand: [110, 142] },
  itidal:   { head: [100, 38], neck: [100, 56], hip: [100, 112], knee: [101, 146], ankle: [100, 178], toe: [114, 180], elbow: [101, 86], hand: [102, 112] },
  sujud:    { head: [158, 168], neck: [142, 158], hip: [92, 134], knee: [104, 176], ankle: [64, 172], toe: [56, 180], elbow: [150, 176], hand: [160, 180] },
  jalsa:    { head: [92, 84], neck: [90, 100], hip: [84, 152], knee: [126, 172], ankle: [82, 178], toe: [66, 180], elbow: [100, 130], hand: [122, 162] },
  salam:    { head: [97, 84], neck: [90, 100], hip: [84, 152], knee: [126, 172], ankle: [82, 178], toe: [66, 180], elbow: [100, 130], hand: [122, 162] },
  tashahhud:{ head: [92, 84], neck: [90, 100], hip: [84, 152], knee: [126, 172], ankle: [82, 178], toe: [66, 180], elbow: [104, 128], hand: [128, 150] },
};

// Moves smoothly from the last pose to the new one.
function useTween(target, ms = 650) {
  const [cur, setCur] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const next = {};
      for (const k of Object.keys(target)) next[k] = [a[k][0] + (target[k][0] - a[k][0]) * e, a[k][1] + (target[k][1] - a[k][1]) * e];
      setCur(next);
      from.current = next;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return cur;
}

function Seg({ a, b, w = 10 }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={w} />;
}

function SalahFigure({ pose = "qiyam" }) {
  const p = useTween(POSES[pose] || POSES.qiyam);
  return (
    <svg viewBox="0 0 220 200" className="art-svg" role="img" aria-label={`Prayer position: ${pose}`}>
      <defs>
        <linearGradient id="art-mat" x1="0" x2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity="0.25" /><stop offset="1" stopColor="var(--amber)" stopOpacity="0.3" /></linearGradient>
      </defs>
      <rect x="40" y="180" width="150" height="8" rx="3" fill="url(#art-mat)" />
      <path d="M196 60 l14 10 l-14 10" fill="none" stroke="var(--amber)" strokeWidth="3" opacity="0.7" />
      <text x="203" y="96" fontSize="9" textAnchor="middle" fill="var(--muted)">Qiblah</text>
      <g stroke="var(--accent)" strokeLinecap="round" fill="none">
        <Seg a={p.neck} b={p.hip} w={14} />
        <Seg a={p.hip} b={p.knee} w={12} />
        <Seg a={p.knee} b={p.ankle} w={10} />
        <Seg a={p.ankle} b={p.toe} w={7} />
        <Seg a={p.neck} b={p.elbow} w={8} />
        <Seg a={p.elbow} b={p.hand} w={7} />
      </g>
      <circle cx={p.head[0]} cy={p.head[1]} r="12" fill="var(--accent)" />
      {pose === "salam" && <path d="M108 70 q14 6 16 20" fill="none" stroke="var(--amber)" strokeWidth="2.5" markerEnd="" className="art-pulse" />}
      {pose === "tashahhud" && <circle cx={p.hand[0] + 4} cy={p.hand[1] - 4} r="4" fill="var(--amber)" className="art-pulse" />}
    </svg>
  );
}

// Wuḍūʾ: a front-view figure; the part being washed glows and drips.
const WUDU_ZONES = {
  hands: [[60, 150, 9], [160, 150, 9]],
  mouth: [[110, 58, 6]],
  nose: [[110, 50, 5]],
  face: [[110, 48, 16]],
  arms: [[70, 116, 7], [65, 133, 7], [150, 116, 7], [155, 133, 7]],
  head: [[110, 34, 15]],
  ears: [[93, 48, 5], [127, 48, 5]],
  feet: [[96, 206, 10], [124, 206, 10]],
  all: [],
};
function WuduFigure({ zone }) {
  const spots = WUDU_ZONES[zone] || [];
  return (
    <svg viewBox="0 0 220 220" className="art-svg" role="img" aria-label={`Wudu: ${zone || "figure"}`}>
      <g fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2">
        <circle cx="110" cy="46" r="18" />
        <path d="M86 72 q24 -8 48 0 l6 66 h-60 z" />
        <path d="M86 74 l-18 46 l-8 30" fill="none" strokeWidth="10" strokeLinecap="round" stroke="var(--surface-2)" />
        <path d="M134 74 l18 46 l8 30" fill="none" strokeWidth="10" strokeLinecap="round" stroke="var(--surface-2)" />
        <path d="M86 74 l-18 46 l-8 30 M134 74 l18 46 l8 30" fill="none" strokeWidth="2" />
        <path d="M84 138 h52 l-6 66 h-12 l-8 -50 l-8 50 h-12 z" />
      </g>
      {spots.map(([x, y, r], i) => (
        <g key={`${zone}-${i}`}>
          <circle cx={x} cy={y} r={r + 4} fill="var(--amber)" opacity="0.35" className="art-pulse" />
          <circle cx={x} cy={y} r={r} fill="none" stroke="var(--amber)" strokeWidth="2.5" />
          {[0, 1, 2].map((d) => <circle key={d} cx={x - 4 + d * 4} cy={y + r + 2} r="2" fill="#4aa8e0" className="art-drip" style={{ animationDelay: `${d * 0.35 + i * 0.1}s` }} />)}
        </g>
      ))}
    </svg>
  );
}

// Makhārij: where the letters come from (side view of mouth and throat).
const MK = {
  jawf: { d: "M70 92 q40 -18 82 -4 q-6 18 -40 22 q-30 2 -42 -18z", label: [110, 98] },
  halq: { d: "M44 104 q-4 50 6 96 h26 q-8 -46 -4 -92 z", label: [60, 160] },
  lisan: { d: "M78 120 q40 -26 86 -8 q-10 22 -46 26 q-30 2 -40 -18z", label: [118, 124] },
  shafatan: { d: "M172 96 q12 8 10 20 q-2 12 -12 20 q-6 -20 2 -40z", label: [178, 150] },
  khayshum: { d: "M84 58 q50 -24 100 4 q-4 12 -22 14 q-40 -8 -78 -18z", label: [130, 58] },
};
function Makharij({ zone, onZone }) {
  return (
    <svg viewBox="0 0 220 210" className="art-svg" role="img" aria-label="Makharij diagram">
      <path d="M40 210 V100 q0 -64 74 -72 q60 -4 72 40 q8 20 0 36 q8 8 4 20 q-4 8 -12 10 q2 16 -12 20 q-20 6 -50 0 q-20 -2 -30 10 V210z"
        fill="var(--surface-2)" stroke="var(--line)" strokeWidth="2" />
      {Object.entries(MK).map(([id, r]) => (
        <path key={id} d={r.d} className={`art-zone ${zone === id ? "on" : ""}`} onClick={() => onZone?.(id)} tabIndex={-1} />
      ))}
      {[["Nose", 128, 52], ["Mouth space", 106, 92], ["Tongue", 112, 132], ["Lips", 190, 118], ["Throat", 46, 196]].map(([t, x, y]) => (
        <text key={t} x={x} y={y} fontSize="8" textAnchor="middle" fill="var(--fg)" opacity="0.7" pointerEvents="none">{t}</text>
      ))}
      {zone && MK[zone] && <circle cx={MK[zone].label[0]} cy={MK[zone].label[1]} r="5" fill="var(--amber)" className="art-pulse" />}
    </svg>
  );
}

export function Art({ kind, zone, pose, onZone }) {
  if (kind === "salah") return <SalahFigure pose={pose} />;
  if (kind === "wudu") return <WuduFigure zone={zone} />;
  if (kind === "makharij") return <Makharij zone={zone} onZone={onZone} />;
  return null;
}
