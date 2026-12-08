// /calendar: Hijri month view with Gregorian dates, sunnah fasting days and
// the main Islamic days, plus countdowns to what's coming next.
import { useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { HIJRI_MONTHS, addDays, eventOn, hijriOf, monthDays, sameDay, supported, upcoming } from "./hijri.js";
import "./tools.css";

const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar() {
  const today = new Date();
  const [anchor, setAnchor] = useState(today);
  const month = useMemo(() => (supported ? monthDays(anchor) : null), [anchor]);
  const next = useMemo(() => (supported ? upcoming(today) : []), []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!supported) {
    return <><PageHero kicker="Hijri calendar" title="Islamic calendar" arabic="التقويم الهجري" /><p className="card">Your browser can't show Hijri dates. Please update it.</p></>;
  }

  const th = hijriOf(today);
  const [en, ar] = HIJRI_MONTHS[month.month - 1];
  const first = month.days[0], last = month.days[month.days.length - 1];
  const greg = first.getMonth() === last.getMonth()
    ? first.toLocaleDateString(undefined, { month: "long", year: "numeric" })
    : `${first.toLocaleDateString(undefined, { month: "short" })} – ${last.toLocaleDateString(undefined, { month: "short", year: "numeric" })}`;
  const blanks = first.getDay();

  return (
    <>
      <PageHero kicker="Hijri calendar" title="Islamic calendar" arabic="التقويم الهجري"
        aside={<div className="tl-today"><b>{th.day} {HIJRI_MONTHS[th.month - 1][0]}</b><small>{th.year} AH · today</small></div>}>
        Hijri dates alongside your normal calendar, with the sunnah fasting days and the big days of the year.
      </PageHero>

      <div className="tl-cal-wrap">
        <section className="card tl-cal" aria-label={`${en} ${month.year}`}>
          <header className="tl-cal-head">
            <button type="button" className="icon-btn" aria-label="Previous month" onClick={() => setAnchor(addDays(first, -2))}>‹</button>
            <div className="tl-cal-title">
              <h2>{en} <span>{month.year} AH</span></h2>
              <p className="arabic" lang="ar">{ar}</p>
              <small className="muted">{greg}</small>
            </div>
            <button type="button" className="icon-btn" aria-label="Next month" onClick={() => setAnchor(addDays(last, 2))}>›</button>
          </header>
          <div className="tl-grid" role="grid">
            {WEEK.map((w) => <span key={w} className="tl-wd" role="columnheader">{w}</span>)}
            {Array.from({ length: blanks }, (_, i) => <span key={"b" + i} />)}
            {month.days.map((d) => {
              const h = hijriOf(d);
              const ev = eventOn(h);
              const white = h.day >= 13 && h.day <= 15;
              const monThu = d.getDay() === 1 || d.getDay() === 4;
              const cls = ["tl-day", sameDay(d, today) && "today", ev && "event", white && "white", d.getDay() === 5 && "fri"].filter(Boolean).join(" ");
              return (
                <div key={d.toISOString()} className={cls} role="gridcell" title={ev?.name || (white ? "White Day (sunnah fast)" : monThu ? "Sunnah fast (Mon/Thu)" : "")}>
                  <b>{h.day}</b>
                  <small>{d.getDate()}{d.getDate() === 1 || h.day === 1 ? " " + d.toLocaleDateString(undefined, { month: "short" }) : ""}</small>
                  {ev ? <i aria-hidden="true">{ev.emoji}</i> : monThu ? <i className="dot" aria-hidden="true" /> : null}
                </div>
              );
            })}
          </div>
          <ul className="tl-legend small">
            <li><span className="sw today" /> Today</li>
            <li><span className="sw white" /> White Days (13–15), sunnah fast</li>
            <li><span className="sw dot" /> Monday & Thursday, sunnah fast</li>
            <li><span className="sw event" /> Special day</li>
          </ul>
          {(month.month !== th.month || month.year !== th.year) && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAnchor(today)}>Back to this month</button>}
        </section>

        <aside className="tl-side">
          <h2 className="tl-h2">Coming up</h2>
          <ul className="tl-up">
            {next.map((e) => (
              <li key={e.name} className="card">
                <span className="tl-up-emoji" aria-hidden="true">{e.emoji}</span>
                <span className="tl-up-text">
                  <b>{e.name}</b>
                  <small className="muted">{e.d} {HIJRI_MONTHS[e.m - 1][0]} · {e.date.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</small>
                </span>
                <span className="tl-up-in">{e.inDays === 0 ? "Today" : e.inDays === 1 ? "Tomorrow" : <>{e.inDays}<small>days</small></>}</span>
              </li>
            ))}
          </ul>
          <p className="small muted tl-note">Dates use the Umm al-Qura calendar. Where you live, the start of a month may be a day earlier or later, depending on the local moon sighting.</p>
        </aside>
      </div>
    </>
  );
}
