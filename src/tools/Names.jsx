// /names: the 99 Names of Allah (from the AlAdhan Asma al-Husna API), with a
// name of the day, search, and a small practice game. Learned names are saved.
import { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { dayIndex } from "../daily/daily.js";
import "./tools.css";

const CACHE = "deenhub_names";
const LEARNED = "deenhub_names_learned";

async function loadNames() {
  try { const c = JSON.parse(localStorage.getItem(CACHE)); if (c?.length === 99) return c; } catch { /* ignore */ }
  const j = await fetch("https://api.aladhan.com/v1/asmaAlHusna").then((r) => r.json());
  const list = (j.data || []).map((n) => ({ n: n.number, ar: n.name, tr: n.transliteration, en: n.en?.meaning || "" })).filter((n) => n.ar);
  if (list.length < 99) throw new Error("incomplete");
  try { localStorage.setItem(CACHE, JSON.stringify(list)); } catch { /* ignore */ }
  return list;
}

const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

function Practice({ names, learned, markLearned, onClose }) {
  const [q, setQ] = useState(null);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const next = () => {
    const pool = names.filter((n) => !learned.has(n.n));
    const target = (pool.length ? pool : names)[Math.floor(Math.random() * (pool.length || names.length))];
    const wrong = shuffle(names.filter((n) => n.n !== target.n && n.en !== target.en)).slice(0, 3);
    setQ({ target, options: shuffle([target, ...wrong]) });
    setPicked(null);
  };
  useEffect(next, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!q) return null;
  const answer = (o) => {
    if (picked) return;
    setPicked(o);
    const ok = o.n === q.target.n;
    setScore((s) => ({ right: s.right + ok, total: s.total + 1 }));
    if (ok) markLearned(q.target.n);
  };
  return (
    <section className="card nm-quiz" aria-label="Practice">
      <header className="nm-quiz-head"><b>Practice</b><span className="muted small">{score.right}/{score.total} right</span><button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>Done</button></header>
      <p className="arabic nm-quiz-ar" lang="ar">{q.target.ar}</p>
      <p className="muted">{q.target.tr} means…</p>
      <div className="nm-opts">
        {q.options.map((o) => (
          <button key={o.n} type="button" className={"nm-opt" + (picked ? (o.n === q.target.n ? " right" : picked.n === o.n ? " wrong" : "") : "")} onClick={() => answer(o)}>{o.en}</button>
        ))}
      </div>
      {picked && <button type="button" className="btn btn-primary btn-sm" onClick={next}>Next name →</button>}
    </section>
  );
}

export default function Names() {
  const [names, setNames] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);
  const [practice, setPractice] = useState(false);
  const [learned, setLearned] = useState(() => { try { return new Set(JSON.parse(localStorage.getItem(LEARNED)) || []); } catch { return new Set(); } });
  const [tries, setTries] = useState(0);

  useEffect(() => { setError(false); loadNames().then(setNames).catch(() => setError(true)); }, [tries]);
  const markLearned = (n) => setLearned((s) => { const x = new Set(s); x.add(n); try { localStorage.setItem(LEARNED, JSON.stringify([...x])); } catch { /* ignore */ } return x; });
  const toggleLearned = (n) => setLearned((s) => { const x = new Set(s); x.has(n) ? x.delete(n) : x.add(n); try { localStorage.setItem(LEARNED, JSON.stringify([...x])); } catch { /* ignore */ } return x; });

  const shown = useMemo(() => {
    if (!names) return [];
    const q = query.trim().toLowerCase();
    return q ? names.filter((n) => `${n.n} ${n.tr} ${n.en}`.toLowerCase().includes(q) || n.ar.includes(query.trim())) : names;
  }, [names, query]);
  const today = names?.[dayIndex() % 99];

  return (
    <>
      <PageHero kicker="Asma al-Husna" title="The 99 Names of Allah" arabic="الأسماء الحسنى"
        aside={<div className="tl-today"><b>{learned.size}/99</b><small>learned</small></div>}>
        “And to Allah belong the best names, so invoke Him by them.” <span className="nm-ref">(Al-A'raf 7:180)</span>
      </PageHero>

      {error ? (
        <div className="card"><p>Couldn't load the names right now.</p><button className="btn btn-ghost btn-sm" onClick={() => setTries((t) => t + 1)}>Try again</button></div>
      ) : !names ? (
        <p className="muted">Loading…</p>
      ) : (
        <>
          <div className="nm-top">
            <section className="nm-today" aria-label="Name of the day">
              <p className="rd-fast-label">Name of the day · {today.n}</p>
              <p className="arabic nm-today-ar" lang="ar">{today.ar}</p>
              <p className="nm-today-tr">{today.tr}</p>
              <p className="nm-today-en">{today.en}</p>
            </section>
            {practice
              ? <Practice names={names} learned={learned} markLearned={markLearned} onClose={() => setPractice(false)} />
              : (
                <section className="card nm-learn">
                  <h2 className="rm-h">Learn them by heart</h2>
                  <p className="muted small">The Prophet ﷺ said that Allah has ninety-nine names, and whoever “ahsaha” (learns and lives by) them will enter Paradise. (Sahih al-Bukhari 7392)</p>
                  <div className="kh-bar"><span style={{ width: `${(learned.size / 99) * 100}%` }} /></div>
                  <button type="button" className="btn btn-gold" onClick={() => setPractice(true)}>Start practice</button>
                </section>
              )}
          </div>

          <input className="nm-search" type="search" placeholder="Search by name, meaning or number" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search names" />

          <div className="nm-grid">
            {shown.map((n) => (
              <button key={n.n} type="button" className={"card nm-card" + (learned.has(n.n) ? " learned" : "") + (open === n.n ? " open" : "")} onClick={() => setOpen(open === n.n ? null : n.n)} aria-expanded={open === n.n}>
                <span className="nm-num">{n.n}</span>
                <span className="arabic nm-ar" lang="ar">{n.ar}</span>
                <b className="nm-tr">{n.tr}</b>
                <span className="nm-en">{n.en}</span>
                {open === n.n && (
                  <span className="nm-mark" role="checkbox" aria-checked={learned.has(n.n)} tabIndex={0}
                    onClick={(e) => { e.stopPropagation(); toggleLearned(n.n); }}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); toggleLearned(n.n); } }}>
                    {learned.has(n.n) ? "✓ Learned" : "Mark as learned"}
                  </span>
                )}
                {learned.has(n.n) && open !== n.n && <span className="nm-tick" aria-label="Learned">✓</span>}
              </button>
            ))}
          </div>
          <p className="small muted">Names, transliteration and meanings from the AlAdhan Asma al-Husna list.</p>
        </>
      )}
    </>
  );
}
