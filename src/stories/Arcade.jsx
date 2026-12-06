// Action games for the stories (canvas): they speed up, have lives and
// combos, and remember your best score. Mouse, touch and keyboard all work.
import { useRef, useState } from "react";
import { Hud, Intro, Over, makeFx, starsFor, useBest, useCanvasGame } from "./GameKit.jsx";

const rr = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];

function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }

/* =====================================================================
   1. A handful of earth (Adam): catch ONLY the colour that is called.
   ===================================================================== */
const EARTH = [["#f1e0b0", "white sand"], ["#d0532d", "red earth"], ["#4a2c18", "black soil"], ["#b07a48", "brown clay"]];
const EARTH_STARS = [200, 450, 750];

export function GatherGame({ onDone, seconds = 60 }) {
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ score: 0, lives: 3, combo: 1, left: seconds, want: 0 });
  const [best, submit] = useBest("gather");
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const fx = useRef(makeFx());

  const start = () => {
    g.current = { t: 0, score: 0, lives: 3, combo: 1, want: 0, wantT: 0, bowl: 0.5, items: [], spawn: 0, shake: 0, flash: 0, slow: 0, hudT: 0 };
    fx.current.clear(); setPhase("play");
  };
  const end = (why) => {
    g.current.done = true;
    const s = g.current.score;
    const isNew = submit(s);
    setResult({ score: s, why, stars: starsFor(s, EARTH_STARS), isNew });
    setPhase("over");
  };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    step(dt, ctx, w, h, input) {
      const s = g.current;
      // background
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#0d1730"); bg.addColorStop(0.7, "#3a2616"); bg.addColorStop(1, "#22140a");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      if (!s) return;
      const slowF = s.slow > 0 ? 0.45 : 1;
      if (dt && !s.done) {
        s.t += dt; s.slow = Math.max(0, s.slow - dt);
        const left = seconds - s.t;
        if (left <= 0 || s.lives <= 0) { end(s.lives <= 0 ? "lives" : "time"); return; }
        // the called colour changes every 6 seconds (faster later)
        s.wantT += dt;
        if (s.wantT > Math.max(3.5, 6 - s.t / 20)) { s.wantT = 0; let n; do n = Math.floor(Math.random() * 4); while (n === s.want); s.want = n; s.flash = 0.6; }
        // the bowl follows the pointer, or the arrow keys
        const k = input.keys;
        if (k.has("ArrowLeft") || k.has("a")) s.bowl -= dt * 1.4;
        else if (k.has("ArrowRight") || k.has("d")) s.bowl += dt * 1.4;
        else if (input.moved) s.bowl += (input.x - s.bowl) * Math.min(1, dt * 18);
        s.bowl = Math.max(0.06, Math.min(0.94, s.bowl));
        // spawn: faster and faster
        const level = 1 + s.t / 18;
        s.spawn -= dt;
        if (s.spawn <= 0) {
          s.spawn = Math.max(0.22, 0.7 / level);
          const r = Math.random();
          const kind = r < 0.16 + s.t / 400 ? "rock" : r > 0.985 ? "gold" : "grain";
          s.items.push({ kind, c: kind === "grain" ? (Math.random() < 0.45 ? s.want : Math.floor(Math.random() * 4)) : -1, x: rr(0.05, 0.95), y: -0.05, v: rr(0.25, 0.4) * level, rot: rr(0, 6), wob: rr(0, 6) });
        }
        const bx = s.bowl * w, by = h - 34, bw = Math.max(70, w * 0.13);
        for (let i = s.items.length - 1; i >= 0; i--) {
          const it = s.items[i];
          it.y += it.v * dt * slowF; it.rot += dt * 3; it.wob += dt * 4;
          const x = it.x * w + Math.sin(it.wob) * 6, y = it.y * h;
          if (y > by - 14 && y < by + 14 && Math.abs(x - bx) < bw / 2) {
            s.items.splice(i, 1);
            if (it.kind === "rock") { s.lives -= 1; s.combo = 1; s.shake = 0.35; fx.current.burst(x, y, "#8a8f98", 18); fx.current.text(x, y - 10, "💥", "#fff", 26); }
            else if (it.kind === "gold") { s.score += 50; s.slow = 4; fx.current.burst(x, y, "#ffd27a", 30, 220); fx.current.text(x, y - 10, "+50 slow time", "#ffd27a", 20); }
            else if (it.c === s.want) { const pts = 10 * s.combo; s.score += pts; s.combo = Math.min(6, s.combo + 0.5); fx.current.burst(x, y, EARTH[it.c][0], 12); fx.current.text(x, y - 10, `+${pts | 0}`); }
            else { s.score = Math.max(0, s.score - 15); s.combo = 1; fx.current.text(x, y - 10, "wrong colour −15", "#ff8a7a", 16); }
            continue;
          }
          if (y > h + 20) { if (it.kind === "grain" && it.c === s.want) s.combo = 1; s.items.splice(i, 1); }
        }
        s.shake = Math.max(0, s.shake - dt); s.flash = Math.max(0, s.flash - dt);
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ score: s.score | 0, lives: s.lives, combo: s.combo, left: Math.ceil(left), want: s.want }); }
      }
      ctx.save();
      if (s.shake) ctx.translate(rr(-6, 6), rr(-6, 6));
      // ground
      ctx.fillStyle = "#2b1a0e"; ctx.fillRect(0, h - 20, w, 20);
      // items
      for (const it of s.items) {
        const x = it.x * w + Math.sin(it.wob) * 6, y = it.y * h;
        ctx.save(); ctx.translate(x, y); ctx.rotate(it.rot);
        if (it.kind === "rock") {
          ctx.fillStyle = "#6b7078"; ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(-4, -15); ctx.lineTo(12, -10); ctx.lineTo(15, 6); ctx.lineTo(2, 15); ctx.lineTo(-13, 9); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = "#3a3d42"; ctx.lineWidth = 2; ctx.stroke();
        } else {
          const col = it.kind === "gold" ? "#ffd27a" : EARTH[it.c][0];
          ctx.shadowColor = col; ctx.shadowBlur = it.kind === "gold" ? 22 : (it.c === s.want ? 14 : 0);
          ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 12, 10, 0, 0, 7); ctx.fill();
          ctx.shadowBlur = 0; ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.arc(-4, -4, 3.5, 0, 7); ctx.fill();
        }
        ctx.restore();
      }
      // bowl
      const bx = s.bowl * w, by = h - 34, bw = Math.max(70, w * 0.13);
      ctx.fillStyle = EARTH[s.want][0]; ctx.shadowColor = EARTH[s.want][0]; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.moveTo(bx - bw / 2, by - 8); ctx.quadraticCurveTo(bx, by + 34, bx + bw / 2, by - 8); ctx.closePath(); ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = "#f3d58e"; ctx.lineWidth = 3; ctx.stroke();
      fx.current.draw(ctx, dt);
      ctx.restore();
      if (s.flash) { ctx.fillStyle = `rgba(255,255,255,${s.flash * 0.25})`; ctx.fillRect(0, 0, w, h); }
      if (s.slow) { ctx.fillStyle = "rgba(255,210,122,.08)"; ctx.fillRect(0, 0, w, h); }
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="A handful of earth" best={best} onStart={start}
          sub="Adam was created from earth gathered from all over the land, every colour. The colour you need keeps changing. Keep up."
          how={["Move the bowl with your finger, the mouse or ← →", "Catch only the colour that is called. Wrong colour = −15 and your combo breaks", "Rocks cost a life (3 lives). Golden grains slow time", "It gets faster every few seconds. 60 seconds"]} />
      )}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[["Catch", <span className="gk-want" style={{ background: EARTH[hud.want][0] }}>{EARTH[hud.want][1]}</span>, "big"], ["Score", hud.score], ["Combo", `×${Math.floor(hud.combo)}`], ["Lives", "❤".repeat(Math.max(0, hud.lives))], ["Time", `${hud.left}s`]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ cursor: "none", touchAction: "none" }} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title={result.why === "lives" ? "Out of lives" : "Time!"} line="Allah created mankind from every kind of earth: that is why the children of Adam come in every colour, and none is better except by taqwa."
              score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.score)} />
          </div>
        )}
      </div>
    </div>
  );
}

