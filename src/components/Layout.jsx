import { NavLink, Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "../state/auth.jsx";
import { HOME, SECTIONS, TOOLS, TOOLS_HUB, sectionOf } from "../tabs.js";
import "../tools/tools.css";
import WinnerPopup from "../compete/WinnerPopup.jsx";
import TrialPopup from "../pages/TrialPopup.jsx";
import { api } from "../compete/api.js";
import ReplyPopup from "../desk/ReplyPopup.jsx";
import Bell from "../notify/Bell.jsx";
import ReportButton from "../desk/ReportButton.jsx";
import { InstallBanner } from "../install/Install.jsx";
import Welcome, { openIntro } from "../welcome/Welcome.jsx";
import { XpProvider } from "../state/xp.jsx";
import { LevelBar } from "./LevelFrame.jsx";
import { BookmarksProvider } from "../state/bookmarks.jsx";
import { PrayerAlert } from "../pages/TodayWidgets.jsx";
import { useUserState } from "../state/userState.jsx";
import { MoonIcon, ShieldIcon, SunIcon } from "./Icons.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";
import { BRAND } from "../brand.js";
import { PLAN_LABEL, userPlan } from "../plans.js";
import PlanGate from "./PlanGate.jsx";
import { usePushRefresh } from "../state/push.js";

// Navigation: Home + the 3 main tabs (SECTIONS in tabs.js). Everything personal
// sits in the profile menu, bottom-left on desktop and "You" on the phone bar.
const PROFILE_LINKS = [
  { path: "/profile/me", label: "My profile", emoji: "👤" },
  { path: "/rewards", label: "Levels & rewards", emoji: "⭐" },
  { path: "/bookmarks", label: "Bookmarks", emoji: "❤️" },
  { path: "/certificates", label: "Certificates", emoji: "📜" },
  { path: "/family", label: "My family", emoji: "🏡" },
  { path: "/classes", label: "My classes", emoji: "🧑‍🏫" },
  { path: "/settings", label: "Settings", emoji: "⚙️" },
  { path: "/help", label: "Help & contact", emoji: "💬" },
  { path: "/install", label: "Install the app", emoji: "📲" },
];

// Levels live in src/state/levels.js; the bar is LevelBar in LevelFrame.jsx.
export { levelOf } from "../state/levels.js";
const XpBar = ({ xp }) => <LevelBar xp={xp || 0} />;

export function Logo({ to = "/" }) {
  return (
    <Link to={to} className="logo" aria-label={`${BRAND} home`}>
      <span className="logo-mark" aria-hidden="true">
        <img src="/logo-mark.png" alt="" width="34" height="34" />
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

function TabLink({ item, active, compact }) {
  const Icon = item.icon;
  return (
    <Link to={item.path} className={"nav-item" + (active ? " active" : "")} aria-current={active ? "page" : undefined}>
      <Icon />
      <span>{compact && item.short ? item.short : item.label}</span>
    </Link>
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

// The Tools button: above the profile button on desktop, top of "You" on phones.
function ToolsButton({ onClick }) {
  const Icon = TOOLS_HUB.icon;
  return (
    <Link to={TOOLS_HUB.path} className="tools-btn" onClick={onClick}>
      <span className="tools-btn-icon" aria-hidden="true"><Icon width={18} height={18} /></span>
      <span className="tools-btn-text"><b>Tools</b><small>Qibla, Zakat &amp; more</small></span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

// What the "My plan" badge says. A claimed prize shows as Plus; the free week is a trial.
const planName = (user) => PLAN_LABEL[userPlan(user)] || "Free";

const initial = (name) => (name || "?").trim().charAt(0).toUpperCase();

// The list that opens upwards from the profile button.
function ProfileMenu({ onClose, withTools = false }) {
  const { user } = useAuth();
  const doLogout = useLogout();
  const [toClaim, setToClaim] = useState(0);
  useEffect(() => {
    api("/api/me/rewards").then((d) => setToClaim((d.rewards || []).filter((r) => !r.claimed_at && !r.used_at).length)).catch(() => {});
  }, []);
  // On a short laptop screen the menu (which opens upwards) could poke out above the window,
  // where it can't be scrolled to. Keep it inside the window and let it scroll on its own.
  const boxRef = useRef(null);
  const [maxH, setMaxH] = useState(null);
  useLayoutEffect(() => {
    if (withTools) return;
    const fit = () => {
      const wrap = boxRef.current?.parentElement;
      if (wrap) setMaxH(Math.max(160, Math.floor(wrap.getBoundingClientRect().top - 22)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [withTools]);
  return (
    <div className="pm card" role="menu" ref={boxRef} style={maxH ? { maxHeight: maxH } : undefined}>
      <div className="pm-head">
        <span className="avatar" aria-hidden="true">{initial(user?.name)}</span>
        <div className="sidebar-user-text">
          <strong>{user?.name}</strong>
          <span className="muted small">{user?.email}</span>
        </div>
      </div>
      <XpBar xp={user?.xp} />
      {withTools && <ToolsButton onClick={onClose} />}
      <nav className="pm-links">
        {PROFILE_LINKS.map((l) => (
          <Link key={l.path} to={l.path} className="pm-link" role="menuitem" onClick={onClose}>
            <span aria-hidden="true">{l.emoji}</span>{l.label}
          </Link>
        ))}
        <button type="button" className="pm-link pm-intro" role="menuitem" onClick={() => { onClose?.(); openIntro(); }}>
          <span aria-hidden="true">👋</span>Intro
        </button>
        <Link to="/plan" className="pm-link" role="menuitem" onClick={onClose}>
          <span aria-hidden="true">💎</span>My plan<span className="pm-badge">{planName(user)}</span>
        </Link>
        <Link to="/prizes" className="pm-link" role="menuitem" onClick={onClose}>
          <span aria-hidden="true">🏆</span>My prizes{toClaim > 0 && <span className="pm-badge pm-badge-gold">{toClaim} to claim</span>}
        </Link>
        {user?.role === "admin" && (
          <Link to="/admin" className="pm-link" role="menuitem" onClick={onClose}><ShieldIcon width={18} height={18} /> Admin</Link>
        )}
      </nav>
      <button type="button" className="btn btn-ghost btn-block btn-sm" role="menuitem" onClick={doLogout}>Log out</button>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const menuRef = useRef(null);
  usePushRefresh();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
    setSheetOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenuOpen(false);
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menuOpen]);

  // The tools open in their own simple area, with a way back to the main site.
  if (pathname === TOOLS_HUB.path || TOOLS.some((t) => pathname === t.path || pathname.startsWith(t.path + "/"))) {
    return (
      <XpProvider>
      <BookmarksProvider>
      <div className="tshell">
        <header className="tbar">
          <Link to="/home" className="tbar-back">← Back to {BRAND}</Link>
          <span className="tbar-title">Tools</span>
          <span className="sidebar-head-actions"><Bell /><ThemeToggle /></span>
        </header>
        <nav className="tnav" aria-label="Tools">
          <NavLink to="/tools" end>All tools</NavLink>
          {TOOLS.map((t) => <NavLink key={t.path} to={t.path}>{t.short || t.label}</NavLink>)}
        </nav>
        <WinnerPopup />
        <TrialPopup />
        <ReplyPopup />
        <ReportButton />
        <PrayerAlert />
        <main id="main">
          <ErrorBoundary key={pathname}>
            <div className="page" key={pathname}>
              <PlanGate><Outlet /></PlanGate>
            </div>
          </ErrorBoundary>
        </main>
      </div>
      </BookmarksProvider>
      </XpProvider>
    );
  }

  const current = sectionOf(pathname);
  const homeActive = pathname === HOME.path;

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
          <TabLink item={HOME} active={homeActive} />
          {SECTIONS.map((s) => (
            <div key={s.path} className={"nav-sec" + (current === s ? " open" : "")}>
              <TabLink item={s} active={current === s} />
              {current === s && (
                <div className="nav-sub">
                  {s.groups.flatMap((g) => g.items).map((it) => (
                    <NavLink key={it.path} to={it.path} end className="nav-subitem">{it.short || it.label}</NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="sidebar-foot pm-wrap" ref={menuRef}>
          {menuOpen && <ProfileMenu onClose={() => setMenuOpen(false)} />}
          <div className="foot-row">
            <ToolsButton />
            <Bell place="side" />
          </div>
          <button type="button" className="pm-btn card" aria-expanded={menuOpen} aria-haspopup="menu" onClick={() => setMenuOpen((o) => !o)}>
            <span className="avatar" aria-hidden="true">{initial(user?.name)}</span>
            <span className="sidebar-user-text">
              <strong>{user?.name}</strong>
              <span className="muted small">Profile, bookmarks, settings</span>
            </span>
            <span className="pm-caret" aria-hidden="true">{menuOpen ? "▾" : "▴"}</span>
          </button>
        </div>
      </aside>

      <header className="topbar">
        <Logo to="/home" />
        <div className="topbar-actions">
          <Bell />
          <ThemeToggle />
        </div>
      </header>

      <WinnerPopup />
      <TrialPopup />
      <ReplyPopup />
      <ReportButton />
      <PrayerAlert />
      <InstallBanner />
      <Welcome />
      <main className="content" id="main">
        <ErrorBoundary key={pathname}>
          <div className="page" key={pathname}>
            <PlanGate><Outlet /></PlanGate>
          </div>
        </ErrorBoundary>
      </main>

      <nav className="bottomnav" aria-label="Main">
        <TabLink item={HOME} active={homeActive} compact />
        {SECTIONS.map((s) => <TabLink key={s.path} item={s} active={current === s} compact />)}
        <button type="button" className={"nav-item" + (sheetOpen ? " active" : "")} aria-expanded={sheetOpen} onClick={() => setSheetOpen((o) => !o)}>
          <span className="avatar avatar-sm" aria-hidden="true">{initial(user?.name)}</span><span>You</span>
        </button>
      </nav>
      {sheetOpen && (
        <div className="more-sheet-wrap" onClick={() => setSheetOpen(false)}>
          <div className="more-sheet pm-sheet" role="dialog" aria-label="Your account" onClick={(e) => e.stopPropagation()}>
            <span className="more-grab" aria-hidden="true" />
            <ProfileMenu withTools onClose={() => setSheetOpen(false)} />
          </div>
        </div>
      )}
    </div>
    </BookmarksProvider>
    </XpProvider>
  );
}
