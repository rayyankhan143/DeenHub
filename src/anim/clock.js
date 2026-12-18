// One shared animation clock for the story scenes. Every moving part (a
// walker, a camel, a thrown stone) asks for "seconds since my scene opened"
// and re-draws only itself, so a whole scene never re-renders each frame.
// The clock stops while the tab is hidden (requestAnimationFrame does that).
import { createContext, useContext, useEffect, useRef, useState } from "react";

const subs = new Set();
let raf = 0;
function loop(now) {
  for (const f of subs) f(now);
  raf = subs.size ? requestAnimationFrame(loop) : 0;
}
function subscribe(f) {
  subs.add(f);
  if (!raf && typeof requestAnimationFrame !== "undefined") raf = requestAnimationFrame(loop);
  return () => subs.delete(f);
}

// When a scene is drawn twice (the parallax back layer only shows the sky),
// the hidden copy passes still = true so it doesn't tick for nothing.
export const StillCtx = createContext(false);

// Seconds since this component first appeared, updated every frame.
// fps lets far-away or tiny things update less often.
export function useTime(fps = 60) {
  const still = useContext(StillCtx);
  const start = useRef(null);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (still) return undefined;
    let last = 0;
    return subscribe((now) => {
      if (start.current == null) start.current = now;
      if (now - last < 1000 / fps - 2) return;
      last = now;
      setT((now - start.current) / 1000);
    });
  }, [still, fps]);
  return t;
}
