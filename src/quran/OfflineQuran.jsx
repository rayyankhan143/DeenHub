// "Save the Quran for offline": reads every surah and juz once (Arabic +
// the chosen translation) so the service worker keeps a copy (public/sw.js,
// cache "deenhub-quran-v1"). After that the Quran tab reads without internet.
// Recitation audio is not saved (it would be hundreds of MB).
import { useState } from "react";
import { useUserState } from "../state/userState.jsx";
import { getChapters, getJuzs, loadVerses } from "./api.js";

const KEY = "deenhub_quran_offline";
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } };

export default function OfflineQuran() {
  const { state } = useUserState();
  const s = state.settings;
  const translationId = s.default_translation_id === 131 ? 20 : s.default_translation_id;
  const [info, setInfo] = useState(saved);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(0);
  const [err, setErr] = useState("");
  const total = 114 + 30;
  const have = info && info.translationId === translationId;

  if (!("serviceWorker" in navigator)) return null;

  const run = async () => {
    setBusy(true); setErr(""); setDone(0);
    try {
      await Promise.all([getChapters(), getJuzs()]);
      const jobs = [
        ...Array.from({ length: 114 }, (_, i) => ["chapter", i + 1]),
        ...Array.from({ length: 30 }, (_, i) => ["juz", i + 1]),
      ];
      let next = 0;
      const worker = async () => {
        while (next < jobs.length) {
          const [kind, id] = jobs[next++];
          await loadVerses({ kind, id, translationId });
          setDone((n) => n + 1);
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
      const v = { translationId, at: new Date().toISOString() };
      try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* ignore */ }
      setInfo(v);
    } catch {
      setErr("The download stopped (the connection dropped). Tap again to carry on: what's saved stays saved.");
    }
    setBusy(false);
  };

  return (
    <div className={"card q-offline" + (have ? " ok" : "")}>
      <div className="q-offline-text">
        <b>{have ? "✓ The whole Quran is saved on this device" : "Read the Quran without internet"}</b>
        <small className="muted">
          {busy ? `Saving… ${done} of ${total}` : have ? `Arabic and your translation open offline. Saved ${new Date(info.at).toLocaleDateString()}.` : "Save all 114 surahs (Arabic + your translation, about 10 MB) once. Recitation still needs internet."}
        </small>
        {busy && <span className="q-offline-bar"><i style={{ width: `${Math.round((done / total) * 100)}%` }} /></span>}
        {err && <small className="q-offline-err">{err}</small>}
      </div>
      {!busy && <button type="button" className={"btn btn-sm " + (have ? "btn-ghost" : "btn-primary")} onClick={run}>{have ? "Update" : "Save for offline"}</button>}
    </div>
  );
}
