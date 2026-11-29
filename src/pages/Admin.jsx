import { useEffect, useState } from "react";

// Admin page: a base for future admin tools. For now it shows who has joined.
function fmt(ts) {
  if (!ts) return "Never";
  const d = new Date(ts.replace(" ", "T") + (ts.endsWith("Z") ? "" : "Z"));
  return isNaN(d) ? ts : d.toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function Admin() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/stats", { credentials: "same-origin" })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error || "Couldn’t load the admin numbers.");
        setData(d);
      })
      .catch((e) => setError(e.message || "Couldn’t reach the server."));
  }, []);

  const t = data?.totals;
  return (
    <>
      <section>
        <span className="badge">Admin</span>
        <h1>Admin dashboard</h1>
        <p className="lead">See who has joined DeenHub. More admin tools will be added here as the app grows.</p>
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
              <li>Make other people admins</li>
              <li>Competitions and announcements</li>
              <li>Usage numbers for each part of the app</li>
            </ul>
          </section>
        </>
      )}
    </>
  );
}
