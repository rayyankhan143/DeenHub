// /prizes ("My prizes" in the profile menu): every prize WON, with a Claim
// button. The plan and the free week are on their own page, /plan
// (src/pages/Pricing.jsx); the free week is a trial, never shown as a prize. Free prizes (1 month free,
// Legend's year) switch Plus on at once; discounts are kept for the first
// payment once paid plans start. Server: worker/rewards.js.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import PageHero from "../components/PageHero.jsx";
import { COMPETITION_PRIZES, LEGEND_PRIZE, plusDaysLeft } from "../plans.js";

const day = (t) => (t ? new Date(String(t).replace(" ", "T") + "Z").toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : "");

export default function Prizes() {
  const { user, refresh } = useAuth();
  const [rewards, setRewards] = useState(null);
  const [busy, setBusy] = useState(0);
  const [msg, setMsg] = useState(null);
  const load = () => api("/api/me/rewards").then((d) => setRewards(d.rewards || [])).catch(() => setRewards([]));
  useEffect(() => { load(); }, []);

  const claim = async (r) => {
    setBusy(r.id); setMsg(null);
    try { const d = await api("/api/me/rewards/claim", { id: r.id }); setMsg({ text: "🎉 " + d.text }); await load(); await refresh?.(); }
    catch (e) { setMsg({ bad: true, text: e.message }); }
    setBusy(0);
  };
  const plus = plusDaysLeft(user);
  const waiting = (rewards || []).filter((r) => !r.claimed_at && !r.used_at);

  const prizeWord = (r) => (r.percent >= 100 ? `${r.months === 12 ? "1 year" : r.months === 1 ? "1 month" : `${r.months} months`} of Plus free` : `${r.percent}% off Plus for ${r.months === 1 ? "1 month" : `${r.months} months`}`);

  return (
    <div className="pz-page">
    <PageHero kicker="Won, not bought" title="My prizes">
      <p>Prizes you win in the Arena and at the Legend level. Claim them here.</p>
    </PageHero>
    {/* Your PRIZES: only what you WON (Arena places, Legend level). */}
    <section id="prizes" className="card pz anim-up" aria-labelledby="pz-h">
      <h2 id="pz-h" className="pz-h">🏆 Your prizes {waiting.length > 0 && <span className="pz-count">{waiting.length} to claim</span>}</h2>
      <p className="muted small pz-sub">Prizes are won, not trials: 1st place in an Arena competition wins <b>{COMPETITION_PRIZES[0].label}</b>, Legend level wins <b>{LEGEND_PRIZE.label}</b>.</p>
      {plus > 0 && <p className="pz-free">💎 Plus is on until {day(user.plus_until)} ({plus} day{plus === 1 ? "" : "s"} left), from a prize you claimed.</p>}
      {msg && <p className={"notice small" + (msg.bad ? " bad" : "")} role="status">{msg.text}</p>}

      {rewards === null ? <p className="muted small">Loading your prizes…</p>
        : rewards.length > 0 ? (
          <ul className="pz-list">
            {rewards.map((r) => {
              const done = r.claimed_at || r.used_at;
              return (
                <li key={r.id} className={done ? "done" : ""}>
                  <span className="pz-ico" aria-hidden="true">{r.source === "legend" ? "👑" : "🏆"}</span>
                  <span className="pz-txt"><b>{prizeWord(r)}</b><small className="muted">{r.detail}</small></span>
                  {done
                    ? <span className="pz-tag">{r.percent >= 100 ? "✓ Claimed" : "✓ Claimed, used at checkout"}</span>
                    : <button type="button" className="btn btn-primary btn-sm" disabled={busy === r.id} onClick={() => claim(r)}>{r.percent >= 100 ? "Claim now" : "Claim"}</button>}
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="pz-empty">
            <p className="small">No prizes yet. Here's how to win one:</p>
            <ul className="small">
              <li>🏆 Finish in the top {COMPETITION_PRIZES.at(-1).upTo} of an <Link to="/arena">Arena competition</Link>: 1st place wins {COMPETITION_PRIZES[0].label}.</li>
              <li>👑 Reach the Legend level (100,000 XP): {LEGEND_PRIZE.label}.</li>
            </ul>
            <p className="small muted">Want to try Plus now? Every account gets a <Link to="/plan">free week</Link> (that's a trial, not a prize).</p>
          </div>
        )}
    </section>
    </div>
  );
}
