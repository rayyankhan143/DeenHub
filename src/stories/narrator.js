// Read-aloud for the stories, all free. The narration is a deep neural voice,
// recorded once into /narration/*.mp3 by scripts/narration.mjs (run by a
// GitHub Action). Anything not recorded yet falls back to the browser's own
// voice (Web Speech API). The verses play as real recitation (Mishary
// Alafasy, from quran.com's free audio).
import { ayahAudio, forSpeech, scriptFor, voiceKey } from "./script.js";
export { ayahAudio, loadSource } from "./script.js";

const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
export const canSpeak = !!synth && typeof window.SpeechSynthesisUtterance === "function";

/* ---------- Voice ---------- */
let voice = null;
function pickVoice() {
  if (!synth) return null;
  const all = synth.getVoices().filter((v) => /^en(-|_|$)/i.test(v.lang));
  const score = (v) => (/natural|neural|premium|enhanced/i.test(v.name) ? 8 : 0) + (/google uk english male|daniel|arthur|ryan|guy|google us english/i.test(v.name) ? 4 : 0)
    + (/en[-_]gb/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0);
  voice = all.sort((a, b) => score(b) - score(a))[0] || null;
  return voice;
}
if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }

// Long text is spoken in sentence-sized pieces: some browsers stop a single
// long utterance after about 15 seconds.
function chunks(text) {
  const parts = text.match(/[^.!?;:]+[.!?;:]*\s*/g) || [text];
  const out = [];
  for (const p of parts) {
    if (out.length && (out[out.length - 1] + p).length < 180) out[out.length - 1] += p;
    else out.push(p);
  }
  return out.map((s) => s.trim()).filter(Boolean);
}

// A "run" can be cancelled at any time (Next, Back, Pause, closing the story).
export function newRun() { return { cancelled: false }; }

function speakOne(text, run) {
  return new Promise((resolve) => {
    if (!canSpeak || run.cancelled) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    if (voice || pickVoice()) u.voice = voice;
    u.lang = voice?.lang || "en-GB";
    u.rate = 0.95;
    u.pitch = 1;
    let done = false;
    const finish = () => { if (!done) { done = true; clearTimeout(guard); resolve(); } };
    // If the browser never says it finished, move on anyway.
    const guard = setTimeout(finish, 2500 + text.length * 110);
    u.onend = finish;
    u.onerror = finish;
    synth.speak(u);
    // Chrome sometimes starts paused.
    if (synth.paused) synth.resume();
  });
}

// Which lines have a recorded mp3 (a list of keys).
let recorded = null;
function loadRecorded() {
  if (!recorded) {
    recorded = fetch("/narration/index.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : { keys: [] })).then((d) => new Set(d.keys || [])).catch(() => new Set());
  }
  return recorded;
}
if (typeof window !== "undefined") loadRecorded();

export async function speak(text, run) {
  const spoken = forSpeech(text);
  if (!spoken || run.cancelled) return;
  const have = await loadRecorded();
  const key = voiceKey(spoken);
  if (have.has(key)) {
    const ok = await playUrl(`/narration/${key}.mp3`, run);
    if (ok || run.cancelled) return;
  }
  for (const c of chunks(spoken.replace(/"/g, "").replace(/\{SAW\}/g, "sallallahu alayhi wa sallam"))) {
    if (run.cancelled) return;
    await speakOne(c, run);
  }
}


let player = null;
function getPlayer() { return player || (player = new Audio()); }

export function playUrl(url, run) {
  return new Promise((resolve) => {
    if (run.cancelled) return resolve();
    const a = getPlayer();
    let done = false;
    const finish = (ok) => { if (!done) { done = true; a.onended = a.onerror = null; clearInterval(watch); resolve(ok === true); } };
    a.onended = () => finish(true);
    a.onerror = () => finish(false);
    a.src = url;
    a.play().catch(() => finish(false));
    const watch = setInterval(() => { if (run.cancelled) { a.pause(); finish(); } }, 200);
  });
}

export const wait = (ms, run) => new Promise((r) => {
  const t = setInterval(() => { if (run.cancelled) { clearInterval(t); clearTimeout(s); r(); } }, 150);
  const s = setTimeout(() => { clearInterval(t); r(); }, ms);
});

export function stopAll() {
  try { synth?.cancel(); } catch { /* ignore */ }
  if (player) { player.pause(); }
}

// Phones only allow sound after a tap: call this inside the tap that starts Auto.
export function unlock() {
  try {
    if (canSpeak) { synth.cancel(); const u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); }
    const a = getPlayer();
    a.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    a.play().catch(() => {});
  } catch { /* ignore */ }
}

// Read one scene: the narration, then the verse recited in Arabic and its
// meaning in English, or the hadith. `onStep` reports what is happening.
export async function narrateScene(scene, run, { intro, onStep = () => {}, index = 0 } = {}) {
  const steps = await scriptFor(scene, { intro, index });
  for (const st of steps) {
    if (run.cancelled) return;
    if (st.pause) { await wait(st.pause, run); continue; }
    if (st.recite) {
      onStep("recite");
      try { await playUrl(await ayahAudio(st.recite), run); } catch { /* skip this ayah's audio */ }
      continue;
    }
    onStep("voice");
    await speak(st.say, run);
  }
  onStep("idle");
}
