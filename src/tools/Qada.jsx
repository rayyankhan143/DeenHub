// /qada: count the fard prayers you missed and tick them off as you make them up.
// Saved to the account (table user_trackers, kind "qada"), with a copy on the
// device in localStorage "deenhub_qada".
import { useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { todayStamp } from "../state/userState.jsx";
import { CountUp, Ring, pop } from "../components/Motion.jsx";
import { syncLabel, useSyncedTracker } from "../state/synced.js";
import "./tools.css";

const KEY = "deenhub_qada";
const FARD = [["fajr", "Fajr", "الفجر"], ["dhuhr", "Dhuhr", "الظهر"], ["asr", "Asr", "العصر"], ["maghrib", "Maghrib", "المغرب"], ["isha", "Isha", "العشاء"]];
const WITR = ["witr", "Witr", "الوتر"];

const EMPTY = { owed: {}, made: 0, log: {}, witr: false };
const hasData = (d) => d.made > 0 || Object.values(d.owed || {}).some((n) => n > 0) || d.witr;

export default function Qada() {
  const [d, setD, sync] = useSyncedTracker("qada", KEY, EMPTY, hasData);
  const [est, setEst] = useState({ y: "", m: "", dd: "" });
  const [perDay, setPerDay] = useState(5);
  const [msg, setMsg] = useState("");
  const save = (fn) => setD(fn);

  const rows = d.witr ? [...FARD, WITR] : FARD;
  const owed = (k) => Math.max(0, d.owed[k] || 0);
  const total = rows.reduce((s, [k]) => s + owed(k), 0);
  const today = d.log[todayStamp()] || 0;
  const done = d.made || 0;
  const pct = total + done ? Math.round((done / (total + done)) * 100) : 0;

  const change = (k, by) => save((o) => {
    const cur = Math.max(0, o.owed[k] || 0);
    if (by < 0 && cur === 0) return o;
    const n = { ...o, owed: { ...o.owed, [k]: cur + by } };
    if (by < 0) {
      const t = todayStamp();
      n.made = (o.made || 0) + 1;
      n.log = { [t]: (o.log?.[t] || 0) + 1 }; // only today's count is needed
    }
    return n;
  });

  const days = Math.round((+est.y || 0) * 365 + (+est.m || 0) * 30.4 + (+est.dd || 0));
  const addEstimate = (e) => {
    e.preventDefault();
    if (days <= 0) return;
    save((o) => {
      const ow = { ...o.owed };
      for (const [k] of rows) ow[k] = Math.max(0, ow[k] || 0) + days;
      return { ...o, owed: ow };
    });
    setMsg(`Added ${days.toLocaleString()} of each prayer.`);
    setEst({ y: "", m: "", dd: "" });
  };

  const finishDays = total ? Math.ceil(total / perDay) : 0;
  const finish = new Date(Date.now() + finishDays * 864e5).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
  const reset = () => { if (window.confirm("Clear all your qada numbers? This clears them from your account too.")) { save(() => ({ owed: {}, made: 0, log: {}, witr: d.witr })); setMsg(""); } };

  return (
    <>
      <PageHero kicker="Missed prayers" title="Qada tracker" arabic="قضاء الصلاة">
        Write down the prayers you owe, then tap each time you make one up. Small and steady wins: even one extra prayer with each salah adds up.
      </PageHero>

      <div className="qd-wrap">
        <section className="card qd-main">
          <div className="tl-dash">
            <Ring value={done} max={total + done} size={132} stroke={10} className="tl-dash-ring" label={`${pct}% made up`}>
              <b><CountUp value={pct} />%</b><small>made up</small>
            </Ring>
            <div className="qd-sum">
              <div><span className="muted small">Still to make up</span><b><CountUp value={total} /></b></div>
              <div className={today ? "hot" : ""}><span className="muted small">Made up today</span><b><CountUp value={today} /></b></div>
              <div><span className="muted small">Made up so far</span><b><CountUp value={done} /></b></div>
            </div>
          </div>
          {!total && !done && <p className="tl-empty">Start by adding the prayers you owe with <b>+</b>, or use the estimate on the right if you're not sure of the number.</p>}

          <ul className="qd-rows">
            {rows.map(([k, en, ar]) => (
              <li key={k} className={"qd-row" + (owed(k) ? "" : " clear")} style={{ "--share": total ? owed(k) / Math.max(...rows.map(([x]) => owed(x)), 1) : 0 }}>
                <span className="qd-name"><b>{en}</b><span className="arabic" lang="ar">{ar}</span></span>
                <span className="qd-count"><CountUp value={owed(k)} duration={400} /></span>
                <button type="button" className="icon-btn qd-plus" aria-label={`Add a missed ${en}`} onClick={(e) => { pop(e, "+1", "muted"); change(k, 1); }}>+</button>
                <button type="button" className="btn btn-primary btn-sm" disabled={!owed(k)} onClick={(e) => { pop(e, owed(k) === 1 ? "All done ✓" : "−1 · well done"); change(k, -1); }}>✓ Prayed one</button>
              </li>
            ))}
          </ul>
          <label className="small qd-witr">
            <input type="checkbox" checked={d.witr} onChange={(e) => save((o) => ({ ...o, witr: e.target.checked }))} />
            Also count Witr (the Hanafi school holds Witr is wajib and must be made up)
          </label>
        </section>

        <aside className="qd-side">
          <form className="card qd-est" onSubmit={addEstimate}>
            <h2 className="rm-h">Don't know the exact number?</h2>
            <p className="small muted">Think of the time you weren't praying, from when you reached puberty. Guess on the higher side, to be safe.</p>
            <div className="qd-est-row">
              <label>Years<input type="number" min="0" inputMode="numeric" value={est.y} onChange={(e) => setEst({ ...est, y: e.target.value })} /></label>
              <label>Months<input type="number" min="0" inputMode="numeric" value={est.m} onChange={(e) => setEst({ ...est, m: e.target.value })} /></label>
              <label>Days<input type="number" min="0" inputMode="numeric" value={est.dd} onChange={(e) => setEst({ ...est, dd: e.target.value })} /></label>
            </div>
            <button type="submit" className="btn btn-primary btn-sm" disabled={days <= 0}>{days > 0 ? `Add ${days.toLocaleString()} days of prayers` : "Add these prayers"}</button>
            {msg && <p className="small muted">{msg}</p>}
          </form>

          {total > 0 && (
            <section className="card qd-plan">
              <h2 className="rm-h">Your pace</h2>
              <label className="small">Qada prayers a day: <b>{perDay}</b>
                <input type="range" min="1" max="30" value={perDay} onChange={(e) => setPerDay(+e.target.value)} />
              </label>
              <p className="small">At {perDay} a day you'll finish in about <b>{finishDays.toLocaleString()} days</b>, around <b>{finish}</b>, in sha Allah.</p>
              <p className="small muted">An easy start: pray one qada with each of the five prayers (5 a day).</p>
            </section>
          )}

          <section className="card qd-tips">
            <h2 className="rm-h">Good to know</h2>
            <ul className="small">
              <li>The four schools agree that missed fard prayers must be made up, as soon as you reasonably can.</li>
              <li>Many scholars say that once you owe a lot, you don't need to keep them in strict order. Make the intention for, e.g., "the earliest Fajr I owe".</li>
              <li>Avoid the disliked times: while the sun is rising, at its height, and while it is setting.</li>
              <li>Sincere tawbah (repentance) for prayers missed on purpose goes with making them up.</li>
            </ul>
            <p className="small muted">{syncLabel(sync)} This is a helper, not a fatwa: ask a trusted scholar about your own case.</p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>Clear my numbers</button>
          </section>
        </aside>
      </div>
    </>
  );
}
