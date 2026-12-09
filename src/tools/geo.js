// Location helpers shared by the Qibla compass and the mosque finder.
import { useCallback, useEffect, useState } from "react";
import { useUserState } from "../state/userState.jsx";
import { gpsSpot, locationPatch } from "../state/location.js";

export const KAABA = { lat: 21.422487, lon: 39.826206 };
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

// Direction (degrees from true north) along the shortest path on the globe.
export function bearing(from, to = KAABA) {
  const φ1 = rad(from.lat), φ2 = rad(to.lat), Δλ = rad(to.lon - from.lon);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return (deg(Math.atan2(y, x)) + 360) % 360;
}

// Distance in km.
export function distance(a, b = KAABA) {
  const R = 6371, dφ = rad(b.lat - a.lat), dλ = rad(b.lon - a.lon);
  const h = Math.sin(dφ / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dλ / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function compassName(b) {
  return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(b / 45) % 8];
}

export const fmtKm = (km) => (km < 1 ? `${Math.round(km * 1000)} m` : km < 100 ? `${km.toFixed(1)} km` : `${Math.round(km).toLocaleString("en")} km`);

// The visitor's spot: the saved prayer location if it has coordinates, a
// looked-up city if not, or fresh GPS when they tap the button.
export function usePosition() {
  const { state, updateSettings } = useUserState();
  const saved = state.settings.prayer_location;
  const [pos, setPos] = useState(saved?.lat != null ? { lat: saved.lat, lon: saved.lon, label: saved.label || "Saved location" } : null);
  const [status, setStatus] = useState("");

  // Follow the saved location when it changes (e.g. in Settings).
  useEffect(() => {
    if (saved?.lat != null) setPos({ lat: saved.lat, lon: saved.lon, label: saved.label || "Saved location" });
  }, [saved?.lat, saved?.lon, saved?.label]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (pos || !saved?.city) return;
    let alive = true;
    setStatus("Finding your city…");
    const q = encodeURIComponent([saved.city, saved.country].filter(Boolean).join(", "));
    fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`) // older city-only saves
      .then((r) => r.json())
      .then((j) => {
        if (!alive) return;
        if (!j?.[0]) throw new Error();
        setPos({ lat: +(+j[0].lat).toFixed(4), lon: +(+j[0].lon).toFixed(4), label: saved.label || saved.city });
        setStatus("");
      })
      .catch(() => alive && setStatus("Couldn't find your city on the map. Tap “Use my location” instead."));
    return () => { alive = false; };
  }, [saved, pos]);

  // Fresh GPS also becomes the saved location for the whole app.
  const locate = useCallback(async () => {
    setStatus("Finding you…");
    try {
      const spot = await gpsSpot();
      setPos({ lat: spot.lat, lon: spot.lon, label: spot.label });
      setStatus("");
      updateSettings(locationPatch(state.settings, spot));
    } catch (e) { setStatus(e.message); }
  }, [state.settings, updateSettings]);

  return { pos, status, locate };
}
