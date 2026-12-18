// /rewards: your level, the 14-level ladder with what each one unlocks,
// pickers for what you've unlocked, how to earn XP, and the Legends wall.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { ArabicName, LevelBar, LevelFrame, LevelTitle, backgroundClass } from "../components/LevelFrame.jsx";
import { BACKGROUNDS, COLORS, FRAMES, LEVELS, LEVEL_EMOJIS, TITLES, levelOf, unlocksOf } from "../state/levels.js";
import { useAuth } from "../state/auth.jsx";
import { HallOfFame } from "../compete/perks.jsx";
import { VIDEOS, todaysIndex } from "../surprise/videos.js";
import { VideoOverlay } from "../surprise/Surprise.jsx";
import "../components/levels.css";
import "../compete/arena.css";

const EARN = [
  ["🕌", "Pray on time", "+10 XP per prayer"],
  ["📿", "After-salah adhkar", "+5 XP once per prayer"],
  ["🌿", "Sunnah habits", "+5 XP each (unticking costs 5 extra)"],
  ["🤲", "Morning, evening and sleep duas", "+1 XP per dua"],
  ["📖", "Read the Quran", "+1 XP per page"],
  ["📚", "Stories of the Prophets", "+20 XP per chapter, +50 per story"],
  ["🎓", "Academy", "+10 XP per lesson, +50 for a final exam"],
  ["🏆", "Competitions", "+10 XP for taking part, up to +750 for 1st"],
  ["🌙", "Ramadan challenge", "+10 XP a task, +250 for every fast"],
];

