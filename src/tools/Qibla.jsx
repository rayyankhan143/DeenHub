// /qibla: the direction of the Kaaba from where you are, with a live compass
// on phones (it turns as you turn) and the angle for any device.
import { useEffect, useRef, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { bearing, compassName, distance, fmtKm, usePosition } from "./geo.js";
import "./tools.css";

function useHeading() {
  const [heading, setHeading] = useState(null);
  const [needsTap, setNeedsTap] = useState(false);
  const [err, setErr] = useState("");
  const gotAbs = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("DeviceOrientationEvent" in window)) return;
    if (typeof DeviceOrientationEvent.requestPermission === "function") setNeedsTap(true); // iPhone asks first
    const onAbs = (e) => {
      if (e.alpha == null) return;
      gotAbs.current = true;
      setHeading((360 - e.alpha) % 360);
    };
    const onRel = (e) => {
      if (e.webkitCompassHeading != null) setHeading(e.webkitCompassHeading);
      else if (e.absolute && e.alpha != null && !gotAbs.current) setHeading((360 - e.alpha) % 360);
    };
    window.addEventListener("deviceorientationabsolute", onAbs);
    window.addEventListener("deviceorientation", onRel);
    return () => {
      window.removeEventListener("deviceorientationabsolute", onAbs);
      window.removeEventListener("deviceorientation", onRel);
    };
  }, []);

  const ask = async () => {
    try {
      const r = await DeviceOrientationEvent.requestPermission();
      if (r === "granted") setNeedsTap(false); else setErr("Compass access was refused.");
    } catch { setErr("Compass access was refused."); }
  };
  return { heading, needsTap, ask, err };
}

export default function Qibla() {
  const { pos, status, locate } = usePosition();
  const { heading, needsTap, ask, err } = useHeading();
  const q = pos ? bearing(pos) : null;
  const live = heading != null;
  // With a live compass the dial turns so north on the dial matches real north.
  const dialRot = live ? -heading : 0;
  const off = live && q != null ? ((q - heading + 540) % 360) - 180 : null;
  const aligned = off != null && Math.abs(off) < 4;

  useEffect(() => {
    if (aligned && navigator.vibrate) navigator.vibrate(40);
  }, [aligned]);

  return (
    <>
      <PageHero kicker="Find the direction" title="Qibla" arabic="القبلة">
        The direction of the Kaaba in Makkah from where you are. On a phone, hold it flat and turn until the arrow lines up.
      </PageHero>

      <div className="ql-wrap">
        <section className={"ql-stage" + (aligned ? " aligned" : "")} aria-label="Qibla compass">
          <div className="ql-dial" style={{ transform: `rotate(${dialRot}deg)` }}>
            {Array.from({ length: 72 }, (_, i) => <span key={i} className={"ql-tick" + (i % 18 === 0 ? " big" : i % 2 === 0 ? " mid" : "")} style={{ transform: `rotate(${i * 5}deg)` }} />)}
            {["N", "E", "S", "W"].map((n, i) => <span key={n} className={"ql-card " + n} style={{ transform: `rotate(${i * 90}deg) translateY(-118px) rotate(${-i * 90}deg)` }}>{n}</span>)}
            {q != null && (
              <div className="ql-needle" style={{ transform: `rotate(${q}deg)` }}>
                <span className="ql-kaaba" aria-hidden="true">🕋</span>
              </div>
            )}
          </div>
          <span className="ql-phone" aria-hidden="true" />
          <div className="ql-center">
            {q != null ? (
              <>
                <b>{Math.round(q)}°</b>
                <small>{compassName(q)} from north</small>
              </>
            ) : <small>Location needed</small>}
          </div>
        </section>

        <aside className="ql-info">
          {pos ? (
            <div className="card ql-facts">
              <div><small className="muted">Qibla</small><b>{q.toFixed(1)}° {compassName(q)}</b></div>
              <div><small className="muted">Distance to Makkah</small><b>{fmtKm(distance(pos))}</b></div>
              <div><small className="muted">From</small><b>{pos.label}</b></div>
              {live && <div className={"ql-live" + (aligned ? " ok" : "")}>{aligned ? "✓ You are facing the Qibla" : `Turn ${off > 0 ? "right" : "left"} ${Math.abs(Math.round(off))}°`}</div>}
            </div>
          ) : null}
          <div className="card ql-help">
            {!pos && <p>Share your location to see the Qibla. It stays on this device.</p>}
            <div className="ql-btns">
              <button type="button" className="btn btn-primary btn-sm" onClick={locate}>📍 {pos ? "Update my location" : "Use my location"}</button>
              {needsTap && <button type="button" className="btn btn-gold btn-sm" onClick={ask}>🧭 Turn on live compass</button>}
            </div>
            {(status || err) && <p className="small muted">{status || err}</p>}
            {!live && pos && <p className="small muted">No live compass yet on this device. Face {Math.round(q)}° clockwise from north (use a compass app or the sun to find north).</p>}
            <p className="small muted">Tip: keep the phone away from magnets and metal, and move it in a figure 8 once if the compass seems off.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
