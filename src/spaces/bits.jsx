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

// Write questions for an exam or a live quiz: question, 2-4 answers, tap the right one.
const blankQ = () => ({ q: "", options: ["", "", "", ""], answer: 0 });
export function QuestionEditor({ questions, onChange }) {
  const set = (i, patch) => onChange(questions.map((q, j) => (j === i ? { ...q, ...patch } : q)));
  return (
    <div className="sp-qed">
      {questions.map((q, i) => (
        <fieldset key={i} className="sp-qed-q">
          <legend className="small"><b>Question {i + 1}</b></legend>
          <input value={q.q} maxLength={300} placeholder="e.g. How many times a day do we pray?" onChange={(e) => set(i, { q: e.target.value })} aria-label={`Question ${i + 1}`} />
          {q.options.map((o, k) => (
            <label key={k} className={"sp-qed-opt" + (q.answer === k ? " right" : "")}>
              <input type="radio" name={`ans-${i}`} checked={q.answer === k} onChange={() => set(i, { answer: k })} aria-label={`Answer ${k + 1} is right`} />
              <input value={o} maxLength={160} placeholder={k < 2 ? `Answer ${k + 1}` : `Answer ${k + 1} (optional)`} onChange={(e) => set(i, { options: q.options.map((x, m) => (m === k ? e.target.value : x)) })} />
            </label>
          ))}
          {questions.length > 1 && <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange(questions.filter((_, j) => j !== i))}>Remove question</button>}
        </fieldset>
      ))}
      <p className="small muted">Tick the circle next to the right answer.</p>
      {questions.length < 30 && <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange([...questions, blankQ()])}>+ Add a question</button>}
    </div>
  );
}
QuestionEditor.blank = blankQ;
// Drop empty answers, keeping the right one pointed at the same text.
export function packQuestions(questions) {
  return questions.map((q) => {
    const keep = q.options.map((o, k) => [o.trim(), k]).filter(([o]) => o);
    return { q: q.q.trim(), options: keep.map(([o]) => o), answer: Math.max(0, keep.findIndex(([, k]) => k === q.answer)) };
  });
}

// A parent or teacher makes a login (no email needed) for a child or student.
export function AddLogin({ who, run, path, extra, busy }) {
  const [f, setF] = useState({ name: "", username: "", password: "" });
  const [made, setMade] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    const r = await run(path, { ...extra, ...f });
    if (r?.username) { setMade({ username: r.username, password: f.password, name: f.name }); setF({ name: "", username: "", password: "" }); }
  };
  return (
    <form className="sp-form" onSubmit={submit}>
      <h3 className="sp-h3">Make a login for a {who}</h3>
      <p className="small muted">For a {who} without an email. They log in with the username and password you choose here.</p>
      <div className="sp-form-row">
        <label>Their name<input value={f.name} maxLength={60} placeholder="e.g. Ali" onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label>Username<input value={f.username} maxLength={24} placeholder="e.g. ali.khan" autoCapitalize="none" onChange={(e) => setF({ ...f, username: e.target.value.toLowerCase().replace(/\s/g, "") })} /></label>
        <label>Password<input value={f.password} maxLength={60} placeholder="6+ letters" onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
      </div>
      <button className="btn btn-primary btn-sm" disabled={busy || !f.name.trim() || f.username.length < 3 || f.password.length < 6}>Make login</button>
      {made && (
        <p className="notice small" role="status">✅ Login made for <b>{made.name}</b>. Username: <b>{made.username}</b> · Password: <b>{made.password}</b>. Write it down: they type the username where it says “Email or username”.</p>
      )}
    </form>
  );
}

// Change the password of a login you made.
export function ResetPassword({ run, path, userId, busy }) {
  const reset = () => {
    const p = window.prompt("New password (6+ letters):");
    if (p && p.length >= 6) run(path, { user_id: userId, password: p }, "Password changed ✓");
  };
  return <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={reset}>New password</button>;
}
