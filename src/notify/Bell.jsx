// The inbox (✉️, was a 🔔 bell) in the app bar (phones, tools) and the sidebar (computers): requests to accept (friends, family, classes,
// people asking to join your family) and notifications (material shared with
// you, results of material you shared, praise, reminders, alerts).
// Server: worker/notify.js. One poll a minute is shared by every bell on screen.
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../compete/api.js";
import { todayStamp } from "../state/userState.jsx";
import { useAuth } from "../state/auth.jsx";
import { BirthField } from "../spaces/bits.jsx";

// ---------- one shared poll ----------
let data = null;
let timer = null;
const subs = new Set();
const emit = () => subs.forEach((f) => f());
export async function refreshBell() {
  try {
    data = await api("/api/notifications/poll", { day: todayStamp(), active: document.visibilityState === "visible" });
    emit();
  } catch { /* offline: keep the last one */ }
}
function subscribe(f) {
  subs.add(f);
  if (!timer) {
    refreshBell();
    timer = setInterval(refreshBell, 60000);
  }
  return () => {
    subs.delete(f);
    if (!subs.size) { clearInterval(timer); timer = null; }
  };
}
const useBell = () => useSyncExternalStore(subscribe, () => data);

const ICON = { shared: "📚", result: "📝", request: "🤝", friend: "🤝", cheer: "💚", nudge: "🔔", goal: "🎯", alert: "⚠️" };
function ago(iso) {
  const t = Date.parse(String(iso).replace(" ", "T") + "Z");
  const m = Math.round((Date.now() - t) / 60000);
  if (!(m >= 0)) return "";
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.round(m / 60)} h ago`;
  return new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

export default function Bell({ place = "top" }) {
  const d = useBell();
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return;
    refreshBell();
    const inside = (r, e) => r.current && r.current.contains(e.target);
    const close = (e) => !inside(wrap, e) && !inside(panel, e) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", esc); };
  }, [open]);
  // Opening the bell marks everything as read (after a moment, so the new ones still show as new).
  useEffect(() => {
    if (!open || !d?.unread) return;
    const t = setTimeout(() => api("/api/notifications/read", {}).then(() => {
      data = { ...data, unread: 0, count: data.count - data.unread };
      emit();
    }).catch(() => {}), 2500);
    return () => clearTimeout(t);
  }, [open, d?.unread]);
  const count = d?.count || 0;
  const label = count ? `Inbox, ${count} new` : "Inbox";
  return (
    <div className={"bell-wrap" + (place === "side" ? " row" : "")} ref={wrap}>
      {place === "side" ? (
        <button type="button" className={"inbox-row" + (count ? " has" : "")} aria-expanded={open} aria-haspopup="dialog"
          aria-label={label} onClick={() => setOpen((o) => !o)}>
          <span className="inbox-row-icon" aria-hidden="true"><Envelope size={18} /></span>
          <span className="inbox-row-text"><b>Inbox</b><small>{count ? `${count} new` : "Requests and updates"}</small></span>
          {count > 0 ? <span className="inbox-count">{count > 99 ? "99+" : count}</span> : <span aria-hidden="true" className="muted">›</span>}
        </button>
      ) : (
        <button type="button" className={"bell-btn" + (count ? " has" : "")} aria-expanded={open} aria-haspopup="dialog"
          aria-label={label} title="Inbox" onClick={() => setOpen((o) => !o)}>
          <Envelope size={20} />
          {count > 0 && <span className="bell-count">{count > 99 ? "99+" : count}</span>}
        </button>
      )}
      {open && createPortal(<Panel d={d} place={place} ref_={panel} onClose={() => setOpen(false)} />, document.body)}
    </div>
  );
}

// A letter: the inbox icon (a bell felt like another alarm next to the prayer alerts).
function Envelope({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

function Panel({ d, onClose, place, ref_ }) {
  const nav = useNavigate();
  const { refresh } = useAuth();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [birth, setBirth] = useState("");
  const req = d?.requests || { friends: [], invites: [], joins: [] };
  const n = req.friends.length + req.invites.length + req.joins.length;
  const act = async (path, body, to) => {
    setBusy(true);
    setErr("");
    try {
      const r = await api(`${path}?day=${todayStamp()}`, body);
      await refreshBell();
      if (body.birth_date) refresh?.();
      const go = to || r?.to;
      if (go && body.accept) { onClose(); nav(go); }
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };
  const list = d?.notifications || [];
  return (
    <div className={`bell-panel card ${place}`} ref={ref_} role="dialog" aria-label="Inbox">
      <header className="bell-head">
        <b>Inbox</b>
        {list.length > 0 && <button type="button" className="link-btn small" onClick={() => api("/api/notifications/clear", {}).then(refreshBell)}>Clear all</button>}
      </header>
      {!d && <p className="muted small bell-empty">Loading…</p>}
      {err && <p className="notice small" role="alert">{err}</p>}
      {n > 0 && (
        <section className="bell-sec">
          <h3 className="bell-h">Requests <span className="bell-pill">{n}</span></h3>
          {req.joins.map((r) => (
            <Req key={"j" + r.id} icon="🏡" busy={busy}
              text={<><b>{r.name}</b> wants to join your family as a <b>{r.role}</b>.</>}
              note="They typed your family code. Only accept people you know."
              onYes={() => act("/api/family/request/answer", { id: r.id, accept: true })}
              onNo={() => act("/api/family/request/answer", { id: r.id, accept: false })} />
          ))}
          {req.invites.map((r) => {
            const needBirth = r.kind === "family" && !d.birth_date;
            return (
              <Req key={"i" + r.id} icon={r.kind === "family" ? "🏡" : "🧑‍🏫"} busy={busy} disabled={needBirth && !birth}
                text={<><b>{r.from_name}</b> invited you to {r.kind === "family" ? <>the family <b>{r.space_name}</b> as a {r.role === "parent" ? "parent" : "child"}</> : <>the class <b>{r.space_name}</b></>}.</>}
                note={r.kind === "family"
                  ? (r.role === "parent" ? "Parents see the children's prayers, Quran, lessons and quiz scores." : "Your parents will see what you tick and your quiz scores. Never your chats.")
                  : "Your teacher will see your tasks, exam scores, prayers ticked and Quran pages."}
                extra={needBirth && <BirthField value={birth} onChange={setBirth} />}
                onYes={() => act("/api/invites/answer", { id: r.id, accept: true, birth_date: birth })}
                onNo={() => act("/api/invites/answer", { id: r.id, accept: false })} />
            );
          })}
          {req.friends.map((r) => (
            <Req key={"f" + r.id} icon="🤝" busy={busy}
              text={<><Link to={`/profile/${r.id}`} onClick={onClose}><b>{r.name}</b></Link> sent you a friend request.</>}
              onYes={() => act("/api/community/friends/respond", { user_id: r.id, accept: true })}
              onNo={() => act("/api/community/friends/respond", { user_id: r.id, accept: false })} />
          ))}
        </section>
      )}
      <section className="bell-sec">
        {n > 0 && list.length > 0 && <h3 className="bell-h">Updates</h3>}
        {d && !list.length && !n && <p className="muted small bell-empty">Nothing new. Shared material, results and requests show up here.</p>}
        <ul className="bell-list">
          {list.map((x) => {
            const inner = (
              <>
                <span className="bell-ic" aria-hidden="true">{ICON[x.kind] || "🔔"}</span>
                <span className="bell-txt"><span>{x.title}</span>{x.body && <span className="muted small">{x.body}</span>}<span className="muted bell-time">{ago(x.created_at)}</span></span>
              </>
            );
            return (
              <li key={x.id} className={x.read_at ? "" : "new"}>
                {x.link ? <Link to={x.link} className="bell-item" onClick={onClose}>{inner}</Link> : <div className="bell-item">{inner}</div>}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

function Req({ icon, text, note, extra, onYes, onNo, busy, disabled }) {
  return (
    <div className="bell-req">
      <span className="bell-ic" aria-hidden="true">{icon}</span>
      <div className="bell-txt">
        <span>{text}</span>
        {note && <span className="muted small">{note}</span>}
        {extra}
        <div className="bell-btns">
          <button type="button" className="btn btn-primary btn-sm" disabled={busy || disabled} onClick={onYes}>Accept</button>
          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={onNo}>Decline</button>
        </div>
      </div>
    </div>
  );
}
