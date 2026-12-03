// Read-aloud for the stories, using only free things built into the browser:
// the Web Speech API speaks our narration, and the verses play as real
// recitation (Mishary Alafasy, from quran.com's free audio). Nothing here
// needs a key or costs anything.
import { audioUrl, cleanTranslation, getChapters, getJSON } from "../quran/api.js";
import { loadHadith } from "../daily/daily.js";

const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
export const canSpeak = !!synth && typeof window.SpeechSynthesisUtterance === "function";

/* ---------- Sources (ayat and hadith), cached so the card and the voice share them ---------- */
const sourceCache = new Map();
export function loadSource(scene) {
  const key = scene.hadith ? `h:${scene.hadith.book}:${scene.hadith.api || scene.hadith.n}:${scene.hadith.mustInclude || ""}:${scene.hadith.ref}` : `a:${(scene.ayat || []).join(",")}`;
  if (sourceCache.has(key)) return sourceCache.get(key);
  let p;
  if (scene.hadith) {
    const h = scene.hadith;
    // Some reports aren't in the free hadith collection: those show the reference only.
    p = !h.book ? Promise.resolve([]) : loadHadith(h.api || h.n, h.book)
      .then((x) => (!h.mustInclude || x.english.toLowerCase().includes(h.mustInclude) ? [{ kind: "hadith", ...x }] : []))
      .catch(() => []);
  } else if (scene.ayat?.length) {
    p = Promise.all(scene.ayat.map((k) => getJSON(`/verses/by_key/${k}?language=en&words=false&translations=20&fields=text_uthmani`)
      .then((d) => ({ kind: "ayah", key: k, arabic: d.verse.text_uthmani, english: cleanTranslation(d.verse.translations?.[0]?.text || "") }))))
      .catch(() => { sourceCache.delete(key); return []; });
  } else p = Promise.resolve([]);
  sourceCache.set(key, p);
  return p;
}

const audioCache = new Map();
export function ayahAudio(key) {
  if (!audioCache.has(key)) {
    audioCache.set(key, getJSON(`/recitations/7/by_ayah/${key}`).then((d) => audioUrl(d.audio_files[0].url)).catch((e) => { audioCache.delete(key); throw e; }));
  }
  return audioCache.get(key);
}

let surahNames = null;
async function surahName(n) {
  try {
    if (!surahNames) surahNames = getChapters().then((list) => Object.fromEntries(list.map((c) => [c.id, c.name_simple])));
    const names = await surahNames;
    return names[n] ? `Surah ${names[n]}` : `Surah number ${n}`;
  } catch { surahNames = null; return `Surah number ${n}`; }
}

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

// Make our text pleasant to hear.
export function forSpeech(text = "") {
  return text
    .replace(/ﷺ/g, ", peace be upon him,")
    .replace(/\(ﷺ\)|\(saws\)|\(SAW\)/gi, ", peace be upon him,")
    .replace(/[“”"]/g, "")
    .replace(/\s*·\s*/g, ", ")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,/g, ",")
    .replace(/\s+/g, " ")
    .trim();
}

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

export async function speak(text, run) {
  for (const c of chunks(forSpeech(text))) {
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
    const finish = () => { if (!done) { done = true; a.onended = a.onerror = null; clearInterval(watch); resolve(); } };
    a.onended = finish;
    a.onerror = finish;
    a.src = url;
    a.play().catch(finish);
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

const QURAN_INTROS = [
  (s) => `Allah mentions this in the Quran, in ${s}.`,
  (s) => `Listen to how Allah tells it, in ${s}.`,
  (s) => `Allah says, in ${s}:`,
  (s) => `This is in the Quran, in ${s}. Listen.`,
];

// Read one scene: the narration, then the verse recited in Arabic and its
// meaning in English, or the hadith. `onStep` reports what is happening.
export async function narrateScene(scene, run, { intro, onStep = () => {}, index = 0 } = {}) {
  if (intro) { onStep("voice"); await speak(intro, run); await wait(350, run); }
  onStep("voice");
  await speak(scene.text, run);
  if (run.cancelled) return;
  if (scene.ayat?.length) {
    const items = await loadSource(scene);
    if (run.cancelled || !items.length) return;
    const surah = await surahName(Number(scene.ayat[0].split(":")[0]));
    await wait(400, run);
    await speak(QURAN_INTROS[index % QURAN_INTROS.length](surah), run);
    onStep("recite");
    for (const k of scene.ayat) {
      if (run.cancelled) return;
      try { await playUrl(await ayahAudio(k), run); } catch { /* skip this ayah's audio */ }
    }
    if (run.cancelled) return;
    onStep("voice");
    await wait(300, run);
    await speak(`Its meaning: ${items.map((x) => x.english).join(" ")}`, run);
  } else if (scene.hadith) {
    const items = await loadSource(scene);
    if (run.cancelled) return;
    const ref = scene.hadith.ref.split("·")[0].trim();
    const text = items[0]?.english || "";
    await wait(300, run);
    if (text && text.split(/\s+/).length <= 80) await speak(`This is reported in ${ref}: ${text}`, run);
    else await speak(`This is reported in ${ref}.`, run);
  }
  onStep("idle");
}
