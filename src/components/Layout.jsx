import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { HOME, PILLARS } from "../tabs.js";
import { useUserState } from "../state/userState.jsx";
import { MoonIcon, SunIcon, UserIcon } from "./Icons.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";

const NAV = [HOME, ...PILLARS];

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="DeenHub home">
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
      <span>{compact && item.label === "QuranBuddy" ? "Buddy" : item.label}</span>
    </NavLink>
  );
}

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="shell">
      <aside className="sidebar" aria-label="Main">
        <div className="sidebar-head">
          <Logo />
          <ThemeToggle />
        </div>
        <nav className="sidebar-nav">
          {NAV.map((item) => (
            <NavItem key={item.path} item={item} />
          ))}
        </nav>
        <div className="sidebar-foot">
          <Link to="/join" className="btn btn-primary btn-block">Join DeenHub</Link>
          <p className="sidebar-note">Free and ad-free. Your progress stays on this device.</p>
        </div>
      </aside>

      <header className="topbar">
        <Logo />
        <div className="topbar-actions">
          <Link to="/join" className="icon-btn" aria-label="Join or log in"><UserIcon /></Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="content" id="main">
        <ErrorBoundary key={pathname}>
          <div className="page" key={pathname}>
            <Outlet />
          </div>
        </ErrorBoundary>
      </main>

      <nav className="bottomnav" aria-label="Main">
        {NAV.map((item) => (
          <NavItem key={item.path} item={item} compact />
        ))}
      </nav>
    </div>
  );
}
