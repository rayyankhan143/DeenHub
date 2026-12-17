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

const ME_KEY = "deenhub_me";
function cachedUser() { try { return JSON.parse(localStorage.getItem(ME_KEY)) || null; } catch { return null; } }

export function AuthProvider({ children }) {
  // status: "loading" | "in" | "out"
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let alive = true;
    fetch("/api/me", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : { user: null }))
      // No internet (e.g. the installed app opened offline): carry on as the
      // last person who was logged in on this device, so the app still opens.
      .catch(() => ({ user: cachedUser() }))
      .then((d) => {
        if (!alive) return;
        setUser(d.user || null);
        setStatus(d.user ? "in" : "out");
      });
    return () => {
      alive = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const d = await post("/api/login", { email, password });
    setUser(d.user);
    setStatus("in");
    return d.user;
  }, []);

  const signup = useCallback(async (name, email, password, birth_date) => {
    const d = await post("/api/signup", { name, email, password, birth_date });
    setUser(d.user);
    setStatus("in");
    return d.user;
  }, []);

  const logout = useCallback(async () => {
    await post("/api/logout").catch(() => {});
    setUser(null);
    setStatus("out");
  }, []);

  // Re-read the account (for example after earning XP).
  const refresh = useCallback(async () => {
    const d = await fetch("/api/me", { credentials: "same-origin" }).then((r) => r.json()).catch(() => null);
    if (d && d.user) setUser(d.user);
  }, []);

  // Remember who is logged in (for opening offline); forget on log out.
  useEffect(() => {
    if (status === "loading") return;
    try { if (user) localStorage.setItem(ME_KEY, JSON.stringify(user)); else localStorage.removeItem(ME_KEY); } catch { /* ignore */ }
  }, [user, status]);

  // Logged in some other way (for example a password reset link).
  const adopt = useCallback((u) => { setUser(u); setStatus("in"); }, []);

  const value = useMemo(() => ({ user, status, login, signup, logout, refresh, adopt }), [user, status, login, signup, logout, refresh, adopt]);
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
      <img src="/logo-mark.png" alt="" width="56" height="56" />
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
