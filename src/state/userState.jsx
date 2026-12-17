// The one place DeenNest keeps your personal data: the browser's localStorage,
// under the key "deenhub_user_state". Nothing here is sent to a server.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export const STORAGE_KEY = "deenhub_user_state";

export function todayStamp(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function systemTheme() {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function freshProgress() {
  return {
    date_stamp_today: todayStamp(),
    completed_prayers: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
    dhikr_daily_counters: {
      morning_completed: false,
      evening_completed: false,
      custom_tasbih_history_total: 0,
    },
    completed_sunnah_ids: [],
    dhikr_counts: {}, // today's taps per dhikr id, e.g. { "m-subhan": 40 }
  };
}

// Phones set to Pakistan time start on the Karachi method with Hanafi Asr.
function inPakistan() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Karachi"; } catch { return false; }
}

export function defaultState() {
  const pk = inPakistan();
  return {
    settings: {
      theme: systemTheme(),
      quran_font_size: 22,
      default_translation_id: 20, // Saheeh International on quran.com
      quran_show_translation: true,
      preferred_reciter_id: 7,
      prayer_location: null, // { lat, lon, label } or { city, country, label }
      prayer_method: pk ? 1 : 3, // 1 Karachi, 3 Muslim World League
      prayer_school: pk ? 1 : 0, // Asr: 0 standard, 1 Hanafi
      prayer_method_chosen: false, // true once the user picks a method by hand
      prayer_school_chosen: false, // true once the user picks the Asr time by hand
    },
    progress_tracking: freshProgress(),
    bookmarks: {
      favorite_surah_ayah_ids: [],
      saved_hadith_ids: [],
      saved_dua_titles: [],
    },
  };
}

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);

// Fill in any missing fields from the defaults, keeping what is saved.
function mergeDefaults(def, saved) {
  if (!isObj(saved)) return def;
  const out = {};
  for (const key of Object.keys(def)) {
    const d = def[key];
    const s = saved[key];
    if (isObj(d)) out[key] = Object.keys(d).length ? mergeDefaults(d, s) : isObj(s) ? s : d;
    else if (Array.isArray(d)) out[key] = Array.isArray(s) ? s : d;
    else if (d === null) out[key] = isObj(s) ? s : null;
    else out[key] = s !== undefined && typeof s === typeof d ? s : d;
  }
  return out;
}

// Daily items (prayers, adhkar, sunnah ticks) start fresh each new day.
// The running tasbih total is kept across days.
function rollDay(state) {
  if (state.progress_tracking.date_stamp_today === todayStamp()) return state;
  const fresh = freshProgress();
  fresh.dhikr_daily_counters.custom_tasbih_history_total =
    state.progress_tracking.dhikr_daily_counters.custom_tasbih_history_total || 0;
  return { ...state, progress_tracking: fresh };
}

export function loadState() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    saved = null;
  }
  const state = rollDay(mergeDefaults(defaultState(), saved));
  if (state.settings.theme !== "dark" && state.settings.theme !== "light") {
    state.settings.theme = systemTheme();
  }
  return state;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or storage full: the app keeps working, it just won't remember.
  }
}

const UserStateContext = createContext(null);

export function UserStateProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    saveState(state);
    document.documentElement.dataset.theme = state.settings.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = state.settings.theme === "dark" ? "#141a17" : "#f7f5ef";
  }, [state]);

  // Keep tabs in sync, and roll over to a new day if the app stays open past midnight.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setState(loadState());
    };
    const onFocus = () => setState((s) => rollDay(s));
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocus);
    const timer = setInterval(onFocus, 60 * 1000);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
      clearInterval(timer);
    };
  }, []);

  const update = useCallback((fn) => setState((s) => rollDay(fn(rollDay(s)))), []);

  const actions = useMemo(
    () => ({
      toggleTheme: () =>
        update((s) => ({
          ...s,
          settings: { ...s.settings, theme: s.settings.theme === "dark" ? "light" : "dark" },
        })),
      updateSettings: (patch) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } })),
      togglePrayer: (name) =>
        update((s) => {
          const p = s.progress_tracking;
          return {
            ...s,
            progress_tracking: {
              ...p,
              completed_prayers: { ...p.completed_prayers, [name]: !p.completed_prayers[name] },
            },
          };
        }),
      updateProgress: (fn) => update((s) => ({ ...s, progress_tracking: fn(s.progress_tracking) })),
      updateBookmarks: (fn) => update((s) => ({ ...s, bookmarks: fn(s.bookmarks) })),
    }),
    [update]
  );

  const value = useMemo(() => ({ state, ...actions }), [state, actions]);
  return <UserStateContext.Provider value={value}>{children}</UserStateContext.Provider>;
}

export function useUserState() {
  const ctx = useContext(UserStateContext);
  if (!ctx) throw new Error("useUserState must be used inside UserStateProvider");
  return ctx;
}
