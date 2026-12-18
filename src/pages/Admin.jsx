import { useEffect, useState } from "react";
import AdminCompetitions from "../compete/AdminCompetitions.jsx";
import AdminDesk from "../desk/AdminDesk.jsx";
import AdminReports from "../desk/AdminReports.jsx";
import AdminUsers from "../desk/AdminUsers.jsx";
import AdminRetakes from "../academy/AdminRetakes.jsx";
import AdminCourses from "../spaces/AdminCourses.jsx";
import { useAuth } from "../state/auth.jsx";
import "../desk/desk.css";
import PageHero from "../components/PageHero.jsx";
import AdminLocks from "./AdminLocks.jsx";
import { AdminGifts } from "../gifts/Gifts.jsx";
import { SurpriseList } from "../surprise/Surprise.jsx";
import { GIFTS } from "../gifts/gifts.js";
import { VIDEOS } from "../surprise/videos.js";
import { PLAN_IDS, findPlan } from "../plans.js";

// People who reached 50,000 XP: the owner calls them to congratulate them.
function LevelCalls() {
  const [list, setList] = useState(null);
  const load = () => fetch("/api/admin/level-calls", { credentials: "same-origin" }).then((r) => r.json()).then((d) => setList(d.calls || [])).catch(() => setList([]));
  useEffect(() => { load(); }, []);
  const mark = async (id, undo) => {
    await fetch("/api/admin/level-calls", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ user_id: id, undo }) });
    load();
  };
  return (
    <section className="card" style={{ marginTop: 20 }}>
      <h2 style={{ marginTop: 0 }}>📞 50,000 XP calls</h2>
      <p className="muted small">Everyone who reached 50,000 XP. Give them a short call to congratulate them, then tick it off.</p>
      {!list ? <p className="muted small">Loading…</p> : list.length === 0 ? <p className="small">No one has reached 50,000 XP yet.</p> : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
          {list.map((p) => (
            <li key={p.user_id} style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <strong>{p.name}</strong><span className="small muted">{p.email} · {p.xp.toLocaleString("en")} XP</span>
              {p.called_at
                ? <><span className="small">✓ Called {new Date(p.called_at).toLocaleDateString()}</span><button type="button" className="link-btn small" onClick={() => mark(p.user_id, true)}>Undo</button></>
                : <button type="button" className="btn btn-primary btn-sm" onClick={() => mark(p.user_id, false)}>Mark as called</button>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// Admin page: a base for future admin tools. For now it shows who has joined.
function fmt(ts) {
  if (!ts) return "Never";
  const d = new Date(ts.replace(" ", "T") + (ts.endsWith("Z") ? "" : "Z"));
  return isNaN(d) ? ts : d.toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function AddUser({ onAdded }) {
  const empty = { name: "", email: "", password: "", role: "user", plan: "free" };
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
      setMsg({ ok: true, text: `Added ${d.user.name} on the ${findPlan(d.user.plan).name} plan. They can log in now with that email and password.` });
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
      <p className="muted small">Create an account for someone, for example a test user, and pick its plan. Nobody pays for a plan you give. Passwords need at least 6 characters.</p>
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
        <label className="field"><span>Plan</span>
          <select value={form.plan} onChange={set("plan")}>
            {PLAN_IDS.map((id) => <option key={id} value={id}>{findPlan(id).name}</option>)}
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
  const { user } = useAuth();
  const [tab, setTab] = useState("main");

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
      <PageHero kicker="Admin" title="Admin dashboard">
        Answer messages, run competitions, handle exam retakes and manage accounts.
      </PageHero>

      {error && <div className="fallback card" role="alert"><h2>Couldn’t load</h2><p>{error}</p></div>}
      {!error && !data && <p className="muted">Loading…</p>}

      <nav className="admin-tabs" aria-label="Admin sections">
        {[["main", "📋 Dashboard"], ["gifts", `🎁 Gift videos (${GIFTS.length})`], ["surprise", `🎬 Surprise videos (${VIDEOS.length})`], ["locks", "🔒 Locked features"]].map(([id, label]) => (
          <button key={id} type="button" className={tab === id ? "on" : ""} aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
        ))}
      </nav>

      {tab === "gifts" && <section className="card"><h2 style={{ marginTop: 0 }}>🎁 Gift videos</h2><p className="muted small">Every gift video. Users can't browse these; they unwrap them by earning them.</p><AdminGifts /></section>}
      {tab === "surprise" && <section className="card"><h2 style={{ marginTop: 0 }}>🎬 Surprise videos</h2><p className="muted small">All {VIDEOS.length}. Users only see today's video on Home (Plus accounts).</p><SurpriseList /></section>}
      {tab === "locks" && <AdminLocks />}

      {t && tab === "main" && (
        <>
          <div className="stats">
            <div className="card stat"><span className="stat-num">{t.users}</span><span className="muted">Accounts</span></div>
            <div className="card stat"><span className="stat-num">{t.new_this_week}</span><span className="muted">New this week</span></div>
            <div className="card stat"><span className="stat-num">{t.logged_in}</span><span className="muted">Logged in now</span></div>
            <div className="card stat"><span className="stat-num">{t.early_names}</span><span className="muted">Early sign-up names</span></div>
          </div>

          <AdminReports />

          <AdminDesk />

          <AdminCompetitions />

          <AdminRetakes />

          <AdminCourses />

          <LevelCalls />

          <AddUser onAdded={() => setReload((n) => n + 1)} />

          <AdminUsers me={user} reloadKey={reload} />
        </>
      )}
    </>
  );
}
