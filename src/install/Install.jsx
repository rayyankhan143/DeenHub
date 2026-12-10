// The "Get the app" pieces: a small banner, a step-by-step sheet, and the /install page.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { BRAND } from "../brand.js";
import { snooze, snoozed, useInstall } from "./install.js";
import "./install.css";

const ShareGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4" /><path d="M6 11H5v10h14V11h-1" /></svg>
);
const PlusGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M12 8v8M8 12h8" /></svg>
);
const DotsGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="12" cy="19" r="1.8" /></svg>
);
const MenuGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);

function Steps({ platform }) {
  if (platform === "ios") {
    return (
      <ol className="ins-steps">
        <li><span className="ins-n">1</span><span>Tap the <b>Share</b> button <span className="ins-chip"><ShareGlyph /></span> at the bottom of Safari.</span></li>
        <li><span className="ins-n">2</span><span>Scroll down and tap <b>Add to Home Screen</b> <span className="ins-chip"><PlusGlyph /></span></span></li>
        <li><span className="ins-n">3</span><span>Tap <b>Add</b>. {BRAND} now sits on your Home Screen like any other app.</span></li>
      </ol>
    );
  }
  if (platform === "ios-other") {
    return (
      <ol className="ins-steps">
        <li><span className="ins-n">1</span><span>Open this page in <b>Safari</b> (iPhone only lets Safari add apps reliably).</span></li>
        <li><span className="ins-n">2</span><span>Tap <b>Share</b> <span className="ins-chip"><ShareGlyph /></span>, then <b>Add to Home Screen</b>.</span></li>
        <li><span className="ins-n">3</span><span>Tap <b>Add</b>.</span></li>
      </ol>
    );
  }
  if (platform === "samsung") {
    return (
      <ol className="ins-steps">
        <li><span className="ins-n">1</span><span>Tap the <b>menu</b> <span className="ins-chip"><MenuGlyph /></span> at the bottom.</span></li>
        <li><span className="ins-n">2</span><span>Tap <b>Add page to</b>, then <b>Apps screen</b> or <b>Home screen</b>.</span></li>
      </ol>
    );
  }
  if (platform === "android") {
    return (
      <ol className="ins-steps">
        <li><span className="ins-n">1</span><span>Tap the <b>menu</b> <span className="ins-chip"><DotsGlyph /></span> at the top right of Chrome.</span></li>
        <li><span className="ins-n">2</span><span>Tap <b>Install app</b> (or <b>Add to Home screen</b>).</span></li>
        <li><span className="ins-n">3</span><span>Tap <b>Install</b>. {BRAND} opens full screen, without the browser bar.</span></li>
      </ol>
    );
  }
  return (
    <ol className="ins-steps">
      <li><span className="ins-n">1</span><span>On your phone, open this website and come back to this page.</span></li>
      <li><span className="ins-n">2</span><span>On a computer with Chrome or Edge, click the <b>install</b> icon <span className="ins-chip"><PlusGlyph /></span> at the right of the address bar.</span></li>
    </ol>
  );
}

const PERKS = [
  ["Opens like an app", "Full screen, its own icon, no browser bar."],
  ["Works offline", "Your app and any surah you've opened still load with no signal."],
  ["Prayer reminders", "Get a notification at each prayer, even with the app closed."],
];

// The main install card: a one-tap button where the phone allows it, otherwise the steps.
export function InstallCard({ compact = false }) {
  const ins = useInstall();
  const [done, setDone] = useState(false);
  if (ins.installed || done) {
    return (
      <div className="card ins-card ins-done">
        <img src="/icon-192.png" alt="" width="56" height="56" className="ins-icon" />
        <div><b>{BRAND} is installed</b><p className="muted small">Open it from your Home Screen any time.</p></div>
      </div>
    );
  }
  return (
    <div className={"card ins-card" + (compact ? " compact" : "")}>
      <div className="ins-top">
        <img src="/icon-192.png" alt="" width="64" height="64" className="ins-icon" />
        <div>
          <b className="ins-title">Get the {BRAND} app</b>
          <p className="muted small">Free · No app store needed · Under 2 MB</p>
        </div>
      </div>
      {ins.canPrompt ? (
        <button type="button" className="btn btn-primary btn-block ins-go" onClick={async () => setDone(await ins.prompt())}>
          Install {BRAND}
        </button>
      ) : (
        <Steps platform={ins.platform} />
      )}
      {!compact && (
        <ul className="ins-perks">
          {PERKS.map(([t, d]) => <li key={t}><b>{t}</b><span className="muted small">{d}</span></li>)}
        </ul>
      )}
    </div>
  );
}

// Slides up from the bottom when someone taps "Install app" in the menu.
export function InstallSheet({ onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);
  return createPortal(
    <div className="ins-backdrop" onClick={onClose} role="presentation">
      <div className="ins-sheet" role="dialog" aria-modal="true" aria-label={`Install ${BRAND}`} onClick={(e) => e.stopPropagation()}>
        <span className="ins-grab" aria-hidden="true" />
        <InstallCard />
        <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>Not now</button>
      </div>
    </div>,
    document.body
  );
}

// A slim bar at the bottom of the app on phones that haven't installed it yet.
// Shows from the second visit, and can be hidden for two weeks.
export function InstallBanner() {
  const ins = useInstall();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(() => snoozed());
  const [visits] = useState(() => {
    try { const n = Number(localStorage.getItem("deenhub_visits") || 0) + 1; localStorage.setItem("deenhub_visits", String(n)); return n; } catch { return 1; }
  });
  const phone = ins.platform !== "desktop";
  if (ins.installed || hidden || (!phone && !ins.canPrompt) || visits < 2) return open ? <InstallSheet onClose={() => setOpen(false)} /> : null;
  return (
    <>
      <div className="ins-banner" role="region" aria-label="Install the app">
        <img src="/icon-192.png" alt="" width="40" height="40" />
        <div className="ins-banner-text"><b>Get the {BRAND} app</b><small>Faster, full screen, works offline</small></div>
        <button type="button" className="btn btn-primary btn-sm" onClick={async () => { if (ins.canPrompt) { await ins.prompt(); } else setOpen(true); }}>Install</button>
        <button type="button" className="ins-x" aria-label="Hide for now" onClick={() => { snooze(); setHidden(true); }}>×</button>
      </div>
      {open && <InstallSheet onClose={() => setOpen(false)} />}
    </>
  );
}

// /install: a page anyone can open (good for sharing the link with family).
export default function InstallPage() {
  return (
    <main className="ins-page">
      <Link to="/" className="ins-back">← {BRAND}</Link>
      <h1>Put {BRAND} on your phone</h1>
      <p className="muted">It installs straight from the website in a few seconds, then opens from your Home Screen like any other app.</p>
      <InstallCard />
      <p className="small muted ins-foot">Already have an account? <Link to="/login">Log in</Link> · New here? <Link to="/signup">Create a free account</Link></p>
    </main>
  );
}
