// Home widgets driven by the real clock: prayer logging (only inside each
// prayer's time), the 15-minute warning, the fasting reminder and the Jumu'ah card.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckIcon, CrescentIcon, MosqueIcon, PinIcon } from "../components/Icons.jsx";
import { useUserState } from "../state/userState.jsx";
import { useXp } from "../state/xp.jsx";
import { gpsSpot, locationPatch, lookupCity } from "../state/location.js";
import { ASR_SCHOOLS, METHODS, PRAYERS, currentPrayer, fmtTime, statusOf, useClock, usePrayerTimes } from "../state/prayer.jsx";

// ---------- location setup ----------
// Saving here sets the location for the whole app (see src/state/location.js).
export function LocationSetup({ compact = false, onSaved }) {
  const { state, updateSettings } = useUserState();
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const done = (spot) => {
    updateSettings(locationPatch(state.settings, spot));
    setMsg(`✓ Saved: ${spot.label}`);
    setCity(""); setCountry("");
    onSaved?.(spot);
  };
  const useGps = async () => {
    setBusy(true); setMsg("Finding you…");
    try { done(await gpsSpot()); } catch (e) { setMsg(e.message); }
    setBusy(false);
  };
  const save = async (e) => {
    e.preventDefault();
    const c = city.trim(), k = country.trim();
    if (!c) return;
    setBusy(true); setMsg("Looking up your city…");
    try {
      const spot = await lookupCity(c, k);
      if (spot) done(spot);
      else done({ city: c, country: k, label: [c, k].filter(Boolean).join(", ") });
    } catch {
      done({ city: c, country: k, label: [c, k].filter(Boolean).join(", ") });
    }
    setBusy(false);
  };

  return (
    <div className={"loc-setup" + (compact ? " compact" : "")}>
      {!compact && <p className="muted small">Prayer times need your city. It stays on this device only.</p>}
      <div className="loc-row">
        <button type="button" className="btn btn-primary btn-sm" onClick={useGps} disabled={busy}><PinIcon width={16} height={16} /> Use my location</button>
        <span className="muted small">or</span>
        <form className="loc-form" onSubmit={save}>
          <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} aria-label="City" />
          <input placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Country" />
          <button type="submit" className="btn btn-ghost btn-sm" disabled={busy}>Save</button>
        </form>
      </div>
      {msg && <p className="small muted">{msg}</p>}
    </div>
  );
}

