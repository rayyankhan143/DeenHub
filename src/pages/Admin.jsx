import { useEffect, useState } from "react";
import AdminCompetitions from "../compete/AdminCompetitions.jsx";

// Admin page: a base for future admin tools. For now it shows who has joined.
function fmt(ts) {
  if (!ts) return "Never";
  const d = new Date(ts.replace(" ", "T") + (ts.endsWith("Z") ? "" : "Z"));
  return isNaN(d) ? ts : d.toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function AddUser({ onAdded }) {
  const empty = { name: "", email: "", password: "", role: "user" };
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(form),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Couldn’t add the account.");
      setMsg({ ok: true, text: `Added ${d.user.name}. They can log in now with that email and password.` });
      setForm(empty);
      onAdded();
    } catch (err) {
      setMsg({ ok: false, text: err.message || "Couldn’t reach the server." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card">
      <h2 className="coming-title">Add an account</h2>
      <p className="muted small">Create an account for someone, for example a test user. Passwords need at least 6 characters.</p>
      <form className="add-user" noValidate onSubmit={submit}>
        <label className="field"><span>Name</span><input value={form.name} onChange={set("name")} maxLength={100} autoComplete="off" /></label>
        <label className="field"><span>Email</span><input type="email" value={form.email} onChange={set("email")} maxLength={200} autoComplete="off" /></label>
        <label className="field"><span>Password</span><input type="text" value={form.password} onChange={set("password")} maxLength={200} autoComplete="new-password" /></label>
        <label className="field"><span>Role</span>
          <select value={form.role} onChange={set("role")}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Adding…" : "Add account"}</button>
      </form>
      {msg && <div className="notice" role={msg.ok ? "status" : "alert"}>{msg.text}</div>}
    </section>
  );
}

export default function Admin() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    fetch("/api/admin/stats", { credentials: "same-origin" })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error || "Couldn’t load the admin numbers.");
        setData(d);
      })
      .catch((e) => setError(e.message || "Couldn’t reach the server."));
  }, [reload]);

  const t = data?.totals;
  return (
    <>
      <section>
        <span className="badge">Admin</span>
        <h1>Admin dashboard</h1>
        <p className="lead">Run competitions and see who has joined DeenHub.</p>
      </section>

      {error && <div className="fallback card" role="alert"><h2>Couldn’t load</h2><p>{error}</p></div>}
      {!error && !data && <p className="muted">Loading…</p>}

      {t && (
        <>
          <div className="stats">
            <div className="card stat"><span className="stat-num">{t.users}</span><span className="muted">Accounts</span></div>
            <div className="card stat"><span className="stat-num">{t.new_this_week}</span><span className="muted">New this week</span></div>
            <div className="card stat"><span className="stat-num">{t.logged_in}</span><span className="muted">Logged in now</span></div>
            <div className="card stat"><span className="stat-num">{t.early_names}</span><span className="muted">Early sign-up names</span></div>
          </div>

          <AdminCompetitions />

          <AddUser onAdded={() => setReload((n) => n + 1)} />

          <section className="card">
            <h2 className="coming-title">Newest accounts</h2>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Last log in</th></tr>
                </thead>
                <tbody>
                  {data.recent_users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td><span className={"role" + (u.role === "admin" ? " admin" : "")}>{u.role}</span></td>
                      <td>{fmt(u.created_at)}</td>
                      <td>{fmt(u.last_login_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card">
            <h2 className="coming-title">Coming later</h2>
            <ul className="ticks">
              <li>Announcements, help desk inbox and account controls</li>
              <li>Usage numbers for each part of the app</li>
            </ul>
          </section>
        </>
      )}
    </>
  );
}
