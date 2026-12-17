import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../compete/api.js";
import "./community.css";
import "../compete/arena.css";
import { PERK_LOOK, PerkName, usePerks } from "../compete/perks.jsx";
import { useUserState } from "../state/userState.jsx";
import { ArabicName, LevelFrame, LevelTitle, backgroundClass, useLevelOf } from "../components/LevelFrame.jsx";
import { COLORS } from "../state/levels.js";

const VIS = [
  { id: "public", icon: "🌍", label: "Public", text: "Anyone on DeenNest can see your XP, stats and About me." },
  { id: "friends", icon: "👥", label: "Friends only", text: "Only your friends see them. Others see your name only." },
  { id: "private", icon: "🔒", label: "Private", text: "Nobody sees them. On leaderboards you show as a hidden member." },
];

const joinedOn = (ts) => new Date(String(ts).replace(" ", "T") + "Z").toLocaleDateString(undefined, { month: "long", year: "numeric" });

// Profile page: about me, stats and certificates, shown according to the owner's privacy choice.
// Family members the owner added can always see it.
export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [p, setP] = useState(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const perks = usePerks();
  const lv = useLevelOf(p?.id);
  const load = () => api(`/api/community/profile${id === "me" ? "" : `?id=${Number(id)}`}`).then((d) => setP(d.profile)).catch((e) => setError(e.message));
  useEffect(() => { setP(null); setEditing(false); load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (error) return <div className="notice">{error}</div>;
  if (!p) return <div className="card arena-skel" />;
  const add = async () => { await api("/api/community/friends/request", { user_id: p.id }).catch(() => {}); load(); };
  const chat = async () => { const r = await api("/api/chat/dm", { user_id: p.id }); navigate(`/community/chat/${r.id}`); };
  const mine = p.relation === "me";
  const vis = VIS.find((v) => v.id === p.visibility);

  return (
    <section className="cm">
      <Link to="/community" className="q-back">← Community</Link>
      <div className="card pf-hero anim-up">
        <div className={"pf-banner " + backgroundClass(lv?.xp || 0, lv?.cosmetics)} aria-hidden="true"><span className="arabic">بِسْمِ ٱللَّٰهِ</span></div>
        <div className="pf-main">
          <LevelFrame xp={lv?.xp || 0} cosmetics={lv?.cosmetics}>
            <span className="avatar big pf-avatar" aria-hidden="true" style={COLORS[lv?.cosmetics?.color] ? { background: COLORS[lv.cosmetics.color] } : undefined}>{p.name.charAt(0).toUpperCase()}</span>
          </LevelFrame>
          <div className="pf-who">
            <h1><PerkName map={perks} userId={p.id}>{p.name}</PerkName> <ArabicName xp={lv?.xp || 0} cosmetics={lv?.cosmetics} /></h1>
            <LevelTitle xp={lv?.xp || 0} cosmetics={lv?.cosmetics} />
            <p className="muted small">{p.deen_id} · joined {joinedOn(p.joined)}{p.is_family && " · 🏡 you're family"}</p>
            {(perks[p.id] || []).map((k, i) => (
              <span key={i} className="pf-badge">{PERK_LOOK[k.kind]?.icon} {PERK_LOOK[k.kind]?.label}</span>
            ))}
          </div>
          <div className="profile-actions">
            {mine && <button type="button" className="btn btn-ghost" onClick={() => setEditing((e) => !e)}>{editing ? "Close" : "✏️ Edit profile"}</button>}
            {p.relation === "friends" && <button type="button" className="btn btn-primary" onClick={chat}>💬 Chat</button>}
            {p.relation === "none" && <button type="button" className="btn btn-primary" onClick={add}>Add friend</button>}
            {p.relation === "sent" && <span className="muted">Request sent</span>}
            {p.relation === "received" && <button type="button" className="btn btn-primary" onClick={add}>Accept request</button>}
          </div>
        </div>
        {!p.locked && (p.about
          ? <p className="pf-about">“{p.about}”</p>
          : mine && <p className="pf-about muted">Add a short About me so friends know what you're working on.</p>)}
        {mine && vis && <p className="small muted pf-vis">{vis.icon} Your profile is <strong>{vis.label}</strong>. Family can always see it.</p>}
      </div>

      {mine && editing && <EditProfile p={p} onSaved={() => { setEditing(false); load(); }} />}

      {p.locked ? (
        <div className="card pf-locked anim-up">
          <span aria-hidden="true">🔒</span>
          <div>
            <strong>{p.visibility === "friends" ? "Friends only" : "This profile is private"}</strong>
            <p className="muted small">{p.visibility === "friends" ? `Become friends with ${p.name} to see their XP and achievements.` : `${p.name} keeps their XP and achievements to themselves.`}</p>
          </div>
        </div>
      ) : (
        <>
          <div className="stats">
            {[["⭐", p.xp.toLocaleString("en"), "XP"], ["🌍", `#${p.rank}`, "World rank"], ["🏆", p.wins, "Top-3 finishes"], ["🎯", p.competitions, "Competitions"], ["👥", p.friends, "Friends"]].map(([icon, n, label], i) => (
              <div key={label} className="card stat anim-up" style={{ "--d": `${i * 60}ms` }}><span className="stat-num">{icon} {n}</span><span className="muted">{label}</span></div>
            ))}
          </div>
          <div className="card">
            <h2 className="cm-h">📜 Certificates</h2>
            {p.certificates.length === 0 && <p className="muted">No certificates yet.</p>}
            {p.certificates.map((c, i) => (
              <div key={i} className="cm-row"><span className="podium-medal">{["🥇", "🥈", "🥉"][c.rank - 1] || "🏅"}</span><span className="cm-name">{c.title}<span className="muted small">{c.detail}</span></span></div>
            ))}
          </div>
        </>
      )}
      {mine && <Family p={p} reload={load} />}
    </section>
  );
}

function EditProfile({ p, onSaved }) {
  const { state } = useUserState();
  const [about, setAbout] = useState(p.about || "");
  const [city, setCity] = useState(p.city || "");
  const [visibility, setVisibility] = useState(p.visibility || "public");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const prayerCity = state.settings.prayer_location?.city;

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try { await api("/api/community/profile/update", { about, city, visibility }); onSaved(); } catch (err) { setMsg(err.message); }
    setBusy(false);
  };
  return (
    <form className="card cm-form anim-up" onSubmit={save}>
      <h2 className="cm-h">Edit profile</h2>
      <label className="pf-field">
        <span>About me <span className="muted small">({about.length}/200)</span></span>
        <textarea className="cm-search" rows={3} maxLength={200} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="e.g. Learning tajweed, finishing my first khatm this Ramadan insha'Allah." />
        <span className="muted small">For your safety, no phone numbers, emails, links, social handles, addresses or school names.</span>
      </label>
      <label className="pf-field">
        <span>Your city <span className="muted small">(for the City leaderboard)</span></span>
        <div className="pf-row">
          <input className="cm-search" maxLength={60} value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Lahore" />
          {prayerCity && cityFix(prayerCity) !== cityFix(city) && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCity(prayerCity)}>Use {prayerCity}</button>}
        </div>
        <span className="muted small">Only you see your city. Nobody can look up other cities.</span>
      </label>
      <fieldset className="pf-vis-pick">
        <legend>Who can see my XP and achievements</legend>
        {VIS.map((v) => (
          <label key={v.id} className={"pf-vis-opt" + (visibility === v.id ? " on" : "")}>
            <input type="radio" name="vis" value={v.id} checked={visibility === v.id} onChange={() => setVisibility(v.id)} />
            <strong>{v.icon} {v.label}</strong>
            <span className="muted small">{v.text}</span>
          </label>
        ))}
        <p className="muted small">🏡 Family members you add below can always see your profile, whatever you pick here.</p>
      </fieldset>
      {msg && <div className="notice">{msg}</div>}
      <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save"}</button>
    </form>
  );
}
const cityFix = (c) => String(c || "").trim().toLowerCase();

function Family({ p, reload }) {
  const [friends, setFriends] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => { api("/api/community/friends").then((d) => setFriends(d.friends)).catch(() => setFriends([])); }, []);
  const inFamily = new Set((p.family || []).map((f) => f.id));
  const act = async (path, user_id) => {
    setMsg("");
    try { await api(path, { user_id }); reload(); } catch (e) { setMsg(e.message); }
  };
  const others = (friends || []).filter((f) => !inFamily.has(f.id));
  return (
    <div className="card">
      <h2 className="cm-h">🏡 My family</h2>
      <p className="muted small">Family can always see your full profile, even when it's private. Pick from your friends.</p>
      {(p.family || []).length === 0 && <p className="muted">Nobody added yet.</p>}
      {(p.family || []).map((f) => (
        <div key={f.id} className="cm-row">
          <span className="avatar" aria-hidden="true">{f.name.charAt(0).toUpperCase()}</span>
          <Link to={`/profile/${f.id}`} className="cm-name">{f.name}<span className="muted small">{f.deen_id}</span></Link>
          <button type="button" className="link-btn" onClick={() => act("/api/community/family/remove", f.id)}>Remove</button>
        </div>
      ))}
      {others.length > 0 && (
        <div className="chips pf-chips">
          {others.map((f) => <button type="button" key={f.id} className="chip" onClick={() => act("/api/community/family/add", f.id)}>+ {f.name}</button>)}
        </div>
      )}
      {friends && friends.length === 0 && <p className="muted small">Add your family as friends first (Community → Friends), then add them here.</p>}
      {msg && <div className="notice">{msg}</div>}
    </div>
  );
}
