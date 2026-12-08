import { NavLink, Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../state/auth.jsx";
import { ACADEMY, ARENA, COMMUNITY, HOME, PILLARS, STORIES, TOOLS, TOOLS_HUB } from "../tabs.js";
import "../tools/tools.css";
import WinnerPopup from "../compete/WinnerPopup.jsx";
import ReplyPopup from "../desk/ReplyPopup.jsx";
import { XpProvider } from "../state/xp.jsx";
import { BookmarksProvider } from "../state/bookmarks.jsx";
import { PrayerAlert } from "../pages/TodayWidgets.jsx";
import { useUserState } from "../state/userState.jsx";
import { BuddyIcon, CertIcon, GridIcon, HeartIcon, MoonIcon, ShieldIcon, SunIcon, UserIcon } from "./Icons.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";
import { BRAND } from "../brand.js";
import { usePushRefresh } from "../state/push.js";

// Sidebar groups. On phones the dock shows the first four plus "More".
const WORSHIP = [HOME, ...PILLARS.slice(0, 4)];
const GROW = [STORIES, ACADEMY, COMMUNITY, ARENA, PILLARS[4]];
const YOU = [
  { path: "/bookmarks", label: "Bookmarks", icon: HeartIcon },
  { path: "/certificates", label: "Certificates", icon: CertIcon },
  { path: "/help", label: "Help", icon: BuddyIcon },
];
const PHONE_NAV = [HOME, PILLARS[0], PILLARS[2], ACADEMY];

// Level from XP: every level needs 100 XP more than the last (100, 200, 300…).
export function levelOf(xp = 0) {
  let level = 1, need = 100, left = xp;
  while (left >= need) { left -= need; level += 1; need += 100; }
  return { level, into: left, need };
}

function XpBar({ xp }) {
  const { level, into, need } = levelOf(xp);
  return (
    <div className="lvl" title={`${into} of ${need} XP to level ${level + 1}`}>
      <div className="lvl-top"><span className="lvl-badge">Lv {level}</span><span className="small muted">{(xp || 0).toLocaleString("en")} XP</span></div>
      <div className="lvl-bar"><span style={{ width: `${Math.round((into / need) * 100)}%` }} /></div>
    </div>
  );
}

export function Logo({ to = "/" }) {
  return (
    <Link to={to} className="logo" aria-label={`${BRAND} home`}>
      <span className="logo-mark" aria-hidden="true">
        <img src="/icon.svg" alt="" width="34" height="34" />
      </span>
      <span>{BRAND}</span>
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
          <XpBar xp={user?.xp} />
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
  const [moreOpen, setMoreOpen] = useState(false);
  usePushRefresh();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMoreOpen(false);
  }, [pathname]);

  // The tools open in their own simple area, with a way back to the main site.
  if (pathname === TOOLS_HUB.path || TOOLS.some((t) => pathname === t.path || pathname.startsWith(t.path + "/"))) {
    return (
      <XpProvider>
      <BookmarksProvider>
      <div className="tshell">
        <header className="tbar">
          <Link to="/home" className="tbar-back">← Back to {BRAND}</Link>
          <span className="tbar-title">Tools</span>
          <ThemeToggle />
        </header>
        <nav className="tnav" aria-label="Tools">
          <NavLink to="/tools" end>All tools</NavLink>
          {TOOLS.map((t) => <NavLink key={t.path} to={t.path}>{t.short || t.label}</NavLink>)}
        </nav>
        <WinnerPopup />
        <ReplyPopup />
        <PrayerAlert />
        <main id="main">
          <ErrorBoundary key={pathname}>
            <div className="page" key={pathname}>
              <Outlet />
            </div>
          </ErrorBoundary>
        </main>
      </div>
      </BookmarksProvider>
      </XpProvider>
    );
  }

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
          <p className="nav-group">Worship</p>
          {WORSHIP.map((item) => <NavItem key={item.path} item={item} />)}
          <p className="nav-group">Learn and grow</p>
          {GROW.map((item) => <NavItem key={item.path} item={item} />)}
          <NavItem item={TOOLS_HUB} />
          <p className="nav-group">You</p>
          {YOU.map((item) => <NavItem key={item.path} item={item} />)}
          {user?.role === "admin" && <NavItem item={{ path: "/admin", label: "Admin", icon: ShieldIcon }} />}
        </nav>
        <div className="sidebar-foot">
          <div className="sidebar-user card">
            <div className="sidebar-user-row">
              <span className="avatar" aria-hidden="true">{(user?.name || "?").trim().charAt(0).toUpperCase()}</span>
              <div className="sidebar-user-text">
                <strong>{user?.name}</strong>
                <span className="muted small">{user?.email}</span>
              </div>
            </div>
            <XpBar xp={user?.xp} />
            <button type="button" className="btn btn-ghost btn-block btn-sm" onClick={doLogout}>Log out</button>
          </div>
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
        <button type="button" className={"nav-item" + (moreOpen ? " active" : "")} aria-expanded={moreOpen} onClick={() => setMoreOpen((o) => !o)}>
          <GridIcon /><span>More</span>
        </button>
      </nav>
      {moreOpen && (
        <div className="more-sheet-wrap" onClick={() => setMoreOpen(false)}>
          <div className="more-sheet" role="dialog" aria-label="More" onClick={(e) => e.stopPropagation()}>
            <span className="more-grab" aria-hidden="true" />
            <div className="more-grid">
              {[STORIES, PILLARS[1], PILLARS[3], COMMUNITY, ARENA, TOOLS_HUB, PILLARS[4], ...YOU, ...(user?.role === "admin" ? [{ path: "/admin", label: "Admin", icon: ShieldIcon }] : [])].map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.path} to={item.path} className="more-item">
                    <span className="more-icon"><Icon /></span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
    </BookmarksProvider>
    </XpProvider>
  );
}
