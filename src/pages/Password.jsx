import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Logo, ThemeToggle } from "../components/Layout.jsx";
import { useAuth } from "../state/auth.jsx";
import { api } from "../compete/api.js";

// Forgot password (/forgot) and choose a new one from a reset link (/reset?token=...).
function Shell({ children }) {
  return (
    <div className="join-page">
      <header className="landing-header">
        <div className="wrap landing-nav">
          <Logo />
          <ThemeToggle />
        </div>
      </header>
      <main className="auth">
        <div className="card auth-card">{children}</div>
      </main>
    </div>
  );
}

export function ForgotPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!email.trim()) return setError("Please enter the email you signed up with.");
    setBusy(true);
    try {
      setSent(await api("/api/password/forgot", { email: email.trim() }));
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  if (sent) {
    return (
      <Shell>
        <div className="pw-done">
          <div className="big" aria-hidden="true">{sent.by_email ? "📩" : "🤝"}</div>
          <h1>{sent.by_email ? "Check your email" : "We’ve got your request"}</h1>
          {sent.by_email ? (
            <p className="muted">If an account uses <strong>{email.trim()}</strong>, we’ve sent it a link to choose a new password. It works for one hour. Check your spam folder too.</p>
          ) : (
            <p className="muted">If an account uses <strong>{email.trim()}</strong>, our team will send a reset link to that email soon, in shaa Allah. The link works for one hour once it arrives.</p>
          )}
          <p className="muted small"><Link className="accent" to="/login">Back to log in</Link></p>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <form noValidate onSubmit={submit}>
        <h1>Forgot your password?</h1>
        <p className="muted">No problem. Enter the email you signed up with and we’ll help you choose a new one.</p>
        <label className="field"><span>Email</span><input type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} /></label>
        <button className="btn btn-primary btn-block" type="submit" disabled={busy}>{busy ? "Please wait…" : "Send reset link"}</button>
      </form>
      {error && <div className="notice" role="alert">{error}</div>}
      <p className="muted small center">Remembered it? <Link className="accent" to="/login">Log in</Link></p>
    </Shell>
  );
}

export function ResetPage() {
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const { adopt } = useAuth();
  const navigate = useNavigate();
  const [check, setCheck] = useState({ state: "loading" });
  const [pw, setPw] = useState({ a: "", b: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/api/password/reset?token=${encodeURIComponent(token)}`)
      .then((d) => setCheck({ state: "ok", name: d.name }))
      .catch((e) => setCheck({ state: "bad", text: e.message }));
  }, [token]);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (pw.a.length < 8) return setError("Your new password needs at least 8 characters.");
    if (pw.a !== pw.b) return setError("The two passwords don’t match.");
    setBusy(true);
    try {
      const d = await api("/api/password/reset", { token, password: pw.a });
      adopt(d.user);
      navigate("/home", { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (check.state === "loading") return <Shell><p className="muted center">Checking your link…</p></Shell>;
  if (check.state === "bad") {
    return (
      <Shell>
        <div className="pw-done">
          <div className="big" aria-hidden="true">⌛</div>
          <h1>Link not working</h1>
          <p className="muted">{check.text}</p>
          <Link className="btn btn-primary btn-block" to="/forgot">Ask for a new link</Link>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <form noValidate onSubmit={submit}>
        <h1>Choose a new password</h1>
        <p className="muted">Assalamu alaikum {check.name}. Pick a new password. For your safety, any other phone or computer logged in to your account will be logged out.</p>
        <label className="field"><span>New password</span><input type="password" autoComplete="new-password" placeholder="At least 8 characters" value={pw.a} onChange={(e) => setPw((p) => ({ ...p, a: e.target.value }))} maxLength={200} /></label>
        <label className="field"><span>Type it again</span><input type="password" autoComplete="new-password" value={pw.b} onChange={(e) => setPw((p) => ({ ...p, b: e.target.value }))} maxLength={200} /></label>
        <button className="btn btn-primary btn-block" type="submit" disabled={busy}>{busy ? "Please wait…" : "Save and log in"}</button>
      </form>
      {error && <div className="notice" role="alert">{error}</div>}
    </Shell>
  );
}
