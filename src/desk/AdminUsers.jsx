import { useEffect, useState } from "react";
import { api } from "../compete/api.js";
import { BRAND } from "../brand.js";

function fmt(ts) {
  if (!ts) return "Never";
  const d = new Date(ts.replace(" ", "T") + (ts.endsWith("Z") ? "" : "Z"));
  return isNaN(d) ? ts : d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

// Every account, with freeze / unfreeze and "set a new password".
export default function AdminUsers({ me, reloadKey }) {
  const [users, setUsers] = useState(null);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState(null);
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState(null);
  const load = () => api("/api/admin/users").then((d) => setUsers(d.users)).catch((e) => setMsg({ ok: false, text: e.message }));
  useEffect(() => { load(); }, [reloadKey]);

  async function toggleLock(u) {
    const locked = !u.is_locked;
    if (locked && !window.confirm(`Freeze ${u.name}'s account? They'll be logged out and can't log in until you unfreeze it.`)) return;
    try {
      await api("/api/admin/users/lock", { id: u.id, locked });
      setMsg({ ok: true, text: locked ? `${u.name} is frozen.` : `${u.name} can use ${BRAND} again.` });
      load();
    } catch (e) { setMsg({ ok: false, text: e.message }); }
  }
  async function savePw(e) {
    e.preventDefault();
    try {
      await api("/api/admin/users/password", { id: editing.id, password: pw });
      setMsg({ ok: true, text: `New password set for ${editing.name}. They were logged out and must use the new one.` });
      setEditing(null); setPw("");
    } catch (err) { setMsg({ ok: false, text: err.message }); }
  }

  // A one-hour link to send someone who forgot their password (works without email set up).
  const [link, setLink] = useState(null);
  async function makeLink(u) {
    try {
      const d = await api("/api/admin/users/reset-link", { id: u.id });
      setLink({ name: u.name, email: u.email, url: d.link, minutes: d.minutes, copied: false });
      setMsg(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) { setMsg({ ok: false, text: e.message }); }
  }
  async function copyLink() {
    try { await navigator.clipboard.writeText(link.url); setLink((l) => ({ ...l, copied: true })); } catch { /* select it by hand */ }
  }

  const flagged = (users || []).filter((u) => u.shared_flag);
  const list = (users || []).filter((u) => !q || `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="card" aria-labelledby="users-title">
      <div className="section-head admin-comp-head">
        <div>
          <h2 id="users-title">👥 Accounts</h2>
          <p className="muted">Freeze or unfreeze an account, set a new password, or make a reset link for someone who forgot theirs.</p>
        </div>
        <input className="filter-select" placeholder="Search name or email" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {msg && <div className={"notice" + (msg.ok ? " ok" : "")} role="status">{msg.text}</div>}
      <p className="small muted">Each account can be logged in on 2 devices at once. Logging in on a 3rd logs out the oldest.</p>
      {flagged.length > 0 && (
        <div className="notice shared-flag-box" role="status">
          <strong>⚠️ Maybe shared: {flagged.length} account{flagged.length > 1 ? "s" : ""}</strong>
          <p className="small">Logged in from many different places in the last 7 days. Check, then freeze if it's being sold or shared.</p>
          <ul className="small">
            {flagged.map((u) => <li key={u.id}><b>{u.name}</b> ({u.email}): {u.places} places, {u.ips} connections · {u.place_list.join(" · ")}</li>)}
          </ul>
        </div>
      )}
      {link && (
        <div className="notice ok reset-link-box" role="status">
          <strong>Reset link for {link.name}</strong>
          <p className="small">Send this to {link.email} by email or message. It works once, for {link.minutes} minutes.</p>
          <input type="text" readOnly value={link.url} onFocus={(e) => e.target.select()} />
          <div className="reset-link-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={copyLink}>{link.copied ? "Copied ✓" : "Copy link"}</button>
            <a className="btn btn-ghost btn-sm" href={`mailto:${link.email}?subject=${encodeURIComponent("Reset your DeenNest password")}&body=${encodeURIComponent(`Assalamu alaikum ${link.name},\n\nHere is your link to choose a new DeenNest password. It works once, for ${link.minutes} minutes:\n\n${link.url}\n`)}`}>Open email</a>
            <button type="button" className="link-btn" onClick={() => setLink(null)}>Close</button>
          </div>
        </div>
      )}
      {editing && (
        <form className="pw-form" onSubmit={savePw}>
          <strong>New password for {editing.name}</strong>
          <input type="text" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="At least 6 characters" minLength={6} required autoFocus />
          <button type="submit" className="btn btn-primary btn-sm">Update password</button>
          <button type="button" className="link-btn" onClick={() => { setEditing(null); setPw(""); }}>Cancel</button>
        </form>
      )}
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>XP</th><th>Joined</th><th>Last log in</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.id} className={u.is_locked ? "row-locked" : ""}>
                <td>{u.name}{u.shared_flag && <span className="shared-tag" title={u.place_list.join(" · ")}> ⚠️ {u.places} places</span>}</td>
                <td>{u.email}</td>
                <td><span className={"role" + (u.role === "admin" ? " admin" : "")}>{u.role}</span></td>
                <td>{u.xp}</td>
                <td>{fmt(u.created_at)}</td>
                <td>{fmt(u.last_login_at)}</td>
                <td>
                  {u.id === me?.id ? <span className="muted small">You</span> : (
                    <button type="button" className={"lock-switch" + (u.is_locked ? " on" : "")} role="switch" aria-checked={!!u.is_locked} onClick={() => toggleLock(u)}>
                      <span className="lock-track"><span className="lock-thumb" /></span>
                      {u.is_locked ? "Frozen" : "Active"}
                    </button>
                  )}
                </td>
                <td><button type="button" className="link-btn" onClick={() => { setEditing(u); setPw(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Set password</button> <button type="button" className="link-btn" onClick={() => makeLink(u)}>Reset link</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
