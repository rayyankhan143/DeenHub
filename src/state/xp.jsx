// Today's points. Asks the server which actions already earned XP today and
// lets components claim new ones. A claimed action stays claimed for the day.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { todayStamp } from "./userState.jsx";
import { useAuth } from "./auth.jsx";
import { LevelUpPopup } from "../components/LevelFrame.jsx";

const XpContext = createContext(null);

export function XpProvider({ children }) {
  const [day, setDay] = useState(todayStamp());
  const [actions, setActions] = useState(() => new Set());
  const [toast, setToast] = useState(null);
  const { refresh, user } = useAuth();

  // Midnight: a fresh day, so everything can be earned again.
  useEffect(() => {
    const t = setInterval(() => {
      const d = todayStamp();
      setDay((old) => (old === d ? old : d));
    }, 15000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let alive = true;
    setActions(new Set());
    fetch(`/api/xp/today?day=${day}`, { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && d && setActions(new Set(d.actions)))
      .catch(() => {});
    return () => { alive = false; };
  }, [day]);

  const claim = useCallback(async (action) => {
    if (actions.has(action)) return 0;
    setActions((s) => new Set(s).add(action)); // lock straight away
    try {
      const r = await fetch("/api/xp/claim", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ day, action }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { setToast({ text: d.error || "Couldn't save your points.", bad: true }); return 0; }
      if (d.wait) {
        // Too soon after the last one (Quran pages): let it be claimed again later.
        setActions((s) => { const n = new Set(s); n.delete(action); return n; });
        return 0;
      }
      if (d.added) {
        setToast({ text: d.bonus ? `+${d.added} XP · Ramadan complete! 🌙` : `+${d.added} XP` });
        refresh?.();
      }
      return d.added || 0;
    } catch {
      setToast({ text: "You're offline, points weren't saved.", bad: true });
      return 0;
    }
  }, [actions, day, refresh]);

  // Untick a sunnah: takes its XP back plus the honesty penalty.
  const undo = useCallback(async (action) => {
    try {
      const r = await fetch("/api/xp/undo", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ day, action }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { setToast({ text: d.error || "Couldn't undo that.", bad: true }); return false; }
      setActions((s) => { const n = new Set(s); n.delete(action); return n; });
      if (d.removed) { setToast({ text: `−${d.removed} XP · Please be honest 🤍`, bad: true }); refresh?.(); }
      return true;
    } catch {
      setToast({ text: "You're offline, try again later.", bad: true });
      return false;
    }
  }, [day, refresh]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const value = useMemo(() => ({ day, has: (a) => actions.has(a), claim, undo }), [day, actions, claim, undo]);
  return (
    <XpContext.Provider value={value}>
      {children}
      <LevelUpPopup xp={user?.xp} userId={user?.id} />
      {toast && <div key={toast.text + Date.now()} className={"xp-toast" + (toast.bad ? " bad" : "")} role="status">{toast.bad ? "" : "⭐ "}{toast.text}</div>}
    </XpContext.Provider>
  );
}

export function useXp() {
  return useContext(XpContext) || { day: todayStamp(), has: () => false, claim: async () => 0, undo: async () => false };
}
