// The install banner (shown on phones until installed or dismissed) and the
// /install page with step-by-step help for each phone.
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { bannerHidden, hideBanner, useInstall } from "./install.js";
import "./install.css";

const ShareGlyph = () => (
  <svg className="in-glyph" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-label="Share">
    <path d="M12 3v12M8 7l4-4 4 4" /><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
  </svg>
);
const DotsGlyph = () => <b className="in-glyph" aria-label="menu">⋮</b>;

export function InstallBanner({ landing = false }) {
  const ins = useInstall();
  const { pathname } = useLocation();
  const [gone, setGone] = useState(bannerHidden);
  if (pathname === "/install") return null;
  // Only on phones and tablets, only when not installed yet.
  if (gone || ins.installed || ins.platform === "desktop") return null;
  if (ins.platform === "android" && !ins.canPrompt) return null; // browser not ready to install (or can't)
  const close = () => { hideBanner(); setGone(true); };
  return (
    <aside className={"in-banner card" + (landing ? " in-banner-lp" : "")} aria-label="Install the DeenHub app">
      <img src="/icon-192.png" alt="" width="44" height="44" />
      <div className="in-banner-text">
        <b>Get the app</b>
        <small>{ins.canPrompt ? "Full screen, its own icon, works offline." : <>Tap <ShareGlyph /> then <b>Add to Home Screen</b>.</>}</small>
      </div>
      {ins.canPrompt
        ? <button type="button" className="btn btn-primary btn-sm" onClick={() => ins.prompt()}>Install</button>
        : landing
          ? <a href="#install" className="btn btn-primary btn-sm" onClick={close}>How</a>
          : <Link to="/install" className="btn btn-primary btn-sm">How</Link>}
      <button type="button" className="in-x" aria-label="Not now" onClick={close}>×</button>
    </aside>
  );
}

// Step-by-step help for each kind of device (also used on the landing page).
export function InstallSteps({ platform }) {
  const [tab, setTab] = useState(platform.startsWith("ios") ? "ios" : platform === "android" ? "android" : "desktop");
  return (
    <>
      <div className="in-tabs" role="tablist">
        {[["ios", "iPhone / iPad"], ["android", "Android"], ["desktop", "Computer"]].map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={"in-tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === "ios" && (
        <ol className="card in-steps">
          <li>Open <b>deenhub</b> in <b>Safari</b> (on iPhone with iOS 16.4 or newer, Chrome works too).</li>
          <li>Tap the <b>Share</b> button <ShareGlyph /> at the bottom of the screen (top right on iPad).</li>
          <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
          <li>Tap <b>Add</b>. The DeenHub icon appears on your home screen.</li>
          <li>Open DeenHub from that icon from now on. To get prayer notifications on iPhone, this step is needed.</li>
        </ol>
      )}
      {tab === "android" && (
        <ol className="card in-steps">
          <li>Open DeenHub in <b>Chrome</b> (Samsung Internet and Edge work too).</li>
          <li>Tap <b>Install</b> on the banner, or tap the menu <DotsGlyph /> at the top right.</li>
          <li>Tap <b>Install app</b> (on some phones it says <b>Add to Home screen</b>).</li>
          <li>Tap <b>Install</b>. DeenHub appears with your other apps.</li>
        </ol>
      )}
      {tab === "desktop" && (
        <ol className="card in-steps">
          <li>Open DeenHub in <b>Chrome</b> or <b>Edge</b>.</li>
          <li>Click the install icon at the right end of the address bar (a small screen with an arrow), or open the menu <DotsGlyph /> → <b>Install DeenHub</b>.</li>
          <li>DeenHub opens in its own window and gets a shortcut like any other program.</li>
        </ol>
      )}

    </>
  );
}

export default function InstallPage() {
  const ins = useInstall();
  return (
    <>
      <PageHero kicker="Get the app" title="Install DeenHub" arabic="التطبيق">
        DeenHub installs straight from the browser, like an app from the store: its own icon on your home screen, full screen with no address bar, and it opens even without internet.
      </PageHero>

      {ins.installed ? (
        <section className="card in-done"><b>✓ You're using the installed app.</b><p className="muted small">Nothing else to do. Open DeenHub from its icon on your home screen.</p></section>
      ) : ins.canPrompt ? (
        <section className="card in-now">
          <img src="/icon-192.png" alt="" width="64" height="64" />
          <div><b>Your phone can install DeenHub right now.</b><p className="muted small">One tap, then confirm. It takes about 2 seconds and uses very little space.</p></div>
          <button type="button" className="btn btn-gold" onClick={() => ins.prompt()}>Install the app</button>
        </section>
      ) : null}

      <InstallSteps platform={ins.platform} />

      <section className="card in-why">
        <h2 className="rm-h">Why not the App Store or Play Store?</h2>
        <p className="small">Installing from the browser gives you the real app feel (icon, full screen, offline, notifications) without a store download, and every update reaches you instantly. A Play Store and App Store listing can come later, once DeenHub has its first users.</p>
      </section>
    </>
  );
}
