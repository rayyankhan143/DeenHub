// /programs: guided programs (Ramadan, Hajj & Umrah, New Muslim journey).
// One new day opens each day from the day you start. Ticks are saved to the
// account (worker/spaces.js). The New Muslim journey has a mentor: the new
// Muslim types their mentor's Deen ID, the mentor accepts, and they write
// weekly check-ins to each other.
import { useEffect, useState } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { api } from "../compete/api.js";
import { PROGRAMS, findProgram } from "./programs.js";
import { Loading, Refs, useAction, useLoad } from "./bits.jsx";

export default function Programs() {
  return (
    <Routes>
      <Route index element={<ProgramList />} />
      <Route path=":id" element={<ProgramPage />} />
    </Routes>
  );
}

const daysSince = (start, today) => Math.round((Date.parse(today + "T12:00:00Z") - Date.parse(start + "T12:00:00Z")) / 864e5);
const doneCount = (st) => Object.values(st?.days || {}).filter((d) => d.done).length;

function ProgramList() {
  const [data, , error] = useLoad("/api/programs");
  return (
    <>
      <PageHero kicker="Guided programs" title="One step a day" arabic="برامج">
        Short daily lessons with small tasks you can tick off. Do them alone, with your family, or with your class.
      </PageHero>
      {!data ? <Loading error={error} /> : (
        <div className="sp-wrap sp-grid">
          {PROGRAMS.map((p) => {
            const st = data.programs[p.id];
            const n = doneCount(st);
            return (
              <Link key={p.id} to={`/programs/${p.id}`} className="card sp-prog">
                <span className="sp-prog-emoji" aria-hidden="true">{p.emoji}</span>
                <h2 className="sp-h">{p.title}</h2>
                <p className="small muted">{p.blurb}</p>
                {st ? (
                  <><div className="sp-bar"><span style={{ width: `${(n / p.days.length) * 100}%` }} /></div>
                    <p className="small"><b>{n}</b> of {p.days.length} days done</p></>
                ) : <span className="btn btn-primary btn-sm">Start</span>}
              </Link>
            );
          })}
        </div>
      )}
      <div className="sp-wrap"><Mentees /></div>
    </>
  );
}

