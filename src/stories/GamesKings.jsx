// Two action games for Dawud and Sulayman, built on the same kit as the other
// arcade games (GameKit.jsx): start screen, canvas, lives, stars and a saved
// best score. People are silhouettes only.
import { useRef, useState } from "react";
import { Intro, Over, Hud, useBest, starsFor, useCanvasGame, makeFx } from "./GameKit.jsx";

const rr = (a, b) => a + Math.random() * (b - a);
const FONT = '"Plus Jakarta Sans", system-ui, sans-serif';

// A faceless silhouette (head + robe), drawn on a canvas.
function silhouette(ctx, x, y, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y - h * 0.86, h * 0.12, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - h * 0.2, y); ctx.quadraticCurveTo(x - h * 0.16, y - h * 0.5, x - h * 0.08, y - h * 0.72); ctx.lineTo(x + h * 0.08, y - h * 0.72); ctx.quadraticCurveTo(x + h * 0.16, y - h * 0.5, x + h * 0.2, y); ctx.fill();
}

/* =====================================================================
   1. The sling (Dawud, 2:251). Pull back from Dawud and let go to sling a
   stone. Jalut paces behind his shield-bearers; the only weak spot is the
   gap under his helmet. Shields block. The wind changes every throw.
   Three clean hits bring him down; you have 10 stones.
   ===================================================================== */
const SLING_STARS = [150, 300, 450];