async function call(url, body) {
  const r = await fetch(url, {
    method: body ? "POST" : "GET",
    credentials: "same-origin",
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Something went wrong.");
  return d;
}

export default function Rewards() {
  const { user, refresh } = useAuth();
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState(null);
  const [arabic, setArabic] = useState("");
  const xp = data?.xp ?? user?.xp ?? 0;
  const u = unlocksOf(xp);
  const lv = levelOf(xp);
  const c = data?.cosmetics || {};

  const load = () => call("/api/rewards").then((d) => { setData(d); setArabic(d.cosmetics?.arabic_name || ""); }).catch((e) => setMsg({ bad: true, text: e.message }));
  useEffect(() => { load(); refresh?.(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const save = async (patch) => {
    setMsg(null);
    try {
      const d = await call("/api/rewards", patch);
      setData((x) => ({ ...x, cosmetics: d.cosmetics }));
      setMsg({ text: "Saved ✓" });
    } catch (e) { setMsg({ bad: true, text: e.message }); }
  };
  const makeCert = async () => {
    try { await call("/api/rewards/certificate", {}); setData((x) => ({ ...x, certificate: true })); }
    catch (e) { setMsg({ bad: true, text: e.message }); }
  };

  const initial = (user?.name || "?").trim()[0]?.toUpperCase();
  const tomorrow = todaysIndex(Date.now() + 864e5);
  const [early, setEarly] = useState(false);

  return (
    <>
      <PageHero kicker="Levels and rewards" title="Your rewards" arabic="الجوائز">
        Earn XP across DeenNest and unlock something new at every level. Each level is harder to reach, so each reward is worth more. Do it for Allah first; these are just a bonus.
      </PageHero>

      <section className={"rw-me anim-up " + backgroundClass(xp, c)}>
        <LevelFrame xp={xp} cosmetics={c}>
          <span className="rw-avatar" style={{ background: COLORS[c.color] || "#1f8a62" }}>{initial}</span>
        </LevelFrame>
        <div className="rw-me-text">
          <h2>{user?.name} <ArabicName xp={xp} cosmetics={c} /></h2>
          <LevelTitle xp={xp} cosmetics={c} />
          <LevelBar xp={xp} />
        </div>
      </section>

      <div className="rw-links">
        <Link to="/prizes" className="btn btn-ghost btn-sm">🏆 My prizes</Link>
        <Link to="/plan" className="btn btn-ghost btn-sm">💎 My plan</Link>
      </div>

      {msg && <p className={"notice small" + (msg.bad ? " bad" : "")} role="status" style={{ marginTop: 12 }}>{msg.text}</p>}

      <h2 className="hm-h2">Customise</h2>
      <div className="rw-grid">
        <div className="card">
          <h3>Frame</h3>
          <div className="rw-pick">
            {Object.entries(FRAMES).map(([k, label]) => (
              <button key={k} type="button" disabled={!u.frames.includes(k)} aria-pressed={(c.frame || u.frames.at(-1)) === k} onClick={() => save({ frame: k })}>
                {label}{!u.frames.includes(k) && " 🔒"}
              </button>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Profile colour {!u.colors && <small className="muted">🔒 100 XP</small>}</h3>
          <div className="rw-pick">
            {Object.entries(COLORS).map(([k, hex]) => (
              <button key={k} type="button" className="rw-swatch" title={k} aria-label={k} disabled={!u.colors} aria-pressed={c.color === k} style={{ background: hex }} onClick={() => save({ color: k })} />
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Title {!u.titles && <small className="muted">🔒 400 XP</small>}</h3>
          <div className="rw-pick">
            <button type="button" disabled={!u.titles} aria-pressed={!c.title} onClick={() => save({ title: null })}>{lv.name} (level name)</button>
            {TITLES.map((t) => <button key={t} type="button" disabled={!u.titles} aria-pressed={c.title === t} onClick={() => save({ title: t })}>{t}</button>)}
          </div>
        </div>
        <div className="card">
          <h3>Animated background {!u.backgrounds && <small className="muted">🔒 1,700 XP</small>}</h3>
          <div className="rw-pick">
            <button type="button" disabled={!u.backgrounds} aria-pressed={!c.background} onClick={() => save({ background: null })}>None</button>
            {Object.entries(BACKGROUNDS).map(([k, label]) => (
              <button key={k} type="button" className={"rw-bg lbg lbg-" + k} title={label} aria-label={label} disabled={!u.backgrounds} aria-pressed={c.background === k} onClick={() => save({ background: k })} />
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Name in Arabic calligraphy {!u.arabic && <small className="muted">🔒 3,000 XP</small>}</h3>
          <form className="rw-pick" onSubmit={(e) => { e.preventDefault(); save({ arabic_name: arabic || null }); }}>
            <input dir="rtl" lang="ar" className="arabic" value={arabic} maxLength={30} disabled={!u.arabic} placeholder="مثال: عبد الله" onChange={(e) => setArabic(e.target.value)} style={{ flex: 1, minWidth: 140 }} />
            <button type="submit" disabled={!u.arabic}>Save</button>
          </form>
          <p className="small muted">Arabic letters only. It shows next to your name in gold.</p>
        </div>
        <div className="card">
          <h3>Exclusive chat emojis</h3>
          {Object.entries(LEVEL_EMOJIS).map(([k, list]) => (
            <p key={k} className="small" style={{ margin: "4px 0" }}>
              {list.map((e) => e.char).join(" ")} · {k === "lv" ? "1,200 XP" : "50,000 XP (your own set)"} {u.emojiSets.includes(k) ? "✓ use them in chat with ✨" : "🔒"}
            </p>
          ))}
        </div>
        {u.early && (
          <div className="card">
            <h3>🎬 Early access</h3>
            <p className="small">Tomorrow's Surprise video is ready for you a day early.</p>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setEarly(true)}>Watch “{VIDEOS[tomorrow]?.title || "tomorrow's video"}”</button>
            {early && VIDEOS[tomorrow] && <VideoOverlay video={VIDEOS[tomorrow]} onClose={() => setEarly(false)} />}
          </div>
        )}
        {u.certificate && (
          <div className="card">
            <h3>📜 Your DeenNest certificate</h3>
            {data?.certificate
              ? <p className="small">It's in your <Link to="/certificates" className="accent">certificates</Link>, ready to print or download.</p>
              : <button type="button" className="btn btn-primary btn-sm" onClick={makeCert}>Create my certificate</button>}
          </div>
        )}
        {u.call && (
          <div className="card">
            <h3>📞 A personal call</h3>
            <p className="small">You reached 50,000 XP. The DeenNest team has been told and will reach out to congratulate you in person, in shaa Allah.</p>
          </div>
        )}
      </div>

      <h2 className="hm-h2">The 14 levels</h2>
      <ol className="rw-ladder">
        {LEVELS.map((l, i) => {
          const got = xp >= l.xp;
          const next = !got && (i === 0 || xp >= LEVELS[i - 1].xp);
          return (
            <li key={l.xp} className={"rw-step anim-up " + (got ? "got" : next ? "next" : "locked")} style={{ "--d": `${i * 30}ms` }}>
              <span className="rw-ico" aria-hidden="true">{l.icon}</span>
              <span><strong>Level {i + 1} · {l.name}</strong><span className="small muted">{l.reward}</span></span>
              <span className="rw-tag">{got ? "Unlocked ✓" : next ? `${(l.xp - xp).toLocaleString("en")} XP to go` : `${l.xp.toLocaleString("en")} XP`}</span>
            </li>
          );
        })}
      </ol>

      <h2 className="hm-h2">How to earn XP</h2>
      <div className="rw-grid">
        {EARN.map(([icon, what, how]) => (
          <div key={what} className="card" style={{ display: "flex", gap: 12, alignItems: "center", padding: 14 }}>
            <span style={{ fontSize: "1.5rem" }} aria-hidden="true">{icon}</span>
            <span><strong>{what}</strong><br /><span className="small muted">{how}</span></span>
          </div>
        ))}
      </div>
      <p className="small muted">There is no daily limit. Each thing pays once (per day or per prayer), so repeating taps doesn't add more.</p>

      <h2 className="hm-h2">👑 Legends wall</h2>
      <div className="card">
        <p className="small muted">Everyone who reached 100,000 XP. A place here is for life.</p>
        {data?.legends?.length
          ? <div className="rw-legends">{data.legends.map((p) => <Link key={p.id} to={`/profile/${p.id}`} className="rw-legend">👑 {p.name}</Link>)}</div>
          : <p className="small">No one yet. Will you be the first?</p>}
      </div>
      <div style={{ marginTop: 14 }}><HallOfFame /></div>
    </>
  );
}
