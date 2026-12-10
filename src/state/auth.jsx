// Who is logged in. The server keeps the session in a secure cookie;
// the app just asks /api/me when it starts.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";

const AuthContext = createContext(null);

async function post(path, body) {
  let res;
  try {
    res = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(body ?? {}),
    });
  } catch {
    throw new Error("Couldn’t reach the server. Check your internet and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

const LAST = "deenhub_last_user";
function lastUser() {
  try { return JSON.parse(localStorage.getItem(LAST)) || null; } catch { return null; }
}
function rememberUser(u) {
  try {
    if (u) localStorage.setItem(LAST, JSON.stringify({ id: u.id, name: u.name, email: u.email, role: u.role, xp: u.xp }));
    else localStorage.removeItem(LAST);
  } catch { /* ignore */ }
}

export function AuthProvider({ children }) {
  // status: "loading" | "in" | "out"
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let alive = true;
    fetch("/api/me", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : { user: null }))
      // No internet (installed app opened offline): keep the last known account
      // so people can still read, instead of being sent to the log in page.
      .catch(() => ({ user: lastUser(), offline: true }))
      .then((d) => {
        if (!alive) return;
        setUser(d.user || null);
        setStatus(d.user ? "in" : "out");
        if (!d.offline) rememberUser(d.user);
      });
    return () => {
      alive = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const d = await post("/api/login", { email, password });
    setUser(d.user);
    setStatus("in");
    rememberUser(d.user);
    return d.user;
  }, []);

  const signup = useCallback(async (name, email, password) => {
    const d = await post("/api/signup", { name, email, password });
    rememberUser(d.user);
    setUser(d.user);
    setStatus("in");
    return d.user;
  }, []);

  const logout = useCallback(async () => {
    await post("/api/logout").catch(() => {});
    rememberUser(null);
    setUser(null);
    setStatus("out");
  }, []);

  // Re-read the account (for example after earning XP).
  const refresh = useCallback(async () => {
    const d = await fetch("/api/me", { credentials: "same-origin" }).then((r) => r.json()).catch(() => null);
    if (d && d.user) setUser(d.user);
  }, []);

  const value = useMemo(() => ({ user, status, login, signup, logout, refresh }), [user, status, login, signup, logout, refresh]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

function Splash() {
  return (
    <div className="splash" aria-busy="true" aria-label="Loading">
      <img src="/icon.svg" alt="" width="56" height="56" />
    </div>
  );
}

// Only for logged-in people. Others go to the log in page, then come back.
export function RequireAuth({ children, admin = false }) {
  const { user, status } = useAuth();
  const location = useLocation();
  if (status === "loading") return <Splash />;
  if (!user) {
    const next = location.pathname + location.search + location.hash;
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />;
  }
  if (admin && user.role !== "admin") return <Navigate to="/home" replace />;
  return children;
}

// Only for visitors. Logged-in people skip straight to the app.
export function GuestOnly({ children }) {
  const { status } = useAuth();
  if (status === "loading") return <Splash />;
  if (status === "in") return <Navigate to="/home" replace />;
  return children;
}
