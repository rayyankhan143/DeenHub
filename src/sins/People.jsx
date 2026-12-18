// The people of the Sins videos: a family today, drawn with real child and
// adult proportions, modern clothes, legs that walk, arms with elbows and
// body language (heads drop when sad, hands talk). Faces stay plain: skin
// and soft light only, no eyes or mouth (the app's no-faces rule).
// (x, y) is where the feet touch the floor; figures face right unless flip.

const SKIN = ["#c68b62", "#b07850", "#d9a27a", "#8d5a3b"];

// Who looks like what. h = height in px at scale 1.
export const LOOKS = {
  boy: { h: 232, kid: true, skin: SKIN[0], hair: "#2a1a10", top: "#3f7fc4", bottom: "#2e3a52", shoe: "#f2f2f2" },
  boy2: { h: 226, kid: true, skin: SKIN[1], hair: "#1a120c", top: "#d9782f", bottom: "#4a4a4a", shoe: "#3a6ac4" },
  girl: { h: 228, kid: true, girl: true, skin: SKIN[2], top: "#c8557a", scarf: "#f0a9bf", shoe: "#7a3a4a" },
  girl2: { h: 224, kid: true, girl: true, skin: SKIN[1], top: "#5f8f4c", scarf: "#e8cf86", shoe: "#4a3a2a" },
  mum: { h: 330, girl: true, skin: SKIN[2], top: "#35577a", scarf: "#22384f", shoe: "#2a2a2a" },
  teacher: { h: 326, girl: true, skin: SKIN[0], top: "#6a4a7a", scarf: "#d8c8e0", shoe: "#2a2a2a", jacket: "#4a3458" },
  dad: { h: 348, skin: SKIN[0], hair: "#1e140c", top: "#e9e1d2", bottom: "#4a3a2a", shoe: "#2a1a10", vest: "#4a5a3a" },
  grandpa: { h: 334, skin: SKIN[2], hair: "#d9d6cf", cap: "#ffffff", top: "#efe9dc", bottom: "#6a5a4a", shoe: "#3a2a1a", vest: "#7a6248", cane: true },
  shopkeeper: { h: 344, skin: SKIN[3], hair: "#14100c", cap: "#f2efe6", top: "#b8a37a", bottom: "#3a3a3a", shoe: "#2a1a10", apron: "#f2efe6" },
};

// Arm angles [shoulder, elbow] in degrees: 0 hangs down, negative swings forward.
const ARMS = {
  stand: [[8, -6], [-8, -10]],
  walk: [[8, -8], [-8, -12]],
  dua: [[-24, -118], [-18, -122]],
  reach: [[10, -8], [-86, -4]],
  give: [[8, -8], [-52, -36]],
  raise: [[-150, -10], [-168, -6]],
  carry: [[-30, -64], [-26, -70]],
  cover: [[-30, -112], [-36, -108]],
  hug: [[-64, -52], [-70, -48]],
  point: [[8, -6], [-92, 0]],
  sad: [[4, 0], [-2, 0]],
};

