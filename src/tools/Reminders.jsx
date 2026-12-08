// /reminders: turn on adhan notifications that arrive even when the app is closed.
import { useEffect, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { LocationSetup } from "../pages/TodayWidgets.jsx";
import { PRAYERS, fmtTime, usePrayerTimes } from "../state/prayer.jsx";
import { currentSubscription, disablePush, enablePush, isIos, isStandalone, pushSupported, readPrefs, sendTest, syncTimes, writePrefs } from "../state/push.js";
import "./tools.css";

export default function Reminders() {
  const { location, method, windows } = usePrayerTimes();
  const [prayers, setPrayers] = useState(() => readPrefs().prayers);
  const [on, setOn] = useState(null); // null = checking
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const supported = pushSupported();
  const iosNeedsInstall = isIos() && !isStandalone();
  const blocked = supported && Notification.permission === "denied";

  useEffect(() => {
    currentSubscription().then((s) => setOn(!!s && Notification.permission === "granted")).catch(() => setOn(false));
  }, []);

  const run = async (fn) => {
    setBusy(true); setMsg("");
    try { await fn(); } catch (e) { setMsg(e.message || "Something went wrong."); }
    setBusy(false);
  };

  const turnOn = () => run(async () => {
    const n = await enablePush(location, method, prayers);
    setOn(true);
    setMsg(`All set. ${n} reminders are lined up for the next 30 days.`);
  });
  const turnOff = () => run(async () => { await disablePush(); setOn(false); setMsg("Notifications are off."); });
  const toggle = (k) => {
    const next = { ...prayers, [k]: !prayers[k] };
    setPrayers(next);
    writePrefs({ ...readPrefs(), prayers: next });
    if (on) run(async () => { await syncTimes(location, method, next); setMsg("Saved."); });
  };
  const test = () => run(async () => { await sendTest(); setMsg("Test sent. It should pop up in a few seconds."); });

  return (
    <>
      <PageHero kicker="Never miss a prayer" title="Prayer alerts" arabic="الأذان"
        aside={<div className="tl-today"><b>{on ? "On" : on === false ? "Off" : "…"}</b><small>{on ? "alerts at each adhan" : "notifications"}</small></div>}>
        A notification at the start of each prayer, even when the app is closed and your phone is locked.
      </PageHero>

      <div className="rm-wrap">
        <section className="card rm-main">
          {!location ? (
            <>
              <h2 className="rm-h">First, where are you?</h2>
              <LocationSetup />
            </>
          ) : !supported || iosNeedsInstall ? (
            <div className="rm-install">
              <h2 className="rm-h">{iosNeedsInstall ? "One step on iPhone" : "Not available in this browser"}</h2>
              {iosNeedsInstall ? (
                <ol>
                  <li>Tap the <b>Share</b> button in Safari (the square with an arrow).</li>
                  <li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li>
                  <li>Open the app from your home screen and come back to this page.</li>
                </ol>
              ) : <p className="muted">Try Chrome, Edge, Firefox or Samsung Internet, or install the app to your home screen.</p>}
            </div>
          ) : (
            <>
              <div className="rm-status">
                <span className={"rm-bell" + (on ? " on" : "")} aria-hidden="true">🔔</span>
                <div>
                  <h2 className="rm-h">{on ? "Adhan alerts are on" : "Turn on adhan alerts"}</h2>
                  <p className="muted small">For 📍 {location.label || location.city}. Times refresh automatically when you open the app.</p>
                </div>
              </div>
              {blocked ? (
                <p className="rm-warn">Notifications are blocked for this site. Open your browser's site settings, allow notifications, then reload.</p>
              ) : (
                <div className="ql-btns">
                  {on ? (
                    <>
                      <button type="button" className="btn btn-primary btn-sm" onClick={test} disabled={busy}>Send a test</button>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={turnOff} disabled={busy}>Turn off</button>
                    </>
                  ) : (
                    <button type="button" className="btn btn-gold" onClick={turnOn} disabled={busy || on === null}>{busy ? "Setting up…" : "🔔 Turn on notifications"}</button>
                  )}
                </div>
              )}
              {msg && <p className="small rm-msg" role="status">{msg}</p>}
            </>
          )}
        </section>

        <section className="card rm-list" aria-label="Which prayers">
          <h2 className="rm-h">Which prayers?</h2>
          {PRAYERS.map(([k, label, ar]) => (
            <label key={k} className="rm-row">
              <span className="rm-name"><b>{label}</b> <span className="arabic" lang="ar">{ar}</span></span>
              {windows && <span className="muted small">{fmtTime(windows[k].start)}</span>}
              <input type="checkbox" className="rm-switch" checked={!!prayers[k]} onChange={() => toggle(k)} disabled={busy} />
            </label>
          ))}
          <p className="small muted">While the app is open you also get a warning 15 minutes before each prayer ends.</p>
        </section>
      </div>
    </>
  );
}
