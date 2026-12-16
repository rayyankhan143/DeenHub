// Small shared pieces for Family, Classes, Programs and Courses.
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../compete/api.js";
import { todayStamp } from "../state/userState.jsx";

// Load a GET endpoint (with today's date), and reload on demand.
export function useLoad(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    try {
      const sep = path.includes("?") ? "&" : "?";
      setData(await api(`${path}${sep}day=${todayStamp()}`));
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }, [path]);
  useEffect(() => { load(); }, [load]);
  return [data, load, error];
}

// Run a POST and reload; returns [run, busy, message].
export function useAction(reload) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const run = async (path, body, okMsg = "") => {
    setBusy(true);
    setMsg("");
    try {
      const r = await api(`${path}?day=${todayStamp()}`, body);
      if (okMsg) setMsg(okMsg);
      await reload?.();
      return r;
    } catch (e) {
      setMsg(e.message);
      return null;
    } finally {
      setBusy(false);
    }
  };
  return [run, busy, msg, setMsg];
}

// "2:255" or "97:1-5" opens the Quran tab; anything else is shown as written.
export function Refs({ refs }) {
  if (!refs?.length) return null;
  return (
    <p className="sp-refs small">
      {refs.map((r, i) => {
        const m = /^(\d{1,3}):(\d{1,3})(?:-\d{1,3})?$/.exec(r);
        return (
          <span key={r}>
            {i > 0 && " · "}
            {m ? <Link to={`/quran/${m[1]}#surah-${m[1]}-ayah-${m[2]}`}>Quran {r}</Link> : r}
          </span>
        );
      })}
    </p>
  );
}

// A join code with copy and WhatsApp buttons.
export function CodeBox({ label, code, text }) {
  const [copied, setCopied] = useState(false);
  const share = `${text} ${location.origin}/home  Code: ${code}`;
  return (
    <div className="sp-code">
      <span className="muted small">{label}</span>
      <b className="sp-code-val">{code}</b>
      <div className="sp-code-btns">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? "Copied ✓" : "Copy"}</button>
        <a className="btn btn-ghost btn-sm" href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </div>
  );
}

export const PRAYER_NAMES = [["fajr", "F"], ["dhuhr", "D"], ["asr", "A"], ["maghrib", "M"], ["isha", "I"]];
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// 7 days x 5 prayers grid (prayers ticked in the app).
export function PrayerWeek({ days }) {
  return (
    <div className="sp-week" role="table" aria-label="Prayers in the last 7 days">
      {days.map((d) => (
        <div key={d.day} className="sp-week-day" role="row">
          <span className="sp-week-name">{WD[new Date(d.day + "T12:00:00").getDay()]}</span>
          {PRAYER_NAMES.map(([k, l]) => (
            <span key={k} role="cell" className={"sp-dot" + (d.prayers.includes(k) ? " on" : "")} title={`${k}${d.prayers.includes(k) ? " ✓" : ""}`}>{l}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Loading({ error }) {
  if (error) return <div className="card fallback" role="alert"><h2>Couldn’t load</h2><p>{error}</p></div>;
  return <div className="page-loading" role="status" aria-label="Loading"><span /></div>;
}