/* =====================================================================
   2. Guard your heart (Adam): turn the shield to block the whispers, but
   let the light (dhikr, salah...) through to the heart.
   ===================================================================== */
const BAD = ["Envy", "Pride", "Lie", "Give up", "Show off", "Anger", "Laziness", "Backbite", "Greed", "Despair"];
const GOOD = ["Dhikr", "Salah", "Qur'an", "Sabr", "Du'a", "Kindness"];
const HEART_STARS = [250, 550, 900];

export function WhispersGame({ onDone, seconds = 60 }) {
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ score: 0, lives: 3, combo: 1, left: seconds });
  const [best, submit] = useBest("whispers");
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const fx = useRef(makeFx());
  const start = () => { g.current = { t: 0, score: 0, lives: 3, combo: 1, ang: -Math.PI / 2, items: [], spawn: 0.6, hit: 0, glow: 0, hudT: 0 }; fx.current.clear(); setPhase("play"); };
  const end = () => { g.current.done = true; const s = g.current.score; const isNew = submit(s); setResult({ score: s, stars: starsFor(s, HEART_STARS), isNew, lives: g.current.lives }); setPhase("over"); };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    step(dt, ctx, w, h, input) {
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.2;
      const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.7);
      bg.addColorStop(0, "#1a2340"); bg.addColorStop(1, "#05070f");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      const s = g.current;
      if (!s) return;
      if (dt && !s.done) {
        s.t += dt;
        const left = seconds - s.t;
        if (left <= 0 || s.lives <= 0) { end(); return; }
        // aim: pointer angle from the centre, or ← → to turn
        const k = input.keys;
        if (k.has("ArrowLeft") || k.has("a")) s.ang -= dt * 4.2;
        else if (k.has("ArrowRight") || k.has("d")) s.ang += dt * 4.2;
        else if (input.moved) {
          const want = Math.atan2(input.y * h - cy, input.x * w - cx);
          let d = want - s.ang; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
          s.ang += d * Math.min(1, dt * 16);
        }
        const level = 1 + s.t / 15;
        s.spawn -= dt;
        if (s.spawn <= 0) {
          s.spawn = Math.max(0.32, 1.1 / level);
          const good = Math.random() < 0.28;
          const a = rr(0, Math.PI * 2), dist = Math.hypot(w, h) / 2 + 30;
          s.items.push({ good, word: good ? pick(GOOD) : pick(BAD), a, d: dist, v: rr(70, 110) * Math.min(2.3, level ** 0.8), zig: !good && s.t > 20 && Math.random() < 0.4, ph: rr(0, 6) });
        }
        const shieldR = R * 1.55, half = 0.5;
        for (let i = s.items.length - 1; i >= 0; i--) {
          const it = s.items[i];
          it.d -= it.v * dt; it.ph += dt * 5;
          if (it.zig) it.a += Math.sin(it.ph) * dt * 0.9;
          let diff = it.a - s.ang; while (diff > Math.PI) diff -= Math.PI * 2; while (diff < -Math.PI) diff += Math.PI * 2;
          const x = cx + Math.cos(it.a) * it.d, y = cy + Math.sin(it.a) * it.d;
          if (it.d <= shieldR && it.d > shieldR - 16 && Math.abs(diff) < half) {
            s.items.splice(i, 1);
            if (it.good) { s.combo = 1; s.score = Math.max(0, s.score - 20); fx.current.text(x, y, "you blocked the light −20", "#ff9a8a", 15); }
            else { const pts = 10 * Math.floor(s.combo); s.score += pts; s.combo = Math.min(8, s.combo + 0.34); fx.current.burst(x, y, "#9fb4ff", 14); fx.current.text(x, y, `أعوذ بالله +${pts}`, "#cfe0ff", 16); }
            continue;
          }
          if (it.d <= R * 0.55) {
            s.items.splice(i, 1);
            if (it.good) { s.score += 15; s.glow = 0.5; fx.current.burst(cx, cy, "#ffd27a", 16); fx.current.text(cx, cy - R, `${it.word} +15`, "#ffd27a", 16); }
            else { s.lives -= 1; s.combo = 1; s.hit = 0.4; fx.current.burst(cx, cy, "#2a0f0a", 20); }
          }
        }
        s.hit = Math.max(0, s.hit - dt); s.glow = Math.max(0, s.glow - dt);
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ score: s.score, lives: s.lives, combo: s.combo, left: Math.ceil(left) }); }
      }
      // heart
      ctx.save(); ctx.translate(cx, cy);
      const beat = 1 + Math.sin(s.t * 6) * 0.04 + s.glow * 0.2;
      ctx.scale(beat, beat);
      ctx.shadowColor = s.hit ? "#ff3b3b" : "#ffd27a"; ctx.shadowBlur = 30 + s.glow * 40;
      ctx.fillStyle = s.hit ? "#8a2a2a" : "#fff4d6";
      const r = R * 0.45;
      ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.6, -r * 1.3, 0, -r * 0.45); ctx.bezierCurveTo(r * 0.6, -r * 1.3, r * 1.6, -r * 0.2, 0, r * 0.9); ctx.fill();
      ctx.restore(); ctx.shadowBlur = 0;
      // shield arc
      const shieldR = R * 1.55;
      ctx.strokeStyle = "#f3d58e"; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.shadowColor = "#f3d58e"; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.arc(cx, cy, shieldR, s.ang - 0.5, s.ang + 0.5); ctx.stroke(); ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(243,213,142,.12)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, shieldR, 0, 7); ctx.stroke();
      // whispers and lights
      ctx.font = `700 ${Math.max(11, w * 0.014)}px "Plus Jakarta Sans", system-ui, sans-serif`; ctx.textAlign = "center";
      for (const it of s.items) {
        const x = cx + Math.cos(it.a) * it.d, y = cy + Math.sin(it.a) * it.d;
        if (it.good) {
          ctx.shadowColor = "#ffd27a"; ctx.shadowBlur = 18; ctx.fillStyle = "#fff1c2"; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
          ctx.fillStyle = "#ffd27a"; ctx.fillText(it.word, x, y - 16);
        } else {
          for (let j = 0; j < 4; j++) { ctx.fillStyle = `rgba(60,20,30,${0.5 - j * 0.1})`; ctx.beginPath(); ctx.arc(x - Math.cos(it.a) * j * 8, y - Math.sin(it.a) * j * 8, 12 - j * 2, 0, 7); ctx.fill(); }
          ctx.fillStyle = "#c86b6b"; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
          ctx.fillStyle = "#ff9a8a"; ctx.fillText(it.word, x, y - 16);
        }
      }
      fx.current.draw(ctx, dt);
      if (s.hit) { ctx.fillStyle = `rgba(160,20,20,${s.hit * 0.4})`; ctx.fillRect(0, 0, w, h); }
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="Guard your heart" best={best} onStart={start}
          sub="Shaytan said he would come at people from in front, behind, right and left (7:17). Block the whispers, but don't block the good."
          how={["Aim the shield with your finger or mouse (or ← →)", "Block the red whispers: every block in a row raises your combo", "Let the golden lights (Dhikr, Salah, Du'a…) reach your heart: +15. Blocking them costs 20", "3 whispers in your heart and it's over. It gets faster, and some whispers zig-zag"]} />
      )}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[["Score", hud.score], ["Combo", `×${Math.floor(hud.combo)}`], ["Heart", "❤".repeat(Math.max(0, hud.lives))], ["Time", `${hud.left}s`]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ touchAction: "none" }} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title={result.lives > 0 ? "Your heart held" : "The whispers got in"} line="Seek refuge in Allah from Shaytan, and keep your heart busy with what is good."
              score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.score)} />
          </div>
        )}
      </div>
    </div>
  );
}

