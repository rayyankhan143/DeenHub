// /khatm: plan to finish the whole Quran by a date. Works in pages of the
// standard 604-page Madinah mushaf (Juz 1 is pages 1–21, then every juz is 20 pages).
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import "./tools.css";

const PAGES = 604;
const KEY = "deenhub_khatm";
const juzOf = (p) => (p <= 21 ? 1 : Math.min(30, Math.floor((p - 2) / 20) + 1));
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const PRESETS = [[7, "1 week"], [15, "15 days"], [30, "30 days"], [60, "2 months"], [90, "3 months"], [365, "1 year"]];

function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }
function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* ignore */ } }

function Ring({ pct, children }) {
  return (
    <div className="kh-ring" style={{ "--p": pct }}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="52" className="kh-ring-bg" />
        <circle cx="60" cy="60" r="52" className="kh-ring-fg" pathLength="100" strokeDasharray={`${pct * 100} 100`} />
      </svg>
      <div>{children}</div>
    </div>
  );
}

function Setup({ onStart, finished }) {
  const [days, setDays] = useState(30);
  const [custom, setCustom] = useState("");
  const [from, setFrom] = useState(1);
  const total = Math.max(1, custom ? daysBetween(iso(new Date()), custom) + 1 : days);
  const per = Math.ceil((PAGES - from + 1) / total);
  return (
    <section className="card kh-setup">
      <h2 className="rm-h">Finish the Quran in…</h2>
      <div className="ms-chips">
        {PRESETS.map(([d, l]) => <button key={d} type="button" className={"ms-chip" + (!custom && days === d ? " on" : "")} onClick={() => { setDays(d); setCustom(""); }}>{l}</button>)}
      </div>
      <div className="kh-fields">
        <label className="small">Or pick a date<input type="date" min={iso(new Date())} value={custom} onChange={(e) => setCustom(e.target.value)} /></label>
        <label className="small">Start from page<input type="number" min="1" max={PAGES} value={from} onChange={(e) => setFrom(Math.min(PAGES, Math.max(1, Number(e.target.value) || 1)))} /></label>
      </div>
      <div className="kh-preview">
        <b>{per} pages a day</b>
        <span className="muted small">about {Math.max(5, Math.round(per * 2))} minutes · {total} days · {PAGES - from + 1} pages</span>
      </div>
      <button type="button" className="btn btn-gold" onClick={() => {
        const start = iso(new Date());
        const end = custom || iso(new Date(Date.now() + (days - 1) * 86400000));
        onStart({ start, end, from, read: 0, log: {}, finished });
      }}>Start my khatm plan</button>
      {finished?.length > 0 && <p className="small muted">🎉 You have completed {finished.length} khatm{finished.length > 1 ? "s" : ""} here, Alhamdulillah.</p>}
    </section>
  );
}

