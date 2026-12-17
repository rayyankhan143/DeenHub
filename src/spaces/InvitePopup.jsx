import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import { BirthField } from "./bits.jsx";

// Pops up when a parent or teacher has invited this account to a family or class.
// Server: /api/invites in worker/spaces.js.
export default function InvitePopup() {
  const { refresh } = useAuth();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [data, setData] = useState(null);
  const [birth, setBirth] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [later, setLater] = useState([]);
  useEffect(() => {
    const check = () => api("/api/invites").then(setData).catch(() => {});
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);
  const inv = data?.invites?.find((i) => !later.includes(i.id));
  if (!inv || pathname.startsWith("/arena")) return null;
  const needBirth = inv.kind === "family" && !data.birth_date;
  const answer = async (accept) => {
    setBusy(true);
    setErr("");
    try {
      const r = await api("/api/invites/answer", { id: inv.id, accept, birth_date: birth });
      setData((d) => ({ ...d, invites: d.invites.filter((i) => i.id !== inv.id) }));
      if (accept) { if (needBirth) refresh?.(); nav(r.to || "/home"); }
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };
  const what = inv.kind === "family"
    ? `the family “${inv.space_name}” as a ${inv.role === "parent" ? "parent" : "child"}`
    : `the class “${inv.space_name}”`;
  return (
    <div className="win-overlay" role="dialog" aria-modal="true" aria-labelledby="invite-title">
      <div className="card win-card reply-card">
        <p className="win-medal">{inv.kind === "family" ? "🏡" : "🧑‍🏫"}</p>
        <h2 id="invite-title">You're invited</h2>
        <p><b>{inv.from_name}</b> invited you to join {what}.</p>
        <p className="muted small">{inv.kind === "family"
          ? (inv.role === "parent" ? "Parents see the children's prayers, Quran pages and goals." : "Your parents will see the prayers and Quran pages you tick, your streak and goals. Not your chats.")
          : "Your teacher will see your tasks, prayers ticked, Quran pages and exam scores."}</p>
        {needBirth && <BirthField value={birth} onChange={setBirth} />}
        {err && <p className="notice small" role="alert">{err}</p>}
        <div className="win-actions">
          <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => answer(false)}>Decline</button>
          <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => setLater([...later, inv.id])}>Later</button>
          <button type="button" className="btn btn-primary" disabled={busy || (needBirth && !birth)} onClick={() => answer(true)}>Accept</button>
        </div>
      </div>
    </div>
  );
}
