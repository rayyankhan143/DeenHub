import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../compete/api.js";
import { BRAND } from "../brand.js";

// Pops up when the admin has answered one of your messages.
export default function ReplyPopup() {
  const [replies, setReplies] = useState([]);
  useEffect(() => {
    const check = () => api("/api/me/replies").then((d) => setReplies(d.replies || [])).catch(() => {});
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);
  if (!replies.length) return null;
  const r = replies[replies.length - 1];
  const close = () => { api("/api/me/replies/seen", {}).catch(() => {}); setReplies([]); };
  return (
    <div className="win-overlay" role="dialog" aria-modal="true" aria-labelledby="reply-title">
      <div className="card win-card reply-card">
        <p className="win-medal">💬</p>
        <h2 id="reply-title">The {BRAND} team replied</h2>
        <p className="muted small">About: <strong>{r.title}</strong> · Status: {r.status === "closed" ? "Closed" : r.status === "high" ? "High priority" : "Open"}</p>
        <blockquote className="reply-quote">{r.body}</blockquote>
        {replies.length > 1 && <p className="muted small">+{replies.length - 1} more repl{replies.length > 2 ? "ies" : "y"} in Help.</p>}
        <div className="win-actions">
          <Link to="/help" className="btn btn-ghost" onClick={close}>Open Help</Link>
          <button type="button" className="btn btn-primary" onClick={close}>Got it</button>
        </div>
      </div>
    </div>
  );
}
