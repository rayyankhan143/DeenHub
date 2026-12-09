// Home: today's ayah and hadith, each with a "Share image" button.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { loadToday } from "./daily.js";
import { shareCard } from "./share.js";
import "./daily.css";

function DailyCard({ kind }) {
  const [item, setItem] = useState(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState("");
  const [tries, setTries] = useState(0);
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  const textRef = useRef(null);

  // Only offer "Read all" when the words really don't fit; never cut them silently.
  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el || open) return undefined;
    const check = () => setLong(el.scrollHeight > el.clientHeight + 4);
    check();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(check) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [item, open]);

  useEffect(() => {
    let alive = true;
    setError(false);
    loadToday(kind).then((v) => alive && setItem(v)).catch(() => alive && setError(true));
    return () => { alive = false; };
  }, [kind, tries]);

  const share = async () => {
    setBusy("Making image…");
    try {
      const r = await shareCard({ ...item, kind });
      setBusy(r === "saved" ? "Image saved ✓" : r === "shared" ? "Shared ✓" : "");
    } catch {
      setBusy("Couldn't make the image");
    }
    setTimeout(() => setBusy(""), 2500);
  };

  const title = kind === "ayah" ? "Ayah of the day" : "Hadith of the day";
  return (
    <article className={"dl-card " + kind} aria-label={title}>
      <header className="dl-head">
        <span className="dl-kicker">{kind === "ayah" ? "📖" : "📜"} {title}</span>
        {item && <span className="dl-ref">{item.ref}</span>}
      </header>
      {error ? (
        <div className="dl-body dl-error"><p className="dl-en">Couldn't load it right now.</p><button type="button" className="btn btn-ghost btn-sm" onClick={() => setTries((t) => t + 1)}>Try again</button></div>
      ) : !item ? (
        <div className="dl-body" aria-busy="true"><span className="skel" /><span className="skel" /><span className="skel short" /></div>
      ) : (
        <div className="dl-body">
          <div ref={textRef} className={"dl-text" + (open ? " open" : long ? " clipped" : "")}>
            {/* A hadith's Arabic starts with its long chain of narrators, so its meaning comes first. */}
            {kind === "hadith" && <p className="dl-en">“{item.english}”</p>}
            {item.arabic && <p className="arabic dl-ar" lang="ar" dir="rtl">{item.arabic}</p>}
            {kind !== "hadith" && <p className="dl-en">“{item.english}”</p>}
          </div>
          {(long || open) && <button type="button" className="dl-more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{open ? "Show less ↑" : "Read the full text ↓"}</button>}
          <p className="dl-src">{item.ref} · {item.source}</p>
        </div>
      )}
      {item && (
        <footer className="dl-actions">
          <button type="button" className="btn btn-gold btn-sm" onClick={share} disabled={!!busy}>{busy || "Share image"}</button>
          {item.link ? <Link to={item.link} className="btn btn-ghost btn-sm">Read in context</Link> : <Link to="/hadith" className="btn btn-ghost btn-sm">More hadith</Link>}
        </footer>
      )}
    </article>
  );
}

export default function DailyCards() {
  return (
    <section aria-label="Today's ayah and hadith" className="dl-grid">
      <DailyCard kind="ayah" />
      <DailyCard kind="hadith" />
    </section>
  );
}
