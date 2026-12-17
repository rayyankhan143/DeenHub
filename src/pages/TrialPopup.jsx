// A friendly popup about the free week, at most once every 7 days, for signed-up
// people who haven't used their free week and don't have Plus. Never on the
// account's first day (the welcome intro is enough then) or during a competition.
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import { TRIAL_DAYS, plusDaysLeft } from "../plans.js";

const EVERY = 7 * 864e5;
const key = (id) => `deenhub_trial_popup_${id}`;

export default function TrialPopup() {
  const { user, refresh } = useAuth();
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");

  useEffect(() => {
    if (!user || user.trial_started_at || plusDaysLeft(user) > 0 || pathname.startsWith("/arena")) return undefined;
    const made = Date.parse(String(user.created_at || "").replace(" ", "T") + "Z") || 0;
    if (Date.now() - made < 864e5) return undefined;
    let last = 0;
    try { last = Number(localStorage.getItem(key(user.id))) || 0; } catch { /* ignore */ }
    if (Date.now() - last < EVERY) return undefined;
    // Let the page settle first, and never on top of another popup (a win, a help-desk reply, the intro).
    const t = setTimeout(() => { if (!document.querySelector(".win-overlay, [role='dialog'][aria-modal='true']")) setShow(true); }, 4000);
    return () => clearTimeout(t);
  }, [user, pathname]);

  if (!show) return null;
  const close = () => {
    try { localStorage.setItem(key(user.id), String(Date.now())); } catch { /* ignore */ }
    setShow(false);
  };
  const start = async () => {
    setBusy(true);
    try { await api("/api/me/start-trial", {}); setDone("Your free week has started. Enjoy everything!"); await refresh?.(); }
    catch (e) { setDone(e.message); }
    setBusy(false);
    try { localStorage.setItem(key(user.id), String(Date.now())); } catch { /* ignore */ }
  };

  return (
    <div className="win-overlay" role="dialog" aria-modal="true" aria-labelledby="tp-title" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="card win-card tp-card">
        <button type="button" className="tp-x" aria-label="Close" onClick={close}>×</button>
        <p className="win-medal" aria-hidden="true">✨</p>
        {done ? (
          <>
            <h2 id="tp-title">🎉 {done}</h2>
            <div className="win-actions"><button type="button" className="btn btn-primary" onClick={() => setShow(false)}>Bismillah</button></div>
          </>
        ) : (
          <>
            <h2 id="tp-title">Try a free week of everything</h2>
            <p>Try all of DeenNest Plus for {TRIAL_DAYS} days: Stories, Academy, every tool, competitions and more.</p>
            <p className="muted small">A one-time trial for every account (not a prize). No card. No payment. It never renews by itself.</p>
            <div className="win-actions">
              <button type="button" className="btn btn-ghost" onClick={close}>Maybe later</button>
              <button type="button" className="btn btn-primary" disabled={busy} onClick={start}>Start my free week</button>
            </div>
            <p className="small"><Link to="/rewards#plan" onClick={close}>See my plan →</Link></p>
          </>
        )}
      </div>
    </div>
  );
}
