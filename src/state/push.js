// Turning prayer notifications on and off, and keeping the server's list of
// upcoming prayer times fresh (it is re-sent once a day when the app opens).
import { useEffect } from "react";
import { useUserState } from "./userState.jsx";
import { methodParam } from "./prayer.jsx";

const KEY = "deenhub_push";
export const DEFAULT_PRAYERS = { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true };

export const pushSupported = () =>
  typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

export const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
export const isStandalone = () => window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true;

export function readPrefs() {
  try { return { prayers: DEFAULT_PRAYERS, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return { prayers: DEFAULT_PRAYERS }; }
}
export function writePrefs(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* ignore */ }
}

const pad = (n) => String(n).padStart(2, "0");

// The next 30 days of prayer times (from AlAdhan's monthly calendar).
export async function upcomingTimes(loc, method, prayers) {
  const now = new Date();
  const months = [[now.getFullYear(), now.getMonth() + 1]];
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  months.push([next.getFullYear(), next.getMonth() + 1]);
  const out = [];
  for (const [y, m] of months) {
    const url = loc.lat != null
      ? `https://api.aladhan.com/v1/calendar/${y}/${m}?latitude=${loc.lat}&longitude=${loc.lon}&method=${method}`
      : `https://api.aladhan.com/v1/calendarByCity/${y}/${m}?city=${encodeURIComponent(loc.city)}&country=${encodeURIComponent(loc.country || "")}&method=${method}`;
    const j = await fetch(url).then((r) => r.json());
    if (j.code !== 200 || !Array.isArray(j.data)) throw new Error("Couldn't load prayer times");
    for (const day of j.data) {
      const [d, mo, yr] = String(day.date?.gregorian?.date || "").split("-").map(Number);
      if (!yr) continue;
      for (const [p, k] of [["fajr", "Fajr"], ["dhuhr", "Dhuhr"], ["asr", "Asr"], ["maghrib", "Maghrib"], ["isha", "Isha"]]) {
        if (!prayers[p]) continue;
        const [h, mi] = String(day.timings?.[k] || "").slice(0, 5).split(":").map(Number);
        if (Number.isNaN(h)) continue;
        const at = new Date(yr, mo - 1, d, h, mi, 0, 0).getTime();
        if (at > Date.now() && at < Date.now() + 30 * 86400000) out.push({ p, at });
      }
    }
  }
  return out;
}

function keyBytes(b64) {
  const s = atob(b64.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64.length + 3) % 4));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

async function post(path, body) {
  const r = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Something went wrong");
  return j;
}

export async function currentSubscription() {
  if (!pushSupported()) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  return reg ? reg.pushManager.getSubscription() : null;
}

export async function enablePush(loc, method, prayers) {
  if (!pushSupported()) throw new Error("This browser can't show notifications.");
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("Notifications were blocked. Allow them for this site in your browser settings.");
  let reg = await navigator.serviceWorker.getRegistration();
  if (!reg) reg = await navigator.serviceWorker.register("/sw.js");
  await navigator.serviceWorker.ready;
  const { key } = await fetch("/api/push/key").then((r) => r.json());
  const sub = (await reg.pushManager.getSubscription()) ||
    (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(key) }));
  const times = await upcomingTimes(loc, method, prayers);
  const res = await post("/api/push/subscribe", { endpoint: sub.endpoint, times });
  writePrefs({ ...readPrefs(), prayers, synced: new Date().toDateString() });
  return res.scheduled;
}

export async function disablePush() {
  const sub = await currentSubscription();
  if (sub) {
    await post("/api/push/unsubscribe", { endpoint: sub.endpoint }).catch(() => {});
    await sub.unsubscribe().catch(() => {});
  }
}

export async function syncTimes(loc, method, prayers) {
  const times = await upcomingTimes(loc, method, prayers);
  await post("/api/push/times", { times });
  writePrefs({ ...readPrefs(), prayers, synced: new Date().toDateString() });
  return times.length;
}

export const sendTest = () => post("/api/push/test", {});

// In Layout: once a day, refresh the server's list so alerts never run out.
export function usePushRefresh() {
  const { state } = useUserState();
  const loc = state.settings.prayer_location;
  const method = methodParam(state.settings);
  useEffect(() => {
    if (!loc || !pushSupported() || Notification.permission !== "granted") return;
    const prefs = readPrefs();
    // Re-send the times once a day, or straight away when the location or method changes.
    const key = JSON.stringify([loc, method]);
    if (prefs.synced === new Date().toDateString() && prefs.key === key) return;
    currentSubscription()
      .then((sub) => sub && syncTimes(loc, method, prefs.prayers).then(() => writePrefs({ ...readPrefs(), key })))
      .catch(() => {});
  }, [loc, method]);
}
