// Prayer times from the AlAdhan API (free, no key), for the user's saved
// location. Each prayer's "window" runs from its adhan to the next one:
// Fajr until sunrise, Dhuhr until Asr, Asr until Maghrib, Maghrib until Isha,
// and Isha until midnight (when the day resets).
import { useEffect, useState } from "react";
import { todayStamp, useUserState } from "./userState.jsx";
import { schoolForCountry } from "./location.js";

export const PRAYERS = [
  ["fajr", "Fajr", "الفجر"],
  ["dhuhr", "Dhuhr", "الظهر"],
  ["asr", "Asr", "العصر"],
  ["maghrib", "Maghrib", "المغرب"],
  ["isha", "Isha", "العشاء"],
];

// AlAdhan calculation method ids (https://aladhan.com/calculation-methods).
export const METHODS = [
  [3, "Muslim World League", "Europe, Far East, much of the world"],
  [2, "ISNA", "USA and Canada"],
  [1, "University of Islamic Sciences, Karachi", "Pakistan, India, Bangladesh, Afghanistan"],
  [4, "Umm al-Qura", "Saudi Arabia"],
  [5, "Egyptian General Authority of Survey", "Egypt, Africa, Syria, Lebanon"],
  [15, "Moonsighting Committee Worldwide", "Popular in the UK and North America"],
  [8, "Gulf Region", "Gulf states"],
  [16, "Dubai", "United Arab Emirates"],
  [9, "Kuwait", "Kuwait"],
  [10, "Qatar", "Qatar"],
  [11, "MUIS", "Singapore"],
  [17, "JAKIM", "Malaysia"],
  [20, "KEMENAG", "Indonesia"],
  [13, "Diyanet", "Turkey"],
  [12, "UOIF", "France"],
  [14, "Spiritual Administration of Muslims of Russia", "Russia"],
  [18, "Tunisia", "Tunisia"],
  [19, "Algeria", "Algeria"],
  [21, "Morocco", "Morocco"],
  [23, "Jordan", "Jordan"],
  [22, "Comunidade Islamica de Lisboa", "Portugal"],
  [7, "Institute of Geophysics, Tehran", "Iran"],
  [0, "Shia Ithna-Ashari (Jafari)", "Shia communities"],
];

// Asr time: 0 = Shafi'i, Maliki, Hanbali (shadow = 1x), 1 = Hanafi (shadow = 2x, later Asr).
export const ASR_SCHOOLS = [
  [0, "Standard (Shafi'i, Maliki, Hanbali)"],
  [1, "Hanafi (later Asr)"],
];

// The AlAdhan query for the saved settings, e.g. "3&school=1". Passed around
// as "method" so every place that fetches times (Home, alerts, Ramadan) agrees.
// Hanafi Asr for Pakistan, India, Bangladesh and Afghanistan unless the user
// picked an Asr time by hand (also fixes locations saved before this rule).
export function asrSchool(settings) {
  if (!settings?.prayer_school_chosen && settings?.prayer_location?.cc) return schoolForCountry(settings.prayer_location.cc) || (settings.prayer_school === 1 ? 1 : 0);
  return settings?.prayer_school === 1 ? 1 : 0;
}

export function methodParam(settings) {
  const m = settings?.prayer_method ?? 3;
  const school = asrSchool(settings);
  return `${m}&school=${school}`;
}

function at(dayDate, hhmm) {
  const [h, m] = String(hhmm).slice(0, 5).split(":").map(Number);
  const d = new Date(dayDate);
  d.setHours(h, m, 0, 0);
  return d;
}

// Turn API timings into windows for one day.
export function windowsFor(timings, dayDate = new Date()) {
  const t = (k) => at(dayDate, timings[k]);
  const midnight = new Date(dayDate);
  midnight.setHours(23, 59, 59, 999);
  return {
    fajr: { start: t("Fajr"), end: t("Sunrise") },
    dhuhr: { start: t("Dhuhr"), end: t("Asr") },
    asr: { start: t("Asr"), end: t("Maghrib") },
    maghrib: { start: t("Maghrib"), end: t("Isha") },
    isha: { start: t("Isha"), end: midnight },
  };
}

export function statusOf(win, now = new Date()) {
  if (!win) return "unknown";
  if (now < win.start) return "upcoming";
  if (now >= win.end) return "passed";
  return "open";
}

export function currentPrayer(windows, now = new Date()) {
  if (!windows) return null;
  return PRAYERS.map(([k]) => k).find((k) => statusOf(windows[k], now) === "open") || null;
}

export const fmtTime = (d) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const CACHE = "deenhub_prayer_cache";

function locKey(loc, method) {
  return loc ? `${loc.lat?.toFixed?.(2) ?? loc.city}|${loc.lon?.toFixed?.(2) ?? loc.country}|${method}` : "";
}

// Ticks every few seconds so windows lock the moment the next adhan starts.
export function useClock(ms = 5000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

export function usePrayerTimes() {
  const { state } = useUserState();
  const loc = state.settings.prayer_location;
  const method = methodParam(state.settings);
  const day = todayStamp();
  const [data, setData] = useState(() => {
    try {
      const c = JSON.parse(localStorage.getItem(CACHE));
      if (c && c.day === day && c.key === locKey(loc, method)) return c;
    } catch { /* ignore */ }
    return null;
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loc) return;
    const key = locKey(loc, method);
    if (data && data.day === day && data.key === key) return;
    let alive = true;
    const [y, m, d] = day.split("-");
    const date = `${d}-${m}-${y}`;
    const url = loc.lat != null
      ? `https://api.aladhan.com/v1/timings/${date}?latitude=${loc.lat}&longitude=${loc.lon}&method=${method}`
      : `https://api.aladhan.com/v1/timingsByCity/${date}?city=${encodeURIComponent(loc.city)}&country=${encodeURIComponent(loc.country || "")}&method=${method}`;
    setError("");
    fetch(url)
      .then((r) => r.json())
      .then((j) => {
        if (!alive) return;
        if (j.code !== 200 || !j.data?.timings) throw new Error();
        const c = { day, key, timings: j.data.timings, hijri: j.data.date?.hijri || null };
        try { localStorage.setItem(CACHE, JSON.stringify(c)); } catch { /* ignore */ }
        setData(c);
      })
      .catch(() => alive && setError("Couldn't load prayer times. Check the city name or your connection."));
    return () => { alive = false; };
  }, [loc, method, day]); // eslint-disable-line react-hooks/exhaustive-deps

  const fresh = data && data.day === day && data.key === locKey(loc, method);
  return {
    location: loc,
    method,
    timings: fresh ? data.timings : null,
    hijri: fresh ? data.hijri : null,
    windows: fresh ? windowsFor(data.timings) : null,
    error,
  };
}
