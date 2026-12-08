import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import "./community.css";
import "../compete/arena.css";
import { BRAND } from "../brand.js";
import PageHero from "../components/PageHero.jsx";
import { LEVEL_EMOJIS, unlocksOf } from "../state/levels.js";
import { LevelFrame } from "../components/LevelFrame.jsx";
import { ChatText, EXCLUSIVE_EMOJIS, PerkName, PERK_LOOK, hasPerk, usePerks } from "../compete/perks.jsx";

// Community hub: Leaderboard (world / my city), Friends, Groups (each with its own board), Chat, Competitions, My profile.
export default function Community() {
  return (
    <section className="cm">
      <PageHero kicker="Community" title="Grow together" arabic="الأخوة">
        See the leaderboard, add friends, join study groups and chat, kept clean and respectful.
      </PageHero>
      <nav className="ws-tabs cm-tabs" aria-label="Community">
        <NavLink end to="/community" className="ws-tab">🏅 Leaderboard</NavLink>
        <NavLink to="/community/friends" className="ws-tab">👥 Friends</NavLink>
        <NavLink to="/community/groups" className="ws-tab">🫂 Groups</NavLink>
        <NavLink to="/community/chat" className="ws-tab">💬 Chat</NavLink>
        <NavLink to="/arena" className="ws-tab">🏆 Competitions</NavLink>
        <NavLink to="/profile/me" className="ws-tab">👤 My profile</NavLink>
      </nav>
      <Routes>
        <Route index element={<Leaderboard />} />
        <Route path="friends" element={<Friends />} />
        <Route path="groups" element={<Groups />} />
        <Route path="groups/:id" element={<GroupBoard />} />
        <Route path="chat" element={<ChatList />} />
        <Route path="chat/:id" element={<ChatRoom />} />
      </Routes>
    </section>
  );
}

const Avatar = ({ name, size = 38 }) => (
  <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden="true">{(name || "?").trim().charAt(0).toUpperCase()}</span>
);

function useLoad(path, deps = []) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const load = useCallback(() => api(path).then(setData).catch((e) => setError(e.message)), [path]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [load, ...deps]); // eslint-disable-line react-hooks/exhaustive-deps
  return [data, error, load];
}

// ---------- Leaderboard ----------
// World, or your own city. There is no way to pick another city (keeps people safe).
function Leaderboard() {
  const [scope, setScope] = useState("world");
  const [data, error] = useLoad(`/api/community/leaderboard?scope=${scope}`, [scope]);
  return (
    <div className="cm-section">
      <div className="lb-scope">
        <button type="button" className={"chip" + (scope === "world" ? " on" : "")} onClick={() => setScope("world")}>🌍 World</button>
        <button type="button" className={"chip" + (scope === "city" ? " on" : "")} onClick={() => setScope("city")}>🏙️ My city</button>
        <Link to="/community/groups" className="chip">🫂 My groups</Link>
      </div>
      {error && <div className="notice">{error}</div>}
      {!data && !error && <div className="card arena-skel" />}
      {data?.needs_city && (
        <div className="card">
          <h2 className="cm-h">🏙️ Set your city first</h2>
          <p className="muted">Add your city on your profile to see who's leading near you. Only you can see your city.</p>
          <Link to="/profile/me" className="btn btn-primary">Add my city</Link>
        </div>
      )}
      {data && !data.needs_city && (
        <>
          <div className="card lb-me anim-up">
            <span><span className="muted small">{scope === "city" ? `Your rank in ${data.city}` : "Your world rank"}</span><br /><strong>#{data.me.rank}</strong> <span className="muted small">of {data.total.toLocaleString("en")}</span></span>
            <span className="lb-xp">⭐ {data.me.xp.toLocaleString("en")}</span>
          </div>
          <Board top={data.top} />
          <p className="muted small">People who keep their profile private or friends only show as "Hidden member". Change yours on <Link to="/profile/me" className="accent">your profile</Link>.</p>
        </>
      )}
    </div>
  );
}

