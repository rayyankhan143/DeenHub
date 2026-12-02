// Hearts on ayat and hadith, saved to the user's account on the server so they
// survive moving between pages, devices and log-ins.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const Ctx = createContext(null);
const keyOf = (kind, ref) => `${kind}|${ref}`;

export function BookmarksProvider({ children }) {
  const [items, setItems] = useState(null); // null = loading

  useEffect(() => {
    fetch("/api/bookmarks", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : { bookmarks: [] }))
      .then((d) => setItems(d.bookmarks || []))
      .catch(() => setItems([]));
  }, []);

  const toggle = useCallback(async (b) => {
    const k = keyOf(b.kind, b.ref);
    let removed = false;
    setItems((list) => {
      const l = list || [];
      removed = l.some((x) => keyOf(x.kind, x.ref) === k);
      return removed ? l.filter((x) => keyOf(x.kind, x.ref) !== k) : [{ ...b, created_at: new Date().toISOString() }, ...l];
    });
    try {
      const r = await fetch("/api/bookmarks/toggle", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(b),
      });
      if (!r.ok) throw new Error();
    } catch {
      // Undo on failure.
      setItems((list) => (removed ? [b, ...(list || [])] : (list || []).filter((x) => keyOf(x.kind, x.ref) !== k)));
    }
  }, []);

  const value = useMemo(() => {
    const set = new Set((items || []).map((x) => keyOf(x.kind, x.ref)));
    return { items: items || [], loading: items === null, has: (kind, ref) => set.has(keyOf(kind, ref)), toggle };
  }, [items, toggle]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBookmarks() {
  return useContext(Ctx) || { items: [], loading: false, has: () => false, toggle: () => {} };
}

export function HeartButton({ kind, refId, label, link }) {
  const { has, toggle } = useBookmarks();
  const on = has(kind, refId);
  return (
    <button
      type="button"
      className={"heart" + (on ? " on" : "")}
      aria-pressed={on}
      aria-label={on ? `Remove ${label} from bookmarks` : `Bookmark ${label}`}
      title={on ? "Saved to your bookmarks" : "Save to bookmarks"}
      onClick={() => toggle({ kind, ref: refId, label, link })}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