export default function Khatm() {
  const [plan, setPlanState] = useState(load);
  const setPlan = (p) => { save(p); setPlanState(p); };
  const today = iso(new Date());

  const calc = useMemo(() => {
    if (!plan?.start) return null;
    const totalPages = PAGES - plan.from + 1;
    const doneToday = plan.log[today] || 0;
    const before = plan.read - doneToday;
    const daysLeft = Math.max(1, daysBetween(today, plan.end) + 1);
    const target = Math.max(0, Math.min(totalPages - before, Math.ceil((totalPages - before) / daysLeft)));
    const startPage = plan.from + before;
    const totalDays = daysBetween(plan.start, plan.end) + 1;
    const elapsed = Math.min(totalDays, daysBetween(plan.start, today) + 1);
    const expected = Math.round((totalPages * elapsed) / totalDays);
    const diff = plan.read - expected;
    return { totalPages, doneToday, before, daysLeft, target, startPage, endPage: Math.min(PAGES, startPage + target - 1), diff, done: plan.read >= totalPages, overdue: daysBetween(today, plan.end) < 0 };
  }, [plan, today]);

  const add = (n) => {
    const read = Math.max(0, Math.min(calc.totalPages, plan.read + n));
    const delta = read - plan.read;
    const log = { ...plan.log, [today]: Math.max(0, (plan.log[today] || 0) + delta) };
    setPlan({ ...plan, read, log });
  };

  if (!calc) {
    return (
      <>
        <PageHero kicker="Khatm planner" title="Finish the Quran" arabic="ختم القرآن">
          Choose when you want to finish and we'll split the 604 pages into a daily portion, then keep you on track.
        </PageHero>
        <Setup onStart={setPlan} finished={plan?.finished || []} />
      </>
    );
  }

  const pct = plan.read / calc.totalPages;
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - 6 + i);
    return { d, n: plan.log[iso(d)] || 0 };
  });
  const max = Math.max(calc.target, ...week.map((w) => w.n), 1);

  return (
    <>
      <PageHero kicker="Khatm planner" title={calc.done ? "Khatm complete!" : "Your khatm plan"} arabic="ختم القرآن"
        aside={<div className="tl-today"><b>{calc.done ? "🎉" : calc.daysLeft}</b><small>{calc.done ? "Alhamdulillah" : `day${calc.daysLeft > 1 ? "s" : ""} left · by ${parse(plan.end).toLocaleDateString(undefined, { day: "numeric", month: "short" })}`}</small></div>}>
        {calc.done ? "You finished the whole Quran. May Allah accept it and make it a light for you." : `Page ${plan.from + plan.read} of ${PAGES}. ${calc.diff >= 0 ? (calc.diff > 0 ? `${calc.diff} pages ahead of plan.` : "Right on track.") : `${-calc.diff} pages behind. Today's portion is a little bigger to catch up.`}`}
      </PageHero>

      <div className="kh-wrap">
        <section className="card kh-today">
          <Ring pct={pct}><b>{Math.round(pct * 100)}%</b><small>{plan.read} / {calc.totalPages} pages</small></Ring>
          {calc.done ? (
            <div className="kh-today-text">
              <h2 className="rm-h">Alhamdulillah, you did it!</h2>
              <p className="muted">Ready for the next one?</p>
              <button type="button" className="btn btn-gold" onClick={() => setPlan({ finished: [...(plan.finished || []), today] })}>Start a new khatm</button>
            </div>
          ) : (
            <div className="kh-today-text">
              <p className="rd-fast-label kh-label">Today's portion</p>
              <h2 className="kh-pages">Pages {calc.startPage}–{calc.endPage}</h2>
              <p className="muted small">Juz {juzOf(calc.startPage)}{juzOf(calc.endPage) !== juzOf(calc.startPage) ? `–${juzOf(calc.endPage)}` : ""} · {calc.target} pages{calc.doneToday ? ` · ${calc.doneToday} read today` : ""}</p>
              <div className="kh-bar"><span style={{ width: `${Math.min(100, Math.round((calc.doneToday / Math.max(1, calc.target)) * 100))}%` }} /></div>
              <div className="ql-btns">
                {calc.doneToday < calc.target
                  ? <button type="button" className="btn btn-primary" onClick={() => add(calc.target - calc.doneToday)}>✓ I read today's pages</button>
                  : <span className="kh-done">✓ Today's portion done</span>}
                <Link to={`/quran/juz/${juzOf(calc.startPage)}`} className="btn btn-ghost">Open Juz {juzOf(calc.startPage)}</Link>
              </div>
              <div className="kh-step">
                <span className="small muted">Read a different amount?</span>
                <button type="button" className="icon-btn" aria-label="One page less" onClick={() => add(-1)}>−</button>
                <b>{calc.doneToday}</b>
                <button type="button" className="icon-btn" aria-label="One page more" onClick={() => add(1)}>+</button>
              </div>
            </div>
          )}
        </section>

        <aside className="kh-side">
          <section className="card kh-week">
            <h2 className="rm-h">Last 7 days</h2>
            <div className="kh-bars">
              {week.map(({ d, n }) => (
                <div key={d.toDateString()} className="kh-col">
                  <span className="kh-n">{n || ""}</span>
                  <span className="kh-b" style={{ height: `${(n / max) * 100}%` }} />
                  <small>{d.toLocaleDateString(undefined, { weekday: "narrow" })}</small>
                </div>
              ))}
            </div>
          </section>
          <button type="button" className="btn btn-ghost btn-sm kh-reset" onClick={() => { if (window.confirm("Start a new plan? This one's progress will be cleared.")) setPlan({ finished: plan.finished || [] }); }}>Change plan</button>
        </aside>
      </div>
    </>
  );
}
