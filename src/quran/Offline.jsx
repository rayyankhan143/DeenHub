// "Save the Quran for offline": downloads the text of all 114 surahs (with the
// reader's chosen translation) once. The service worker keeps every reply,
// so the Reader opens them later with no internet.
import { useState } from "react";
import { getChapters, getTranslations, loadVerses } from "./api.js";
import { useUserState } from "../state/userState.jsx";

const KEY = "deenhub_quran_offline";

function savedFor() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
}

export default function OfflineQuran() {
  const { state } = useUserState();
  const tid = state.settings.default_translation_id === 131 ? 20 : state.settings.default_translation_id;
  const [saved, setSaved] = useState(savedFor);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(0);
  const [err, setErr] = useState("");
  const swReady = typeof navigator !== "undefined" && !!navigator.serviceWorker?.controller;
  const ready = saved && saved.tid === tid;

  if (!swReady && !ready) return null; // only possible once the app's offline helper is running

  const start = async () => {
    setBusy(true); setErr(""); setDone(0);
    try {
      await Promise.all([getChapters(), getTranslations().catch(() => null)]);
      let next = 1, count = 0, failed = 0;
      const worker = async () => {
        while (next <= 114) {
          const id = next++;
          try { await loadVerses({ kind: "chapter", id, translationId: tid }); } catch { failed++; }
          setDone(++count);
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
      if (failed) throw new Error(`${failed} surahs didn't download`);
      const info = { tid, at: Date.now() };
      localStorage.setItem(KEY, JSON.stringify(info));
      setSaved(info);
    } catch (e) {
      setErr(`${e.message || "Download stopped"}. Check your internet and tap again, it carries on where it stopped.`);
    }
    setBusy(false);
  };

  return (
    <div className={"card q-offline" + (ready ? " ready" : "")}>
      <span className="q-offline-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {ready ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" /><path d="M5 19.5h14" /></>}
        </svg>
      </span>
      <div className="q-offline-text">
        <b>{ready ? "The whole Quran is saved on this phone" : busy ? `Saving… ${done} of 114 surahs` : "Read the Quran with no internet"}</b>
        <small className="muted">
          {ready ? "All 114 surahs open offline, with your translation. Audio still needs internet."
            : busy ? <span className="q-offline-bar"><span style={{ width: `${(done / 114) * 100}%` }} /></span>
            : "Save all 114 surahs (text and translation, a few MB) for flights, travel or weak signal."}
        </small>
        {err && <small className="q-offline-err">{err}</small>}
      </div>
      {!ready && !busy && <button type="button" className="btn btn-primary btn-sm" onClick={start}>Save offline</button>}
    </div>
  );
}
