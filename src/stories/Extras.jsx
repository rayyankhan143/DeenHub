// Extras around the Stories journey: Story XP rank, the map of lands and eras,
// the connections web, the card album, the weekly leaderboard and the
// "Where in the Quran" panel of each chapter.
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { api } from "../compete/api.js";
import { getChapters } from "../quran/api.js";
import { PROPHETS, findProphet } from "./prophets.js";
import { STORIES } from "./all.js";
import Scene from "./Scenes.jsx";
import { ayahAudio, stopAll } from "./narrator.js";
import { CARDS, ERAS, PLACES, WEB_LINKS, WEB_NODES, cardArt, hasCard, quranRanges, rangeKeys, rankFor, storyXp, webName } from "./extras.js";

export const storyDoneIn = (progress, id) => { const s = STORIES[id]; return !!s && s.chapters.every((c) => progress?.[id]?.[c.n]); };

export function useBadges() {
  const [data, setData] = useState({ badges: [], best: {} });
  useEffect(() => { api("/api/stories/boss/badges").then(setData).catch(() => {}); }, []);
  return data;
}

/* ---------------- Rank card + links ---------------- */
export function RankCard({ progress, badges }) {
  const xp = storyXp(progress, badges);
  const r = rankFor(xp);
  return (
    <div className="sx-rank card anim-up">
      <div className="sx-rank-badge" aria-hidden="true"><span>{["🧭", "📜", "🌟"][r.i]}</span></div>
      <div className="sx-rank-main">
        <small className="muted">Story XP rank</small>
        <b className="sx-rank-name">{r.name} <span className="arabic" lang="ar">{r.ar}</span></b>
        <div className="sx-bar" role="progressbar" aria-valuenow={r.pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${r.pct}%` }} /></div>
        <small className="muted">{xp.toLocaleString("en")} Story XP{r.next ? ` · ${(r.next.min - xp).toLocaleString("en")} to ${r.next.name}` : " · the highest rank, mashaAllah"}</small>
      </div>
      <div className="sx-rank-steps" aria-label="Ranks">
        {["Seeker", "Scholar", "Storyteller"].map((n, i) => <span key={n} className={i <= r.i ? "on" : ""}>{n}</span>)}
      </div>
    </div>
  );
}

const HUB = [
  { to: "/stories/map", icon: "🗺️", t: "Map & eras", s: "Where each story happened" },
  { to: "/stories/web", icon: "🕸️", t: "Connections", s: "How the prophets are related" },
  { to: "/stories/cards", icon: "🃏", t: "Card album", s: "Collect places and miracles" },
  { to: "/stories/leaderboard", icon: "🏆", t: "Weekly league", s: "Boss quiz scores with friends" },
  { to: "/stories/family", icon: "👨‍👩‍👧", t: "Family mode", s: "Read and quiz each other" },
  { to: "/stories/teach", icon: "🍎", t: "Teacher pack", s: "Slides, worksheets, class quiz" },
];
export function HubLinks() {
  return (
    <nav className="sx-hub" aria-label="Story extras">
      {HUB.map((h, i) => (
        <Link key={h.to} to={h.to} className="sx-hub-item card" style={{ "--d": `${i * 40}ms` }}>
          <span className="sx-hub-ic" aria-hidden="true">{h.icon}</span>
          <span><b>{h.t}</b><small className="muted">{h.s}</small></span>
        </Link>
      ))}
    </nav>
  );
}

export function SubHero({ kicker = "Stories of the Prophets", title, arabic, children }) {
  return (
    <>
      <Link to="/stories" className="sx-back">← The journey</Link>
      <PageHero kicker={kicker} title={title} arabic={arabic}>{children}</PageHero>
    </>
  );
}

/* ---------------- Where in the Quran ---------------- */
let surahList = null;
export function useSurahNames() {
  const [names, setNames] = useState({});
  useEffect(() => {
    surahList ||= getChapters().then((l) => Object.fromEntries(l.map((c) => [c.id, c.name_simple]))).catch(() => ({}));
    surahList.then(setNames);
  }, []);
  return names;
}

export function QuranPanel({ chapter }) {
  const ranges = useMemo(() => quranRanges(chapter), [chapter]);
  const names = useSurahNames();
  const [playing, setPlaying] = useState(-1);
  const audio = useRef(null);
  const stop = () => { audio.current?.pause(); setPlaying(-1); };
  useEffect(() => () => audio.current?.pause(), []);
  const play = async (k) => {
    if (playing === k) return stop();
    stopAll(); audio.current?.pause();
    setPlaying(k);
    try {
      const urls = await Promise.all(rangeKeys(ranges[k]).map(ayahAudio));
      const a = audio.current || (audio.current = new Audio());
      let i = 0;
      const next = () => { a.src = urls[i]; a.play().catch(stop); };
      a.onended = () => { i += 1; if (i < urls.length) next(); else setPlaying(-1); };
      next();
    } catch { setPlaying(-1); }
  };
  if (!ranges.length) return <p className="small muted sx-qp-none">This chapter is told from authentic hadith, so it has no Quran passage to open.</p>;
  return (
    <ul className="sx-qp">
      {ranges.map((r, k) => (
        <li key={k}>
          <span className="sx-qp-ref"><b>{names[r.surah] ? `Surah ${names[r.surah]}` : `Surah ${r.surah}`}</b> <small className="muted">{r.surah}:{r.from}{r.to > r.from ? `–${r.to}` : ""}</small></span>
          <button type="button" className={"btn btn-sm " + (playing === k ? "btn-gold" : "btn-ghost")} onClick={() => play(k)}>{playing === k ? "❚❚ Stop" : "▶ Alafasy"}</button>
          <Link className="btn btn-sm btn-ghost" to={`/quran/${r.surah}#surah-${r.surah}-ayah-${r.from}`}>Open ↗</Link>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Map of lands and eras ---------------- */
const LON0 = 26, LAT1 = 39, K = 31.25;
const px = (lon, lat) => [(lon - LON0) * K, (LAT1 - lat) * K * 1.1];
const poly = (pts) => pts.map(([lo, la]) => px(lo, la).map((v) => v.toFixed(1)).join(",")).join(" ");
const line = (pts) => "M" + pts.map(([lo, la]) => px(lo, la).map((v) => v.toFixed(1)).join(" ")).join(" L");
const SEAS = [
  [[26, 37.0], [28, 36.6], [30.5, 36.3], [32.5, 36.1], [34.5, 36.8], [36.0, 36.6], [35.9, 35.4], [35.6, 34.3], [35.1, 33.1], [34.6, 31.9], [34.2, 31.3], [32.3, 31.2], [31.0, 31.6], [29.9, 31.2], [28.0, 31.1], [26, 31.5]],
  [[32.55, 29.95], [32.6, 29.0], [33.6, 27.2], [34.4, 25.8], [35.6, 23.9], [37.3, 21.0], [37.4, 18.5], [38.6, 17.0], [39.7, 15.2], [41.2, 13.8], [43.3, 12.6], [43.5, 12.7], [42.7, 15.0], [42.6, 16.5], [41.0, 19.0], [39.2, 21.4], [38.1, 24.0], [36.5, 25.9], [35.2, 28.0], [35.0, 29.5], [34.25, 27.75], [33.6, 28.4]],
  [[43.5, 12.7], [45, 12.8], [48, 14], [50, 15], [52.2, 15.6], [55, 17], [56.8, 18.5], [58, 20], [58, 12], [43.3, 12]],
  [[48.0, 30.0], [48.5, 28.0], [49.6, 26.8], [50.2, 26.0], [50.8, 24.8], [51.6, 24.2], [54, 24.2], [56.0, 25.0], [56.3, 26.2], [57.4, 24.0], [58, 23.6], [58, 25.6], [56.0, 27.1], [54.5, 26.6], [52, 27.5], [50.5, 29.0], [49.2, 30.1]],
];
const RIVERS = [
  [[30.9, 31.4], [31.0, 30.5], [31.2, 30.0], [31.25, 29.0], [30.8, 27.5], [32.2, 26.0], [32.9, 24.1], [32.4, 21.5], [31.8, 20.0]],
  [[38.0, 36.9], [38.4, 35.9], [40.1, 35.3], [41.4, 34.5], [43.0, 33.3], [44.4, 32.5], [46.0, 31.0], [47.5, 30.9], [48.0, 30.2]],
  [[40.8, 37.9], [42.2, 37.3], [43.15, 36.36], [43.7, 35.0], [44.4, 33.3], [46.5, 32.0], [47.5, 31.0]],
];
const REGIONS = [["Egypt", 29.5, 26.5], ["Sinai", 33.6, 29.6], ["Sham", 37.6, 33.2], ["Iraq", 45.2, 33.8], ["Hijaz", 40.0, 23.6], ["Najd", 45.0, 25.0], ["Yemen", 45.3, 14.6], ["Anatolia", 33, 38.2]];
const SEA_NAMES = [["Mediterranean Sea", 29.2, 33.6, 0], ["Red Sea", 38.3, 20.2, 60], ["The Gulf", 52.3, 26.0, -25], ["Arabian Sea", 54.2, 14.6, 0]];

function stateOf(progress, id) {
  if (storyDoneIn(progress, id)) return "done";
  if (STORIES[id] && Object.keys(progress?.[id] || {}).length) return "open";
  return "locked";
}

export function MapPage({ progress }) {
  const [sel, setSel] = useState(null);
  const places = PROPHETS.filter((p) => PLACES[p.id]?.lon);
  const unknown = PROPHETS.filter((p) => !PLACES[p.id]?.lon);
  const done = PROPHETS.filter((p) => storyDoneIn(progress, p.id)).length;
  const pick = (id) => setSel(id === sel ? null : id);
  const info = sel && findProphet(sel);
  return (
    <>
      <SubHero title="Map of the prophets" arabic="خريطة الأنبياء">
        Where each story happened, and when. A place lights up in gold when you finish that prophet's story ({done} of {PROPHETS.length} so far).
      </SubHero>
      <div className="sx-map-wrap card">
        <svg className="sx-map" viewBox="0 0 1000 930" role="img" aria-label="Map of the lands of the prophets">
          <defs>
            <radialGradient id="sx-land" cx=".45" cy=".4" r=".8"><stop offset="0" stopColor="var(--sx-land1)" /><stop offset="1" stopColor="var(--sx-land2)" /></radialGradient>
            <pattern id="sx-waves" width="40" height="20" patternUnits="userSpaceOnUse"><path d="M0 10 Q10 4 20 10 T40 10" fill="none" stroke="var(--sx-wave)" strokeWidth="1.2" /></pattern>
            <radialGradient id="sx-glow"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".9" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="1000" height="930" fill="url(#sx-land)" />
          {SEAS.map((s, i) => <g key={i}><polygon points={poly(s)} className="sx-sea" /><polygon points={poly(s)} fill="url(#sx-waves)" /></g>)}
          <ellipse cx={px(35.5, 31.5)[0]} cy={px(35.5, 31.5)[1]} rx="5" ry="16" className="sx-sea" />
          {RIVERS.map((r, i) => <path key={i} d={line(r)} className="sx-river" />)}
          {REGIONS.map(([n, lo, la]) => { const [x, y] = px(lo, la); return <text key={n} x={x} y={y} className="sx-region">{n}</text>; })}
          {SEA_NAMES.map(([n, lo, la, rot]) => { const [x, y] = px(lo, la); return <text key={n} x={x} y={y} className="sx-seaname" transform={`rotate(${rot} ${x} ${y})`}>{n}</text>; })}
          {places.map((p) => PLACES[p.id].path && stateOf(progress, p.id) === "done" && <path key={"p" + p.id} d={line(PLACES[p.id].path)} className="sx-journey" />)}
          {places.map((p, i) => {
            const pl = PLACES[p.id];
            const [x, y] = px(pl.lon, pl.lat);
            const st = stateOf(progress, p.id);
            const n = PROPHETS.indexOf(p) + 1;
            const dupe = places.slice(0, i).filter((q) => Math.hypot(px(PLACES[q.id].lon, PLACES[q.id].lat)[0] - x, px(PLACES[q.id].lon, PLACES[q.id].lat)[1] - y) < 18).length;
            const lx = x + 16, ly = y + 6 + dupe * 24;
            return (
              <g key={p.id} className={`sx-pin ${st}` + (sel === p.id ? " sel" : "")} onClick={() => pick(p.id)} role="button" tabIndex={0} aria-label={`${p.name}: ${pl.place}`} onKeyDown={(e) => e.key === "Enter" && pick(p.id)}>
                {st === "done" && <circle cx={x} cy={y} r="30" fill="url(#sx-glow)" className="sx-pin-glow" />}
                <circle cx={x} cy={y} r="11" className="sx-pin-dot" />
                <text x={x} y={y + 4} className="sx-pin-n">{st === "locked" ? "?" : n}</text>
                <text x={lx} y={ly} className="sx-pin-label">{p.name.replace(/ and .*/, "")}</text>
              </g>
            );
          })}
        </svg>
        {info && (
          <div className="sx-map-info anim-up" role="status">
            <b>{info.name} <span className="arabic" lang="ar">{info.ar}</span></b>
            {stateOf(progress, sel) === "locked" && STORIES[sel] ? <p className="muted">Finish this story to reveal its place on the map.</p>
              : <><p>{PLACES[sel].place}</p><small className="muted">{PLACES[sel].src}</small></>}
            {STORIES[sel] && <Link to={`/stories/${sel}`} className="btn btn-sm btn-gold">Open the story</Link>}
          </div>
        )}
      </div>
      <p className="small muted sx-note">Places are approximate. Only some are named in the Quran; the rest are what scholars or historians say, and each one says which.</p>
      {unknown.length > 0 && (
        <div className="card sx-unknown">
          <b>Place not told</b>
          <p className="small muted">For these prophets, the Quran and authentic hadith do not tell us where they lived, so we do not guess.</p>
          <div className="sx-chips">{unknown.map((p) => <span key={p.id} className={"sx-chip " + stateOf(progress, p.id)}>{p.name}</span>)}</div>
        </div>
      )}
      <h2 className="sx-h2">The eras, in order</h2>
      <ol className="sx-eras">
        {ERAS.map((e, i) => (
          <li key={e.name} className="card" style={{ "--d": `${i * 60}ms` }}>
            <span className="sx-era-n">{i + 1}</span>
            <div>
              <b>{e.name}</b>
              <small className="muted">{e.note}</small>
              <div className="sx-chips">{e.ids.map((id) => { const p = findProphet(id); const st = stateOf(progress, id); return STORIES[id] ? <Link key={id} to={`/stories/${id}`} className={"sx-chip " + st}>{st === "done" ? "✓ " : ""}{p.name}</Link> : <span key={id} className="sx-chip soon">{p.name}</span>; })}</div>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

/* ---------------- Connections web ---------------- */
export function WebPage({ progress }) {
  const [sel, setSel] = useState("ibrahim");
  const node = (id) => WEB_NODES.find((n) => n.id === id);
  const links = WEB_LINKS.filter((l) => l.a === sel || l.b === sel);
  const near = new Set(links.flatMap((l) => [l.a, l.b]));
  const curve = (a, b) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; const dx = b.x - a.x, dy = b.y - a.y; return `M${a.x} ${a.y} Q${mx - dy * 0.12} ${my + dx * 0.12} ${b.x} ${b.y}`; };
  return (
    <>
      <SubHero title="How the prophets are connected" arabic="شجرة الأنبياء">
        Fathers and sons, brothers and cousins, and the long line from Nuh and Ibrahim. Tap a name to see how it links, and where we know it from.
      </SubHero>
      <div className="sx-web-layout">
        <div className="card sx-web-wrap">
          <svg className="sx-web" viewBox="0 0 1000 1200" role="img" aria-label="Connections between the prophets">
            {WEB_LINKS.map((l, i) => {
              const a = node(l.a), b = node(l.b);
              const on = l.a === sel || l.b === sel;
              return <path key={i} d={curve(a, b)} className={`sx-edge ${l.kind}` + (on ? " on" : "")} />;
            })}
            {WEB_LINKS.filter((l) => l.a === sel || l.b === sel).map((l, i) => {
              const a = node(l.a), b = node(l.b);
              return <text key={"t" + i} x={(a.x + b.x) / 2 - (b.y - a.y) * 0.06} y={(a.y + b.y) / 2 + (b.x - a.x) * 0.06} className="sx-edge-label">{l.label}</text>;
            })}
            {WEB_NODES.map((n) => {
              const p = findProphet(n.id);
              const st = p ? stateOf(progress, n.id) : "other";
              return (
                <g key={n.id} className={`sx-node ${st}` + (n.id === sel ? " sel" : near.has(n.id) ? " near" : "") + (n.prophet === false ? " person" : "")} onClick={() => setSel(n.id)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setSel(n.id)}>
                  <circle cx={n.x} cy={n.y} r={n.id === sel ? 40 : 34} />
                  <text x={n.x} y={n.y + 7} className="sx-node-ar arabic">{n.ar || p?.ar.split(" ")[0]}</text>
                  <text x={n.x} y={n.y + 62} className="sx-node-name">{webName(n.id)}</text>
                </g>
              );
            })}
          </svg>
          <p className="small muted sx-legend"><span className="sx-k family" /> parent and child <span className="sx-k line" /> descendant / came after <span className="sx-k tie" /> other bond</p>
        </div>
        <aside className="card sx-web-info">
          <b className="sx-web-title">{webName(sel)} <span className="arabic" lang="ar">{node(sel).ar || findProphet(sel)?.ar}</span></b>
          {node(sel).prophet === false && <small className="muted">Not a prophet: Maryam is honoured in the Quran, which has a surah named after her.</small>}
          <ul className="sx-web-list">
            {links.map((l, i) => (
              <li key={i}>
                <b>{l.a === sel ? `${webName(l.b)}` : `${webName(l.a)}`}</b>: {l.label}
                <small className="muted">{l.src}</small>
              </li>
            ))}
          </ul>
          {STORIES[sel] && <Link to={`/stories/${sel}`} className="btn btn-sm btn-gold">Open the story</Link>}
        </aside>
      </div>
    </>
  );
}

/* ---------------- Card album ---------------- */
const KIND = { place: ["Place", "🏞️"], event: ["Event", "✨"], miracle: ["Miracle", "🌟"] };
export function CardsPage({ progress }) {
  const [open, setOpen] = useState(null);
  const [filter, setFilter] = useState("all");
  const owned = CARDS.filter((c) => hasCard(progress, c)).length;
  const list = CARDS.filter((c) => filter === "all" || c.kind === filter);
  return (
    <>
      <SubHero title="Card album" arabic="بطاقات القصص">
        Collect a card for the places, events and miracles of each story. Finish the chapter on the card to win it. You have {owned} of {CARDS.length}.
      </SubHero>
      <div className="sx-tabs" role="tablist">
        {[["all", "All"], ["place", "Places"], ["event", "Events"], ["miracle", "Miracles"]].map(([k, t]) => <button key={k} type="button" role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{t}</button>)}
      </div>
      <div className="sx-cards">
        {list.map((c, i) => {
          const have = hasCard(progress, c);
          const p = findProphet(c.p);
          return (
            <button key={c.id} type="button" className={"sx-card " + c.kind + (have ? " have" : " missing")} style={{ "--d": `${Math.min(i, 12) * 40}ms` }} onClick={() => have && setOpen(c)} aria-label={have ? c.title : `Locked card: finish ${p.name} chapter ${c.ch}`}>
              <span className="sx-card-art">{have ? <Scene art={cardArt(c)} narrow /> : <span className="sx-card-q">?</span>}</span>
              <span className="sx-card-kind">{KIND[c.kind][1]} {KIND[c.kind][0]}</span>
              <span className="sx-card-no">#{String(c.no).padStart(2, "0")}</span>
              <span className="sx-card-body">
                <b>{have ? c.title : "Locked"}</b>
                <small>{have ? p.name : `${p.name} · chapter ${c.ch}`}</small>
              </span>
            </button>
          );
        })}
      </div>
      {open && (
        <div className="sx-card-modal" role="dialog" aria-label={open.title} onClick={() => setOpen(null)}>
          <div className={"sx-card big have " + open.kind} onClick={(e) => e.stopPropagation()}>
            <span className="sx-card-art"><Scene art={cardArt(open)} narrow /></span>
            <span className="sx-card-kind">{KIND[open.kind][1]} {KIND[open.kind][0]}</span>
            <span className="sx-card-no">#{String(open.no).padStart(2, "0")}</span>
            <span className="sx-card-body">
              <b>{open.title}</b>
              <small>Prophet {findProphet(open.p).name} · chapter {open.ch}</small>
              <p>{open.text}</p>
              <small className="sx-card-ref">{open.ref}</small>
            </span>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => setOpen(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------- Weekly league ---------------- */
export function LeaderboardPage() {
  const [scope, setScope] = useState("friends");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const { badges } = useBadges();
  useEffect(() => { setData(null); api(`/api/stories/weekly?scope=${scope}`).then(setData).catch((e) => setError(e.message)); }, [scope]);
  const daysLeft = data ? Math.max(0, Math.ceil((Date.parse(data.ends) - Date.now()) / 864e5)) : null;
  const done = Object.keys(STORIES);
  return (
    <>
      <SubHero kicker="Stories · Arena" title="Weekly story league" arabic="دوري القصص">
        Every boss quiz you take this week adds your best score for that story. Points: 10 per right answer plus the seconds you had left. Resets every Monday{daysLeft !== null ? `, in ${daysLeft} day${daysLeft === 1 ? "" : "s"}` : ""}.
      </SubHero>
      <div className="sx-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={scope === "friends"} className={scope === "friends" ? "on" : ""} onClick={() => setScope("friends")}>My friends</button>
        <button type="button" role="tab" aria-selected={scope === "all"} className={scope === "all" ? "on" : ""} onClick={() => setScope("all")}>Everyone</button>
      </div>
      {error && <div className="notice" role="alert">{error}</div>}
      {!data && !error && <div className="card arena-skel" />}
      {data && (data.top.length === 0 ? (
        <div className="card center"><p className="sx-big-ic">⚔️</p><h2>No scores yet this week</h2><p className="muted">{scope === "friends" ? "Take a boss quiz, then invite friends from Community to race you." : "Be the first: take a boss quiz."}</p></div>
      ) : (
        <ol className="sx-board card">
          {data.top.map((r) => (
            <li key={r.id} className={r.id === data.me ? "me" : ""}>
              <span className="sx-board-rank">{r.rank <= 3 ? ["🥇", "🥈", "🥉"][r.rank - 1] : r.rank}</span>
              <Link to={`/profile/${r.id}`} className="sx-board-name">{r.name}{r.id === data.me ? " (you)" : ""}</Link>
              <small className="muted">{r.stories} stor{r.stories === 1 ? "y" : "ies"}</small>
              <b>{r.points}</b>
            </li>
          ))}
        </ol>
      ))}
      <h2 className="sx-h2">Boss quizzes</h2>
      <div className="sx-boss-grid">
        {done.map((id) => { const p = findProphet(id); const has = badges.includes(id); return (
          <Link key={id} to={`/stories/${id}/boss`} className={"card sx-boss-tile" + (has ? " badge" : "")}>
            <span aria-hidden="true">{has ? "🏅" : "⚔️"}</span><b>{p.name}</b><small className="muted">{has ? "Perfect badge earned" : "10 questions · 15 s each"}</small>
          </Link>
        ); })}
      </div>
    </>
  );
}