// Podium + list. Used by the world, city and group boards.
function Board({ top }) {
  const { user } = useAuth();
  const perks = usePerks();
  const ranked = top.filter((u) => u.rank);
  const [first, second, third] = ranked;
  const Row = ({ u, i }) => {
    const inner = (
      <>
        <span className="lb-rank">{u.rank || "–"}</span>
        {u.id ? <LevelFrame xp={u.xp || 0}><Avatar name={u.name} size={34} /></LevelFrame> : <span className="avatar ghost" style={{ width: 34, height: 34 }} aria-hidden="true">?</span>}
        <span className="lb-name">{u.id ? <PerkName map={perks} userId={u.id}>{u.name}</PerkName> : <span className="muted">{u.name}</span>}{u.id === user?.id && <span className="muted small"> (you)</span>}</span>
        <span className="lb-xp">{u.xp == null ? "🔒" : `⭐ ${u.xp.toLocaleString("en")}`}</span>
      </>
    );
    const cls = "lb-row anim-up" + (u.id && u.id === user?.id ? " me" : "") + (u.id ? "" : " hidden");
    return u.id
      ? <Link to={`/profile/${u.id}`} className={cls} style={{ "--d": `${Math.min(i, 10) * 30}ms` }}>{inner}</Link>
      : <div className={cls} style={{ "--d": `${Math.min(i, 10) * 30}ms` }}>{inner}</div>;
  };
  if (!top.length) return <div className="card"><p className="muted">Nobody here yet. Be the first!</p></div>;
  return (
    <>
      {first && (
        <div className="podium anim-up">
          {[second, first, third].map((u, i) => u && (
            <Link to={u.id ? `/profile/${u.id}` : "#"} onClick={(e) => !u.id && e.preventDefault()} key={u.rank} className={"podium-step p" + u.rank} style={{ "--d": `${i * 120}ms` }}>
              <span className="podium-medal">{["🥇", "🥈", "🥉"][u.rank - 1]}</span>
              <strong>{u.id ? <PerkName map={perks} userId={u.id}>{u.name}</PerkName> : u.name}</strong>
              <span className="small">{u.xp.toLocaleString("en")} XP</span>
              <div className="podium-block">{u.rank}</div>
            </Link>
          ))}
        </div>
      )}
      <div className="card lb">
        {top.map((u, i) => <Row key={u.id || `h${u.rank}`} u={u} i={i} />)}
      </div>
    </>
  );
}

// ---------- One group's leaderboard ----------
function GroupBoard() {
  const { id } = useParams();
  const [data, error] = useLoad(`/api/community/group-board?id=${Number(id)}`, [id]);
  if (error) return <div className="notice">{error}</div>;
  if (!data) return <div className="card arena-skel" />;
  return (
    <div className="cm-section">
      <div className="lb-scope">
        <Link to="/community/groups" className="q-back">← Groups</Link>
        <Link to={`/community/chat/${data.group.id}`} className="chip">💬 Open chat</Link>
      </div>
      <h2 className="cm-h">🏅 {data.group.name}</h2>
      <Board top={data.top} />
      {data.top.some((u) => u.hidden) && <p className="muted small">🔒 = keeps XP private.</p>}
    </div>
  );
}

