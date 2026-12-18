// The Surprise video player: plays one video shot by shot, with the recorded
// narration, the Arabic (recitation or an Arabic voice), captions under the
// picture, a progress bar and pause / replay. All free: the animation is
// drawn live (SVG + CSS), the voices are mp3 files recorded once by a GitHub
// Action, the recitation comes from quran.com.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Defs, W, H } from "./Kit.jsx";
import { OPENING, SHOTS } from "./Shots.jsx";
import { renderStage } from "./Stage.jsx";
import { msToNext, openingFor, respell } from "./videos.js";
import { ayahAudio, forSpeech, loadSource, voiceKey } from "../stories/script.js";
import { setAmbience } from "../stories/Cinema.jsx";
import "./surprise.css";

export const AUDIO_DIR = "/surprise-voice";
export const arKey = (text) => voiceKey(`AR|${text}`);
export const enKey = (say) => voiceKey(forSpeech(respell(say)));

let recorded = null;
function loadRecorded() {
  if (!recorded) recorded = fetch(`${AUDIO_DIR}/index.json`, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : { keys: [] })).then((d) => new Set(d.keys || [])).catch(() => new Set());
  return recorded;
}

// One shared audio element, "unlocked" by the tap that opens the video
// (phones only allow sound after a tap).
let audioEl = null;
const getAudio = () => audioEl || (audioEl = new Audio());
export function primeAudio() {
  try { const a = getAudio(); a.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; a.play().catch(() => {}); } catch { /* ignore */ }
}

const words = (t = "") => t.trim().split(/\s+/).filter(Boolean);
const estSay = (t) => words(t).length / 2.3 + 0.8;
const estAr = (ar) => (ar.ayat ? ar.ayat.length * 7 : words(ar.text).length * 0.75 + 1.5);
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
export function untilNext() {
  const m = Math.ceil(msToNext() / 60000);
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
}