export function SlingGame({ onDone }) {
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ stones: 10, hits: 0, score: 0, wind: 0 });
  const [best, submit] = useBest("sling");
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const fx = useRef(makeFx());
  const start = () => { g.current = { t: 0, stones: 10, hits: 0, score: 0, wind: rr(-0.25, 0.25), shot: null, drag: null, jx: 0.78, jdir: 1, shields: [{ y: 0, ph: 0 }, { y: 0, ph: 2 }], hudT: 0, wasDown: false, fall: 0, combo: 0 }; fx.current.clear(); setPhase("play"); };
  const end = (won) => { const s = g.current; s.done = true; const final = s.score + (won ? s.stones * 40 : 0); const isNew = submit(final); setResult({ score: final, won, stars: starsFor(final, SLING_STARS), isNew }); setPhase("over"); };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    step(dt, ctx, w, h, input) {
      const s = g.current;
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#1a1030"); sky.addColorStop(1, "#c2703a");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#6b4a2e"; ctx.beginPath(); ctx.moveTo(0, h * 0.86); ctx.quadraticCurveTo(w * 0.5, h * 0.8, w, h * 0.86); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      if (!s) return;
      const gy = h * 0.86, dx = w * 0.12, dy = gy - h * 0.18;
      const GH = h * 0.52; // Jalut's height
      if (dt && !s.done) {
        s.t += dt;
        // Jalut paces; faster after each hit
        s.jx += s.jdir * dt * (0.04 + s.hits * 0.03);
        if (s.jx > 0.88) s.jdir = -1; if (s.jx < 0.66) s.jdir = 1;
        s.shields.forEach((sh, i) => { sh.ph += dt * (1.4 + i * 0.5 + s.hits * 0.4); sh.y = Math.sin(sh.ph); });
        // aiming: press and drag back, release to throw
        if (input.down && !s.wasDown && !s.shot) s.drag = { x: input.x * w, y: input.y * h };
        if (!input.down && s.wasDown && s.drag && !s.shot) {
          const vx = (s.drag.x - input.x * w) * 3.2, vy = (s.drag.y - input.y * h) * 3.2;
          if (Math.hypot(vx, vy) > 60 && s.stones > 0) { s.shot = { x: dx, y: dy, vx, vy }; s.stones -= 1; }
          s.drag = null;
        }
        s.wasDown = input.down;
        if (s.shot) {
          const p = s.shot;
          p.vy += h * 1.1 * dt; p.vx += s.wind * w * 0.6 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          const jx = s.jx * w;
          // shields in front of Jalut
          let blocked = false;
          s.shields.forEach((sh, i) => {
            const sx = jx - w * (0.1 + i * 0.07), sy = gy - h * 0.32 + sh.y * h * 0.12;
            if (Math.abs(p.x - sx) < w * 0.022 && Math.abs(p.y - sy) < h * 0.09) blocked = true;
          });
          const headY = gy - GH * 0.8;
          if (blocked) { fx.current.burst(p.x, p.y, "#c9ccd4", 12); fx.current.text(p.x, p.y - 20, "blocked", "#cfd6e6"); s.combo = 0; s.shot = null; }
          else if (Math.abs(p.x - jx) < GH * 0.07 && Math.abs(p.y - headY) < GH * 0.06) {
            s.hits += 1; s.combo += 1; const pts = 100 + s.combo * 25; s.score += pts; s.fall = 0.6;
            fx.current.burst(p.x, p.y, "#fff4d6", 26, 240); fx.current.text(p.x, p.y - 30, `+${pts}`, "#ffd27a", 22);
            s.shot = null;
            if (s.hits >= 3) { end(true); return; }
          } else if (Math.abs(p.x - jx) < GH * 0.14 && p.y > headY && p.y < gy) {
            s.score += 10; s.combo = 0; fx.current.burst(p.x, p.y, "#8a8a8a", 10); fx.current.text(p.x, p.y - 20, "armour +10", "#cfd6e6"); s.shot = null;
          } else if (p.y > gy || p.x > w + 40 || p.x < -40) { s.combo = 0; s.shot = null; }
          if (!s.shot) { s.wind = rr(-0.35, 0.35) * (1 + s.hits * 0.3); if (s.stones <= 0) { end(false); return; } }
        }
        s.fall = Math.max(0, s.fall - dt);
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ stones: s.stones, hits: s.hits, score: s.score, wind: s.wind }); }
      }
      // wind flag
      ctx.strokeStyle = "#fff4d6"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.1); ctx.lineTo(w * 0.5, h * 0.22); ctx.stroke();
      ctx.fillStyle = "#f3d58e"; ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.1); ctx.lineTo(w * 0.5 + s.wind * w * 0.25, h * 0.12); ctx.lineTo(w * 0.5, h * 0.14); ctx.fill();
      // Jalut and his shield-bearers
      const jx = s.jx * w;
      ctx.save(); if (s.fall) { ctx.translate(jx, gy); ctx.rotate(s.fall * 0.25); ctx.translate(-jx, -gy); }
      silhouette(ctx, jx, gy, GH, "#120c0a");
      ctx.fillStyle = "#4a4a52"; ctx.beginPath(); ctx.arc(jx, gy - GH * 0.88, GH * 0.13, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = "#ffd27a"; ctx.globalAlpha = 0.5 + Math.sin(s.t * 6) * 0.3; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(jx, gy - GH * 0.8, GH * 0.06, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.restore();
      s.shields.forEach((sh, i) => {
        const sx = jx - w * (0.1 + i * 0.07), sy = gy - h * 0.32 + sh.y * h * 0.12;
        silhouette(ctx, sx + w * 0.015, gy, h * 0.28, "#1e1612");
        ctx.fillStyle = "#7a7f88"; ctx.fillRect(sx - w * 0.018, sy - h * 0.09, w * 0.036, h * 0.18);
      });
      // Dawud
      silhouette(ctx, dx, gy, h * 0.24, "#f3e6c8");
      // aim line
      if (s.drag && input.down && !s.shot) {
        const vx = (s.drag.x - input.x * w) * 3.2, vy = (s.drag.y - input.y * h) * 3.2;
        let x = dx, y = dy, ax = vx, ay = vy;
        ctx.fillStyle = "#fff4d6";
        for (let i = 0; i < 7; i++) { for (let j = 0; j < 4; j++) { ay += h * 1.1 * 0.02; ax += s.wind * w * 0.6 * 0.02; x += ax * 0.02; y += ay * 0.02; } ctx.globalAlpha = 1 - i / 8; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1;
      }
      if (s.shot) { ctx.fillStyle = "#d9d9d9"; ctx.beginPath(); ctx.arc(s.shot.x, s.shot.y, Math.max(5, w * 0.008), 0, 7); ctx.fill(); }
      fx.current.draw(ctx, dt);
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="The sling" best={best} onStart={start}
          sub="A young man, a sling, and a giant. Victory came by Allah's permission (2:251)."
          how={["Press anywhere, pull back, and let go to sling a stone (like a catapult)", "Hit the glowing gap under Jalut's helmet. Shields block, armour barely counts", "Watch the wind flag at the top: it changes every throw", "3 clean hits bring Jalut down. You have 10 stones, and every stone left is a bonus"]} />
      )}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[["Stones", hud.stones], ["Hits", `${hud.hits}/3`, hud.hits ? "ok" : ""], ["Score", hud.score], ["Wind", hud.wind > 0.05 ? "→" : hud.wind < -0.05 ? "←" : "calm"]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ touchAction: "none", userSelect: "none" }} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title={result.won ? "Jalut has fallen" : "Out of stones"} line="“And Dawud killed Jalut, and Allah gave him the kingship and wisdom.” (2:251)"
              score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.score)} />
          </div>
        )}
      </div>
    </div>
  );
}