// ---------- Friends ----------
function Friends() {
  const [data, error, reload] = useLoad("/api/community/friends");
  const [q, setQ] = useState("");
  const [found, setFound] = useState(null);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (q.trim().length < 2) { setFound(null); return; }
    const t = setTimeout(() => api(`/api/community/search?q=${encodeURIComponent(q.trim())}`).then((d) => setFound(d.users)).catch(() => {}), 300);
    return () => clearTimeout(t);
  }, [q]);

  const act = async (path, body, text) => {
    try { await api(path, body); setMsg(text); reload(); } catch (e) { setMsg(e.message); }
  };
  const chat = async (id) => {
    try { const r = await api("/api/chat/dm", { user_id: id }); navigate(`/community/chat/${r.id}`); } catch (e) { setMsg(e.message); }
  };
  if (error) return <div className="notice">{error}</div>;
  if (!data) return <div className="card arena-skel" />;
  const friendIds = new Set([...data.friends, ...data.outgoing, ...data.incoming].map((f) => f.id));

  return (
    <div className="cm-section">
      <div className="card">
        <p className="muted small">Your Deen ID is <strong className="deen-id">{data.me.deen_id}</strong>. Share it so friends can find you.</p>
        <input className="cm-search" placeholder="Search by name or Deen ID (e.g. DH-00012)" value={q} onChange={(e) => setQ(e.target.value)} />
        {found && (
          <div className="cm-list">
            {found.length === 0 && <p className="muted small">Nobody found.</p>}
            {found.map((u) => (
              <div key={u.id} className="cm-row">
                <Avatar name={u.name} />
                <Link to={`/profile/${u.id}`} className="cm-name">{u.name}<span className="muted small">{u.deen_id}{u.xp != null && ` · ⭐ ${u.xp}`}</span></Link>
                {friendIds.has(u.id) ? <span className="muted small">Added</span> : (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => act("/api/community/friends/request", { user_id: u.id }, `Friend request sent to ${u.name}.`)}>Add friend</button>
                )}
              </div>
            ))}
          </div>
        )}
        {msg && <div className="notice ok">{msg}</div>}
      </div>

      {data.incoming.length > 0 && (
        <div className="card">
          <h2 className="cm-h">Friend requests <span className="count-pill">{data.incoming.length}</span></h2>
          {data.incoming.map((u) => (
            <div key={u.id} className="cm-row">
              <Avatar name={u.name} />
              <Link to={`/profile/${u.id}`} className="cm-name">{u.name}<span className="muted small">{u.deen_id}</span></Link>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => act("/api/community/friends/respond", { user_id: u.id, accept: true }, `You and ${u.name} are now friends.`)}>Accept</button>
              <button type="button" className="link-btn" onClick={() => act("/api/community/friends/respond", { user_id: u.id, accept: false }, "Request declined.")}>Decline</button>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <h2 className="cm-h">Friends ({data.friends.length})</h2>
        {data.friends.length === 0 && <p className="muted">No friends yet. Search above to add someone.</p>}
        {data.friends.map((u) => (
          <div key={u.id} className="cm-row">
            <Avatar name={u.name} />
            <span className="cm-name">{u.name}<span className="muted small">{u.deen_id} · {u.xp == null ? "🔒 XP private" : `⭐ ${u.xp}`}</span></span>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => chat(u.id)}>💬 Chat</button>
            <Link to={`/profile/${u.id}`} className="btn btn-ghost btn-sm">View Profile</Link>
          </div>
        ))}
        {data.outgoing.length > 0 && <p className="muted small">Waiting for: {data.outgoing.map((u) => u.name).join(", ")}</p>}
      </div>
    </div>
  );
}

// ---------- Groups ----------
function Groups() {
  const [convs, , reloadConvs] = useLoad("/api/chat/conversations");
  const [fr] = useLoad("/api/community/friends");
  const [name, setName] = useState("");
  const [pick, setPick] = useState([]);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const groups = (convs?.conversations || []).filter((c) => c.kind === "group");

  const create = async (e) => {
    e.preventDefault();
    try {
      const r = await api("/api/chat/group", { name, member_ids: pick });
      reloadConvs();
      navigate(`/community/chat/${r.id}`);
    } catch (err) { setMsg(err.message); }
  };
  return (
    <div className="cm-section">
      <form className="card cm-form" onSubmit={create}>
        <h2 className="cm-h">Start a group</h2>
        <input className="cm-search" placeholder="Group name, e.g. Halaqa Brothers" value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} />
        <div className="chips">
          {(fr?.friends || []).map((f) => (
            <button type="button" key={f.id} className={"chip" + (pick.includes(f.id) ? " on" : "")} onClick={() => setPick((p) => (p.includes(f.id) ? p.filter((x) => x !== f.id) : [...p, f.id]))}>{f.name}</button>
          ))}
          {fr && fr.friends.length === 0 && <p className="muted small">Add friends first, then you can put them in a group.</p>}
        </div>
        {msg && <div className="notice">{msg}</div>}
        <button type="submit" className="btn btn-primary" disabled={!name.trim()}>Create group</button>
      </form>
      <div className="card">
        <h2 className="cm-h">Your groups</h2>
        {groups.length === 0 && <p className="muted">No groups yet.</p>}
        {groups.map((g) => (
          <Link key={g.id} to={`/community/chat/${g.id}`} className="cm-row conv">
            <span className="avatar group">🫂</span>
            <span className="cm-name">{g.title}<span className="muted small">{g.members} members · {g.last_body || "No messages yet"}</span></span>
            {g.unread > 0 && <span className="count-pill">{g.unread}</span>}
            <span className="chip" onClick={(e) => { e.preventDefault(); navigate(`/community/groups/${g.id}`); }}>🏅 Board</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ---------- Chat list ----------
function ChatList() {
  const [data, error] = useLoad("/api/chat/conversations");
  if (error) return <div className="notice">{error}</div>;
  if (!data) return <div className="card arena-skel" />;
  return (
    <div className="card">
      {data.conversations.length === 0 && <p className="muted">No chats yet. Go to <Link to="/community/friends" className="accent">Friends</Link> and tap Chat.</p>}
      {data.conversations.map((c) => (
        <Link key={c.id} to={`/community/chat/${c.id}`} className="cm-row conv">
          {c.kind === "group" ? <span className="avatar group">🫂</span> : <Avatar name={c.title} />}
          <span className="cm-name">{c.title}<span className="muted small">{c.last_body || "Say salam 👋"}</span></span>
          {c.unread > 0 && <span className="count-pill">{c.unread}</span>}
        </Link>
      ))}
    </div>
  );
}

// ---------- One chat ----------
const time = (ts) => new Date(ts.replace(" ", "T") + "Z").toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

function readImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      // Shrink big photos so they fit in a message.
      const scale = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = reject;
    img.src = url;
  });
}

function ChatRoom() {
  const { id } = useParams();
  const { user, refresh } = useAuth();
  const navigate = useNavigate();
  const [info, setInfo] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [seen, setSeen] = useState(0);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [editing, setEditing] = useState(null);
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(null); // "members" | "report"
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const lastId = useRef(0);
  const bottom = useRef(null);
  const perks = usePerks();
  const [tray, setTray] = useState(false);

  const poll = useCallback(async (full = false) => {
    try {
      const d = await api(`/api/chat/messages?conversation=${id}${full ? "" : `&after=${lastId.current}`}`);
      setInfo({ conversation: d.conversation, members: d.members });
      setSeen(d.seen_up_to);
      setMsgs((old) => {
        let list = full ? d.messages : [...old, ...d.messages.filter((m) => !old.some((o) => o.id === m.id))];
        if (d.changed?.length) list = list.map((m) => { const c = d.changed.find((x) => x.id === m.id); return c ? { ...m, ...c, image: c.deleted ? null : m.image } : m; });
        return list;
      });
      if (d.messages.length) {
        lastId.current = d.messages[d.messages.length - 1].id;
        setTimeout(() => bottom.current?.scrollIntoView({ behavior: full ? "auto" : "smooth" }), 50);
      }
    } catch (e) { setError(e.message); }
  }, [id]);

  useEffect(() => {
    lastId.current = 0;
    setMsgs([]);
    poll(true);
    const t = setInterval(() => poll(false), 4000);
    return () => clearInterval(t);
  }, [id, poll]);

  async function send(e) {
    e.preventDefault();
    setError("");
    try {
      if (editing) {
        await api("/api/chat/edit", { id: editing, body: text });
        setMsgs((l) => l.map((m) => (m.id === editing ? { ...m, body: text.trim(), edited: true } : m)));
        setEditing(null);
      } else {
        if (!text.trim() && !image) return;
        await api("/api/chat/send", { conversation_id: Number(id), body: text, image });
        poll(false);
      }
      setText("");
      setImage(null);
    } catch (err) {
      setError(err.message);
      if (err.code === "profanity") refresh?.();
    }
  }
  async function remove(m) {
    if (!window.confirm("Delete this message for everyone?")) return;
    await api("/api/chat/delete", { id: m.id }).catch((e) => setError(e.message));
    setMsgs((l) => l.map((x) => (x.id === m.id ? { ...x, deleted: true, body: "", image: null } : x)));
  }
  async function pickImage(e) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try { setImage(await readImage(f)); } catch { setError("Couldn't read that picture."); }
  }
  async function leave() {
    const dm = info?.conversation.kind === "dm";
    if (!window.confirm(dm ? "Remove this contact? You'll stop being friends and the chat will close." : "Leave this group?")) return;
    if (dm) {
      const other = info.members.find((m) => m.id !== user.id);
      if (other) await api("/api/community/friends/remove", { user_id: other.id }).catch(() => {});
    }
    await api("/api/chat/leave", { conversation_id: Number(id) }).catch(() => {});
    navigate("/community/chat");
  }
  async function report(e) {
    e.preventDefault();
    const other = info.members.find((m) => m.id !== user.id);
    try {
      await api("/api/chat/report", { user_id: Number(e.target.who?.value || other?.id), reason, conversation_id: Number(id) });
      setPanel(null); setReason(""); setError("");
      window.alert("Thank you. The report was sent to the " + BRAND + " team.");
    } catch (err) { setError(err.message); }
  }

  const others = (info?.members || []).filter((m) => m.id !== user?.id);
  const myLast = [...msgs].reverse().find((m) => m.user_id === user?.id && !m.deleted);

  return (
    <div className="card chat">
      <div className="chat-head">
        <Link to="/community/chat" className="link-btn">←</Link>
        {info?.conversation.kind === "group" ? <span className="avatar group">🫂</span> : <Avatar name={info?.conversation.title} />}
        <div className="chat-title">
          <strong>{info?.conversation.title || "…"}</strong>
          <span className="muted small">{info?.conversation.kind === "group" ? `${info.members.length} members` : others[0]?.deen_id}</span>
        </div>
        <div className="chat-menu-wrap">
          <button type="button" className="icon-btn" aria-label="Chat options" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>⋯</button>
          {menu && (
            <div className="card chat-menu" role="menu" onClick={() => setMenu(false)}>
              {info?.conversation.kind === "group" && <button type="button" role="menuitem" onClick={() => navigate(`/community/groups/${id}`)}>🏅 Group leaderboard</button>}
              <button type="button" role="menuitem" onClick={() => setPanel("members")}>👥 {info?.conversation.kind === "group" ? "View group members" : "View profile"}</button>
              <button type="button" role="menuitem" onClick={leave}>🚪 {info?.conversation.kind === "group" ? "Leave group" : "Delete contact"}</button>
              <button type="button" role="menuitem" className="danger" onClick={() => setPanel("report")}>🚩 Report user</button>
            </div>
          )}
        </div>
      </div>

      {panel === "members" && (
        <div className="chat-panel">
          {info.members.map((m) => (
            <Link key={m.id} to={`/profile/${m.id}`} className="cm-row"><Avatar name={m.name} size={30} /><span className="cm-name">{m.name}{m.id === user.id && " (you)"}<span className="muted small">{m.deen_id}{m.xp != null && ` · ⭐ ${m.xp}`}</span></span></Link>
          ))}
          <button type="button" className="link-btn small" onClick={() => setPanel(null)}>Close</button>
        </div>
      )}
      {panel === "report" && (
        <form className="chat-panel" onSubmit={report}>
          {others.length > 1 && (
            <select name="who" className="filter-select">{others.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
          )}
          <textarea rows={2} className="cm-search" placeholder="What happened? (optional)" value={reason} onChange={(e) => setReason(e.target.value)} />
          <div className="row-actions"><button type="submit" className="btn btn-primary btn-sm">Send report</button><button type="button" className="link-btn" onClick={() => setPanel(null)}>Cancel</button></div>
        </form>
      )}

      <div className="chat-body">
        {msgs.length === 0 && <p className="muted center small">No messages yet. Say salam! 👋</p>}
        {msgs.map((m, i) => {
          const mine = m.user_id === user?.id;
          const showName = !mine && info?.conversation.kind === "group" && msgs[i - 1]?.user_id !== m.user_id;
          return (
            <div key={m.id} className={"bubble-row" + (mine ? " mine" : "")}>
              <div className={"bubble" + (m.deleted ? " deleted" : "")}>
                {showName && <span className="bubble-name"><PerkName map={perks} userId={m.user_id}>{m.name}</PerkName></span>}
                {m.deleted ? <em>Message deleted</em> : (
                  <>
                    {m.image && <img src={m.image} alt="Shared" className="bubble-img" loading="lazy" />}
                    {m.body && <span className="bubble-text"><ChatText text={m.body} /></span>}
                  </>
                )}
                <span className="bubble-meta">
                  {time(m.created_at)}{m.edited && !m.deleted ? " · edited" : ""}
                  {mine && m.id === myLast?.id && others.length > 0 && (seen >= m.id ? " · ✓✓ Seen" : " · ✓ Sent")}
                </span>
                {mine && !m.deleted && (
                  <span className="bubble-actions">
                    {m.body && <button type="button" onClick={() => { setEditing(m.id); setText(m.body); }}>Edit</button>}
                    <button type="button" onClick={() => remove(m)}>Delete</button>
                  </span>
                )}
              </div>
            </div>
          );
        })}
        <div ref={bottom} />
      </div>

      {error && <div className="notice">{error}</div>}
      {image && (
        <div className="chat-preview"><img src={image} alt="To send" /><button type="button" className="link-btn" onClick={() => setImage(null)}>Remove</button></div>
      )}
      {tray && (
        <div className="emoji-tray" aria-label="Exclusive emojis">
          {[...(hasPerk(perks, user?.id, "chat_emoji") ? EXCLUSIVE_EMOJIS : []), ...unlocksOf(user?.xp).emojiSets.flatMap((k) => LEVEL_EMOJIS[k])].map((e) => (
            <button key={e.code} type="button" onClick={() => setText((t) => `${t}:${e.code}:`)}><ChatText text={`:${e.code}:`} /></button>
          ))}
        </div>
      )}
      <form className="chat-input" onSubmit={send}>
        {(hasPerk(perks, user?.id, "chat_emoji") || unlocksOf(user?.xp).emojiSets.length > 0) && (
          <button type="button" className="icon-btn" title="Your exclusive emojis (competition prize and level rewards)" onClick={() => setTray((v) => !v)}>✨</button>
        )}
        {!editing && (
          <label className="icon-btn attach" title="Send a picture">📷<input type="file" accept="image/*" onChange={pickImage} hidden /></label>
        )}
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={editing ? "Edit your message…" : "Type a message"} maxLength={2000} />
        {editing && <button type="button" className="link-btn" onClick={() => { setEditing(null); setText(""); }}>Cancel</button>}
        <button type="submit" className="btn btn-primary btn-sm">{editing ? "Save" : "Send"}</button>
      </form>
    </div>
  );
}