function ProgramPage() {
  const { id } = useParams();
  const p = findProgram(id);
  const [data, load, error] = useLoad("/api/programs");
  const [run, busy, msg] = useAction(load);
  const [open, setOpen] = useState(null);
  if (!p) return <p className="card">Program not found. <Link to="/programs">See all programs</Link></p>;
  const hero = (
    <PageHero kicker="Guided program" title={p.title} arabic={p.ar}>
      {p.blurb}
    </PageHero>
  );
  if (!data) return <>{hero}<Loading error={error} /></>;
  const st = data.programs[p.id];
  if (!st) {
    return (
      <>
        {hero}
        <div className="sp-wrap">
          <section className="card sp-start">
            <h2 className="sp-h">{p.days.length} days, one at a time</h2>
            <p>Each day has a short lesson and a few small tasks. A new day opens every day from when you start, so there's no rushing ahead.</p>
            <p className="small muted">{p.note}</p>
            <button type="button" className="btn btn-primary" disabled={busy} onClick={() => run("/api/programs/start", { program: p.id })}>Start today</button>
            {msg && <p className="small muted">{msg}</p>}
          </section>
          {p.mentor && <MentorBox />}
          {p.mentor && <Mentees />}
        </div>
      </>
    );
  }
  const unlocked = Math.min(p.days.length, daysSince(st.start_day, data.day) + 1);
  const n = open || Math.min(unlocked, firstNotDone(st, unlocked));
  const day = p.days[n - 1];
  const s = st.days[n] || { ticks: [], done: false };
  const toggle = (i) => {
    const ticks = s.ticks.includes(i) ? s.ticks.filter((x) => x !== i) : [...s.ticks, i];
    run("/api/programs/tick", { program: p.id, day: n, ticks });
  };
  const total = doneCount(st);
  return (
    <>
      {hero}
      <div className="sp-wrap">
        <p className="small"><Link to="/programs">← All programs</Link> · <b>{total}</b> of {p.days.length} days done</p>
        <section className={"card sp-day" + (s.done ? " done" : "")}>
          <p className="ph-kicker sp-day-kicker">Day {n} of {p.days.length}{s.done ? " · done ✓" : ""}</p>
          <h2 className="sp-day-title">{day.t}</h2>
          <p>{day.p}</p>
          <Refs refs={day.refs} />
          <ul className="sp-checks">
            {day.tasks.map((task, i) => {
              const [text, path] = Array.isArray(task) ? task : [task, null];
              return (
                <li key={i}>
                  <label>
                    <input type="checkbox" checked={s.ticks.includes(i)} disabled={busy} onChange={() => toggle(i)} />
                    <span>{text}</span>
                  </label>
                  {path && (path.startsWith("#")
                    ? <a className="small" href={path} onClick={(e) => { e.preventDefault(); document.getElementById(path.slice(1))?.scrollIntoView({ behavior: "smooth" }); }}>Go</a>
                    : <Link className="small" to={path}>Open</Link>)}
                </li>
              );
            })}
          </ul>
          {s.done && n < p.days.length && n >= unlocked && <p className="small muted">Well done! Day {n + 1} opens tomorrow, in sha Allah.</p>}
          {s.done && n === p.days.length && <p className="sp-finish">🎉 You finished the whole program. Alhamdulillah! May Allah accept it from you.</p>}
          {msg && <p className="small muted" role="status">{msg}</p>}
        </section>

        <section className="card">
          <h2 className="sp-h">All days</h2>
          <div className="sp-days">
            {p.days.map((x, i) => {
              const k = i + 1;
              const ds = st.days[k];
              const cls = k > unlocked ? "locked" : ds?.done ? "done" : ds?.ticks?.length ? "part" : "";
              return (
                <button key={k} type="button" className={`sp-daybtn ${cls}${k === n ? " cur" : ""}`} disabled={k > unlocked} title={k > unlocked ? "Opens later" : x.t} onClick={() => { setOpen(k); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{k}</button>
              );
            })}
          </div>
          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Start again from day 1? Your ticks for this program will be cleared.") && run("/api/programs/start", { program: p.id, restart: true }).then(() => setOpen(null))}>Start again</button>
        </section>
        {p.mentor && <MentorBox />}
        {p.mentor && <Mentees />}
      </div>
    </>
  );
}

function firstNotDone(st, unlocked) {
  for (let k = 1; k <= unlocked; k++) if (!st.days[k]?.done) return k;
  return unlocked;
}

// ---------- mentor ----------
const MOODS = [["great", "😊 Great"], ["good", "🙂 Good"], ["okay", "😐 Okay"], ["hard", "😟 Hard"]];
const moodLabel = (m) => MOODS.find(([k]) => k === m)?.[1] || "";
const when = (iso) => new Date(iso.replace(" ", "T") + "Z").toLocaleDateString(undefined, { day: "numeric", month: "short" });

function MentorBox() {
  const [data, load, error] = useLoad("/api/mentor");
  const [run, busy, msg] = useAction(load);
  const [deen, setDeen] = useState("");
  const [note, setNote] = useState("");
  const [asked, setAsked] = useState(false);
  if (!data) return <Loading error={error} />;
  const m = data.mentor;
  return (
    <section className="card sp-mentor" id="checkin">
      <h2 className="sp-h">🤝 Your mentor</h2>
      {!m && (
        <>
          <p className="small">A mentor is a Muslim you trust (someone from your mosque, a friend or a teacher) who reads your weekly check-ins and answers your questions.</p>
          <form className="sp-inline" onSubmit={async (e) => { e.preventDefault(); if (await run("/api/mentor/request", { deen_id: deen }, "Request sent. It starts once they accept.")) setDeen(""); }}>
            <input value={deen} placeholder="Their Deen ID, e.g. DH-00042" onChange={(e) => setDeen(e.target.value)} aria-label="Mentor's Deen ID" />
            <button className="btn btn-primary btn-sm" disabled={busy || !deen.trim()}>Ask them</button>
          </form>
          <p className="small muted">They can find their Deen ID on their profile.</p>
          <details className="small">
            <summary>I don't know anyone yet</summary>
            {asked ? <p>Thank you. The DeenNest team will look for a mentor for you and reply in your help desk messages.</p> : (
              <form onSubmit={async (e) => { e.preventDefault(); if (await run("/api/mentor/ask-team", { note })) setAsked(true); }}>
                <textarea rows={2} maxLength={600} value={note} placeholder="Optional: your city, and whether you'd prefer a brother or a sister" onChange={(e) => setNote(e.target.value)} />
                <button className="btn btn-ghost btn-sm" disabled={busy}>Ask DeenNest to find me a mentor</button>
              </form>
            )}
          </details>
        </>
      )}
      {m?.status === "pending" && (
        <p className="small">Waiting for <b>{m.name}</b> ({m.deen_id}) to accept. Ask them to open <b>Programs → New Muslim journey</b>. <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/mentor/end", {})}>Cancel</button></p>
      )}
      {m?.status === "active" && (
        <>
          <p className="small">Your mentor is <b>{m.name}</b>. Write to them any time; day 7 of each week is a check-in day.</p>
          <CheckinForm onSend={(mood, body) => run("/api/mentor/checkin", { mood, body }, "Sent ✓")} busy={busy} withMood />
          <Thread items={data.checkins} />
          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Stop having this mentor?") && run("/api/mentor/end", {})}>Change mentor</button>
        </>
      )}
      {msg && <p className="small muted" role="status">{msg}</p>}
    </section>
  );
}

function CheckinForm({ onSend, busy, withMood }) {
  const [mood, setMood] = useState("");
  const [body, setBody] = useState("");
  return (
    <form className="sp-form" onSubmit={async (e) => { e.preventDefault(); if (await onSend(mood, body)) { setBody(""); setMood(""); } }}>
      {withMood && (
        <div className="sp-moods" role="radiogroup" aria-label="How was your week?">
          {MOODS.map(([k, l]) => <button key={k} type="button" role="radio" aria-checked={mood === k} className={"sp-mood" + (mood === k ? " on" : "")} onClick={() => setMood(k)}>{l}</button>)}
        </div>
      )}
      <textarea rows={3} maxLength={1500} value={body} placeholder={withMood ? "How was this week? Anything you'd like to ask?" : "Write a reply"} onChange={(e) => setBody(e.target.value)} />
      <button className="btn btn-primary btn-sm" disabled={busy || !body.trim()}>Send</button>
    </form>
  );
}

function Thread({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="sp-thread">
      {items.map((c) => (
        <li key={c.id} className={c.mine ? "mine" : ""}>
          <span className="muted small">{c.name} · {when(c.created_at)}{c.mood ? ` · ${moodLabel(c.mood)}` : ""}</span>
          <p>{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

// People who asked you to be their mentor.
function Mentees() {
  const [data, load] = useLoad("/api/mentor");
  const [run, busy, msg] = useAction(load);
  const [open, setOpen] = useState(null);
  if (!data?.mentees?.length) return null;
  return (
    <section className="card">
      <h2 className="sp-h">🌱 People you mentor</h2>
      <ul className="sp-people">
        {data.mentees.map((m) => (
          <li key={m.id} className="sp-mentee">
            <span><b>{m.name}</b> <span className="muted small">{m.deen_id} · {m.start_day ? `${m.days_done}/90 days done` : "not started yet"}{m.last_checkin ? ` · last check-in ${when(m.last_checkin)}` : ""}</span></span>
            {m.status === "pending" ? (
              <span className="sp-goal-btns">
                <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={() => run("/api/mentor/respond", { user_id: m.id, accept: true })}>Accept</button>
                <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/mentor/respond", { user_id: m.id, accept: false })}>Decline</button>
              </span>
            ) : (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(open === m.id ? null : m.id)}>{open === m.id ? "Close" : "Check-ins"}</button>
            )}
            {open === m.id && <MenteeThread id={m.id} />}
          </li>
        ))}
      </ul>
      {msg && <p className="small muted" role="status">{msg}</p>}
    </section>
  );
}

function MenteeThread({ id }) {
  const [items, setItems] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const load = () => api(`/api/mentor/mentee?id=${id}`).then((r) => setItems(r.checkins)).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const send = async (_, body) => {
    setBusy(true);
    try { await api("/api/mentor/checkin", { user_id: id, body }); await load(); return true; } catch (e) { setErr(e.message); return false; } finally { setBusy(false); }
  };
  return (
    <div className="sp-mentee-thread">
      {err && <p className="small muted">{err}</p>}
      {items && !items.length && <p className="small muted">No check-ins yet.</p>}
      <Thread items={items} />
      <CheckinForm onSend={send} busy={busy} />
    </div>
  );
}