// Also used by the Sins lessons (src/sins/), which pass their own opening line,
// labels, end note and drawings (renderShot gives [camera, drawing] for a shot).
export default function SurprisePlayer({ video, onClose, autoplay = false, opening = openingFor, kicker = "Today's Surprise", intro = "A one-minute surprise", endNote, note, renderShot, onEnd, seenKey = "deenhub_surprise_seen", variant = "", badge = null, endLabel = "The lesson" }) {
  const steps = useMemo(() => [
    { opening: true, say: opening(video), art: "__opening", min: 4.5 },
    ...video.shots,
  ].map((s) => ({ ...s, est: Math.max(s.min || 4, (s.say ? estSay(s.say) : 0) + (s.ar ? estAr(s.ar) : 0)) + 0.3 })), [video, opening]);
  const total = steps.reduce((a, s) => a + s.est, 0);

  const [i, setI] = useState(0);
  const [started, setStarted] = useState(autoplay);
  const [paused, setPaused] = useState(false);
  const [ended, setEnded] = useState(false);
  const [phase, setPhase] = useState("say");
  const [frac, setFrac] = useState(0); // how far through the current line (0..1)
  const [elapsed, setElapsed] = useState(0); // seconds into this shot
  const [arSource, setArSource] = useState(null); // { arabic, english } for ayat
  const [muted, setMuted] = useState(false);
  const [take, setTake] = useState(0); // bumped by Restart, so the shot starts over
  const pausedRef = useRef(false);
  const shotStartRef = useRef(0);
  const shotKeyRef = useRef(""); // which shot shotStartRef belongs to
  const runRef = useRef(null);
  const step = steps[i];

  /* a clock that stops while paused */
  const clock = useRef({ t: 0, last: 0 });
  useEffect(() => {
    let raf;
    const tick = (now) => {
      const c = clock.current;
      if (c.last && started && !pausedRef.current && !ended) c.t += (now - c.last) / 1000;
      c.last = now;
      setElapsed(c.t);
      const a = audioEl;
      if (a && a.duration && !a.paused && isFinite(a.duration)) setFrac(Math.min(1, a.currentTime / a.duration));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, ended]);

  const waitFor = useCallback((secs, run, onFrac) => new Promise((resolve) => {
    const start = clock.current.t;
    const id = setInterval(() => {
      const d = clock.current.t - start;
      onFrac?.(Math.min(1, d / secs));
      if (run.cancelled || d >= secs) { clearInterval(id); resolve(); }
    }, 60);
  }), []);

  const play = useCallback((url, run) => new Promise((resolve) => {
    if (run.cancelled || !url) return resolve(false);
    const a = getAudio();
    let done = false;
    const finish = (ok) => { if (!done) { done = true; clearInterval(watch); a.onended = a.onerror = null; resolve(ok); } };
    a.onended = () => finish(true);
    a.onerror = () => finish(false);
    a.src = url;
    a.muted = muted;
    if (!pausedRef.current) a.play().catch(() => finish(false));
    const watch = setInterval(() => { if (run.cancelled) { a.pause(); finish(false); } }, 150);
  }), [muted]);

  // Run the current shot: narration, then the Arabic, then hold until the
  // shot's shortest time has passed, then the next shot.
  useEffect(() => {
    if (!started || ended) return undefined;
    const run = { cancelled: false };
    runRef.current = run;
    const shotStart = clock.current.t;
    shotStartRef.current = shotStart;
    shotKeyRef.current = `${i}:${take}`;
    (async () => {
      const have = await loadRecorded();
      if (step.say) {
        setPhase("say"); setFrac(0);
        const k = enKey(step.say);
        const ok = have.has(k) && (await play(`${AUDIO_DIR}/${k}.mp3`, run));
        if (!ok && !run.cancelled) await waitFor(estSay(step.say), run, setFrac);
      }
      if (step.ar && !run.cancelled) {
        setPhase("ar"); setFrac(0);
        await waitFor(0.5, run);
        if (step.ar.ayat) {
          for (const [n, key] of step.ar.ayat.entries()) {
            if (run.cancelled) break;
            let ok = false;
            try { ok = await play(await ayahAudio(key), run); } catch { /* no audio */ }
            if (!ok && !run.cancelled) await waitFor(6, run);
            setFrac((n + 1) / step.ar.ayat.length);
          }
        } else {
          const k = arKey(step.ar.text);
          const ok = have.has(k) && (await play(`${AUDIO_DIR}/${k}.mp3`, run));
          if (!ok && !run.cancelled) await waitFor(estAr(step.ar), run, setFrac);
        }
        setFrac(1);
      }
      if (run.cancelled) return;
      setPhase("hold");
      const left = (step.min || 4) - (clock.current.t - shotStart);
      await waitFor(Math.max(0.8, left), run);
      if (run.cancelled) return;
      if (i + 1 < steps.length) setI(i + 1);
      else { setEnded(true); setAmbience(null); onEnd?.(video); try { localStorage.setItem(seenKey, video.id); } catch { /* ignore */ } }
    })();
    return () => { run.cancelled = true; };
  }, [i, take, started, ended, step, steps.length, play, waitFor, video.id]);

  // The Arabic of ayat comes live from quran.com.
  useEffect(() => {
    setArSource(null);
    if (step.ar?.ayat) loadSource({ ayat: step.ar.ayat }).then((items) => setArSource(items.length ? { arabic: items.map((x) => x.arabic).join(" ۝ "), english: items.map((x) => x.english).join(" ") } : null));
  }, [step]);

  useEffect(() => { if (started && !muted) setAmbience(video.mood || "night"); }, [started, video.mood, muted]);
  useEffect(() => () => { runRef.current && (runRef.current.cancelled = true); audioEl?.pause(); setAmbience(null); }, []);
  useEffect(() => {
    const key = (e) => { if (e.key === "Escape") onClose?.(); if (e.key === " ") { e.preventDefault(); togglePause(); } };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  function togglePause() {
    if (!started || ended) return;
    const p = !pausedRef.current;
    pausedRef.current = p; setPaused(p);
    const a = audioEl;
    if (a && a.src && !a.ended) { if (p) a.pause(); else a.play().catch(() => {}); }
    if (p) setAmbience(null); else if (!muted) setAmbience(video.mood || "night");
  }
  function restart() {
    runRef.current && (runRef.current.cancelled = true);
    audioEl?.pause();
    clock.current.t = 0;
    pausedRef.current = false; setPaused(false);
    setEnded(false); setI(0); setTake((t) => t + 1); setStarted(true);
    if (!muted) setAmbience(video.mood || "night");
  }
  function toggleMute() {
    const m = !muted; setMuted(m);
    if (audioEl) audioEl.muted = m;
    setAmbience(m || paused ? null : video.mood || "night");
  }
  function start() { primeAudio(); setStarted(true); }

  const doneBefore = steps.slice(0, i).reduce((a, s) => a + s.est, 0);
  // seconds into this shot (0 until its run has started, so a new shot never flashes its end)
  const inShot = shotKeyRef.current === `${i}:${take}` ? Math.max(0, elapsed - shotStartRef.current) : 0;
  // A shot is [camera, drawing]; a drawing can be a function of the time
  // into the shot (seconds) and the shot's length, for JavaScript motion.
  const raw = (step.opening ? OPENING : renderShot ? renderShot(step, inShot) : step.at ? renderStage(step, inShot) : SHOTS[step.art]) || OPENING;
  const [cam, el] = typeof raw[1] === "function" ? [raw[0], raw[1](inShot, step.est)] : raw;
  const shown = ended ? total : started ? doneBefore + Math.min(inShot, step.est) : 0;

  // Caption under the picture: the narration line, or the meaning of the Arabic.
  const sayWords = words(step.say);
  const lit = phase === "say" ? Math.ceil(frac * sayWords.length) : sayWords.length;
  const arText = step.ar ? (step.ar.text || arSource?.arabic || "") : "";
  const arWords = words(arText);
  const arLit = phase === "ar" ? Math.ceil(frac * arWords.length) : phase === "hold" ? arWords.length : 0;
  const showAr = step.ar && (phase === "ar" || phase === "hold" || !step.say);

  return (
    <div className={`sv-player ${variant}`}>
      <div className="sv-top">
        <div><small>{kicker} · {video.kind}</small><h2>{started ? video.title : intro}</h2></div>
        {onClose && <button className="sv-x" onClick={onClose} aria-label="Close">✕</button>}
      </div>

      <div className={`sv-stage ${paused ? "sv-paused" : ""} ${i === 0 ? "sv-bars" : ""}`}>
        <div className="sv-shot" key={`${i}-${started}-${take}`} style={{ "--T": `${step.est}s` }}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <Defs />
            <g className={`cam cam-${cam}`}>{el}</g>
            {showAr && <rect x="0" y="0" width={W} height={H} fill="#000" opacity=".45" />}
          </svg>
        </div>
        <div className="sv-grain" />
        {step.opening && started && (
          <div className="sv-title">{badge}<small>{video.kind}</small><b>{video.title}</b><span className="arabic" lang="ar">{video.ar}</span></div>
        )}
        {showAr && (
          <div className="sv-ar">
            <p lang="ar" className={arWords.length > 20 ? "long" : ""}>
              {arWords.map((w, n) => <span key={n} className={`w ${n < arLit ? "on" : ""} ${n === arLit - 1 && phase === "ar" ? "now" : ""}`}>{w} </span>)}
            </p>
            <small>{step.ar.ref}</small>
          </div>
        )}
        {!started && <button className="sv-tap" onClick={start} aria-label="Play"><span>▶</span></button>}
        {ended && (
          <div className="sv-end">
            <small style={{ color: "#f3d58e", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>{endLabel}</small>
            <h3>{video.title}</h3>
            <p>{video.lesson}</p>
            <p className="src">Sources: {video.sources.join(" · ")}</p>
            {endNote || <p className="next">A new surprise for everyone in {untilNext()} (midnight Makkah time)</p>}
            <div className="row">
              <button className="sv-btn main" onClick={restart}>↺ Watch again</button>
              {onClose && <button className="sv-btn" onClick={onClose}>Close</button>}
            </div>
          </div>
        )}
      </div>

      <div className="sv-bar" aria-hidden="true">
        {steps.map((s, n) => <span key={n}><i style={{ width: n < i || ended ? "100%" : n === i ? `${started ? Math.min(100, (inShot / s.est) * 100) : 0}%` : 0 }} /></span>)}
      </div>

      <div className="sv-controls">
        <button className="sv-btn main" onClick={started ? (ended ? restart : togglePause) : start}>{!started ? "▶ Play" : ended ? "↺ Replay" : paused ? "▶ Play" : "❚❚ Pause"}</button>
        <button className="sv-btn" onClick={restart} disabled={!started}>↺ Restart</button>
        <button className="sv-btn" onClick={toggleMute}>{muted ? "🔇 Sound off" : "🔊 Sound on"}</button>
        <span className="sv-time">{fmt(Math.min(shown, total))} / {fmt(total)}</span>
      </div>

      <div className="sv-cap" aria-live="polite">
        {showAr && phase !== "say" ? (
          <>
            <span className="en">{step.ar.en || arSource?.english || ""}</span><br />
            <span className="ref">{step.ar.ref}</span>
          </>
        ) : step.say ? (
          sayWords.map((w, n) => <span key={n} className={`word ${n < lit || !started ? "on" : ""}`}>{w} </span>)
        ) : null}
      </div>
      <p className="sv-note">{note}{note ? " " : ""}Our narration retells the reports in simple words; the Arabic and its meaning are the exact sources. People are shown with light in place of faces, and the Prophet ﷺ is never drawn.</p>
    </div>
  );
}
