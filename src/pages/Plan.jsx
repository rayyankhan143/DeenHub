// /plan: what's free and what each plan will cost. No payments yet: during the
// free trial everything is open to everyone (TRIAL_ALL_UNLOCKED in src/plans.js).
import PageHero from "../components/PageHero.jsx";
import { PLANS, TRIAL_ALL_UNLOCKED, TRIAL_DAYS, YEARLY_MONTHS, price, trialDaysLeft, yearly } from "../plans.js";
import { useState } from "react";
import { useAuth } from "../state/auth.jsx";
import { api } from "../compete/api.js";

export default function Plan() {
  const { user, refresh } = useAuth();
  const left = trialDaysLeft(user);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const start = async () => {
    setBusy(true);
    try { await api("/api/me/start-trial", {}); await refresh?.(); } catch (e) { setErr(e.message); }
    setBusy(false);
  };
  return (
    <>
      <PageHero kicker="Your plan" title="Plans" arabic="الاشتراك">
        The Quran, Hadith, Duas and Azkar are free forever. Right now everything else is free too.
      </PageHero>
      <div className="sp-wrap">
        {TRIAL_ALL_UNLOCKED && (
          <div className="free-forever"><b>FREE</b><span>Everything in DeenNest is open to you right now. Nothing is locked, no card, no payment. The tags like <span className="plan-badge plan-plus">Plus</span> only show what may be part of a plan one day.</span></div>
        )}
        {!TRIAL_ALL_UNLOCKED && (
          <div className="card plan-week">
            ⏳ {left > 0
              ? <>Your free week: <b>{left} day{left === 1 ? "" : "s"} left</b> of everything. No card needed.</>
              : user?.trial_started_at
                ? <>Your free week of everything has finished.</>
                : <>Want to try everything? Start a {TRIAL_DAYS}-day free week whenever you like. No card needed. <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={start}>Start my free week</button></>}
            {err && <p className="small" role="alert">{err}</p>}
          </div>
        )}
        <div className="plan-grid">
          {PLANS.map((p) => (
            <section key={p.id} className={`card plan-card plan-card-${p.id}`}>
              <header>
                <span className="plan-emoji" aria-hidden="true">{p.emoji}</span>
                <h2 className="sp-h">{p.name}</h2>
                <p className="plan-price">{price(p.monthly)}{p.monthly ? <span className="muted small"> / month</span> : null}</p>
                {p.monthly > 0 && <p className="muted small">or {price(yearly(p))} a year ({YEARLY_MONTHS} months' price for 12)</p>}
                <p className="small">{p.blurb}</p>
              </header>
              <ul className="plan-list">
                {p.includes.map((x) => <li key={x}>{x}</li>)}
              </ul>
              {p.id === "free" ? <p className="small muted">Always yours.</p> : <p className="small muted">{TRIAL_ALL_UNLOCKED ? "Free for you right now" : "Coming soon"}</p>}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