/* =====================================================================
   3. Hold firm (patience): keep your lamp inside the moving band.
   Hold to rise, let go to fall. Fill the bar before time runs out.
   ===================================================================== */
const TEMPT = ["Give up", "It's too hard", "Nobody listens", "Just stop", "Why bother?", "Complain", "Skip it", "They're laughing at you"];

export function SteadyGame({ onDone, seconds = 45 }) {
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ fill: 0, left: seconds, inZone: false });
  const [best, submit] = useBest("steady", true);
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const start = () => { g.current = { t: 0, y: 0.5, v: 0, zone: 0.5, zv: 0, size: 0.3, fill: 0, tempt: null, temptT: 2.5, hudT: 0, trail: [] }; setPhase("play"); };
  const end = (won) => {
    g.current.done = true;
    const t = Math.round(g.current.t * 10) / 10;
    const isNew = won ? submit(t) : false;
    setResult({ won, t, fill: Math.round(g.current.fill), stars: won ? starsFor(t, [45, 32, 24], true) : 0, isNew });
    setPhase("over");
  };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    aspect: 16 / 9,
    step(dt, ctx, w, h, input) {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#0b1226"); bg.addColorStop(1, "#1d1407");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      const s = g.current;
      if (!s) return;
      if (dt && !s.done) {
        s.t += dt;
        const holding = input.down || input.keys.has(" ") || input.keys.has("ArrowUp") || input.keys.has("w");
        s.v += (holding ? -1.7 : 1.4) * dt; s.v = Math.max(-0.7, Math.min(0.7, s.v * 0.99)); s.y += s.v * dt;
        if (s.y < 0.04) { s.y = 0.04; s.v = 0; } if (s.y > 0.96) { s.y = 0.96; s.v = 0; }
        // the band wanders, faster and narrower as time goes on
        const lvl = 1 + s.t / 15;
        s.zv += rr(-1, 1) * dt * 2.2 * lvl; s.zv *= 0.97; s.zone += s.zv * dt;
        if (s.zone < 0.18 || s.zone > 0.82) { s.zv *= -0.8; s.zone = Math.max(0.18, Math.min(0.82, s.zone)); }
        s.size = Math.max(0.14, 0.3 - s.t * 0.004);
        // temptations jolt the band
        s.temptT -= dt;
        if (s.temptT <= 0) { s.temptT = rr(2, 3.5) / Math.min(1.8, lvl); s.tempt = { w: pick(TEMPT), x: rr(0.12, 0.6), y: rr(0.15, 0.85), t: 1.4 }; s.zv += rr(-1, 1) > 0 ? 0.9 : -0.9; }
        if (s.tempt) { s.tempt.t -= dt; if (s.tempt.t <= 0) s.tempt = null; }
        const inZone = Math.abs(s.y - s.zone) < s.size / 2;
        s.fill = Math.max(0, Math.min(100, s.fill + (inZone ? 9 : -6) * dt));
        s.trail.push(s.y); if (s.trail.length > 60) s.trail.shift();
        if (s.fill >= 100) { end(true); return; }
        if (s.t >= seconds) { end(false); return; }
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ fill: Math.round(s.fill), left: Math.ceil(seconds - s.t), inZone }); }
      }
      const lx = w * 0.78;
      // band
      const zy = s.zone * h, zh = s.size * h;
      const inZone = Math.abs(s.y - s.zone) < s.size / 2;
      ctx.fillStyle = inZone ? "rgba(92,199,150,.28)" : "rgba(243,213,142,.14)";
      roundRect(ctx, lx - 70, zy - zh / 2, 140, zh, 16); ctx.fill();
      ctx.strokeStyle = inZone ? "#5cc796" : "rgba(243,213,142,.5)"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.font = '700 12px "Plus Jakarta Sans", system-ui'; ctx.textAlign = "center"; ctx.fillText("SABR", lx, zy + 4);
      // trail
      ctx.strokeStyle = "rgba(255,210,122,.35)"; ctx.lineWidth = 3; ctx.beginPath();
      s.trail.forEach((y, i) => { const x = lx - (s.trail.length - i) * 5; i ? ctx.lineTo(x, y * h) : ctx.moveTo(x, y * h); }); ctx.stroke();
      // lamp
      const y = s.y * h, flick = 1 + Math.sin(s.t * 20) * 0.08;
      ctx.shadowColor = "#ffb347"; ctx.shadowBlur = inZone ? 40 : 14;
      ctx.fillStyle = "#ffd27a"; ctx.beginPath(); ctx.ellipse(lx, y - 10 * flick, 7, 14 * flick, 0, 0, 7); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = "#8a5a35"; ctx.beginPath(); ctx.ellipse(lx, y + 6, 22, 8, 0, 0, 7); ctx.fill();
      // temptation
      if (s.tempt) {
        ctx.globalAlpha = Math.min(1, s.tempt.t * 2); ctx.fillStyle = "#ff9a8a"; ctx.font = `800 ${Math.max(16, w * 0.026)}px "Plus Jakarta Sans", system-ui`; ctx.textAlign = "left";
        ctx.fillText(`"${s.tempt.w}"`, s.tempt.x * w, s.tempt.y * h); ctx.globalAlpha = 1;
      }
      // patience bar
      ctx.fillStyle = "rgba(255,255,255,.1)"; roundRect(ctx, 20, h - 26, w * 0.5, 12, 6); ctx.fill();
      ctx.fillStyle = "#5cc796"; roundRect(ctx, 20, h - 26, (w * 0.5 * s.fill) / 100, 12, 6); ctx.fill();
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="Hold firm" best={best} unit="s" onStart={start}
          sub="Patience isn't sitting still. It is holding on, again and again, while everything pushes you to quit."
          how={["Press and hold (or Space / ↑) to lift the lamp, let go to let it fall", "Keep it inside the green SABR band to fill your patience bar", "The band drifts, shrinks, and every temptation shoves it", "Fill the bar before 45 seconds. Faster = more stars"]} />
      )}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[["Patience", `${hud.fill}%`, hud.inZone ? "ok" : ""], ["Time", `${hud.left}s`]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ touchAction: "none", userSelect: "none" }} onContextMenu={(e) => e.preventDefault()} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title={result.won ? "You held firm" : "Not this time"} line={result.won ? "“Indeed, Allah is with the patient.” (2:153)" : `You reached ${result.fill}%. Patience takes practice.`}
              score={result.won ? result.t : `${result.fill}%`} unit={result.won ? "s" : ""} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.fill)} />
          </div>
        )}
      </div>
    </div>
  );
}