// Calculation method + Asr choice. Used in Settings.
export function MethodSetup() {
  const { state, updateSettings } = useUserState();
  const s = state.settings;
  const cur = METHODS.find(([id]) => id === s.prayer_method);
  return (
    <div className="method-setup">
      <label className="set-field">
        <span>Calculation method</span>
        <select value={s.prayer_method} onChange={(e) => updateSettings({ prayer_method: Number(e.target.value), prayer_method_chosen: true })}>
          {METHODS.map(([id, name, where]) => <option key={id} value={id}>{name} ({where})</option>)}
        </select>
      </label>
      {cur && <p className="muted small">Used in: {cur[2]}. Pick what your local mosque follows.</p>}
      <label className="set-field">
        <span>Asr time</span>
        <select value={s.prayer_school === 1 ? 1 : 0} onChange={(e) => updateSettings({ prayer_school: Number(e.target.value) })}>
          {ASR_SCHOOLS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
    </div>
  );
}

// ---------- prayers ----------
export function PrayerCard() {
  const { state, togglePrayer } = useUserState();
  const xp = useXp();
  const now = useClock(5000);
  const { location, windows, error, hijri } = usePrayerTimes();
  const [editLoc, setEditLoc] = useState(false);
  const local = state.progress_tracking.completed_prayers;
  const isDone = (k) => xp.has(`prayer:${k}`) || local[k];
  const done = PRAYERS.filter(([k]) => isDone(k)).length;
  const date = now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
  const cur = currentPrayer(windows, now);

  const log = (k) => {
    if (isDone(k) || statusOf(windows?.[k], new Date()) !== "open") return;
    if (!local[k]) togglePrayer(k);
    xp.claim(`prayer:${k}`);
    try { navigator.vibrate?.(20); } catch { /* not supported */ }
  };

  return (
    <section className="card today" aria-labelledby="today-title">
      <div className="today-head">
        <div>
          <h2 id="today-title">Today’s prayers</h2>
          <p className="muted">
            {date}
            {hijri && <> · {hijri.day} {hijri.month?.en} {hijri.year} AH</>}
          </p>
        </div>
        <div className="ring" style={{ "--p": done / 5 }} aria-label={`${done} of 5 prayed on time`}>
          <span>{done}/5</span>
        </div>
      </div>

      {(!location || editLoc) && <LocationSetup onSaved={() => setEditLoc(false)} />}
      {error && <div className="notice">{error}</div>}

      {location && !editLoc && (
        <>
          <div className="prayers">
            {PRAYERS.map(([k, en, ar]) => {
              const w = windows?.[k];
              const st = statusOf(w, now);
              const ok = isDone(k);
              const cls = ok ? " done" : st === "open" ? " open" : st === "passed" ? " qadha" : " later";
              return (
                <button
                  key={k}
                  type="button"
                  className={"prayer" + cls}
                  aria-pressed={ok}
                  disabled={ok || st !== "open"}
                  onClick={() => log(k)}
                  title={w ? `${fmtTime(w.start)} – ${fmtTime(w.end)}` : ""}
                >
                  <span className="prayer-check" aria-hidden="true">{ok && <CheckIcon width={16} height={16} />}</span>
                  <span className="prayer-en">{en}</span>
                  <span className="prayer-ar arabic" lang="ar">{ar}</span>
                  <span className="prayer-time">{ok ? "Prayed" : st === "passed" ? "Qadha’" : w ? fmtTime(w.start) : "…"}</span>
                </button>
              );
            })}
          </div>
          <p className="muted small">
            {cur && !isDone(cur)
              ? <>It’s <strong>{PRAYERS.find(([k]) => k === cur)[1]}</strong> time now, ends at {fmtTime(windows[cur].end)}. Tap it once you’ve prayed (+10 XP).</>
              : done === 5 ? "MashaAllah, all five prayed on time today!" : "Each prayer can only be ticked during its own time. Missed ones turn into Qadha’."}
            {" "}
            <button type="button" className="link-btn small" onClick={() => setEditLoc((v) => !v)}>
              {editLoc ? "Done" : <><PinIcon width={15} height={15} /> {location.label || location.city || "Change location"}</>}
            </button>
          </p>
        </>
      )}
      {editLoc && location && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditLoc(false)}>Done</button>}
    </section>
  );
}

// ---------- 15-minute warning (shown on every page) ----------
function beep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.25].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.2);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.22);
    });
  } catch { /* sound not allowed */ }
}

export function PrayerAlert() {
  const { state, togglePrayer } = useUserState();
  const xp = useXp();
  const now = useClock(5000);
  const { windows } = usePrayerTimes();
  const [hidden, setHidden] = useState({});
  const played = useRef({});
  const cur = currentPrayer(windows, now);
  const name = cur && PRAYERS.find(([k]) => k === cur)[1];
  const left = cur ? windows[cur].end - now : 0;
  const done = cur && (xp.has(`prayer:${cur}`) || state.progress_tracking.completed_prayers[cur]);
  const key = cur && `${xp.day}-${cur}`;
  const show = cur && !done && left > 0 && left <= 15 * 60000 && !hidden[key];

  useEffect(() => {
    if (show && !played.current[key]) {
      played.current[key] = true;
      beep();
      try { navigator.vibrate?.([200, 100, 200]); } catch { /* not supported */ }
    }
  }, [show, key]);

  if (!show) return null;
  const mins = Math.max(1, Math.ceil(left / 60000));
  return (
    <div className="prayer-alert" role="alert">
      <span className="prayer-alert-icon" aria-hidden="true">⏰</span>
      <p>
        <strong>Urgent:</strong> Only {mins === 15 ? "15 minutes" : `${mins} minute${mins === 1 ? "" : "s"}`} left to log your {name} prayer on time! Secure your point streak before it drops!
      </p>
      <div className="prayer-alert-actions">
        <button type="button" className="btn btn-light btn-sm" onClick={() => { if (!state.progress_tracking.completed_prayers[cur]) togglePrayer(cur); xp.claim(`prayer:${cur}`); }}>I’ve prayed</button>
        <button type="button" className="link-btn small" onClick={() => setHidden((h) => ({ ...h, [key]: true }))}>Hide</button>
      </div>
    </div>
  );
}

