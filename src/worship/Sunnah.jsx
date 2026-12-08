import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AREAS, ALL_SUNNAH_IDS } from "./sunnah.js";
import { useUserState } from "../state/userState.jsx";
import { CheckIcon } from "../components/Icons.jsx";
import { useXp } from "../state/xp.jsx";
import "./worship.css";
import PageHero from "../components/PageHero.jsx";

// Sunnah tab: small daily habits to tick off. Ticks reset each new day.
export default function Sunnah() {
  const { state, updateProgress } = useUserState();
  const xp = useXp();
  // Ticked on this device or already rewarded today (on any device).
  const done = new Set([...state.progress_tracking.completed_sunnah_ids, ...ALL_SUNNAH_IDS.filter((id) => xp.has(`sunnah:${id}`))]);
  const count = ALL_SUNNAH_IDS.filter((id) => done.has(id)).length;

  // One way only: once ticked it stays ticked until midnight (+5 XP).
  const tick = (id) => {
    if (done.has(id)) return;
    try { navigator.vibrate?.(12); } catch { /* not supported */ }
    updateProgress((p) => ({ ...p, completed_sunnah_ids: [...new Set([...p.completed_sunnah_ids, id])] }));
    xp.claim(`sunnah:${id}`);
  };

  // Finished the morning adhkar in the Duas tab? Then it ticks itself here.
  const morningDone = !!state.progress_tracking.dhikr_daily_counters?.morning_completed;
  useEffect(() => {
    if (morningDone && !done.has("morning-adhkar")) tick("morning-adhkar");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [morningDone]);

  return (
    <section className="ws">
      <PageHero kicker="Sunnah" title="Sunnah habits" arabic="السنة النبوية">
        Small things the Prophet ﷺ did every day. Tick them off for +5 XP each. Ticks lock for the day and reset at midnight.
      </PageHero>

      <div className="card ws-summary anim-up" style={{ "--d": "60ms" }}>
        <div>
          <h2>Today</h2>
          <p className="muted small">
            {count === 0 ? "Start with one small sunnah." : count === ALL_SUNNAH_IDS.length ? "MashaAllah, every one done today! 🌟" : "Keep going, every small act counts."}
          </p>
          <div className="bar" aria-hidden="true"><span style={{ width: `${(count / ALL_SUNNAH_IDS.length) * 100}%` }} /></div>
        </div>
        <div className="ring" style={{ "--p": count / ALL_SUNNAH_IDS.length }}>
          <span>{count}/{ALL_SUNNAH_IDS.length}</span>
        </div>
      </div>

      <div className="areas">
        {AREAS.map((area, i) => {
          const n = area.items.filter((it) => done.has(it.id)).length;
          return (
            <div key={area.id} className="card area anim-up" style={{ "--d": `${100 + i * 60}ms` }}>
              <div className="area-head">
                <h2><span aria-hidden="true">{area.emoji}</span> {area.label}</h2>
                <span className={"area-count" + (n === area.items.length ? " full" : "")}>{n}/{area.items.length}</span>
              </div>
              <ul className="checks">
                {area.items.map((it) => {
                  const on = done.has(it.id);
                  return (
                    <li key={it.id}>
                      <button type="button" className={"check" + (on ? " on" : "")} aria-pressed={on} disabled={on} onClick={() => tick(it.id)}>
                        <span className="box" aria-hidden="true">{on && <CheckIcon width={14} height={14} />}</span>
                        <span className="check-text">
                          {it.text}
                          <span className="muted small check-src">{it.source}</span>
                        </span>
                      </button>
                      {it.to && <Link to={it.to} className="accent small check-link">Open →</Link>}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
