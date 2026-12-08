import { useEffect, useState } from "react";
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

  const [undoing, setUndoing] = useState(null);
  // Tick = +5 XP. Unticking is allowed, but takes the 5 back plus 5 more.
  const tick = (id) => {
    if (done.has(id)) {
      // The morning adhkar tick comes from finishing them in the Duas tab.
      if (!(id === "morning-adhkar" && morningDone)) setUndoing(id);
      return;
    }
    try { navigator.vibrate?.(12); } catch { /* not supported */ }
    updateProgress((p) => ({ ...p, completed_sunnah_ids: [...new Set([...p.completed_sunnah_ids, id])] }));
    xp.claim(`sunnah:${id}`);
  };
  const untick = async (id) => {
    setUndoing(null);
    const ok = await xp.undo(`sunnah:${id}`);
    if (ok) updateProgress((p) => ({ ...p, completed_sunnah_ids: p.completed_sunnah_ids.filter((x) => x !== id) }));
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
        Small things the Prophet ﷺ did every day. Tick them off for +5 XP each. Ticks reset at midnight. Unticking takes the 5 XP back plus 5 more, so please be honest.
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
                      <button type="button" className={"check" + (on ? " on" : "")} aria-pressed={on} onClick={() => tick(it.id)}>
                        <span className="box" aria-hidden="true">{on && <CheckIcon width={14} height={14} />}</span>
                        <span className="check-text">
                          {it.text}
                          <span className="muted small check-src">{it.source}</span>
                        </span>
                      </button>
                      {it.to && <Link to={it.to} className="accent small check-link">Open →</Link>}
                      {undoing === it.id && (
                        <div className="notice small" role="alertdialog" style={{ marginTop: 6, flexBasis: "100%" }}>
                          <p style={{ margin: "0 0 6px" }}>Untick this? You'll lose its 5 XP <b>plus 5 more</b>. Please be honest 🤍</p>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => untick(it.id)}>Yes, I didn't do it</button>{" "}
                          <button type="button" className="btn btn-light btn-sm" onClick={() => setUndoing(null)}>Keep it ticked</button>
                        </div>
                      )}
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
