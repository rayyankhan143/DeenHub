// The "cinema" layer of the story player, drawn on top of every scene:
// - a mood for each scene (fire, rain, wind, gold, light, water, night, dust),
//   picked from the words of the scene, with its own live particles, colour
//   grade and ambient sound;
// - a different camera shot and a different cut for every scene;
// - the picture leans with the mouse (or the phone's tilt), each layer by its
//   own depth, so the scene feels 3D;
// - lightning, screen shake and light flashes on the big moments.
// Everything is drawn in the browser (canvas + Web Audio): no files, no cost.
import { useEffect, useRef } from "react";

const MOODS = [
  ["fire", /\b(fire|flames?|burn\w*|blaz\w*|embers?)\b/i],
  ["gold", /\b(gold\w*|silver|coins?|treasure|locusts?|riches)\b/i],
  ["rain", /\b(rain\w*|flood\w*|storm|waves?|pouring|drown\w*|gates of the sky|downpour)\b/i],
  ["wind", /\b(wind|sand ?storm|dunes?|scream\w*|freezing|blast|swarm)\b/i],
  ["light", /\b(angels?|light|heavens?|soul|jibril|paradise|garden|revelation|mi'raj|glory)\b/i],
  ["water", /\b(water|spring|zamzam|wells?|river|sea|nile|drink|bucket)\b/i],
  ["night", /\b(night|stars?|moon|dark\w*|prison|dream\w*|sleep)\b/i],
];
const SHAKE = /\b(blast|shook|shake|earthquake|struck|strike|thrown|upside down|destroy\w*|seized|broke|smash\w*|tore)\b/i;

export function moodFor(scene) {
  const t = `${scene?.text || ""} ${scene?.art || ""}`;
  for (const [m, re] of MOODS) if (re.test(t)) return m;
  return "dust";
}
export const shakeFor = (scene) => SHAKE.test(scene?.text || "");

// Camera shots and cuts, chosen per scene so no two scenes in a row move alike.
const SHOTS = ["push", "panl", "rise", "pull", "panr", "orbit", "sink"];
const CUTS = ["zoom", "whip", "flash", "iris", "dip", "zoom", "whip"];
export const shotFor = (i) => SHOTS[((i % SHOTS.length) + SHOTS.length) % SHOTS.length];
export const cutFor = (i) => CUTS[(((i * 3) % CUTS.length) + CUTS.length) % CUTS.length];

/* ---------------- particles ---------------- */
const rnd = (a, b) => a + Math.random() * (b - a);

function make(mood, w, h) {
  const n = { fire: 90, rain: 260, wind: 140, gold: 70, light: 70, water: 50, night: 40, dust: 55 }[mood] || 50;
  const k = Math.min(1, (w * h) / (1280 * 720)) * 0.6 + 0.4; // fewer on small screens
  return Array.from({ length: Math.round(n * k) }, () => spawn(mood, w, h, true));
}

function spawn(mood, w, h, anywhere) {
  const z = rnd(0.25, 1); // depth: 1 = close to the camera
  const p = { z, x: rnd(0, w), y: anywhere ? rnd(0, h) : 0, life: 0, max: rnd(4, 10), seed: Math.random() * 1000 };
  switch (mood) {
    case "fire": Object.assign(p, { y: anywhere ? rnd(h * 0.3, h) : h + 10, vx: rnd(-12, 12), vy: -rnd(40, 120) * z, r: rnd(1, 3.2) * z, max: rnd(2, 5) }); break;
    case "rain": Object.assign(p, { y: anywhere ? rnd(-h, h) : rnd(-80, -10), vx: -180 * z, vy: rnd(900, 1400) * z, r: z }); break;
    case "wind": Object.assign(p, { x: anywhere ? rnd(-w, w) : rnd(-w * 0.4, -10), vx: rnd(500, 1100) * z, vy: rnd(-20, 40), r: rnd(0.6, 2.2) * z, len: rnd(20, 90) * z }); break;
    case "gold": Object.assign(p, { y: anywhere ? rnd(-h, h) : -10, vx: rnd(-10, 10), vy: rnd(40, 110) * z, r: rnd(1.5, 4) * z, spin: rnd(2, 6) }); break;
    case "light": Object.assign(p, { y: anywhere ? rnd(0, h) : h + 10, vx: rnd(-6, 6), vy: -rnd(10, 40) * z, r: rnd(1, 3) * z, max: rnd(6, 12) }); break;
    case "water": Object.assign(p, { y: anywhere ? rnd(h * 0.4, h) : h + 10, vx: rnd(-4, 4), vy: -rnd(12, 30) * z, r: rnd(2, 6) * z, max: rnd(5, 9) }); break;
    case "night": Object.assign(p, { vx: rnd(-4, 4), vy: rnd(-4, 4), r: rnd(0.8, 2) * z, max: rnd(5, 12) }); break;
    default: Object.assign(p, { vx: rnd(4, 16), vy: -rnd(2, 10), r: rnd(1.2, 4) * z, max: rnd(8, 14) });
  }
  return p;
}

const out = (p, w, h) => p.x < -120 || p.x > w + 120 || p.y < -140 || p.y > h + 40;

function draw(ctx, mood, ps, w, h, t, dt, fx) {
  ctx.clearRect(0, 0, w, h);
  // volumetric light shafts for calm, lit scenes
  if (mood === "dust" || mood === "light" || mood === "gold") {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 4; i++) {
      const a = 0.05 + 0.035 * Math.sin(t * 0.4 + i * 1.7);
      const x0 = w * (0.08 + i * 0.13) + Math.sin(t * 0.15 + i) * w * 0.03;
      const g = ctx.createLinearGradient(x0, 0, x0 + w * 0.35, h);
      const c = mood === "light" ? "255,246,214" : "255,224,170";
      g.addColorStop(0, `rgba(${c},${a * 1.6})`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(x0, -10); ctx.lineTo(x0 + w * 0.07, -10); ctx.lineTo(x0 + w * 0.5, h + 10); ctx.lineTo(x0 + w * 0.3, h + 10); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  if (mood === "fire") { // heat glow breathing from below
    const a = 0.18 + 0.08 * Math.sin(t * 7) * Math.sin(t * 3.3);
    const g = ctx.createLinearGradient(0, h, 0, h * 0.45);
    g.addColorStop(0, `rgba(255,120,40,${a})`); g.addColorStop(1, "rgba(255,120,40,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }

  ctx.save();
  ctx.globalCompositeOperation = mood === "rain" || mood === "wind" ? "source-over" : "lighter";
  for (let i = 0; i < ps.length; i++) {
    const p = ps[i];
    p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (mood === "fire") { p.vx += Math.sin(t * 3 + p.seed) * 30 * dt; }
    if (mood === "light" || mood === "dust" || mood === "water") p.x += Math.sin(t * 0.8 + p.seed) * 6 * dt;
    if (mood === "gold") p.x += Math.sin(t * p.spin + p.seed) * 20 * dt;
    if (p.life > p.max || out(p, w, h)) { ps[i] = spawn(mood, w, h, false); continue; }
    const fade = Math.min(1, p.life / 0.6, (p.max - p.life) / 1.2);
    switch (mood) {
      case "rain": {
        ctx.strokeStyle = `rgba(190,215,255,${0.18 + 0.35 * p.z})`; ctx.lineWidth = p.r * 1.3;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03); ctx.stroke();
        if (p.y > h * (0.82 + p.z * 0.15)) { // splash
          ctx.strokeStyle = `rgba(200,225,255,${0.3 * p.z})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.ellipse(p.x, p.y, 6 * p.z, 1.6 * p.z, 0, 0, Math.PI * 2); ctx.stroke();
          ps[i] = spawn(mood, w, h, false);
        }
        break;
      }
      case "wind": {
        ctx.strokeStyle = `rgba(235,214,170,${(0.12 + 0.3 * p.z) * fade})`; ctx.lineWidth = p.r;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.len, p.y - p.vy * 0.02); ctx.stroke();
        break;
      }
      case "fire": {
        const flick = 0.6 + 0.4 * Math.sin(t * 20 + p.seed);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(255,236,170,${fade * flick})`); g.addColorStop(0.4, `rgba(255,130,40,${0.6 * fade * flick})`); g.addColorStop(1, "rgba(255,80,20,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case "gold": {
        const glint = Math.abs(Math.sin(t * p.spin + p.seed));
        ctx.fillStyle = `rgba(255,${200 + 40 * glint},${90 + 80 * glint},${(0.5 + 0.5 * glint) * fade})`;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(t * p.spin * 0.5 + p.seed); ctx.fillRect(-p.r, -p.r * 0.5 * (0.3 + glint), p.r * 2, p.r * (0.3 + glint)); ctx.restore();
        if (glint > 0.97) { ctx.fillStyle = `rgba(255,250,220,${fade})`; ctx.fillRect(p.x - p.r * 3, p.y - 0.5, p.r * 6, 1); ctx.fillRect(p.x - 0.5, p.y - p.r * 3, 1, p.r * 6); }
        break;
      }
      case "water": {
        ctx.strokeStyle = `rgba(190,235,255,${0.45 * fade})`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${0.5 * fade})`; ctx.beginPath(); ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.25, 0, Math.PI * 2); ctx.fill();
        break;
      }
      default: {
        const c = mood === "night" ? "200,220,255" : mood === "light" ? "255,250,230" : "255,236,200";
        const tw = mood === "night" ? 0.5 + 0.5 * Math.sin(t * 3 + p.seed) : 1;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        g.addColorStop(0, `rgba(${c},${0.75 * fade * tw})`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  ctx.restore();

  // shooting stars on night scenes
  if (mood === "night") {
    if (!fx.star && Math.random() < dt * 0.25) fx.star = { x: rnd(w * 0.2, w), y: rnd(0, h * 0.35), t: 0 };
    if (fx.star) {
      const s = fx.star; s.t += dt;
      const k = s.t / 0.9, x = s.x - k * w * 0.35, y = s.y + k * h * 0.18;
      const g = ctx.createLinearGradient(x, y, x + 120, y - 60);
      g.addColorStop(0, `rgba(255,255,255,${0.9 * (1 - k)})`); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 120, y - 60); ctx.stroke();
      if (k >= 1) fx.star = null;
    }
  }
}

/* ---------------- the canvas ---------------- */
export function CinemaFx({ mood, frameRef }) {
  const ref = useRef(null);
  const moodRef = useRef(mood);
  const reset = useRef(true);
  useEffect(() => { moodRef.current = mood; reset.current = true; }, [mood]);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, ps = [], raf = 0, last = performance.now(), cur = null;
    const fx = { star: null, flash: 0, nextBolt: 3 };
    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width; h = r.height; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      reset.current = true;
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(cv);
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const m = moodRef.current;
      if (reset.current || cur !== m) { ps = make(m, w, h); cur = m; reset.current = false; }
      draw(ctx, m, ps, w, h, now / 1000, reduce ? 0 : dt, fx);
      // lightning in the storms
      const frame = frameRef?.current;
      if (m === "rain" && frame && !reduce) {
        fx.nextBolt -= dt;
        if (fx.nextBolt <= 0) {
          fx.nextBolt = rnd(4, 9);
          frame.classList.remove("cx-bolt"); void frame.offsetWidth; frame.classList.add("cx-bolt");
          thunder();
        }
      }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [frameRef]);

  return <canvas ref={ref} className={"cx-canvas cx-" + mood} aria-hidden="true" />;
}

/* ---------------- lean with the mouse / tilt ---------------- */
export function useLean(frameRef) {
  useEffect(() => {
    const el = frameRef.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const set = () => {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      el.style.setProperty("--mx", x.toFixed(3)); el.style.setProperty("--my", y.toFixed(3));
      raf = requestAnimationFrame(set);
    };
    raf = requestAnimationFrame(set);
    const move = (e) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const leave = () => { tx = 0; ty = 0; };
    const tilt = (e) => { if (e.gamma == null) return; tx = Math.max(-1, Math.min(1, e.gamma / 25)); ty = Math.max(-1, Math.min(1, (e.beta - 45) / 25)); };
    window.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("deviceorientation", tilt);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); window.removeEventListener("deviceorientation", tilt); };
  }, [frameRef]);
}

/* ---------------- ambient sound (made live, no files) ---------------- */
let AC = null, BUS = null, LAYER = null, soundOn = (() => { try { return localStorage.getItem("deenhub_story_ambience") !== "off"; } catch { return true; } })();
export const ambienceOn = () => soundOn;

function ac() {
  if (!AC) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    AC = new C();
    BUS = AC.createGain(); BUS.gain.value = soundOn ? 1 : 0; BUS.connect(AC.destination);
  }
  if (AC.state === "suspended") AC.resume().catch(() => {});
  return AC;
}
function noise(c, seconds = 2) {
  const b = c.createBuffer(1, c.sampleRate * seconds, c.sampleRate);
  const d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) { const wv = Math.random() * 2 - 1; last = (last + 0.02 * wv) / 1.02; d[i] = last * 3.5 + wv * 0.15; }
  const s = c.createBufferSource(); s.buffer = b; s.loop = true; return s;
}

// Each mood is a quiet bed under the narrator: wind, rain, a crackling fire,
// a soft shimmer of light, or a low warm drone.
function build(c, mood) {
  const out = c.createGain(); out.gain.value = 0; out.connect(BUS);
  const stops = [];
  const src = noise(c); const f = c.createBiquadFilter(); src.connect(f);
  const g = c.createGain(); f.connect(g); g.connect(out); src.start(); stops.push(src);
  const lfo = c.createOscillator(); const lg = c.createGain(); lfo.connect(lg); lfo.start(); stops.push(lfo);
  if (mood === "rain") { f.type = "highpass"; f.frequency.value = 900; g.gain.value = 0.22; lfo.frequency.value = 0.1; lg.gain.value = 0.04; lg.connect(g.gain); }
  else if (mood === "wind") { f.type = "bandpass"; f.frequency.value = 500; f.Q.value = 0.8; g.gain.value = 0.35; lfo.frequency.value = 0.13; lg.gain.value = 320; lg.connect(f.frequency); }
  else if (mood === "fire") {
    f.type = "lowpass"; f.frequency.value = 400; g.gain.value = 0.25; lfo.frequency.value = 0.3; lg.gain.value = 0.08; lg.connect(g.gain);
    const crack = () => { // random crackles
      const b = c.createBufferSource(); const len = 0.02 + Math.random() * 0.03;
      const buf = c.createBuffer(1, Math.ceil(c.sampleRate * len), c.sampleRate); const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      b.buffer = buf; const hp = c.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1500; const cg = c.createGain(); cg.gain.value = 0.25 + Math.random() * 0.4;
      b.connect(hp); hp.connect(cg); cg.connect(out); b.start();
    };
    const id = setInterval(() => { if (Math.random() < 0.55) crack(); }, 110);
    stops.push({ stop: () => clearInterval(id) });
  } else if (mood === "water") { f.type = "bandpass"; f.frequency.value = 1200; f.Q.value = 2; g.gain.value = 0.12; lfo.frequency.value = 0.4; lg.gain.value = 500; lg.connect(f.frequency); }
  else { f.type = "lowpass"; f.frequency.value = 220; g.gain.value = mood === "night" ? 0.18 : 0.12; lfo.frequency.value = 0.07; lg.gain.value = 60; lg.connect(f.frequency); }
  // a soft chord for the lit, hopeful scenes
  if (mood === "light" || mood === "gold" || mood === "dust" || mood === "night") {
    const notes = mood === "night" ? [110, 164.8, 220] : [146.8, 220, 293.7, 370];
    notes.forEach((hz, i) => {
      const o = c.createOscillator(); o.type = "sine"; o.frequency.value = hz; o.detune.value = (i - 1) * 4;
      const og = c.createGain(); og.gain.value = mood === "light" ? 0.022 : 0.014; o.connect(og); og.connect(out); o.start(); stops.push(o);
    });
  }
  out.gain.linearRampToValueAtTime(0, c.currentTime);
  out.gain.linearRampToValueAtTime(0.5, c.currentTime + 2.5);
  return { out, stop: () => { const t = c.currentTime; out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(out.gain.value, t); out.gain.linearRampToValueAtTime(0, t + 1.5); setTimeout(() => { stops.forEach((s) => { try { s.stop(); } catch { /* done */ } }); out.disconnect(); }, 1700); } };
}

export function setAmbience(mood) {
  if (!mood) { LAYER?.stop(); LAYER = null; return; }
  if (LAYER?.mood === mood) return;
  const c = ac(); if (!c) return;
  LAYER?.stop();
  LAYER = { mood, ...build(c, mood) };
}
export function toggleAmbience() {
  soundOn = !soundOn;
  try { localStorage.setItem("deenhub_story_ambience", soundOn ? "on" : "off"); } catch { /* ignore */ }
  const c = ac(); if (c) BUS.gain.setTargetAtTime(soundOn ? 1 : 0, c.currentTime, 0.3);
  return soundOn;
}
// Wake the audio up inside a tap (browsers only allow sound after one).
export function wakeAmbience() { ac(); }

function thunder() {
  if (!AC || !soundOn) return;
  const c = AC, s = noise(c, 3), f = c.createBiquadFilter(), g = c.createGain();
  f.type = "lowpass"; f.frequency.value = 160; s.connect(f); f.connect(g); g.connect(BUS);
  const t = c.currentTime + 0.25;
  g.gain.setValueAtTime(0, c.currentTime); g.gain.linearRampToValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 2.6);
  s.start(); s.stop(t + 2.8);
}