export function Figure({ who = "boy", x, y, s = 1, pose = "stand", arms, flip = false, walk = false, sad = false, glasses = false }) {
  const L = LOOKS[who] || LOOKS.boy;
  const H = L.h;
  const kid = !!L.kid;
  const r = H * (kid ? 0.118 : 0.094); // head radius
  const sit = pose === "sit";
  const lie = pose === "lie";
  const hipY = -H * (kid ? 0.45 : 0.48);
  const dy = sit ? -hipY - H * 0.12 : 0; // sitting: the body comes down to the floor
  const headY = -H + r;
  const neckY = headY + r * 0.92;
  const shY = neckY + H * 0.035;
  const sw = H * (kid ? 0.135 : 0.14); // half shoulder width
  const hw = H * (L.girl ? 0.12 : 0.1); // half hip width
  const up = H * (kid ? 0.17 : 0.18), fore = H * (kid ? 0.15 : 0.165), aw = H * (kid ? 0.066 : 0.058);
  const thigh = -hipY / 2, shin = -hipY / 2, lw = H * (kid ? 0.085 : 0.072);
  const set = ARMS[arms || (sad ? "sad" : pose)] || (walk ? ARMS.walk : ARMS.stand);
  const headTilt = sad || pose === "cover" ? 16 : 0;
  const dress = !!L.girl;

  const leg = (side) => (
    <g transform={`translate(${side * hw * 0.45} ${hipY})`}>
      <g className={walk && !sit ? (side < 0 ? "sn-legA" : "sn-legB") : ""}>
        <rect x={-lw / 2} y={0} width={lw} height={thigh + 6} rx={lw / 2} fill={L.bottom || L.top} />
        <rect x={-lw / 2} y={thigh} width={lw * 0.92} height={shin} rx={lw / 2} fill={L.bottom || L.top} />
        <rect x={-lw / 2} y={thigh} width={lw * 0.92} height={shin} rx={lw / 2} fill="url(#sv-shade)" />
        <path d={`M${-lw * 0.6} ${thigh + shin - lw * 0.55} h${lw * 1.75} a${lw * 0.55} ${lw * 0.55} 0 0 1 0 ${lw * 0.6} h${-lw * 1.75} Z`} fill={L.shoe} />
      </g>
    </g>
  );
  const arm = (side, [a1, a2], front) => (
    <g transform={`translate(${side * sw * 0.86} ${shY + aw * 0.4})`}>
      <g className={walk ? (side < 0 ? "a-swingL" : "a-swingR") : ""}>
        <g transform={`rotate(${a1})`}>
          <rect x={-aw / 2} y={-aw / 2} width={aw} height={up + aw / 2} rx={aw / 2} fill={L.jacket || L.top} />
          <rect x={-aw / 2} y={-aw / 2} width={aw} height={up + aw / 2} rx={aw / 2} fill="url(#sv-shade)" />
          <g transform={`translate(0 ${up}) rotate(${a2})`}>
            <g className={front && !walk && (pose === "stand" || pose === "give" || pose === "point") ? "sn-talk" : ""}>
              <rect x={-aw * 0.45} y={-aw * 0.3} width={aw * 0.9} height={fore * 0.7} rx={aw * 0.45} fill={L.jacket || L.top} />
              <rect x={-aw * 0.42} y={fore * 0.55} width={aw * 0.84} height={fore * 0.38} rx={aw * 0.42} fill={L.skin} />
              <circle cx="0" cy={fore} r={aw * 0.62} fill={L.skin} />
              {front && L.cane && pose !== "raise" && <path d={`M0 ${fore} L${-aw * 0.6} ${-hipY - up - (fore) + H * 0.02}`} stroke="#5a3a1e" strokeWidth={aw * 0.35} strokeLinecap="round" />}
            </g>
          </g>
        </g>
      </g>
    </g>
  );
  // Back arm and leg are a little darker, so the figure has depth.
  const body = (
    <g className={walk ? "a-bob" : "sn-breathe"}>
      <g opacity=".82">{!sit && leg(-1)}<g transform={`translate(0 ${dy})`}>{arm(-1, set[0], false)}</g></g>
      {sit ? (
        <g>
          <path d={`M${-hw * 1.9} ${-lw * 0.2} C${-hw * 2} ${-lw * 1.6} ${hw * 0.4} ${-lw * 1.7} ${hw * 2.4} ${-lw * 1.2} C${hw * 2.9} ${-lw * 0.8} ${hw * 2.8} 0 ${hw * 2.2} 0 Z`} fill={dress ? L.top : L.bottom} />
          <path d={`M${-hw * 1.9} ${-lw * 0.2} C${-hw * 2} ${-lw * 1.6} ${hw * 0.4} ${-lw * 1.7} ${hw * 2.4} ${-lw * 1.2} C${hw * 2.9} ${-lw * 0.8} ${hw * 2.8} 0 ${hw * 2.2} 0 Z`} fill="url(#sv-shade-v)" />
          <ellipse cx={hw * 2.3} cy={-lw * 0.35} rx={lw * 0.9} ry={lw * 0.4} fill={L.shoe} />
        </g>
      ) : (!dress && leg(1))}
      <g transform={`translate(0 ${dy})`}>
        {/* body */}
        {dress ? (
          <path d={`M${-sw} ${shY} C${-sw * 1.1} ${shY + H * 0.15} ${-hw * 1.2} ${hipY} ${-hw * 1.55} ${sit ? hipY + H * 0.12 : -H * 0.05} L${hw * 1.55} ${sit ? hipY + H * 0.12 : -H * 0.05} C${hw * 1.2} ${hipY} ${sw * 1.1} ${shY + H * 0.15} ${sw} ${shY} Z`} fill={L.top} className={walk ? "sn-skirt" : ""} />
        ) : (
          <path d={`M${-sw} ${shY} C${-sw * 1.06} ${shY + H * 0.12} ${-hw * 1.05} ${hipY - H * 0.06} ${-hw} ${hipY + H * 0.03} L${hw} ${hipY + H * 0.03} C${hw * 1.05} ${hipY - H * 0.06} ${sw * 1.06} ${shY + H * 0.12} ${sw} ${shY} Z`} fill={L.top} />
        )}
        {L.vest && <path d={`M${-sw * 0.9} ${shY + 4} L${-hw * 0.95} ${hipY} L${-hw * 0.15} ${hipY} L${-sw * 0.15} ${shY + 4} Z M${sw * 0.9} ${shY + 4} L${hw * 0.95} ${hipY} L${hw * 0.15} ${hipY} L${sw * 0.15} ${shY + 4} Z`} fill={L.vest} />}
        {L.jacket && <path d={`M${-sw * 0.95} ${shY + 2} L${-hw * 1.2} ${hipY + H * 0.06} L${-hw * 0.2} ${hipY + H * 0.06} L${-sw * 0.1} ${shY + H * 0.1} Z M${sw * 0.95} ${shY + 2} L${hw * 1.2} ${hipY + H * 0.06} L${hw * 0.2} ${hipY + H * 0.06} L${sw * 0.1} ${shY + H * 0.1} Z`} fill={L.jacket} />}
        {L.apron && <path d={`M${-hw * 0.8} ${shY + H * 0.08} h${hw * 1.6} l${hw * 0.2} ${-hipY * 0.9} h${-hw * 2} Z`} fill={L.apron} opacity=".92" />}
        <path d={dress ? `M${-sw} ${shY} L${-hw * 1.55} ${-H * 0.05} L${hw * 1.55} ${-H * 0.05} L${sw} ${shY} Z` : `M${-sw} ${shY} L${-hw} ${hipY} L${hw} ${hipY} L${sw} ${shY} Z`} fill="url(#sv-shade)" />
        {!dress && <rect x={-hw * 1.02} y={hipY - H * 0.012} width={hw * 2.04} height={H * 0.03} fill="#000" opacity=".18" />}
        {dress && !sit && <g><ellipse cx={-hw * 0.5} cy={-H * 0.02} rx={lw * 0.8} ry={lw * 0.42} fill={L.shoe} className={walk ? "sn-legA" : ""} /><ellipse cx={hw * 0.7} cy={-H * 0.02} rx={lw * 0.8} ry={lw * 0.42} fill={L.shoe} className={walk ? "sn-legB" : ""} /></g>}
        {/* head */}
        <g transform={`rotate(${headTilt} 0 ${neckY})`}>
          <rect x={-r * 0.32} y={neckY - r * 0.3} width={r * 0.64} height={r * 0.7} fill={L.skin} />
          {dress ? (
            <>
              <path d={`M0 ${headY - r * 1.18} C${r * 1.35} ${headY - r * 1.15} ${r * 1.35} ${headY + r * 0.6} ${r * 1.6} ${shY + r * 0.5} L${-r * 1.6} ${shY + r * 0.5} C${-r * 1.35} ${headY + r * 0.6} ${-r * 1.35} ${headY - r * 1.15} 0 ${headY - r * 1.18} Z`} fill={L.scarf} />
              <ellipse cx={r * 0.18} cy={headY + r * 0.05} rx={r * 0.72} ry={r * 0.86} fill={L.skin} />
              <path d={`M0 ${headY - r * 1.18} C${r * 1.35} ${headY - r * 1.15} ${r * 1.35} ${headY + r * 0.6} ${r * 1.6} ${shY + r * 0.5} L${-r * 1.6} ${shY + r * 0.5} C${-r * 1.35} ${headY + r * 0.6} ${-r * 1.35} ${headY - r * 1.15} 0 ${headY - r * 1.18} Z`} fill="url(#sv-shade)" />
            </>
          ) : (
            <>
              <circle cx="0" cy={headY} r={r} fill={L.skin} />
              <ellipse cx={-r * 0.62} cy={headY + r * 0.08} rx={r * 0.18} ry={r * 0.26} fill={L.skin} stroke="#000" strokeOpacity=".12" strokeWidth="2" />
              <path d={`M${-r * 1.02} ${headY + r * 0.1} C${-r * 1.1} ${headY - r * 1.05} ${r * 0.9} ${headY - r * 1.3} ${r * 1.02} ${headY - r * 0.25} C${r * 0.6} ${headY - r * 0.62} ${-r * 0.2} ${headY - r * 0.62} ${-r * 0.5} ${headY - r * 0.1} Z`} fill={L.hair} />
              {L.cap && <path d={`M${-r * 0.98} ${headY - r * 0.28} C${-r * 0.9} ${headY - r * 1.2} ${r * 0.9} ${headY - r * 1.2} ${r * 0.98} ${headY - r * 0.28} Z`} fill={L.cap} />}
              <circle cx="0" cy={headY} r={r} fill="url(#sv-shade)" />
            </>
          )}
          {/* no face: only a soft light where the face would be */}
          <ellipse cx={r * 0.25} cy={headY} rx={r * 0.55} ry={r * 0.65} fill="url(#sv-face)" opacity=".38" />
          {glasses && <g fill="#bfe3ff" fillOpacity=".35" stroke="#1a1a1a" strokeWidth={r * 0.09}><circle cx={r * 0.05} cy={headY - r * 0.05} r={r * 0.34} /><circle cx={r * 0.78} cy={headY - r * 0.05} r={r * 0.3} /><path d={`M${r * 0.39} ${headY - r * 0.08} h${r * 0.1} M${-r * 0.29} ${headY - r * 0.08} L${-r * 0.7} ${headY - r * 0.15}`} fill="none" /></g>}
        </g>
      </g>
      <g transform={`translate(0 ${dy})`}>{arm(1, set[1], true)}</g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${lie ? ` rotate(-90) translate(${H * 0.32} ${-H * 0.05})` : ""}`}>
      <ellipse cx="0" cy="2" rx={H * (sit ? 0.36 : 0.22)} ry={H * 0.03} fill="#000" opacity=".28" filter="url(#sv-soft)" />
      {body}
    </g>
  );
}
