import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../compete/api.js";
import "./community.css";
import "../compete/arena.css";
import { PERK_LOOK, PerkName, usePerks } from "../compete/perks.jsx";

// Public profile: achievements and stats.
export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [p, setP] = useState(null);
  const [error, setError] = useState("");
  const perks = usePerks();
  const load = () => api(`/api/community/profile?id=${Number(id)}`).then((d) => setP(d.profile)).catch((e) => setError(e.message));
  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (error) return <div className="notice">{error}</div>;
  if (!p) return <div className="card arena-skel" />;
  const add = async () => { await api("/api/community/friends/request", { user_id: p.id }).catch(() => {}); load(); };
  const chat = async () => { const r = await api("/api/chat/dm", { user_id: p.id }); navigate(`/community/chat/${r.id}`); };
  return (
    <section className="cm">
      <Link to="/community/friends" className="q-back">← Community</Link>
      <div className="card profile-hero anim-up">
        <span className="avatar big" aria-hidden="true">{p.name.charAt(0).toUpperCase()}</span>
        <div>
          <h1><PerkName map={perks} userId={p.id}>{p.name}</PerkName></h1>
          {(perks[p.id] || []).map((k, i) => (
            <p key={i} className="small" style={{ margin: "2px 0" }}>{PERK_LOOK[k.kind]?.icon} {PERK_LOOK[k.kind]?.label} · {k.detail} · until {new Date(k.expires_at).toLocaleDateString()}</p>
          ))}
          <p className="muted">{p.deen_id} · joined {new Date(p.joined.replace(" ", "T") + "Z").toLocaleDateString(undefined, { month: "long", year: "numeric" })}</p>
        </div>
        <div className="profile-actions">
          {p.relation === "friends" && <button type="button" className="btn btn-primary" onClick={chat}>💬 Chat</button>}
          {p.relation === "none" && <button type="button" className="btn btn-primary" onClick={add}>Add friend</button>}
          {p.relation === "sent" && <span className="muted">Request sent</span>}
          {p.relation === "received" && <button type="button" className="btn btn-primary" onClick={add}>Accept request</button>}
        </div>
      </div>
      <div className="stats">
        {[["⭐", p.xp.toLocaleString("en"), "XP"], ["🏅", `#${p.rank}`, "Rank"], ["🏆", p.wins, "Top-3 finishes"], ["🎯", p.competitions, "Competitions"], ["👥", p.friends, "Friends"]].map(([icon, n, label], i) => (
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
    </section>
  );
}
