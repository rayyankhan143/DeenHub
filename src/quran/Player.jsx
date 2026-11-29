import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { changeReciter, skip, stopRecitation, togglePlay, useRecitation } from "./audio.js";
import { FALLBACK_RECITERS, getReciters } from "./api.js";
import { useUserState } from "../state/userState.jsx";
import { Back10Icon, CloseIcon, Fwd10Icon, PauseIcon, PlayIcon } from "./bits.jsx";

// The floating audio bar at the bottom of the screen, shown once you press play.
export default function Player() {
  const rec = useRecitation();
  const { updateSettings } = useUserState();
  const [reciters, setReciters] = useState(FALLBACK_RECITERS);

  useEffect(() => {
    getReciters().then(setReciters);
  }, []);

  if (!rec.active) return null;

  const key = rec.keys[rec.index];
  const ayah = key ? key.split(":")[1] : "";
  const surahOfKey = key ? key.split(":")[0] : "";
  const label =
    rec.source?.kind === "juz" ? `Juz ${rec.source.id} · ${surahOfKey}:${ayah}` : `${rec.source?.title} · Ayah ${ayah} of ${rec.keys.length}`;
  const progress = rec.keys.length ? (rec.index + (rec.duration ? rec.time / rec.duration : 0)) / rec.keys.length : 0;
  const busy = rec.loading && !rec.playing;

  return createPortal(
    <div className="q-player" role="region" aria-label="Quran audio player">
      <div className="q-player-progress" style={{ transform: `scaleX(${Math.min(1, progress)})` }} />
      <div className="q-player-info">
        <span className="q-player-title">{label}</span>
        {rec.error ? (
          <span className="q-player-err">{rec.error}</span>
        ) : (
          <select
            className="q-player-reciter"
            value={rec.reciterId}
            aria-label="Reciter"
            onChange={(e) => {
              const id = Number(e.target.value);
              updateSettings({ preferred_reciter_id: id });
              changeReciter(id);
            }}
          >
            {reciters.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        )}
      </div>
      <div className="q-player-btns">
        <button type="button" className="q-pbtn" onClick={() => skip(-10)} aria-label="Back 10 seconds"><Back10Icon width={22} height={22} /></button>
        <button type="button" className={"q-pbtn q-pmain" + (busy ? " busy" : "")} onClick={togglePlay} aria-label={rec.playing ? "Pause" : "Play"}>
          {rec.playing ? <PauseIcon width={22} height={22} /> : <PlayIcon width={22} height={22} />}
        </button>
        <button type="button" className="q-pbtn" onClick={() => skip(10)} aria-label="Forward 10 seconds"><Fwd10Icon width={22} height={22} /></button>
        <button type="button" className="q-pbtn q-pclose" onClick={stopRecitation} aria-label="Close player"><CloseIcon /></button>
      </div>
    </div>,
    document.body
  );
}