/* =====================================================================
   2. The valley of the ants (Sulayman, 27:18). Ants wander the valley floor
   while the shadow of the army sweeps in from the left, faster and faster.
   Tap an ant to send it into its home. The golden ant is the one who warned
   the others: tap her and every ant on screen runs home at once.
   An ant caught by the shadow is lost; five lost ends the game.
   ===================================================================== */
const ANT_STARS = [25, 50, 80];

export function AntsGame({ onDone, seconds = 50 }) {
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ saved: 0, lost: 0, left: seconds });
  const [best, submit] = useBest("ants");
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const fx = useRef(makeFx());
  const start = () => { g.current = { t: 0, saved: 0, lost: 0, ants: [], spawn: 0, shadow: -0.3, holes: [0.25, 0.5, 0.75, 0.92].map((x) => ({ x, y: rr(0.62, 0.86) })), hudT: 0, wasDown: false, queenT: 6 }; fx.current.clear(); setPhase("play"); };
  const end = () => { const s = g.current; s.done = true; const isNew = submit(s.saved); setResult({ saved: s.saved, stars: starsFor(s.saved, ANT_STARS), isNew }); setPhase("over"); };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    step(dt, ctx, w, h, input) {
      const s = g.current;
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#c9a46a"); bg.addColorStop(1, "#8a6a3a");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      if (!s) return;
      const R = Math.max(18, w * 0.03);
      if (dt && !s.done) {
        s.t += dt;
        if (s.t >= seconds || s.lost >= 5) { end(); return; }
        const lvl = 1 + s.t / 15;
        // the army's shadow sweeps across, then comes round again
        s.shadow += dt * 0.11 * lvl;
        if (s.shadow > 1.3) { s.shadow = -0.3; s.holes.forEach((hl) => { hl.y = rr(0.6, 0.88); }); }
        s.spawn -= dt;
        if (s.spawn <= 0 && s.ants.length < 14) { s.spawn = Math.max(0.25, 0.8 / lvl); s.ants.push({ x: rr(Math.max(0.05, s.shadow + 0.2), 0.95), y: rr(0.3, 0.9), a: rr(0, 6), v: rr(0.05, 0.1) * Math.min(2, lvl), home: null }); }
        s.queenT -= dt;
        if (s.queenT <= 0 && !s.ants.some((a) => a.queen)) { s.queenT = rr(8, 12); s.ants.push({ x: rr(0.2, 0.8), y: rr(0.35, 0.8), a: rr(0, 6), v: 0.06, home: null, queen: true }); }
        const tapped = input.down && !s.wasDown;
        s.wasDown = input.down;
        const near = (a) => s.holes.reduce((b, hl) => (Math.hypot(hl.x - a.x, hl.y - a.y) < Math.hypot(b.x - a.x, b.y - a.y) ? hl : b), s.holes[0]);
        if (tapped) {
          const tx = input.x * w, ty = input.y * h;
          const hit = s.ants.filter((a) => !a.home).sort((a, b) => Math.hypot(a.x * w - tx, a.y * h - ty) - Math.hypot(b.x * w - tx, b.y * h - ty))[0];
          if (hit && Math.hypot(hit.x * w - tx, hit.y * h - ty) < R * 1.8) {
            if (hit.queen) { s.ants.forEach((a) => { if (!a.home) a.home = near(a); }); fx.current.text(hit.x * w, hit.y * h - 30, "“Into your homes!”", "#fff4d6", 20); }
            else hit.home = near(hit);
          }
        }
        for (let i = s.ants.length - 1; i >= 0; i--) {
          const a = s.ants[i];
          if (a.home) {
            const ddx = a.home.x - a.x, ddy = a.home.y - a.y, d = Math.hypot(ddx, ddy);
            if (d < 0.02) { s.ants.splice(i, 1); const n = a.queen ? 3 : 1; s.saved += n; fx.current.burst(a.home.x * w, a.home.y * h, "#5cc796", 8); fx.current.text(a.home.x * w, a.home.y * h - 20, `+${n}`, "#9be3bf", 15); continue; }
            a.a = Math.atan2(ddy, ddx); a.x += (ddx / d) * dt * 0.5; a.y += (ddy / d) * dt * 0.5;
          } else {
            a.a += rr(-2, 2) * dt; a.x += Math.cos(a.a) * a.v * dt; a.y += Math.sin(a.a) * a.v * dt;
            if (a.x < 0.03 || a.x > 0.97) a.a = Math.PI - a.a; if (a.y < 0.28 || a.y > 0.94) a.a = -a.a;
            a.x = Math.max(0.03, Math.min(0.97, a.x)); a.y = Math.max(0.28, Math.min(0.94, a.y));
          }
          if (a.x < s.shadow && a.x > s.shadow - 0.08 && !a.home) { s.ants.splice(i, 1); s.lost += 1; fx.current.text(a.x * w, a.y * h - 20, "crushed", "#ff9a8a"); }
        }
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ saved: s.saved, lost: s.lost, left: Math.max(0, Math.ceil(seconds - s.t)) }); }
      }
      // homes
      for (const hl of s.holes) { ctx.fillStyle = "#3a2a14"; ctx.beginPath(); ctx.ellipse(hl.x * w, hl.y * h, R * 1.1, R * 0.6, 0, 0, 7); ctx.fill(); }
      // ants
      ctx.textAlign = "center";
      for (const a of s.ants) {
        ctx.save(); ctx.translate(a.x * w, a.y * h); ctx.rotate(a.a + Math.PI / 2);
        if (a.queen) { ctx.shadowColor = "#ffd27a"; ctx.shadowBlur = 18; }
        ctx.fillStyle = a.queen ? "#e6b84a" : "#2a1a0e";
        ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = Math.max(1.5, R * 0.07);
        [-1, 1].forEach((d) => [-0.35, 0, 0.35].forEach((o, j) => { const wig = Math.sin(s.t * 14 + j * 2 + d) * R * 0.12; ctx.beginPath(); ctx.moveTo(0, o * R); ctx.lineTo(d * R * 0.7, o * R + (j - 1) * R * 0.25 + wig); ctx.stroke(); }));
        ctx.beginPath(); ctx.moveTo(-R * 0.1, -R * 0.8); ctx.lineTo(-R * 0.3, -R * 1.2); ctx.moveTo(R * 0.1, -R * 0.8); ctx.lineTo(R * 0.3, -R * 1.2); ctx.stroke();
        [-0.6, 0, 0.6].forEach((o, j) => { ctx.beginPath(); ctx.ellipse(0, o * R, R * (j === 1 ? 0.28 : 0.36), R * 0.32, 0, 0, 7); ctx.fill(); });
        ctx.restore();
      }
      // the army's shadow, with marching feet at its edge
      const sx = s.shadow * w;
      const grad = ctx.createLinearGradient(sx - w * 0.4, 0, sx, 0);
      grad.addColorStop(0, "rgba(0,0,0,0.55)"); grad.addColorStop(1, "rgba(0,0,0,0.15)");
      ctx.fillStyle = grad; ctx.fillRect(sx - w * 0.4, 0, w * 0.4, h);
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      for (let i = 0; i < 6; i++) { const fy = h * (0.3 + i * 0.12); ctx.beginPath(); ctx.ellipse(sx - 8 + Math.sin(s.t * 8 + i) * 6, fy, 14, 6, 0, 0, 7); ctx.fill(); }
      fx.current.draw(ctx, dt);
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="The valley of the ants" best={best} onStart={start} unit=" saved"
          sub="“O ants, enter your homes, so Sulayman and his army don't crush you without noticing.” (27:18)"
          how={["Sulayman's army is passing: its shadow sweeps across from the left", "Tap an ant to send it running into the nearest home", "Tap the ✨ golden ant: she warns everyone, and every ant runs home (+3 for her)", "Each ant caught by the shadow is lost. Five lost and the game ends"]} />
      )}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[["Saved", hud.saved, "ok"], ["Lost", `${hud.lost}/5`], ["Time", hud.left]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ touchAction: "none", userSelect: "none" }} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title="The army has passed" line="Sulayman smiled at her words, and thanked Allah (27:19)."
              score={result.saved} unit=" saved" stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.saved)} />
          </div>
        )}
      </div>
    </div>
  );
}
