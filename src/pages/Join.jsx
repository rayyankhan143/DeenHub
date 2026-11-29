import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const LOGIN_NOTICE = "Accounts aren’t live yet. We’re still building this part, in shaa Allah. Check back soon!";

export default function Join() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const tab = hash === "#login" ? "login" : "signup";
  const [notice, setNotice] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => setNotice(""), [tab]);

  function show(next) {
    navigate({ pathname: "/join", hash: next }, { replace: true });
  }

  // Sign up: for now only the name is saved to the database.
  // Email and password are not stored until real accounts are built.
  async function signUp(e) {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return setNotice("Please enter your name.");
    setBusy(true);
    setNotice("Saving…");
    try {
      const res = await fetch("/api/names", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: clean }),
      });
      const data = await res.json().catch(() => ({}));
      setNotice(
        res.ok
          ? `JazakAllahu khayran, ${data.name}! Your name is saved. You are member #${data.total}. Full accounts are coming soon, in shaa Allah.`
          : data.error || "Something went wrong. Please try again."
      );
    } catch {
      setNotice("Couldn’t reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth">
      <div className="card auth-card">
        <div className="tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === "login"} className={"tab" + (tab === "login" ? " active" : "")} onClick={() => show("login")}>
            Log in
          </button>
          <button type="button" role="tab" aria-selected={tab === "signup"} className={"tab" + (tab === "signup" ? " active" : "")} onClick={() => show("signup")}>
            Sign up
          </button>
        </div>

        {tab === "login" ? (
          <form noValidate onSubmit={(e) => { e.preventDefault(); setNotice(LOGIN_NOTICE); }}>
            <h1>Welcome back</h1>
            <p className="muted">Assalamu alaikum! Log in to continue.</p>
            <label className="field"><span>Email</span><input type="email" autoComplete="email" placeholder="you@example.com" /></label>
            <label className="field"><span>Password</span><input type="password" autoComplete="current-password" placeholder="••••••••" /></label>
            <button className="btn btn-primary btn-block" type="submit">Log in</button>
          </form>
        ) : (
          <form noValidate onSubmit={signUp}>
            <h1>Create your account</h1>
            <p className="muted">Join DeenHub. It’s free.</p>
            <label className="field"><span>Name</span><input type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} /></label>
            <label className="field"><span>Email</span><input type="email" autoComplete="email" placeholder="you@example.com" /></label>
            <label className="field"><span>Password</span><input type="password" autoComplete="new-password" placeholder="At least 8 characters" /></label>
            <button className="btn btn-primary btn-block" type="submit" disabled={busy}>Sign up</button>
          </form>
        )}

        {notice && <div className="notice" role="status">{notice}</div>}
        <p className="muted small center">You don’t need an account to use DeenHub. Your progress is saved on this device.</p>
      </div>
    </section>
  );
}
