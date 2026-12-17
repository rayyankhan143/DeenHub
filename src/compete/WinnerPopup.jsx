import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "./api.js";
import { useAuth } from "../state/auth.jsx";
import { BRAND } from "../brand.js";

// Shows a celebration the first time a user opens the app after winning.
export default function WinnerPopup() {
  const [wins, setWins] = useState([]);
  const { refresh } = useAuth();
  useEffect(() => {
    api("/api/me/notices").then((d) => setWins(d.wins || [])).catch(() => {});
  }, []);
  if (!wins.length) return null;
  const w = wins[0];
  const close = async () => {
    await api("/api/me/notices/seen", {}).catch(() => {});
    setWins([]);
    refresh?.();
  };
  return (
    <div className="win-overlay" role="dialog" aria-modal="true" aria-labelledby="win-title">
      <div className="confetti" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <span key={i} style={{ "--i": i }} />)}</div>
      <div className="card win-card">
        <p className="win-medal">{["🥇", "🥈", "🥉"][w.rank - 1] || "🏅"}</p>
        <h2 id="win-title">Victory Achieved!</h2>
        <p>Congratulations, you came <strong>{w.place}</strong> in the <strong>{w.title}</strong> competition!</p>
        <p className="win-xp">+{w.xp} XP</p>
        {w.plan_prize && <p className="win-prize">🎁 <strong>{w.plan_prize}</strong><br /><span className="muted small">Saved on your account for when paid plans start. See it on your Plan page.</span></p>}
        <p className="muted small">The points have been added to your {BRAND} profile.{w.rank <= 3 ? " Your certificate is in your Certificate Vault." : ""}</p>
        {wins.length > 1 && <p className="muted small">…and {wins.length - 1} more win{wins.length > 2 ? "s" : ""}!</p>}
        <div className="win-actions">
          {w.rank <= 3 && <Link to="/certificates" className="btn btn-ghost" onClick={close}>See certificate</Link>}
          {w.plan_prize && w.rank > 3 && <Link to="/plan" className="btn btn-ghost" onClick={close}>See my prize</Link>}
          <button type="button" className="btn btn-primary" onClick={close}>Alhamdulillah!</button>
        </div>
      </div>
    </div>
  );
}
