// The action game for the story of the Prophet ﷺ, on the same kit as the
// other arcade games (GameKit.jsx). The Prophet ﷺ is never drawn, not even as
// a game piece: the player is the young shepherd 'Amir ibn Fuhayrah, who
// brought Abu Bakr's sheep to the cave of Thawr at night (Bukhari 3905; the
// sirah books add that the flock walked over the footprints).
import { useRef, useState } from "react";
import { Intro, Over, Hud, useBest, starsFor, useCanvasGame, makeFx } from "./GameKit.jsx";

const rr = (a, b) => a + Math.random() * (b - a);
const TRACK_STARS = [600, 1400, 2400];
const TIME = 60;

function shepherd(ctx, x, y, h) {
  ctx.fillStyle = "#e9dcc0";
  ctx.beginPath(); ctx.arc(x, y - h * 0.86, h * 0.12, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - h * 0.2, y); ctx.quadraticCurveTo(x - h * 0.16, y - h * 0.5, x - h * 0.08, y - h * 0.72); ctx.lineTo(x + h * 0.08, y - h * 0.72); ctx.quadraticCurveTo(x + h * 0.16, y - h * 0.5, x + h * 0.2, y); ctx.fill();
  ctx.strokeStyle = "#c9a46a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + h * 0.24, y); ctx.lineTo(x + h * 0.24, y - h); ctx.arc(x + h * 0.17, y - h, h * 0.07, 0, Math.PI, true); ctx.stroke();
}
function sheep(ctx, x, y, r, bob) {
  ctx.fillStyle = "#f1ece0";
  ctx.beginPath(); ctx.ellipse(x, y - r * 0.6 + bob, r, r * 0.65, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#3a3330"; ctx.beginPath(); ctx.ellipse(x + r * 0.95, y - r * 0.75 + bob, r * 0.32, r * 0.26, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - r * 0.5, y - r * 0.2, r * 0.12, r * 0.4); ctx.fillRect(x + r * 0.4, y - r * 0.2, r * 0.12, r * 0.4);
}

export function TracksGame({ onDone }) {
  const [phase, setPhase] = useState("intro");
  const [hud, setHud] = useState({ time: TIME, clues: 0, score: 0, combo: 0 });
  const [best, submit] = useBest("tracks");
  const [result, setResult] = useState(null);
  const g = useRef(null);
  const fx = useRef(makeFx());

  const start = () => {
    g.current = {
      t: 0, left: TIME, score: 0, clues: 0, combo: 0, comboT: 0, erased: 0, spawn: 0.4, hudT: 0, done: false,
      px: 0.2, py: 0.6, flock: Array.from({ length: 6 }, (_, i) => ({ x: 0.2 - i * 0.02, y: 0.6 + (i % 2 ? 0.03 : -0.03), ph: i })),
      prints: [], lamps: [{ x: 1.05, y: 0.5, vx: -0.06, vy: 0.03 }], stars: Array.from({ length: 80 }, () => [Math.random(), Math.random() * 0.4, Math.random()]),
    };
    fx.current.clear(); setPhase("play");
  };
  const end = () => {
    const s = g.current; s.done = true;
    const safe = s.clues < 3;
    const final = s.score + (safe ? 200 + (3 - s.clues) * 50 : 0);
    const isNew = submit(final);
    setResult({ score: final, safe, erased: s.erased, stars: starsFor(final, TRACK_STARS), isNew });
    setPhase("over");
  };

  const { canvas } = useCanvasGame({
    running: phase === "play",
    step(dt, ctx, w, h, input) {
      const s = g.current;
      // night desert
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#070b1c"); sky.addColorStop(0.45, "#141a33"); sky.addColorStop(1, "#3a2c1e");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#2a2016"; ctx.beginPath(); ctx.moveTo(0, h * 0.34); ctx.quadraticCurveTo(w * 0.3, h * 0.28, w * 0.55, h * 0.33); ctx.quadraticCurveTo(w * 0.8, h * 0.38, w, h * 0.31); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      // mount Thawr, far right
      ctx.fillStyle = "#14100c"; ctx.beginPath(); ctx.moveTo(w * 0.7, h * 0.34); ctx.lineTo(w * 0.86, h * 0.12); ctx.lineTo(w, h * 0.3); ctx.lineTo(w, h * 0.36); ctx.fill();
      if (!s) return;
      ctx.fillStyle = "#fff"; s.stars.forEach(([x, y, a]) => { ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(s.t + a * 9)); ctx.fillRect(x * w, y * h * 0.7, 2, 2); }); ctx.globalAlpha = 1;
      const top = 0.38; // the sand starts here (as a fraction of the height)

      if (dt && !s.done) {
        s.t += dt; s.left -= dt;
        if (s.left <= 0) { end(); return; }
        const level = s.t / TIME; // 0 → 1
        // the shepherd walks towards the pointer (or the arrow keys)
        let tx = s.px, ty = s.py;
        if (input.down || input.moved) { tx = input.x; ty = input.y; }
        const k = input.keys;
        if (k.has("ArrowLeft") || k.has("a")) tx = s.px - 0.2; if (k.has("ArrowRight") || k.has("d")) tx = s.px + 0.2;
        if (k.has("ArrowUp") || k.has("w")) ty = s.py - 0.2; if (k.has("ArrowDown") || k.has("s")) ty = s.py + 0.2;
        const dx = tx - s.px, dy = ty - s.py, d = Math.hypot(dx, dy), sp = 0.42 * dt;
        if (d > 0.005) { s.px += (dx / d) * Math.min(d, sp); s.py += (dy / d) * Math.min(d, sp) * 1.4; }
        s.px = Math.max(0.03, Math.min(0.97, s.px)); s.py = Math.max(top + 0.06, Math.min(0.97, s.py));
        // the flock follows in a line, each sheep after the one in front
        let lx = s.px, ly = s.py;
        s.flock.forEach((f) => { const fx2 = lx - f.x, fy2 = ly - f.y, fd = Math.hypot(fx2, fy2); if (fd > 0.035) { f.x += (fx2 / fd) * (fd - 0.035) * Math.min(1, dt * 9); f.y += (fy2 / fd) * (fd - 0.035) * Math.min(1, dt * 9); } f.ph += dt * 8; lx = f.x; ly = f.y; });
        // new footprints: short trails, more often as the night goes on
        s.spawn -= dt;
        if (s.spawn <= 0) {
          s.spawn = Math.max(0.5, 1.5 - level * 1.1);
          let x = rr(0.08, 0.85), y = rr(top + 0.08, 0.94);
          for (let t = 0; t < 8 && s.lamps.some((L) => Math.hypot(L.x - x, L.y - y) < 0.3); t++) { x = rr(0.08, 0.85); y = rr(top + 0.08, 0.94); }
          const a = rr(-0.5, 0.5), n = 3 + Math.floor(level * 3);
          for (let i = 0; i < n; i++) { s.prints.push({ x, y, age: 0, lit: 0, side: i % 2 }); x += Math.cos(a) * 0.035; y += Math.sin(a) * 0.035 + (i % 2 ? 0.012 : -0.012); }
        }
        // the trackers' lanterns wander the sand, more of them and faster later
        if (s.lamps.length < 1 + Math.floor(level * 3)) s.lamps.push({ x: Math.random() < 0.5 ? -0.05 : 1.05, y: rr(top + 0.1, 0.9), vx: 0, vy: 0 });
        s.lamps.forEach((L, i) => {
          // drift towards the nearest footprint, with a wobble
          const near = s.prints.reduce((b, p) => { const dd = Math.hypot(p.x - L.x, p.y - L.y); return dd < b.d ? { p, d: dd } : b; }, { p: null, d: 9 });
          const speed = 0.04 + level * 0.07;
          if (near.p) { L.vx += ((near.p.x - L.x) / near.d) * dt * 0.15; L.vy += ((near.p.y - L.y) / near.d) * dt * 0.15; }
          L.vx += Math.sin(s.t * 1.3 + i * 2) * dt * 0.05; L.vy += Math.cos(s.t * 1.1 + i) * dt * 0.05;
          const v = Math.hypot(L.vx, L.vy) || 1; if (v > speed) { L.vx *= speed / v; L.vy *= speed / v; }
          L.x += L.vx * dt; L.y += L.vy * dt;
          L.y = Math.max(top + 0.05, Math.min(0.97, L.y));
        });
        // sheep and shepherd erase footprints; lanterns find them
        const R = 0.045;
        for (let i = s.prints.length - 1; i >= 0; i--) {
          const p = s.prints[i]; p.age += dt;
          const hit = Math.hypot(p.x - s.px, (p.y - s.py) * 0.7) < R || s.flock.some((f) => Math.hypot(p.x - f.x, (p.y - f.y) * 0.7) < R * 0.8);
          if (hit) {
            s.prints.splice(i, 1); s.erased += 1; s.combo += 1; s.comboT = 1.2;
            const pts = 10 + Math.min(40, s.combo * 2); s.score += pts;
            fx.current.burst(p.x * w, p.y * h, "#d8b98a", 6, 70);
            if (s.combo % 5 === 0) fx.current.text(p.x * w, p.y * h - 10, `${s.combo} in a row!`, "#ffd27a", 18);
            continue;
          }
          // a lantern has to rest on a footprint for a moment before the tracker spots it
          const lit = s.lamps.some((L) => Math.hypot(p.x - L.x, (p.y - L.y) * 0.8) < 0.07);
          p.lit = lit ? p.lit + dt : Math.max(0, p.lit - dt);
          if (p.lit > 0.9) {
            s.prints.splice(i, 1); s.clues += 1; s.combo = 0;
            fx.current.burst(p.x * w, p.y * h, "#ff8a5a", 18, 160); fx.current.text(p.x * w, p.y * h - 16, "a tracker found it!", "#ff9a7a", 18);
            if (s.clues >= 3) { end(); return; }
          }
        }
        s.comboT -= dt; if (s.comboT <= 0) s.combo = 0;
        s.hudT -= dt;
        if (s.hudT <= 0) { s.hudT = 0.1; setHud({ time: Math.ceil(s.left), clues: s.clues, score: s.score, combo: s.combo }); }
      }
      // footprints (older ones are deeper and darker)
      s.prints.forEach((p) => {
        ctx.fillStyle = p.lit > 0 ? `rgba(255,${120 - p.lit * 80},80,.9)` : `rgba(20,12,6,${Math.min(0.85, 0.35 + p.age * 0.12)})`;
        ctx.beginPath(); ctx.ellipse(p.x * w + (p.side ? 5 : -5), p.y * h, w * 0.007, w * 0.012, 0.3, 0, 7); ctx.fill();
      });
      // lantern light
      s.lamps.forEach((L) => {
        const x = L.x * w, y = L.y * h, r = w * 0.085;
        const gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,190,110,.55)"); gr.addColorStop(1, "rgba(255,160,80,0)");
        ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 0, 0, 7); ctx.fill();
        ctx.fillStyle = "#1a120c"; ctx.fillRect(x - 3, y - h * 0.12, 6, h * 0.08);
        ctx.fillStyle = "#ffcf7a"; ctx.beginPath(); ctx.arc(x, y - h * 0.12, 6, 0, 7); ctx.fill();
      });
      // flock and shepherd, back to front
      const r = w * 0.018;
      [...s.flock].sort((a, b) => a.y - b.y).forEach((f) => sheep(ctx, f.x * w, f.y * h, r, Math.sin(f.ph) * 2));
      shepherd(ctx, s.px * w, s.py * h, h * 0.13);
      fx.current.draw(ctx, dt);
    },
  });

  return (
    <div className="gm">
      {phase === "intro" && (
        <Intro title="Cover the tracks" best={best} onStart={start} unit=" pts"
          sub="Three nights in the cave of Thawr. Each night the young shepherd 'Amir ibn Fuhayrah brought Abu Bakr's sheep near the cave (Bukhari 3905). The sirah books say the flock walked over the footprints, so no tracker could follow them."
          how={["Move the shepherd: drag, point, or use the arrow keys. The sheep follow in a line behind you", "Walk the flock over the footprints in the sand to wipe them away. Quick chains score more", "The trackers' lanterns hunt for footprints. Footprints in lantern light turn red: wipe them fast, or the tracker spots a clue", "Last 60 seconds. 3 clues and the trackers have a trail, and the night is over"]} />
      )}
      <div className={"gk-stage" + (phase === "intro" ? " hidden" : "")}>
        {phase === "play" && <Hud items={[["Time", hud.time], ["Clues", `${hud.clues}/3`, hud.clues ? "warn" : "ok"], ["Score", hud.score], ["Chain", hud.combo]]} />}
        <canvas ref={canvas} className="gk-canvas" style={{ touchAction: "none", userSelect: "none" }} />
        {phase === "over" && result && (
          <div className="gk-cover">
            <Over title={result.safe ? "No trail left behind" : "The trackers found a trail"}
              line="“Do not be sad, Allah is with us.” (9:40) In the end it wasn't the sheep that protected them: it was Allah."
              score={result.score} unit=" pts" stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.score)}>
              <p className="muted">{result.erased} {result.erased === 1 ? "footprint" : "footprints"} wiped away.</p>
            </Over>
          </div>
        )}
      </div>
    </div>
  );
}
