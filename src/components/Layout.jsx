import { NavLink, Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../state/auth.jsx";
import { ACADEMY, ARENA, COMMUNITY, HOME, PILLARS } from "../tabs.js";
import WinnerPopup from "../compete/WinnerPopup.jsx";
import ReplyPopup from "../desk/ReplyPopup.jsx";
import { XpProvider } from "../state/xp.jsx";
import { BookmarksProvider } from "../state/bookmarks.jsx";
import { PrayerAlert } from "../pages/TodayWidgets.jsx";
import { useUserState } from "../state/userState.jsx";
import { BuddyIcon, CertIcon, HeartIcon, MoonIcon, ShieldIcon, SunIcon, UserIcon } from "./Icons.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";

const NAV = [HOME, ...PILLARS.slice(0, 4), ACADEMY, COMMUNITY, ARENA, PILLARS[4]];
// The phone bar has room for 6: QuranBuddy (not built yet) stays in the sidebar only.
const PHONE_NAV = [HOME, ...PILLARS.slice(0, 4), COMMUNITY];

export function Logo({ to = "/" }) {
  return (
    <Link to={to} className="logo" aria-label="DeenHub home">
      <span className="logo-mark" aria-hidden="true">
        <img src="/icon.svg" alt="" width="34" height="34" />
      </span>
      <span>DeenHub</span>
    </Link>
  );
}

export function ThemeToggle() {
  const { state, toggleTheme } = useUserState();
  const dark = state.settings.theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      onClick={toggleTheme}
    >
      <span className="theme-toggle-track">
        <span className="theme-toggle-thumb">{dark ? <MoonIcon width={14} height={14} /> : <SunIcon width={14} height={14} />}</span>
      </span>
    </button>
  );
}

function NavItem({ item, compact }) {
  const Icon = item.icon;
  return (
    <NavLink to={item.path} end={item.path === "/"} className="nav-item">
      <Icon />
      <span>{compact && item.label === "QuranBuddy" ? "Buddy" : compact && item.label === "Community" ? "People" : item.label}</span>
    </NavLink>
  );
}

function useLogout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  return async () => {
    await logout();
    navigate("/", { replace: true });
  };
}

function AccountMenu() {
  const { user } = useAuth();
  const doLogout = useLogout();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  return (
    <div className="account" ref={ref}>
      <button type="button" className="icon-btn" aria-label="Your account" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <UserIcon />
      </button>
      {open && (
        <div className="account-menu card" role="menu">
          <p className="account-name">{user?.name}</p>
          <p className="muted small account-email">{user?.email}</p>
          <p className="small xp-line">⭐ {(user?.xp || 0).toLocaleString("en")} XP</p>
          <Link to="/bookmarks" className="account-link" role="menuitem">❤️ Bookmarks</Link>
          <Link to="/certificates" className="account-link" role="menuitem">📜 Certificate Vault</Link>
          <Link to="/help" className="account-link" role="menuitem">💬 Help & contact</Link>
          {user?.role === "admin" && (
            <Link to="/admin" className="account-link" role="menuitem"><ShieldIcon width={18} height={18} /> Admin</Link>
          )}
          <button type="button" className="btn btn-ghost btn-block" role="menuitem" onClick={doLogout}>Log out</button>
        </div>
      )}
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const doLogout = useLogout();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <XpProvider>
    <BookmarksProvider>
    <div className="shell">
      <aside className="sidebar" aria-label="Main">
        <div className="sidebar-head">
          <Logo to="/home" />
          <ThemeToggle />
        </div>
        <nav className="sidebar-nav">
          {NAV.map((item) => (
            <NavItem key={item.path} item={item} />
          ))}
          <NavItem item={{ path: "/bookmarks", label: "Bookmarks", icon: HeartIcon }} />
          <NavItem item={{ path: "/certificates", label: "Certificates", icon: CertIcon }} />
          <NavItem item={{ path: "/help", label: "Help", icon: BuddyIcon }} />
          {user?.role === "admin" && <NavItem item={{ path: "/admin", label: "Admin", icon: ShieldIcon }} />}
        </nav>
        <div className="sidebar-foot">
          <div className="sidebar-user">
            <span className="avatar" aria-hidden="true">{(user?.name || "?").trim().charAt(0).toUpperCase()}</span>
            <div className="sidebar-user-text">
              <strong>{user?.name}</strong>
              <span className="small xp-line">⭐ {(user?.xp || 0).toLocaleString("en")} XP</span>
              <span className="muted small">{user?.email}</span>
            </div>
          </div>
          <button type="button" className="btn btn-ghost btn-block" onClick={doLogout}>Log out</button>
        </div>
      </aside>

      <header className="topbar">
        <Logo to="/home" />
        <div className="topbar-actions">
          <AccountMenu />
          <ThemeToggle />
        </div>
      </header>

      <WinnerPopup />
      <ReplyPopup />
      <PrayerAlert />
      <main className="content" id="main">
        <ErrorBoundary key={pathname}>
          <div className="page" key={pathname}>
            <Outlet />
          </div>
        </ErrorBoundary>
      </main>

      <nav className="bottomnav" aria-label="Main">
        {PHONE_NAV.map((item) => (
          <NavItem key={item.path} item={item} compact />
        ))}
      </nav>
    </div>
    </BookmarksProvider>
    </XpProvider>
  );
}
