// Games for Shu'ayb and Musa. Same kit as Arcade.jsx: a start screen, lives,
// combos, a timer, stars and a saved best score.
//  - ScalesGame (Shu'ayb): weigh each customer's sack fairly before they leave.
//  - RiverGame (Musa): steer the basket down the Nile ("nile"), or run the dry
//    path through the split sea ahead of Pharaoh's army ("sea").
import { useEffect, useRef, useState } from "react";
import { Intro, Over, Hud, useBest, starsFor, useCanvasGame, makeFx } from "./GameKit.jsx";

const rr = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rr(a, b + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const FONT = '"Plus Jakarta Sans", system-ui, sans-serif';

/* =====================================================================
   1. Honest scales (Shu'ayb, 26:181-182). Each customer brings a sack.
   Add weights until the beam is level, then hand it over. Exact = full
   points and a combo; a little extra = "generous"; short measure costs a
   heart. Customers get impatient faster as the market gets busy.
   ===================================================================== */
const SCALE_STARS = [80, 180, 300];
const WEIGHTS = [1, 2, 5, 10];
const WHISPERS = ["Shave a little, nobody will notice", "Everyone in Madyan does it", "Just one gram less…", "Your thumb on the scale, quick!", "Profit is profit"];
const WHO = ["🧕", "👳", "🧔", "👵", "🧑", "👴"];

export function ScalesGame({ onDone, seconds = 50 }) {
  const [phase, setPhase] = useState("intro");
  const [best, submit] = useBest("scales");
  const [st, setSt] = useState(null);
  const [result, setResult] = useState(null);
  const tick = useRef(null);

  const newCustomer = (s) => {
    const lvl = 1 + s.served / 4;
    const max = Math.min(38, 9 + Math.floor(lvl * 4));
    return { ...s, sack: ri(3, max), placed: [], who: pick(WHO), patience: Math.max(4.5, 10 - lvl * 0.8), wait: 0, whisper: Math.random() < 0.35 ? pick(WHISPERS) : null, msg: null };
  };
  const start = () => { setResult(null); setSt(newCustomer({ t: 0, score: 0, lives: 3, combo: 1, served: 0, honest: 0 })); setPhase("play"); };
  const finish = (s) => { const isNew = submit(s.score); setResult({ score: s.score, honest: s.honest, stars: starsFor(s.score, SCALE_STARS), isNew, lives: s.lives }); setPhase("over"); };

  useEffect(() => {
    if (phase !== "play") return undefined;
    let last = performance.now();
    tick.current = setInterval(() => {
      const now = performance.now(), dt = (now - last) / 1000; last = now;
      setSt((s) => {
        if (!s || s.over) return s;
        const n = { ...s, t: s.t + dt, wait: s.wait + dt, flash: Math.max(0, (s.flash || 0) - dt) };
        if (n.t >= seconds) { n.over = true; setTimeout(() => finish(n), 0); return n; }
        if (n.wait >= n.patience) {
          return { ...newCustomer({ ...n, combo: 1 }), msg: ["They gave up and left. Combo lost", "bad"] };
        }
        return n;
      });
    }, 100);
    return () => clearInterval(tick.current);
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const placed = st ? st.placed.reduce((a, b) => a + b, 0) : 0;
  const diff = st ? st.sack - placed : 0;
  const tilt = Math.max(-16, Math.min(16, diff * 2.2));
  const add = (w) => setSt((s) => ({ ...s, placed: [...s.placed, w].slice(-12) }));
  const remove = (i) => setSt((s) => ({ ...s, placed: s.placed.filter((_, j) => j !== i) }));
  const hand = () => setSt((s) => {
    const p = s.placed.reduce((a, b) => a + b, 0), d = p - s.sack;
    let n = { ...s, served: s.served + 1 };
    if (d === 0) { const pts = 10 * s.combo + Math.ceil((s.patience - s.wait) * 2); n = { ...n, score: s.score + pts, combo: Math.min(6, s.combo + 1), honest: s.honest + 1, msg: [`Exact! +${pts}`, "ok"] }; }
    else if (d > 0 && d <= 2) { n = { ...n, score: s.score + 5, honest: s.honest + 1, msg: ["A little extra: generous! +5", "ok"] }; }
    else if (d > 2) { n = { ...n, combo: 1, msg: ["Far too much. You're giving the shop away", "bad"] }; }
    else { n = { ...n, lives: s.lives - 1, combo: 1, flash: 0.5, msg: ["Short measure! That's what Madyan did −❤", "bad"] }; }
    if (n.lives <= 0) { n.over = true; setTimeout(() => finish(n), 0); return n; }
    return { ...newCustomer(n), msg: n.msg };
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="Honest scales" best={best} onStart={start}
          sub="Shu'ayb told Madyan: give full measure, and weigh with an even balance (26:181-182). Now you run the stall."
          how={["Each customer's sack is a hidden weight. Tap 1, 2, 5 and 10 to add weights", "Watch the beam: when it's level and glows green, it's exact. Tap a weight to take it off", "Exact = points + combo. A little extra is fine. Short measure costs a heart", "Be quick: customers leave if you're slow, and the market gets busier"]} />
      )}
      {phase !== "intro" && st && (
        <div className={"gk-stage sc-stage" + (st.flash ? " sc-hit" : "")}>
          {phase === "play" && <Hud items={[["Score", st.score], ["Combo", `×${st.combo}`], ["Heart", "❤".repeat(Math.max(0, st.lives))], ["Time", `${Math.max(0, Math.ceil(seconds - st.t))}s`]]} />}
          <div className="sc-customer">
            <span className="sc-who" aria-hidden="true">{st.who}</span>
            <div className="sc-patience"><i style={{ width: `${Math.max(0, 100 - (st.wait / st.patience) * 100)}%` }} /></div>
          </div>
          {st.whisper && <p className="sc-whisper">“{st.whisper}”</p>}
          <svg className="sc-scale" viewBox="0 0 600 300" aria-label={diff === 0 ? "The scale is level" : diff > 0 ? "The sack is heavier" : "The weights are heavier"}>
            <rect x="290" y="70" width="20" height="210" rx="6" fill="#a5823a" />
            <rect x="230" y="270" width="140" height="18" rx="8" fill="#8a6a2a" />
            <g style={{ transform: `rotate(${-tilt}deg)`, transformOrigin: "300px 70px", transition: "transform .35s cubic-bezier(.3,1.6,.5,1)" }}>
              <rect x="70" y="64" width="460" height="12" rx="6" fill={diff === 0 && placed > 0 ? "#5cc796" : "#e0bf6a"} />
              {[[90, "sack"], [510, "w"]].map(([x, kind]) => (
                <g key={kind} style={{ transform: `rotate(${tilt}deg)`, transformOrigin: `${x}px 70px`, transition: "transform .35s" }}>
                  <path d={`M${x} 70 L${x - 60} 170 M${x} 70 L${x + 60} 170`} stroke="#e0bf6a" strokeWidth="3" />
                  <path d={`M${x - 75} 170 C${x - 50} 205 ${x + 50} 205 ${x + 75} 170 Z`} fill="#e0bf6a" />
                  {kind === "sack"
                    ? <path d={`M${x - 34} 170 C${x - 44} 120 ${x + 44} 120 ${x + 34} 170 Z`} fill="#c9a46a" stroke="#8a6a3a" strokeWidth="3" />
                    : <text x={x} y="160" textAnchor="middle" fill="#fff4d6" fontFamily={FONT} fontWeight="800" fontSize="30">{placed}</text>}
                </g>
              ))}
            </g>
            {diff === 0 && placed > 0 && <circle cx="300" cy="70" r="26" fill="#5cc796" opacity=".35" className="st-pulse" />}
          </svg>
          {phase === "play" && (
            <>
              <div className="sc-placed">{st.placed.length ? st.placed.map((w, i) => <button key={i} type="button" className="sc-chip" onClick={() => remove(i)} aria-label={`Remove ${w}`}>{w} ✕</button>) : <span className="muted">Add weights →</span>}</div>
              <div className="gm-row">
                {WEIGHTS.map((w) => <button key={w} type="button" className="btn btn-ghost sc-w" onClick={() => add(w)}>+{w}</button>)}
                <button type="button" className="btn btn-gold" onClick={hand} disabled={!st.placed.length}>Hand it over ✓</button>
              </div>
              {st.msg && <p className={"sc-msg " + st.msg[1]} key={st.served}>{st.msg[0]}</p>}
            </>
          )}
          {phase === "over" && result && (
            <div className="gk-cover">
              <Over title={result.lives > 0 ? "An honest trader" : "Too many short measures"} line={`${result.honest} customers weighed fairly. What Allah leaves you is better (11:86).`}
                score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.score)} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* =====================================================================
   2. River / Sea (Musa). Steer left and right (drag, mouse, or arrow keys).
   "nile": the basket drifts down the river past rocks and crocodiles; lotus
   flowers are points, and "لا تخافي" (do not fear, 28:7) is a shield.
   "sea": run the dry path between walls of water; every hit lets Pharaoh's
   army close in. "كلا" (No! My Lord is with me, 26:62) is a shield.
   ===================================================================== */
const MODES = {
  nile: {
    id: "nile", title: "Down the Nile", seconds: 45, stars: [150, 320, 520],
    sub: "Musa's mother put him in a box on the river, trusting Allah's promise (28:7). Guide the basket to the palace.",
    how: ["Drag, move the mouse, or use ← → to steer the basket", "Dodge rocks 🪨 and crocodiles 🐊 and keep off the banks", "Collect lotus flowers 🪷 for points and combo", "Grab “لا تخافي” (do not fear) for a few seconds of safety"],
    good: "🪷", bad: ["🪨", "🐊"], shield: "لا تخافي", water: ["#0f4a6a", "#0e4664"], bank: "#2f5a2a",
    win: "The river carried him safe to the palace", lose: "The basket tipped over", line: "Allah's promise is true (28:13).",
  },
  sea: {
    id: "sea", title: "The path through the sea", seconds: 45, stars: [150, 320, 520],
    sub: "The sea split, each side like a mountain, and a dry path opened (26:63, 20:77). Run! Pharaoh's army is behind.",
    how: ["Drag, move the mouse, or use ← → to run along the path", "Dodge rocks 🪨 and keep off the walls of water", "Every hit lets Pharaoh's army close in. If they catch you, it's over", "Collect light ✨ for points. “كلا” (No! My Lord is with me) is a shield"],
    good: "✨", bad: ["🪨", "🪨", "🐚"], shield: "كلا", water: ["#c9a46a", "#c49e64"], bank: "#1b5673",
    win: "Across! The sea closed behind you", lose: "The army caught up", line: "No! My Lord is with me. He will guide me (26:62).",
  },
};

export function RiverGame({ mode = "nile", onDone }) {
  const M = MODES[mode] || MODES.nile;
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ score: 0, lives: 3, left: M.seconds, combo: 1, army: 0, shield: 0 });
  const [best, submit] = useBest(M.id);
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const fx = useRef(makeFx());
  const start = () => { g.current = { t: 0, x: 0.5, score: 0, lives: 3, combo: 1, items: [], spawn: 0.6, shieldT: 7, shield: 0, hit: 0, inv: 0, army: 0, scroll: 0, hudT: 0 }; fx.current.clear(); setPhase("play"); };
  const end = (won) => { const s = g.current; s.done = true; const score = Math.floor(s.score) + (won ? 100 : 0); const isNew = submit(score); setResult({ won, score, stars: starsFor(score, M.stars), isNew }); setPhase("over"); };

  // half-width of the safe channel and its centre at a given depth (0 top .. 1 bottom)
  const channel = (s, y) => {
    const z = s.scroll + (1 - y) * 1.6;
    const narrow = Math.min(0.12, s.t / 400);
    return { c: 0.5 + Math.sin(z * 1.7) * 0.14 + Math.sin(z * 0.6) * 0.06, hw: 0.32 - narrow + Math.sin(z * 2.3) * 0.03 };
  };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    aspect: 16 / 11,
    step(dt, ctx, w, h, input) {
      const s = g.current;
      ctx.fillStyle = M.bank; ctx.fillRect(0, 0, w, h);
      if (!s) return;
      if (dt && !s.done) {
        s.t += dt;
        const left = M.seconds - s.t;
        if (left <= 0) { end(true); return; }
        if (s.lives <= 0 || s.army >= 100) { end(false); return; }
        const speed = 0.42 + s.t / 70;
        s.scroll += dt * speed * 0.6;
        // steering
        const k = input.keys;
        if (k.has("ArrowLeft") || k.has("a")) s.x -= dt * 1.1;
        else if (k.has("ArrowRight") || k.has("d")) s.x += dt * 1.1;
        else if (input.moved || input.down) s.x += (input.x - s.x) * Math.min(1, dt * 10);
        s.x = Math.max(0.03, Math.min(0.97, s.x));
        // spawn
        s.spawn -= dt;
        if (s.spawn <= 0) {
          s.spawn = Math.max(0.28, 0.75 - s.t / 80);
          const ch = channel(s, 0);
          const kind = Math.random() < 0.55 ? "bad" : "good";
          s.items.push({ kind, e: kind === "bad" ? pick(M.bad) : M.good, x: ch.c + rr(-ch.hw * 0.85, ch.hw * 0.85), y: -0.05, r: kind === "bad" ? 0.045 : 0.035 });
        }
        s.shieldT -= dt;
        if (s.shieldT <= 0) { s.shieldT = rr(8, 12); const ch = channel(s, 0); s.items.push({ kind: "shield", x: ch.c + rr(-ch.hw * 0.6, ch.hw * 0.6), y: -0.05, r: 0.05 }); }
        const py = 0.82;
        for (let i = s.items.length - 1; i >= 0; i--) {
          const it = s.items[i];
          it.y += dt * speed;
          if (it.y > 1.1) { s.items.splice(i, 1); if (it.kind === "good") s.combo = Math.max(1, s.combo - 0.5); continue; }
          const dx = (it.x - s.x) * w, dy = (it.y - py) * h;
          if (Math.hypot(dx, dy) < (it.r + 0.035) * Math.min(w, h) * 1.4) {
            s.items.splice(i, 1);
            const px = it.x * w, pyy = it.y * h;
            if (it.kind === "good") { const pts = 10 * Math.floor(s.combo); s.score += pts; s.combo = Math.min(6, s.combo + 0.34); fx.current.burst(px, pyy, "#ffd27a", 10); fx.current.text(px, pyy - 14, `+${pts}`, "#ffd27a", 15); }
            else if (it.kind === "shield") { s.shield = 4; fx.current.burst(px, pyy, "#fff4d6", 26, 240); fx.current.text(px, pyy - 18, M.shield, "#fff4d6", 22); }
            else if (s.shield <= 0 && s.inv <= 0) { s.lives -= mode === "sea" ? 0 : 1; s.army += mode === "sea" ? 30 : 0; s.combo = 1; s.hit = 0.4; s.inv = 0.8; fx.current.burst(px, pyy, "#9a9aa8", 14); fx.current.text(px, pyy - 14, mode === "sea" ? "they're closer!" : "−❤", "#ff9a8a", 15); }
          }
        }
        // banks / walls
        const ch = channel(s, py);
        if (Math.abs(s.x - ch.c) > ch.hw && s.shield <= 0 && s.inv <= 0) {
          s.inv = 1.5; s.hit = 0.3; s.combo = 1;
          if (mode === "sea") { s.army += 22; fx.current.text(s.x * w, py * h - 30, "keep to the path!", "#ff9a8a", 15); }
          else { s.lives -= 1; fx.current.text(s.x * w, py * h - 30, "the bank! −❤", "#ff9a8a", 15); }
          s.x += (ch.c - s.x) * 0.5;
        }
        if (mode === "sea") s.army = Math.max(0, s.army - dt * 3);
        s.shield = Math.max(0, s.shield - dt); s.inv = Math.max(0, s.inv - dt); s.hit = Math.max(0, s.hit - dt);
        s.score += dt * 2;
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ score: Math.floor(s.score), lives: s.lives, left: Math.ceil(left), combo: s.combo, army: Math.round(s.army), shield: s.shield }); }
      }
      // the channel (river or dry path), drawn as horizontal strips
      const strips = 48;
      for (let i = 0; i < strips; i++) {
        const y0 = i / strips, ch = channel(s, y0 + 0.5 / strips);
        ctx.fillStyle = i % 2 ? M.water[0] : M.water[1];
        ctx.fillRect((ch.c - ch.hw) * w, y0 * h, ch.hw * 2 * w, h / strips + 1);
        if (mode === "sea") {
          // walls of water, towering, with foam on the edge
          ctx.fillStyle = "rgba(159,216,255,.35)"; ctx.fillRect((ch.c - ch.hw) * w - 6, y0 * h, 6, h / strips + 1); ctx.fillRect((ch.c + ch.hw) * w, y0 * h, 6, h / strips + 1);
        } else if (i % 6 === 0) {
          ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect((ch.c - ch.hw * 0.6 + Math.sin(s.scroll * 8 + i) * 0.05) * w, y0 * h, w * 0.08, 2);
        }
      }
      // reeds on the banks (nile) / dark water (sea)
      if (mode === "nile") {
        ctx.fillStyle = "#4f8a3a";
        for (let i = 0; i < 14; i++) { const y = ((i / 14 + s.scroll) % 1) * h, ch = channel(s, y / h); ctx.fillRect((ch.c - ch.hw) * w - 14, y, 4, 22); ctx.fillRect((ch.c + ch.hw) * w + 10, y + 10, 4, 22); }
      }
      // items
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const it of s.items) {
        const px = it.x * w, py = it.y * h;
        if (it.kind === "shield") {
          ctx.shadowColor = "#fff4d6"; ctx.shadowBlur = 26; ctx.fillStyle = "#fff4d6"; ctx.beginPath(); ctx.arc(px, py, Math.max(22, w * 0.04), 0, 7); ctx.fill(); ctx.shadowBlur = 0;
          ctx.fillStyle = "#3a2a0a"; ctx.font = `700 ${Math.max(12, w * 0.02)}px "Amiri", serif`; ctx.fillText(M.shield, px, py + 2);
        } else {
          ctx.font = `${Math.max(22, w * 0.045)}px serif`; if (it.kind === "good") { ctx.shadowColor = "#ffd27a"; ctx.shadowBlur = 14; }
          ctx.fillText(it.e, px, py); ctx.shadowBlur = 0;
        }
      }
      // the player
      const px = s.x * w, py = 0.82 * h, R = Math.max(16, w * 0.032);
      if (s.inv > 0 && Math.floor(s.inv * 12) % 2) ctx.globalAlpha = 0.5;
      if (s.shield > 0) { ctx.shadowColor = "#fff4d6"; ctx.shadowBlur = 36; ctx.strokeStyle = "rgba(255,244,214,.8)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py, R * 2, 0, 7); ctx.stroke(); ctx.shadowBlur = 0; }
      if (mode === "nile") {
        ctx.fillStyle = "#8a5a2a"; ctx.beginPath(); ctx.ellipse(px, py, R * 1.5, R, 0, 0, 7); ctx.fill();
        ctx.fillStyle = "#c9925a"; ctx.beginPath(); ctx.ellipse(px, py - 3, R * 1.2, R * 0.65, 0, 0, 7); ctx.fill();
        ctx.shadowColor = "#fff4d6"; ctx.shadowBlur = 20; ctx.fillStyle = "#fff4d6"; ctx.beginPath(); ctx.arc(px, py - 4, R * 0.35, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      } else {
        // a faceless walker made of light, with the people following
        for (let j = 0; j < 4; j++) { ctx.fillStyle = `rgba(255,244,214,${0.5 - j * 0.1})`; ctx.beginPath(); ctx.arc(px + Math.sin(s.t * 3 + j) * 8, py + R * (1.6 + j * 1.1), R * 0.55, 0, 7); ctx.fill(); }
        ctx.shadowColor = "#fff4d6"; ctx.shadowBlur = 24; ctx.fillStyle = "#fff4d6"; ctx.beginPath(); ctx.arc(px, py - R * 0.6, R * 0.5, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(px - R * 0.7, py + R); ctx.quadraticCurveTo(px, py - R * 0.4, px + R * 0.7, py + R); ctx.fill(); ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;
      // Pharaoh's army: a red glow rising from the bottom
      if (mode === "sea" && s.army > 0) {
        const gy = h - (s.army / 100) * h * 0.22;
        const gr = ctx.createLinearGradient(0, gy, 0, h); gr.addColorStop(0, "rgba(200,40,20,0)"); gr.addColorStop(1, `rgba(200,40,20,${0.25 + s.army / 200})`);
        ctx.fillStyle = gr; ctx.fillRect(0, gy, w, h - gy);
      }
      fx.current.draw(ctx, dt);
      if (s.hit) { ctx.fillStyle = `rgba(160,20,20,${s.hit * 0.4})`; ctx.fillRect(0, 0, w, h); }
      ctx.textBaseline = "alphabetic";
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && <Intro title={M.title} best={best} onStart={start} sub={M.sub} how={M.how} />}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[["Score", hud.score], ["Combo", `×${Math.floor(hud.combo)}`], hud.shield > 0 && ["Safe", "✓", "ok"], mode === "sea" ? ["Army", `${hud.army}%`] : ["Heart", "❤".repeat(Math.max(0, hud.lives))], ["Time", `${hud.left}s`]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ touchAction: "none", userSelect: "none" }} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title={result.won ? M.win : M.lose} line={M.line} score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.score)} />
          </div>
        )}
      </div>
    </div>
  );
}
