// /mosques: mosques near you from OpenStreetMap (free, no key), sorted by
// distance, with a small radar and one-tap directions.
import { useEffect, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { bearing, compassName, distance, fmtKm, usePosition } from "./geo.js";
import "./tools.css";

const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
const RADII = [2, 5, 10, 20];

async function findMosques(pos, km) {
  const q = `[out:json][timeout:25];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${km * 1000},${pos.lat},${pos.lon});out center 80;`;
  let last;
  for (const url of OVERPASS) {
    try {
      const r = await fetch(`${url}?data=${encodeURIComponent(q)}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      return (j.elements || [])
        .map((e) => {
          const lat = e.lat ?? e.center?.lat, lon = e.lon ?? e.center?.lon;
          if (lat == null) return null;
          const t = e.tags || {};
          const at = { lat, lon };
          return {
            id: `${e.type}/${e.id}`,
            name: t["name:en"] || t.name || t["name:ar"] || "Mosque",
            alt: t["name:en"] && t.name && t.name !== t["name:en"] ? t.name : "",
            street: [t["addr:housenumber"], t["addr:street"], t["addr:city"]].filter(Boolean).join(" "),
            lat, lon,
            km: distance(pos, at),
            dir: bearing(pos, at),
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.km - b.km);
    } catch (e) { last = e; }
  }
  throw last;
}

function Radar({ list, km }) {
  return (
    <div className="ms-radar" aria-hidden="true">
      <span className="ms-ring r1" /><span className="ms-ring r2" /><span className="ms-ring r3" />
      <span className="ms-sweep" />
      <span className="ms-me" />
      <span className="ms-n">N</span>
      {list.slice(0, 40).map((m, i) => {
        const r = Math.min(1, m.km / km) * 46;
        const a = (m.dir - 90) * (Math.PI / 180);
        return <span key={m.id} className={"ms-dot" + (i === 0 ? " near" : "")} style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%` }} />;
      })}
      <span className="ms-scale">{km} km</span>
    </div>
  );
}

export default function Mosques() {
  const { pos, status, locate } = usePosition();
  const [km, setKm] = useState(5);
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);

  useEffect(() => {
    if (!pos) return;
    let alive = true;
    setList(null); setError("");
    findMosques(pos, km)
      .then((l) => alive && setList(l))
      .catch(() => alive && setError("The map service is busy. Please try again in a moment."));
    return () => { alive = false; };
  }, [pos, km, tries]);

  return (
    <>
      <PageHero kicker="Near you" title="Mosque finder" arabic="المساجد"
        aside={pos && list ? <div className="tl-today"><b>{list.length}</b><small>within {km} km</small></div> : null}>
        Mosques and prayer places around you, from OpenStreetMap. Tap one for directions.
      </PageHero>

      {!pos ? (
        <div className="card ms-empty">
          <span className="ms-empty-icon" aria-hidden="true">🕌</span>
          <h2>Where are you?</h2>
          <p className="muted">Share your location to see the mosques nearby. It stays on this device.</p>
          <button type="button" className="btn btn-primary" onClick={locate}>📍 Use my location</button>
          {status && <p className="small muted">{status}</p>}
        </div>
      ) : (
        <div className="ms-wrap">
          <aside className="ms-side">
            <Radar list={list || []} km={km} />
            <div className="ms-controls">
              <span className="small muted">Search within</span>
              <div className="ms-chips" role="radiogroup" aria-label="Distance">
                {RADII.map((r) => <button key={r} type="button" role="radio" aria-checked={km === r} className={"ms-chip" + (km === r ? " on" : "")} onClick={() => setKm(r)}>{r} km</button>)}
              </div>
              <p className="small muted">📍 {pos.label} · <button type="button" className="linklike" onClick={locate}>update</button></p>
              {status && <p className="small muted">{status}</p>}
            </div>
          </aside>

          <section className="ms-list" aria-label="Mosques" aria-busy={!list && !error}>
            {error ? (
              <div className="card"><p>{error}</p><button className="btn btn-ghost btn-sm" onClick={() => setTries((t) => t + 1)}>Try again</button></div>
            ) : !list ? (
              Array.from({ length: 4 }, (_, i) => <div key={i} className="card ms-item ms-skel" />)
            ) : list.length === 0 ? (
              <div className="card"><p>No mosques are on the map within {km} km.</p>{km < 20 && <button className="btn btn-ghost btn-sm" onClick={() => setKm(RADII[RADII.indexOf(km) + 1])}>Search wider</button>}</div>
            ) : (
              list.map((m, i) => (
                <article key={m.id} className="card ms-item" style={{ "--d": `${Math.min(i, 10) * 40}ms` }}>
                  <span className="ms-icon" aria-hidden="true">🕌</span>
                  <div className="ms-text">
                    <b>{m.name}</b>
                    {m.alt && <span className="arabic small" lang="ar">{m.alt}</span>}
                    <small className="muted">{fmtKm(m.km)} · {compassName(m.dir)}{m.street ? ` · ${m.street}` : ""}</small>
                  </div>
                  <div className="ms-go">
                    <a className="btn btn-primary btn-sm" href={`https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lon}`} target="_blank" rel="noreferrer">Directions</a>
                    <a className="small" href={`https://www.openstreetmap.org/${m.id}`} target="_blank" rel="noreferrer">Map</a>
                  </div>
                </article>
              ))
            )}
            <p className="small muted ms-credit">Map data © OpenStreetMap contributors. Missing a mosque? Anyone can add it at openstreetmap.org.</p>
          </section>
        </div>
      )}
    </>
  );
}