// ---------- fasting reminder ----------
// Monday and Thursday: Tirmidhi 747. White days (13th, 14th, 15th of the Hijri month): Tirmidhi 761.
export function FastingReminder() {
  const now = useClock(60000);
  const { hijri } = usePrayerTimes();
  const dow = now.getDay(); // 0 Sunday … 6 Saturday
  const hd = hijri ? Number(hijri.day) : null;
  let text = null;
  if (hd >= 13 && hd <= 15) text = `Today is one of the White Days (${hd} ${hijri.month?.en}). Fasting the 13th, 14th and 15th is a sunnah.`;
  else if (hd === 12) text = "The White Days (13th to 15th of the Hijri month) start tomorrow. A great time to fast.";
  else if (dow === 1 || dow === 4) text = `Today is ${dow === 1 ? "Monday" : "Thursday"}, a day the Prophet ﷺ loved to fast.`;
  else if (dow === 0 || dow === 3) text = `Tomorrow is ${dow === 0 ? "Monday" : "Thursday"}, an excellent day to fast. Plan your suhoor tonight.`;
  if (!text) return null;
  return (
    <div className="fast-banner anim-up">
      <span aria-hidden="true" className="fast-banner-icon"><CrescentIcon width={26} height={26} /></span>
      <div>
        <strong>Sunnah reminder</strong>
        <p>{text}</p>
        <p className="muted small">Deeds are shown to Allah on Mondays and Thursdays (Tirmidhi 747). White Days: Tirmidhi 761.</p>
      </div>
    </div>
  );
}

// ---------- Jumu'ah card (Fridays only) ----------
const JUMUAH = [
  { id: "ghusl", text: "Take a ghusl (full bath) for Jumu'ah", source: "Bukhari 877" },
  { id: "kahf", text: "Read Surah Al-Kahf", source: "Al-Hakim 2/368, sahih (al-Albani)", to: "/quran/18" },
  { id: "early", text: "Go early to the masjid for the Jumu'ah prayer", source: "Bukhari 881" },
  { id: "salawat", text: "Send lots of salawat on the Prophet ﷺ", source: "Abu Dawud 1047" },
  { id: "dua", text: "Make du'a in the last hour before Maghrib", source: "Abu Dawud 1048" },
];

export function JumuahCard() {
  const now = useClock(60000);
  const xp = useXp();
  if (now.getDay() !== 5) return null;
  const done = JUMUAH.filter((j) => xp.has(`jumuah:${j.id}`)).length;
  return (
    <section className="card jumuah anim-up" aria-labelledby="jumuah-title">
      <div className="area-head">
        <h2 id="jumuah-title" className="rd-h-icon"><MosqueIcon width={22} height={22} /> Jumu'ah Mubarak</h2>
        <span className={"area-count" + (done === JUMUAH.length ? " full" : "")}>{done}/{JUMUAH.length}</span>
      </div>
      <p className="muted small">Friday sunnahs, +5 XP each. Once ticked they stay ticked today.</p>
      <ul className="checks">
        {JUMUAH.map((j) => {
          const on = xp.has(`jumuah:${j.id}`);
          return (
            <li key={j.id}>
              <button type="button" className={"check" + (on ? " on" : "")} aria-pressed={on} disabled={on} onClick={() => xp.claim(`jumuah:${j.id}`)}>
                <span className="box" aria-hidden="true">{on && <CheckIcon width={14} height={14} />}</span>
                <span className="check-text">{j.text}<span className="muted small check-src">{j.source}</span></span>
              </button>
              {j.to && <Link to={j.to} className="accent small check-link">Open →</Link>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
