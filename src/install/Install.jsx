// The install banner (shown on phones until installed or dismissed) and the
// /install page with step-by-step help for each phone.
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { bannerHidden, chromeIntentUrl, hideBanner, inAppBrowser, whatsappLink, useInstall } from "./install.js";
import "./install.css";

const ShareGlyph = () => (
  <svg className="in-glyph" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-label="Share">
    <path d="M12 3v12M8 7l4-4 4 4" /><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
  </svg>
);
const DotsGlyph = () => <b className="in-glyph" aria-label="menu">⋮</b>;

// Shown inside WhatsApp / Facebook / Instagram's own browser, which can't
// install apps: one tap opens the page in Chrome (Android), or steps for Safari.
export function InAppNotice({ banner = false }) {
  const app = inAppBrowser();
  const ins = useInstall();
  if (!app || ins.installed) return null;
  const android = ins.platform === "android";
  return (
    <aside className={"in-inapp card" + (banner ? " in-banner" : "")} aria-label="Open in your browser">
      <img src="/icon-192.png" alt="" width="44" height="44" />
      <div className="in-banner-text">
        <b>Open in {android ? "Chrome" : "Safari"} to install</b>
        <small>{android
          ? <>You opened DeenNest inside {app}, which can't install apps.</>
          : <>Tap <b>⋯</b> or <ShareGlyph /> in {app}, then <b>Open in Safari</b>. Then Share → Add to Home Screen.</>}</small>
      </div>
      {android && <a className="btn btn-primary btn-sm" href={chromeIntentUrl()}>Open Chrome</a>}
    </aside>
  );
}

// "Send to family on WhatsApp": a plain link, so it works everywhere.
export function ShareAppButton({ className = "btn btn-ghost btn-sm", label = "Share on WhatsApp" }) {
  return (
    <a className={className + " in-wa"} href={whatsappLink()} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z"/></svg>
      {label}
    </a>
  );
}

export function InstallBanner({ landing = false }) {
  const ins = useInstall();
  const { pathname } = useLocation();
  const [gone, setGone] = useState(bannerHidden);
  if (pathname === "/install") return null;
  if (inAppBrowser() && !ins.installed) return <InAppNotice banner />;
  // Only on phones and tablets, only when not installed yet.
  if (gone || ins.installed || ins.platform === "desktop") return null;
  if (ins.platform === "android" && !ins.canPrompt) return null; // browser not ready to install (or can't)
  const close = () => { hideBanner(); setGone(true); };
  return (
    <aside className={"in-banner card" + (landing ? " in-banner-lp" : "")} aria-label="Install the DeenNest app">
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
          <li>Open <b>DeenNest</b> in <b>Safari</b> (on iPhone with iOS 16.4 or newer, Chrome works too).</li>
          <li>Tap the <b>Share</b> button <ShareGlyph /> at the bottom of the screen (top right on iPad).</li>
          <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
          <li>Tap <b>Add</b>. The DeenNest icon appears on your home screen.</li>
          <li>Open DeenNest from that icon from now on. To get prayer notifications on iPhone, this step is needed.</li>
        </ol>
      )}
      {tab === "android" && (
        <ol className="card in-steps">
          <li>Open DeenNest in <b>Chrome</b> (Samsung Internet and Edge work too).</li>
          <li>Tap <b>Install</b> on the banner, or tap the menu <DotsGlyph /> at the top right.</li>
          <li>Tap <b>Install app</b> (on some phones it says <b>Add to Home screen</b>).</li>
          <li>Tap <b>Install</b>. DeenNest appears with your other apps.</li>
        </ol>
      )}
      {tab === "desktop" && (
        <ol className="card in-steps">
          <li>Open DeenNest in <b>Chrome</b> or <b>Edge</b>.</li>
          <li>Click the install icon at the right end of the address bar (a small screen with an arrow), or open the menu <DotsGlyph /> → <b>Install DeenNest</b>.</li>
          <li>DeenNest opens in its own window and gets a shortcut like any other program.</li>
        </ol>
      )}

    </>
  );
}

export default function InstallPage() {
  const ins = useInstall();
  return (
    <>
      <PageHero kicker="Get the app" title="Install DeenNest" arabic="التطبيق">
        DeenNest installs straight from the browser, like an app from the store: its own icon on your home screen, full screen with no address bar, and it opens even without internet.
      </PageHero>

      {ins.installed ? (
        <section className="card in-done"><b>✓ You're using the installed app.</b><p className="muted small">Nothing else to do. Open DeenNest from its icon on your home screen.</p></section>
      ) : ins.canPrompt ? (
        <section className="card in-now">
          <img src="/icon-192.png" alt="" width="64" height="64" />
          <div><b>Your phone can install DeenNest right now.</b><p className="muted small">One tap, then confirm. It takes about 2 seconds and uses very little space.</p></div>
          <button type="button" className="btn btn-gold" onClick={() => ins.prompt()}>Install the app</button>
        </section>
      ) : null}

      <InAppNotice />
      <InstallSteps platform={ins.platform} />

      <section className="card in-share">
        <div><b>Tell your family</b><p className="muted small">Send DeenNest to a WhatsApp group. They open the link, then install it the same way.</p></div>
        <ShareAppButton className="btn btn-primary" label="Share on WhatsApp" />
      </section>

      <section className="card in-why">
        <h2 className="rm-h">Why not the App Store or Play Store?</h2>
        <p className="small">Installing from the browser gives you the real app feel (icon, full screen, offline, notifications) without a store download, and every update reaches you instantly. A Play Store and App Store listing can come later, once DeenNest has its first users.</p>
      </section>
    </>
  );
}
