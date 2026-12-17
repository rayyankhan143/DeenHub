import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Logo, ThemeToggle } from "../components/Layout.jsx";
import { useAuth } from "../state/auth.jsx";
import { BRAND } from "../brand.js";

// Log in and sign up. After either one, the app opens.
export default function Join({ mode }) {
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", birth: "" });

  const nextParam = params.get("next");
  const next = nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/home";
  const withNext = (path) => (nextParam ? `${path}?next=${encodeURIComponent(nextParam)}` : path);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const isLogin = mode === "login";

  async function submit(e) {
    e.preventDefault();
    setError("");
    const email = form.email.trim();
    if (!isLogin && !form.name.trim()) return setError("Please enter your name.");
    if (!email) return setError(isLogin ? "Please enter your email or username." : "Please enter your email.");
    if (!isLogin && !form.birth) return setError("Please enter your date of birth.");
    if (!form.password) return setError("Please enter your password.");
    if (!isLogin && form.password.length < 8) return setError("Your password needs at least 8 characters.");
    setBusy(true);
    try {
      if (isLogin) await login(email, form.password);
      else await signup(form.name.trim(), email, form.password, form.birth);
      navigate(next, { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="join-page">
      <header className="landing-header">
        <div className="wrap landing-nav">
          <Logo />
          <ThemeToggle />
        </div>
      </header>

      <main className="auth">
        <div className="card auth-card">
          <div className="tabs" role="tablist">
            <Link to={withNext("/login")} replace role="tab" aria-selected={isLogin} className={"tab" + (isLogin ? " active" : "")}>Log in</Link>
            <Link to={withNext("/signup")} replace role="tab" aria-selected={!isLogin} className={"tab" + (!isLogin ? " active" : "")}>Sign up</Link>
          </div>

          <form noValidate onSubmit={submit} key={mode}>
            <h1>{isLogin ? "Welcome back" : "Create your account"}</h1>
            <p className="muted">{isLogin ? "Assalamu alaikum! Log in to continue." : `Join ${BRAND}.`}</p>
            {!isLogin && <div className="free-forever"><b>FREE FOREVER</b><span>The Quran, Hadith, Duas and Azkar are free forever. Right now everything else is free too. No card, no payment.</span></div>}
            {!isLogin && (
              <label className="field"><span>Name</span><input type="text" autoComplete="name" placeholder="Your name" value={form.name} onChange={set("name")} maxLength={100} /></label>
            )}
            <label className="field"><span>{isLogin ? "Email or username" : "Email"}</span><input type={isLogin ? "text" : "email"} autoCapitalize="none" autoComplete={isLogin ? "username" : "email"} placeholder={isLogin ? "you@example.com or username" : "you@example.com"} value={form.email} onChange={set("email")} maxLength={200} /></label>
            {!isLogin && (
              <label className="field"><span>Date of birth</span><input type="date" autoComplete="bday" max={new Date().toISOString().slice(0, 10)} min="1900-01-01" value={form.birth} onChange={set("birth")} /><span className="muted small">Used to keep children's accounts safe in Family. Not shown to anyone.</span></label>
            )}
            <label className="field"><span>Password</span><input type="password" autoComplete={isLogin ? "current-password" : "new-password"} placeholder={isLogin ? "••••••••" : "At least 8 characters"} value={form.password} onChange={set("password")} maxLength={200} /></label>
            {isLogin && <p className="small forgot-link"><Link className="accent" to="/forgot">Forgot password?</Link></p>}
            {isLogin && <p className="small muted">One account can be logged in on 2 devices at a time. Logging in here logs out the oldest one if needed.</p>}
            <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
              {busy ? "Please wait…" : isLogin ? "Log in" : "Sign up"}
            </button>
          </form>

          {error && <div className="notice" role="alert">{error}</div>}
          <p className="muted small center">
            {isLogin ? <>New here? <Link className="accent" to={withNext("/signup")}>Create an account</Link></> : <>Already joined? <Link className="accent" to={withNext("/login")}>Log in</Link></>}
          </p>
        </div>
      </main>
    </div>
  );
}
