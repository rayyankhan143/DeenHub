// +1 XP for each page of the Madinah mushaf (604 pages) read, once a day.
// A page counts after its ayat have been on screen for 30 seconds in total,
// with the app in front, so scrolling past quickly earns nothing.
import { useEffect, useRef } from "react";
import { useXp } from "../state/xp.jsx";

const NEED_MS = 30000;

export function useQuranPageXp(verses) {
  const xp = useXp();
  const xpRef = useRef(xp);
  xpRef.current = xp;
  const time = useRef(new Map()); // page -> ms seen today
  const lastClaim = useRef(0); // the server takes one page per 15 s

  useEffect(() => {
    if (!verses.length || typeof IntersectionObserver === "undefined") return;
    const visible = new Map(); // element -> page
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const page = Number(e.target.dataset.page);
        if (!page) continue;
        if (e.isIntersecting && e.intersectionRatio >= 0.4) visible.set(e.target, page);
        else visible.delete(e.target);
      }
    }, { threshold: [0, 0.4, 1] });
    document.querySelectorAll(".q-ayah[data-page]").forEach((el) => io.observe(el));

    let last = Date.now();
    const tick = setInterval(() => {
      const now = Date.now();
      const dt = Math.min(now - last, 2000);
      last = now;
      if (document.hidden) return;
      const pages = new Set(visible.values());
      for (const p of pages) {
        const t = (time.current.get(p) || 0) + dt;
        time.current.set(p, t);
        const action = `quran:${p}`;
        if (t >= NEED_MS && !xpRef.current.has(action) && now - lastClaim.current > 16000) {
          lastClaim.current = now;
          xpRef.current.claim(action);
        }
      }
    }, 1000);
    return () => { clearInterval(tick); io.disconnect(); };
  }, [verses]);
}
