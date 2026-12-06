// Two more action games, for Yusuf and Ayyub. Same kit as Arcade.jsx: a start
// screen, a canvas, lives, combos, a timer, stars and a saved best score.
import { useRef, useState } from "react";
import { Intro, Over, Hud, useBest, starsFor, useCanvasGame, makeFx } from "./GameKit.jsx";

const rr = (a, b) => a + Math.random() * (b - a);
const FONT = '"Plus Jakarta Sans", system-ui, sans-serif';

/* =====================================================================
   1. Seven years (Yusuf, 12:47-48). Fat years: move the cart to catch the
   falling sheaves into the store; dodge the locusts. Lean years: hungry
   travellers arrive; tap each one before their patience runs out to give
   them a sack. Feed as many as you can with what you saved.
   ===================================================================== */
const GRANARY_STARS = [12, 22, 32];
const FAT = 24, LEAN = 30;

export function GranaryGame({ onDone }) {
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ store: 0, fed: 0, lives: 3, year: 1, lean: false });
  const [best, submit] = useBest("granary");
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const fx = useRef(makeFx());
  const start = () => { g.current = { t: 0, x: 0.5, store: 0, fed: 0, lives: 3, items: [], spawn: 0.4, people: [], pspawn: 1, combo: 0, hit: 0, hudT: 0, tapped: false }; fx.current.clear(); setPhase("play"); };
  const end = () => { const s = g.current; s.done = true; const isNew = submit(s.fed); setResult({ fed: s.fed, left: s.store, stars: starsFor(s.fed, GRANARY_STARS), isNew, lives: s.lives }); setPhase("over"); };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    step(dt, ctx, w, h, input) {
      const s = g.current;
      const lean = s && s.t >= FAT;
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      if (lean) { bg.addColorStop(0, "#3a1a08"); bg.addColorStop(1, "#c2703a"); } else { bg.addColorStop(0, "#2b5f8f"); bg.addColorStop(1, "#f0c98a"); }
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      // ground: green fields, then cracked earth
      ctx.fillStyle = lean ? "#8a5a2a" : "#5a8a3a"; ctx.fillRect(0, h * 0.86, w, h * 0.14);
      if (!s) return;
      const cartY = h * 0.82, cartW = Math.max(70, w * 0.13);
      if (dt && !s.done) {
        s.t += dt;
        if (s.t >= FAT + LEAN || s.lives <= 0) { end(); return; }
        if (!lean) {
          // move the cart (pointer or ← →)
          const k = input.keys;
          if (k.has("ArrowLeft") || k.has("a")) s.x -= dt * 1.2;
          else if (k.has("ArrowRight") || k.has("d")) s.x += dt * 1.2;
          else if (input.moved) s.x += (input.x - s.x) * Math.min(1, dt * 14);
          s.x = Math.max(0.06, Math.min(0.94, s.x));
          const lvl = 1 + s.t / 10;
          s.spawn -= dt;
          if (s.spawn <= 0) {
            s.spawn = Math.max(0.28, 0.75 / lvl);
            const bad = Math.random() < 0.18 + s.t * 0.01;
            s.items.push({ bad, x: rr(0.05, 0.95), y: -0.05, v: rr(0.32, 0.45) * Math.min(2, lvl ** 0.7), wob: rr(0, 6) });
          }
          for (let i = s.items.length - 1; i >= 0; i--) {
            const it = s.items[i];
            it.y += it.v * dt; it.wob += dt * 4;
            if (it.bad) it.x += Math.sin(it.wob) * dt * 0.25;
            const px = it.x * w, py = it.y * h;
            if (py > cartY - 18 && py < cartY + 14 && Math.abs(px - s.x * w) < cartW / 2) {
              s.items.splice(i, 1);
              if (it.bad) { s.lives -= 1; s.combo = 0; s.hit = 0.4; fx.current.burst(px, py, "#3a2a1a", 18); fx.current.text(px, py - 20, "locusts!", "#ff9a8a"); }
              else { s.combo += 1; const n = s.combo >= 8 ? 2 : 1; s.store += n; fx.current.burst(px, py, "#ffd27a", 10); fx.current.text(px, py - 20, n > 1 ? "+2 combo" : "+1", "#ffd27a", 15); }
              continue;
            }
            if (it.y > 1.05) { s.items.splice(i, 1); if (!it.bad) s.combo = 0; }
          }
        } else {
          s.items.length = 0;
          // travellers arrive; tap them to feed (one sack each)
          s.pspawn -= dt;
          const lt = s.t - FAT;
          if (s.pspawn <= 0 && s.people.length < 5) {
            s.pspawn = Math.max(0.55, 1.5 - lt * 0.03);
            s.people.push({ x: rr(0.08, 0.92), y: rr(0.25, 0.72), life: Math.max(1.7, 3.6 - lt * 0.06), max: Math.max(1.7, 3.6 - lt * 0.06) });
          }
          if (input.down && !s.tapped) {
            s.tapped = true;
            const tx = input.x, ty = input.y;
            let hitIdx = -1;
            s.people.forEach((p, i) => { if (Math.hypot((p.x - tx) * w, (p.y - ty) * h) < Math.max(36, w * 0.05)) hitIdx = i; });
            if (hitIdx >= 0) {
              const p = s.people[hitIdx];
              if (s.store > 0) { s.store -= 1; s.fed += 1; s.people.splice(hitIdx, 1); fx.current.burst(p.x * w, p.y * h, "#5cc796", 14); fx.current.text(p.x * w, p.y * h - 30, "fed +1", "#9be3bf"); }
              else fx.current.text(p.x * w, p.y * h - 30, "the store is empty!", "#ff9a8a");
            }
          }
          if (!input.down) s.tapped = false;
          for (let i = s.people.length - 1; i >= 0; i--) {
            const p = s.people[i]; p.life -= dt;
            if (p.life <= 0) { s.people.splice(i, 1); s.lives -= 1; s.hit = 0.4; fx.current.text(p.x * w, p.y * h, "went hungry", "#ff9a8a"); }
          }
        }
        s.hit = Math.max(0, s.hit - dt);
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ store: s.store, fed: s.fed, lives: s.lives, year: lean ? Math.min(7, 1 + Math.floor((s.t - FAT) / (LEAN / 7))) : Math.min(7, 1 + Math.floor(s.t / (FAT / 7))), lean }); }
      }
      // storehouse in the corner, filling up
      const sx = w * 0.9, sy = h * 0.86, sh = h * 0.28;
      ctx.fillStyle = "#b08a5a"; ctx.beginPath(); ctx.moveTo(sx - 46, sy); ctx.lineTo(sx - 46, sy - sh * 0.7); ctx.quadraticCurveTo(sx, sy - sh * 1.05, sx + 46, sy - sh * 0.7); ctx.lineTo(sx + 46, sy); ctx.fill();
      const fill = Math.min(1, s.store / 40);
      ctx.fillStyle = "#e6c24a"; ctx.fillRect(sx - 30, sy - sh * 0.62 * fill, 60, sh * 0.62 * fill);
      ctx.fillStyle = "#fff"; ctx.font = `800 ${Math.max(12, w * 0.018)}px ${FONT}`; ctx.textAlign = "center"; ctx.fillText(s.store, sx, sy - sh * 0.75);
      if (!lean) {
        // falling sheaves and locusts
        ctx.font = `${Math.max(22, w * 0.04)}px serif`;
        for (const it of s.items) ctx.fillText(it.bad ? "🦗" : "🌾", it.x * w, it.y * h);
        // cart
        const cx = s.x * w;
        ctx.fillStyle = "#6b4a2e"; ctx.fillRect(cx - cartW / 2, cartY - 14, cartW, 22);
        ctx.fillStyle = "#3a2a1a"; ctx.beginPath(); ctx.arc(cx - cartW / 3, cartY + 12, 9, 0, 7); ctx.arc(cx + cartW / 3, cartY + 12, 9, 0, 7); ctx.fill();
        if (s.combo >= 3) { ctx.fillStyle = "#ffd27a"; ctx.font = `800 ${Math.max(12, w * 0.016)}px ${FONT}`; ctx.fillText(`×${s.combo}`, cx, cartY - 24); }
      } else {
        for (const p of s.people) {
          const px = p.x * w, py = p.y * h, r = Math.max(26, w * 0.035);
          ctx.strokeStyle = p.life / p.max > 0.35 ? "#5cc796" : "#ff6b5a"; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(px, py, r + 8, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * p.life) / p.max); ctx.stroke();
          ctx.font = `${r * 1.3}px serif`; ctx.textAlign = "center"; ctx.fillText("👤", px, py + r * 0.45);
        }
      }
      fx.current.draw(ctx, dt);
      if (s.hit) { ctx.fillStyle = `rgba(160,20,20,${s.hit * 0.4})`; ctx.fillRect(0, 0, w, h); }
      // banner when the lean years start
      const since = s.t - FAT;
      if (since > 0 && since < 2) { ctx.globalAlpha = 1 - since / 2; ctx.fillStyle = "#fff4d6"; ctx.font = `800 ${Math.max(20, w * 0.04)}px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("The seven hard years begin", w / 2, h * 0.4); ctx.globalAlpha = 1; }
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="Seven years" best={best} onStart={start} unit=" fed"
          sub="Yusuf's plan saved Egypt: store the harvest in the good years, share it in the hard ones (12:47-48)."
          how={["Years of plenty: move the cart (finger, mouse or ← →) to catch the 🌾 sheaves", "Dodge the 🦗 locusts, they cost a life. 8 catches in a row = double grain", "Years of hunger: tap each traveller before their ring runs out to give a sack", "Every traveller who goes hungry costs a life. Feed as many as you can"]} />
      )}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[[hud.lean ? "Hard year" : "Good year", `${hud.year}/7`, hud.lean ? "" : "ok"], ["Store", hud.store], ["Fed", hud.fed], ["Lives", "❤".repeat(Math.max(0, hud.lives))]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ touchAction: "none", userSelect: "none" }} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title={result.lives > 0 ? "Egypt survived the famine" : "The store ran dry"} line="“Leave it in its ears, except a little that you eat.” (12:47)"
              score={result.fed} unit=" fed" stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.fed)} />
          </div>
        )}
      </div>
    </div>
  );
}

/* =====================================================================
   2. Golden locusts (Ayyub, Bukhari 3391). Swipe or tap to catch the
   golden locusts as they dart across; avoid the grey "complaints". Every
   so often a "الحمد لله" light appears: catch it to double your points
   for a few seconds, because gratitude multiplies blessings.
   ===================================================================== */
const LOCUST_STARS = [300, 650, 1000];
const COMPLAIN = ["Why me?", "Not fair", "Never enough", "I deserve more", "Ugh"];

export function LocustsGame({ onDone, seconds = 45 }) {
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ score: 0, lives: 3, left: seconds, boost: 0, combo: 1 });
  const [best, submit] = useBest("locusts");
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const fx = useRef(makeFx());
  const start = () => { g.current = { t: 0, score: 0, lives: 3, items: [], spawn: 0.3, boost: 0, combo: 1, hit: 0, hudT: 0, trail: [], thanks: 6 }; fx.current.clear(); setPhase("play"); };
  const end = () => { const s = g.current; s.done = true; const isNew = submit(s.score); setResult({ score: s.score, stars: starsFor(s.score, LOCUST_STARS), isNew, lives: s.lives }); setPhase("over"); };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    step(dt, ctx, w, h, input) {
      const s = g.current;
      const bg = ctx.createRadialGradient(w / 2, h, 20, w / 2, h, Math.max(w, h));
      bg.addColorStop(0, s?.boost ? "#6a4a12" : "#3a2a0a"); bg.addColorStop(1, "#0b0a14");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      if (!s) return;
      if (dt && !s.done) {
        s.t += dt;
        const left = seconds - s.t;
        if (left <= 0 || s.lives <= 0) { end(); return; }
        const lvl = 1 + s.t / 12;
        s.spawn -= dt;
        if (s.spawn <= 0) {
          s.spawn = Math.max(0.18, 0.55 / lvl);
          const bad = Math.random() < 0.22;
          const fromLeft = Math.random() < 0.5;
          s.items.push({ kind: bad ? "bad" : "gold", word: bad ? COMPLAIN[Math.floor(Math.random() * COMPLAIN.length)] : "", x: fromLeft ? -0.05 : 1.05, y: rr(0.12, 0.85), vx: (fromLeft ? 1 : -1) * rr(0.18, 0.3) * Math.min(2.4, lvl ** 0.8), ph: rr(0, 6), amp: rr(0.02, 0.08) });
        }
        s.thanks -= dt;
        if (s.thanks <= 0) { s.thanks = rr(7, 10); s.items.push({ kind: "thanks", x: rr(0.2, 0.8), y: -0.05, vx: 0, vy: 0.16, ph: 0, amp: 0.03 }); }
        // the net follows the pointer while pressed (or hovering with a mouse)
        if (input.moved) { s.trail.push({ x: input.x * w, y: input.y * h, t: 0.25 }); }
        s.trail.forEach((p) => (p.t -= dt)); s.trail = s.trail.filter((p) => p.t > 0).slice(-14);
        const catching = input.down || input.moved;
        input.moved = false;
        const R = Math.max(30, w * 0.045);
        for (let i = s.items.length - 1; i >= 0; i--) {
          const it = s.items[i];
          it.ph += dt * 6; it.x += (it.vx || 0) * dt; it.y += (it.vy || 0) * dt + Math.sin(it.ph) * it.amp * dt * 4;
          const px = it.x * w, py = it.y * h;
          const near = catching && s.trail.length && Math.hypot(px - s.trail[s.trail.length - 1].x, py - s.trail[s.trail.length - 1].y) < R;
          if (near) {
            s.items.splice(i, 1);
            if (it.kind === "gold") { const pts = 10 * Math.floor(s.combo) * (s.boost > 0 ? 2 : 1); s.score += pts; s.combo = Math.min(6, s.combo + 0.25); fx.current.burst(px, py, "#ffd27a", 12); fx.current.text(px, py - 16, `+${pts}`, "#ffd27a", 15); }
            else if (it.kind === "thanks") { s.boost = 5; fx.current.burst(px, py, "#fff4d6", 30, 260); fx.current.text(px, py - 20, "الحمد لله ×2", "#fff4d6", 20); }
            else { s.lives -= 1; s.combo = 1; s.hit = 0.4; fx.current.burst(px, py, "#555", 16); fx.current.text(px, py - 16, "complaining −❤", "#ff9a8a", 15); }
            continue;
          }
          if (it.x < -0.1 || it.x > 1.1 || it.y > 1.1) { s.items.splice(i, 1); if (it.kind === "gold") s.combo = Math.max(1, s.combo - 0.5); }
        }
        s.boost = Math.max(0, s.boost - dt); s.hit = Math.max(0, s.hit - dt);
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ score: s.score, lives: s.lives, left: Math.ceil(left), boost: s.boost, combo: s.combo }); }
      }
      // items
      ctx.textAlign = "center";
      for (const it of s.items) {
        const px = it.x * w, py = it.y * h;
        if (it.kind === "gold") {
          ctx.shadowColor = "#ffd27a"; ctx.shadowBlur = 16; ctx.font = `${Math.max(20, w * 0.035)}px serif`;
          ctx.save(); ctx.translate(px, py); if (it.vx < 0) ctx.scale(-1, 1); ctx.fillText("🦗", 0, 0); ctx.restore(); ctx.shadowBlur = 0;
        } else if (it.kind === "thanks") {
          ctx.shadowColor = "#fff4d6"; ctx.shadowBlur = 30; ctx.fillStyle = "#fff4d6"; ctx.beginPath(); ctx.arc(px, py, 22 + Math.sin(it.ph) * 3, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
          ctx.fillStyle = "#3a2a0a"; ctx.font = `700 14px "Amiri", serif`; ctx.fillText("الحمد لله", px, py + 5);
        } else {
          ctx.fillStyle = "rgba(120,120,130,.85)"; ctx.beginPath(); ctx.arc(px, py, 16, 0, 7); ctx.fill();
          ctx.fillStyle = "#c9c9d1"; ctx.font = `700 ${Math.max(11, w * 0.015)}px ${FONT}`; ctx.fillText(it.word, px, py - 22);
        }
      }
      // the net's trail
      if (s.trail.length > 1) {
        ctx.strokeStyle = s.boost ? "#fff4d6" : "rgba(255,210,122,.7)"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath();
        s.trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
      }
      fx.current.draw(ctx, dt);
      if (s.hit) { ctx.fillStyle = `rgba(160,20,20,${s.hit * 0.4})`; ctx.fillRect(0, 0, w, h); }
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="Golden locusts" best={best} onStart={start}
          sub="Golden locusts fell on Ayyub, and he gathered them, saying: I can never have enough of Your blessing (Bukhari 3391)."
          how={["Swipe (or move the mouse) through the 🦗 golden locusts to catch them", "Don't touch the grey complaints: each one costs a heart", "Catch the الحمد لله light to double your points for 5 seconds", "Missing locusts breaks your combo. It gets faster"]} />
      )}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[["Score", hud.score], ["Combo", `×${Math.floor(hud.combo)}`], hud.boost > 0 && ["Thanks", "×2", "ok"], ["Heart", "❤".repeat(Math.max(0, hud.lives))], ["Time", `${hud.left}s`]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ touchAction: "none", userSelect: "none" }} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title={result.lives > 0 ? "A blessed harvest" : "Too much complaining"} line="Patient in hardship, grateful in ease. That was Ayyub."
              score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.score)} />
          </div>
        )}
      </div>
    </div>
  );
}

