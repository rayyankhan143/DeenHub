// The Quran audio player. It lives outside React so the recitation keeps
// playing while you move between Quran pages. It plays one file per ayah,
// one after another, so the reader always knows which ayah to highlight.
import { useSyncExternalStore } from "react";
import { loadAyahAudio } from "./api.js";

let audio = null;
let state = {
  active: false, // the player bar is showing
  source: null, // { kind: "chapter" | "juz", id, title }
  reciterId: 7,
  keys: [], // verse keys in order, e.g. ["1:1", "1:2"]
  urls: new Map(),
  index: 0,
  playing: false,
  loading: false,
  error: "",
  time: 0,
  duration: 0,
};
const listeners = new Set();
let loadToken = 0;

function set(patch) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function el() {
  if (audio) return audio;
  audio = new Audio();
  audio.preload = "auto";
  audio.addEventListener("timeupdate", () => set({ time: audio.currentTime, duration: audio.duration || 0 }));
  audio.addEventListener("loadedmetadata", () => set({ duration: audio.duration || 0 }));
  audio.addEventListener("playing", () => set({ playing: true, loading: false, error: "" }));
  audio.addEventListener("waiting", () => set({ loading: true }));
  audio.addEventListener("pause", () => set({ playing: false }));
  audio.addEventListener("ended", () => {
    if (state.index < state.keys.length - 1) playIndex(state.index + 1);
    else set({ playing: false, time: 0 });
  });
  audio.addEventListener("error", () => {
    if (!audio.src) return;
    set({ playing: false, loading: false, error: "This ayah's audio didn't load. Check your connection and press play." });
  });
  return audio;
}

function playIndex(i, startAt = 0) {
  const a = el();
  const key = state.keys[i];
  const url = state.urls.get(key);
  set({ index: i, time: startAt, duration: 0, error: "" });
  if (!url) {
    set({ error: "No audio for this ayah from this reciter.", playing: false });
    return;
  }
  a.src = url;
  if (startAt) {
    a.addEventListener("loadedmetadata", () => { a.currentTime = Math.min(startAt, a.duration || startAt); }, { once: true });
  }
  set({ loading: true });
  a.play().catch(() => set({ playing: false, loading: false }));
}

// Start reciting a surah or juz, from a given ayah (or the first one).
export async function startRecitation({ source, keys, startKey, reciterId }) {
  const token = ++loadToken;
  const a = el();
  a.pause();
  set({ active: true, source, keys, reciterId, loading: true, error: "", playing: false });
  try {
    const urls = await loadAyahAudio({ kind: source.kind, id: source.id, reciterId });
    if (token !== loadToken) return;
    const index = Math.max(0, startKey ? keys.indexOf(startKey) : 0);
    set({ urls });
    playIndex(index);
  } catch {
    if (token !== loadToken) return;
    set({ loading: false, error: "Couldn't load the recitation. Check your connection and try again." });
  }
}

export async function changeReciter(reciterId) {
  if (!state.source) return set({ reciterId });
  const key = state.keys[state.index];
  await startRecitation({ source: state.source, keys: state.keys, startKey: key, reciterId });
}

export function togglePlay() {
  const a = el();
  if (state.error || !a.src) return playIndex(state.index);
  if (a.paused) {
    if (a.ended || (state.index === state.keys.length - 1 && a.currentTime >= (a.duration || Infinity) - 0.2)) {
      return playIndex(0);
    }
    a.play().catch(() => {});
  } else a.pause();
}

// Skip forwards or backwards by some seconds, crossing into the next or
// previous ayah when needed.
export function skip(seconds) {
  const a = el();
  if (!a.src) return;
  const t = a.currentTime + seconds;
  if (seconds > 0 && a.duration && t >= a.duration) {
    if (state.index < state.keys.length - 1) playIndex(state.index + 1);
    return;
  }
  if (seconds < 0 && t < 0) {
    if (a.currentTime < 1.5 && state.index > 0) playIndex(state.index - 1);
    else a.currentTime = 0;
    return;
  }
  a.currentTime = t;
}

export function playAyah(key) {
  const i = state.keys.indexOf(key);
  if (i >= 0 && state.urls.size) playIndex(i);
}

// More ayat finished loading for the same surah or juz.
export function updateKeys(keys) {
  if (keys.length > state.keys.length) set({ keys });
}

export function nextAyah() {
  if (state.index < state.keys.length - 1) playIndex(state.index + 1);
}
export function prevAyah() {
  if (state.index > 0) playIndex(state.index - 1);
}

export function pause() {
  if (audio) audio.pause();
}

export function stopRecitation() {
  loadToken++;
  if (audio) {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  set({ active: false, playing: false, loading: false, error: "", source: null, keys: [], urls: new Map(), index: 0, time: 0, duration: 0 });
}

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const snapshot = () => state;

export function useRecitation() {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}

export function currentKey(s = state) {
  return s.active ? s.keys[s.index] : null;
}
