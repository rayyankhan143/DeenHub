// "Your prizes" box at the top of /rewards (id="prizes"): Plus status, the free
// week, and every prize won with a Claim button. Free prizes (1 month free,
// Legend's year) switch Plus on at once; discounts are kept for the first
// payment once paid plans start. Server: worker/rewards.js.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import { COMPETITION_PRIZES, LEGEND_PRIZE, TRIAL_ALL_UNLOCKED, TRIAL_DAYS, plusDaysLeft, trialDaysLeft } from "../plans.js";

const day = (t) => (t ? new Date(String(t).replace(" ", "T") + "Z").toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : "");

export default function Prizes() {
  const { user, refresh } = useAuth();
  const [rewards, setRewards] = useState(null);
  const [busy, setBusy] = useState(0);
  const [msg, setMsg] = useState(null);
  const load = () => api("/api/me/rewards").then((d) => setRewards(d.rewards || [])).catch(() => setRewards([]));
  useEffect(() => { load(); }, []);
  useEffect(() => {
    if (rewards && location.hash === "#prizes") document.getElementById("prizes")?.scrollIntoView({ behavior: "smooth" });
  }, [rewards]);

  const claim = async (r) => {
    setBusy(r.id); setMsg(null);
    try { const d = await api("/api/me/rewards/claim", { id: r.id }); setMsg({ text: "🎉 " + d.text }); await load(); await refresh?.(); }
    catch (e) { setMsg({ bad: true, text: e.message }); }
    setBusy(0);
  };
  const startWeek = async () => {
    setBusy(-1); setMsg(null);
    try { await api("/api/me/start-trial", {}); await refresh?.(); setMsg({ text: `🎉 Your ${TRIAL_DAYS}-day free week has started.` }); }
    catch (e) { setMsg({ bad: true, text: e.message }); }
    setBusy(0);
  };

  const plus = plusDaysLeft(user);
  const week = trialDaysLeft(user);
  const waiting = (rewards || []).filter((r) => !r.claimed_at && !r.used_at);

  return (
    <section id="prizes" className="card pz anim-up" aria-labelledby="pz-h">
      <h2 id="pz-h" className="pz-h">🎁 Your prizes {waiting.length > 0 && <span className="pz-count">{waiting.length} to claim</span>}</h2>
      {TRIAL_ALL_UNLOCKED && <p className="pz-free">Right now everything in DeenNest is open to everyone, free.</p>}

      <div className="pz-status">
        {plus > 0
          ? <div className="pz-on">💎 <b>Plus is on</b> until {day(user.plus_until)} ({plus} day{plus === 1 ? "" : "s"} left)</div>
          : week > 0
            ? <div className="pz-on">⏳ <b>Free week:</b> {week} day{week === 1 ? "" : "s"} left of everything</div>
            : user?.trial_started_at
              ? <div className="pz-off">Your free week has been used. Win a prize in the Arena to get Plus free.</div>
              : <div className="pz-week"><span>✨ <b>A free week of everything.</b> {TRIAL_DAYS} days, no card, nothing renews by itself.</span><button type="button" className="btn btn-primary btn-sm" disabled={busy === -1} onClick={startWeek}>Start my free week</button></div>}
      </div>

      {msg && <p className={"notice small" + (msg.bad ? " bad" : "")} role="status">{msg.text}</p>}

      {rewards === null ? <p className="muted small">Loading your prizes…</p>
        : rewards.length > 0 ? (
          <ul className="pz-list">
            {rewards.map((r) => {
              const done = r.claimed_at || r.used_at;
              return (
                <li key={r.id} className={done ? "done" : ""}>
                  <span className="pz-ico" aria-hidden="true">{r.source === "legend" ? "👑" : "🏆"}</span>
                  <span className="pz-txt"><b>{r.label}</b><small className="muted">{r.detail}</small></span>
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
              <li>🏆 Finish in the top {COMPETITION_PRIZES.at(-1).upTo} of an <Link to="/arena">Arena competition</Link>: 1st place wins {COMPETITION_PRIZES[0].label.toLowerCase()}.</li>
              <li>👑 Reach the Legend level (100,000 XP): {LEGEND_PRIZE.label.toLowerCase()}.</li>
            </ul>
          </div>
        )}
    </section>
  );
}
