// useSyncedTracker: a small piece of personal data (Qada, missed fasts) that is
// saved to the account on the server, with a copy on this device so the page
// opens instantly and still works offline.
//
// - The account copy wins when the page loads.
// - Numbers kept on this device from before (when these trackers were
//   device-only) are moved up to the account the first time.
// - Changes made offline are kept as "not sent yet" and sent next time.
// - The device copy remembers whose it is, so a second person logging in on
//   the same phone never sees (or uploads) someone else's numbers.
import { useEffect, useRef, useState } from "react";
import { useAuth } from "./auth.jsx";
import { api } from "../compete/api.js";

function readLocal(key) {
  try { return JSON.parse(localStorage.getItem(key)) || null; } catch { return null; }
}
function writeLocal(key, data, uid, dirty) {
  try { localStorage.setItem(key, JSON.stringify({ ...data, _uid: uid, _dirty: dirty || undefined })); } catch { /* ignore */ }
}
const strip = (o) => { if (!o) return o; const { _uid, _dirty, ...rest } = o; return rest; }; // eslint-disable-line no-unused-vars

// `defaults` is the empty tracker; `hasData(d)` says if a device copy is worth moving up.
export function useSyncedTracker(kind, localKey, defaults, hasData) {
  const { user } = useAuth();
  const uid = user?.id ?? null;
  const [d, setD] = useState(() => {
    const local = readLocal(localKey);
    // Only show the device copy if it's this person's (or from before accounts).
    if (local && (local._uid == null || local._uid === uid)) return { ...defaults, ...strip(local) };
    return { ...defaults };
  });
  const [sync, setSync] = useState("loading"); // loading | saved | saving | offline
  const ready = useRef(false); // true once we know what the server has
  const known = useRef(JSON.stringify(d)); // what we already have saved (don't send it back)
  const timer = useRef(null);

  // Load from the account, or move device numbers up the first time.
  useEffect(() => {
    if (uid == null) return;
    let gone = false;
    const local = readLocal(localKey);
    const mine = local && (local._uid == null || local._uid === uid) ? local : null;
    api(`/api/trackers?kind=${kind}`)
      .then(async (r) => {
        if (gone) return;
        if (mine && mine._dirty) {
          // Changes made offline on this device: send them.
          await api("/api/trackers", { kind, data: strip(mine) });
          writeLocal(localKey, strip(mine), uid, false);
        } else if (r.data) {
          const next = { ...defaults, ...r.data };
          known.current = JSON.stringify(next);
          setD(next);
          writeLocal(localKey, r.data, uid, false);
        } else if (mine && hasData(strip(mine))) {
          // First time: move the numbers kept on this phone up to the account.
          await api("/api/trackers", { kind, data: strip(mine) });
          writeLocal(localKey, strip(mine), uid, false);
        } else if (local && local._uid !== uid) {
          known.current = JSON.stringify({ ...defaults });
          setD({ ...defaults });
        }
        if (!gone) { ready.current = true; setSync("saved"); }
      })
      .catch(() => { if (!gone) { ready.current = true; setSync("offline"); } });
    return () => { gone = true; };
  }, [uid, kind, localKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Save every change: on the device at once, to the account shortly after.
  useEffect(() => {
    const text = JSON.stringify(d);
    if (text === known.current || uid == null) return;
    known.current = text;
    writeLocal(localKey, d, uid, true);
    if (!ready.current) return; // the load above will send it
    setSync("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      api("/api/trackers", { kind, data: d })
        .then(() => { writeLocal(localKey, d, uid, false); setSync("saved"); })
        .catch(() => setSync("offline"));
    }, 700);
  }, [d]); // eslint-disable-line react-hooks/exhaustive-deps

  // If the page closes before sending, the device copy stays marked "not sent
  // yet" and goes up next time.
  useEffect(() => () => clearTimeout(timer.current), []);

  return [d, setD, sync];
}

// A small line under a tracker saying where the numbers are kept.
export function syncLabel(sync) {
  if (sync === "saving") return "Saving to your account…";
  if (sync === "offline") return "Saved on this phone. It will sync to your account when you're back online.";
  if (sync === "loading") return "Loading from your account…";
  return "✓ Saved to your account, so it's safe even if you change or lose your phone.";
}
