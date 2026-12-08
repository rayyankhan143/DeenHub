import { useEffect, useState } from "react";
import { api } from "../compete/api.js";

const fmt = (ts) => new Date(ts.replace(" ", "T") + "Z").toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// Admin help desk: every contact-form message, a colour-coded status and a reply box.
export default function AdminDesk() {
  const [data, setData] = useState(null);
  const [drafts, setDrafts] = useState({});
  const [msg, setMsg] = useState(null);
  const [filter, setFilter] = useState("active");
  const load = () => api("/api/admin/tickets").then(setData).catch((e) => setMsg({ ok: false, text: e.message }));
  useEffect(() => { load(); }, []);

  async function setStatus(t, status) {
    setData((d) => ({ ...d, tickets: d.tickets.map((x) => (x.id === t.id ? { ...x, status } : x)) }));
    await api("/api/admin/tickets/status", { id: t.id, status }).catch((e) => setMsg({ ok: false, text: e.message }));
  }
  async function reply(t) {
    const body = (drafts[t.id] || "").trim();
    if (!body) return;
    try {
      const r = await api("/api/admin/tickets/reply", { id: t.id, body });
      setDrafts((d) => ({ ...d, [t.id]: "" }));
      setMsg({ ok: true, text: r.delivered ? "Reply sent. They'll see it as a popup in the app." : `Reply saved. This person isn't logged in to an account, so also email them at ${t.guest_email}.` });
      load();
    } catch (e) {
      setMsg({ ok: false, text: e.message });
    }
  }

  const tickets = (data?.tickets || []).filter((t) => (filter === "active" ? t.status !== "closed" : true));
  const openCount = (data?.tickets || []).filter((t) => t.status !== "closed").length;

  return (
    <section className="card" aria-labelledby="desk-title">
      <div className="section-head admin-comp-head">
        <div>
          <h2 id="desk-title">📥 Help desk {openCount > 0 && <span className="count-pill">{openCount}</span>}</h2>
          <p className="muted">Messages from the contact form. {data && !data.email_copies && "Email copies are off (see note below)."}</p>
        </div>
        <select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Show">
          <option value="active">Open and high</option>
          <option value="all">All messages</option>
        </select>
      </div>
      {msg && <div className={"notice" + (msg.ok ? " ok" : "")} role="status">{msg.text}</div>}
      {data && tickets.length === 0 && <p className="muted">No messages here. 🎉</p>}
      <div className="desk-list">
        {tickets.map((t) => (
          <article key={t.id} className={"ticket admin-ticket s-" + t.status}>
            <div className="ticket-top">
              <div>
                <strong>{t.title}</strong>
                <p className="muted small">{t.guest_name} · <a href={`mailto:${t.guest_email}`} className="accent">{t.guest_email}</a> · {fmt(t.created_at)}{t.user_id ? " · has an account" : ""}</p>
              </div>
              <select className={"status-dropdown " + t.status} value={t.status} onChange={(e) => setStatus(t, e.target.value)} aria-label="Status">
                <option value="open">Open / Normal</option>
                <option value="high">High</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <p className="ticket-body">{t.content}</p>
            {t.replies.map((r) => (
              <div key={r.id} className="reply"><span className="reply-who">You replied · {fmt(r.created_at)}{r.seen ? " · seen" : ""}</span><p>{r.body}</p></div>
            ))}
            <div className="reply-box">
              <textarea rows={2} placeholder="Write a reply…" value={drafts[t.id] || ""} onChange={(e) => setDrafts((d) => ({ ...d, [t.id]: e.target.value }))} />
              <button type="button" className="btn btn-primary btn-sm" onClick={() => reply(t)}>Send Response</button>
            </div>
          </article>
        ))}
      </div>
      {data && !data.email_copies && (
        <p className="muted small">To also get each message by email, add <code>RESEND_API_KEY</code> and <code>ADMIN_EMAIL</code> in Cloudflare (Workers → deenhub → Settings → Variables and Secrets).</p>
      )}
    </section>
  );
}
