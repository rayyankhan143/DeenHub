// /plan: the pricing page ("My plan" in the profile menu). The four plans side by
// side (Free, Plus, Family, Teacher, from PLANS in src/plans.js), a Monthly /
// Yearly switch, the visitor's current plan marked, and the one-time free week.
// Prizes WON live on their own page, /prizes (src/pages/Prizes.jsx).
// There are no payments yet, so paid buttons start the free week or open the
// family / class pages instead of a checkout.
import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import { PLANS, TRIAL_ALL_UNLOCKED, TRIAL_DAYS, YEARLY_MONTHS, plusDaysLeft, trialDaysLeft, userPlan, yearly } from "../plans.js";

const day = (t) => (t ? new Date(String(t).replace(" ", "T") + "Z").toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : "");
const money = (n) => `$${n.toFixed(2)}`;

export default function Pricing() {
  const { user, refresh } = useAuth();
  const [year, setYear] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const plus = plusDaysLeft(user);
  const week = trialDaysLeft(user);
  const mine = userPlan(user);
  const current = mine === "trial" ? "plus" : mine;
  const weekUnused = !user?.trial_started_at;

  const startWeek = async () => {
    setBusy(true); setMsg(null);
    try { await api("/api/me/start-trial", {}); await refresh?.(); setMsg({ text: `🎉 Your ${TRIAL_DAYS}-day free week has started. Enjoy everything in Plus.` }); }
    catch (e) { setMsg({ bad: true, text: e.message }); }
    setBusy(false);
  };

  // The button under each plan. No payments yet, so nothing here charges anyone.
  const action = (p) => {
    if (p.id === "plus" && week > 0 && plus === 0) return <span className="pr-btn pr-btn-current">Free week: {week} day{week === 1 ? "" : "s"} left</span>;
    if (p.id === current) return <span className="pr-btn pr-btn-current">Your current plan</span>;
    if (p.id === "free") return <span className="pr-btn pr-btn-current pr-btn-soft">Always included</span>;
    if (p.id === "plus") {
      if (weekUnused) return <button type="button" className="pr-btn pr-btn-main" disabled={busy} onClick={startWeek}>Try {TRIAL_DAYS} days free</button>;
      return <Link to="/prizes" className="pr-btn">Win it in the Arena</Link>;
    }
    if (p.id === "family") return mine === "admin" || mine === "trial" ? <Link to="/family" className="pr-btn">Create a family</Link> : <Link to="/help" className="pr-btn">Ask us for Family</Link>;
    return mine === "admin" || mine === "trial" ? <Link to="/classes" className="pr-btn">Create a class</Link> : <Link to="/help" className="pr-btn">Ask us for Teacher</Link>;
  };

  return (
    <div className="pr-wrap anim-up">
      <header className="pr-head">
        <h1>Plans that grow with your deen</h1>
        <p className="muted">The Quran, hadith and duas are free forever. Pick more when you're ready.</p>
        <div className="pr-switch" role="group" aria-label="Billing period">
          <button type="button" aria-pressed={!year} onClick={() => setYear(false)}>Monthly</button>
          <button type="button" aria-pressed={year} onClick={() => setYear(true)}>Yearly <span className="pr-save">{12 - YEARLY_MONTHS} months free</span></button>
        </div>
      </header>

      {TRIAL_ALL_UNLOCKED && <p className="pr-banner">🎁 Right now everything in DeenNest is open to everyone, free. Nobody pays anything yet.</p>}
      {mine === "admin" && <p className="pr-banner pr-banner-gold">🛡️ <b>You're an admin:</b> everything is open for you, always.</p>}
      {(mine === "plus" || mine === "family" || mine === "teacher") && plus === 0 && <p className="pr-banner pr-banner-gold">💎 <b>{user?.shared_plan === "family" ? "Plus from your family" : user?.shared_plan === "class" ? "Plus from your teacher" : `Your plan: ${PLANS.find((x) => x.id === mine)?.name}`}</b>, given by DeenNest. Nothing to pay.</p>}
      {!TRIAL_ALL_UNLOCKED && mine === "free" && <p className="pr-banner">Paid plans aren't on sale yet. Try the free week, win Plus in the Arena, or <Link to="/help">ask us</Link>.</p>}
      {plus > 0 && <p className="pr-banner pr-banner-gold">💎 <b>Plus is on</b> until {day(user.plus_until)} ({plus} day{plus === 1 ? "" : "s"} left), from a prize you claimed.</p>}
      {msg && <p className={"notice small" + (msg.bad ? " bad" : "")} role="status">{msg.text}</p>}

      <div className="pr-grid">
        {PLANS.map((p) => (
          <section key={p.id} className={"pr-card" + (p.popular ? " pr-pop" : "") + (p.id === current ? " pr-mine" : "")} aria-labelledby={`pr-${p.id}`}>
            {p.popular && <span className="pr-tag">Most popular</span>}
            <div className="pr-top">
              <span className="pr-emoji" aria-hidden="true">{p.emoji}</span>
              <h2 id={`pr-${p.id}`}>{p.name}</h2>
              <p className="pr-blurb">{p.blurb}</p>
            </div>
            <div className="pr-price">
              {p.monthly
                ? <><b>{money(year ? yearly(p) : p.monthly)}</b><span>{year ? "/ year" : "/ month"}{p.people ? `, up to ${p.people} people` : ""}</span></>
                : <><b>$0</b><span>forever</span></>}
              {p.monthly > 0 && <small className="muted">{year ? `${money(yearly(p) / 12)} a month, billed yearly` : `or ${money(yearly(p))} a year`}</small>}
            </div>
            {action(p)}
            {p.from && <p className="pr-from">{p.from}</p>}
            <ul className="pr-list">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </section>
        ))}
      </div>

      <div className="pr-notes">
        <p>✨ <b>Free week:</b> every account can try all of Plus for {TRIAL_DAYS} days, once. No card, and nothing renews by itself.</p>
        <p>🏆 <b>Won something?</b> Prizes from the Arena and the Legend level are on <Link to="/prizes">My prizes</Link>.</p>
        <p>👨‍👩‍👧 One account can be in a family and in classes at the same time.</p>
      </div>
    </div>
  );
}
