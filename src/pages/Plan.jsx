// /plan: what's free and what each plan will cost. No payments yet: during the
// free trial everything is open to everyone (TRIAL_ALL_UNLOCKED in src/plans.js).
import PageHero from "../components/PageHero.jsx";
import { PLANS, TRIAL_ALL_UNLOCKED, TRIAL_DAYS, YEARLY_MONTHS, price, trialDaysLeft, yearly } from "../plans.js";
import { useAuth } from "../state/auth.jsx";

export default function Plan() {
  const { user } = useAuth();
  const left = trialDaysLeft(user);
  return (
    <>
      <PageHero kicker="Your plan" title="Plans" arabic="الاشتراك">
        The Quran, Hadith, Duas and Azkar are free forever. Everything else is part of a plan.
      </PageHero>
      <div className="sp-wrap">
        {TRIAL_ALL_UNLOCKED && (
          <p className="notice plan-trial">🎁 <b>Free trial: everything is unlocked for you right now.</b> You don't need to pay for anything. The tags like <span className="plan-badge plan-plus">Plus</span> just show what will be part of a plan later.</p>
        )}
        <p className="card plan-week">
          ⏳ {left > 0
            ? <>Your free week: <b>{left} day{left === 1 ? "" : "s"} left</b> of everything. No card needed.</>
            : <>Every new account gets {TRIAL_DAYS} days of everything for free, no card needed. Yours has finished{TRIAL_ALL_UNLOCKED ? ", but the free trial above keeps everything open" : ""}.</>}
        </p>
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
              {p.id === "free" ? <p className="small muted">Always yours.</p> : <p className="small muted">{TRIAL_ALL_UNLOCKED ? "Included in your free trial" : "Coming soon"}</p>}
            </section>
          ))}
        </div>
        <p className="small muted">One account can be in a family or in a class, not both.</p>
      </div>
    </>
  );
}
