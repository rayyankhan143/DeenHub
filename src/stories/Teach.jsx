// Teacher pack: for each story, classroom slides, a printable worksheet with an
// answer key, and a class code so students take the boss quiz and the teacher
// sees their results.
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../compete/api.js";
import { PROPHETS, findProphet } from "./prophets.js";
import { STORIES } from "./all.js";
import Scene from "./Scenes.jsx";
import { SubHero, useSurahNames } from "./Extras.jsx";
import { quranRanges } from "./extras.js";

const firstSentence = (t) => (t.match(/^[^.!?]+[.!?]/)?.[0] || t).trim();

export function TeachIndex() {
  return (
    <>
      <SubHero title="Teacher pack" arabic="حقيبة المعلم">
        Everything to teach a story in class: slides to show on a big screen, a worksheet to print, the answer key, and a class code so your students' boss quiz results come to you.
      </SubHero>
      <div className="sx-boss-grid">
        {PROPHETS.filter((p) => STORIES[p.id]).map((p) => (
          <Link key={p.id} to={`/stories/teach/${p.id}`} className="card sx-boss-tile"><span aria-hidden="true">🍎</span><b>{p.name}</b><small className="muted">{STORIES[p.id].chapters.length} chapters</small></Link>
        ))}
      </div>
    </>
  );
}

export default function Teach() {
  const { id } = useParams();
  const story = STORIES[id];
  const p = findProphet(id);
  const [tab, setTab] = useState("slides");
  if (!story) return <div className="card">Story not found. <Link to="/stories/teach">Back</Link></div>;
  return (
    <div className="tp">
      <Link to="/stories/teach" className="sx-back no-print">← Teacher pack</Link>
      <div className="no-print">
        <h1 className="tp-title">Teaching Prophet {p.name} <span className="arabic" lang="ar">{p.ar}</span></h1>
        <div className="sx-tabs" role="tablist">
          {[["slides", "📽️ Slides"], ["sheet", "📝 Worksheet"], ["key", "🔑 Answer key"], ["class", "👩‍🏫 Class quiz"]].map(([k, t]) => <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>)}
        </div>
      </div>
      {tab === "slides" && <Slides story={story} p={p} />}
      {(tab === "sheet" || tab === "key") && <Sheet story={story} p={p} answers={tab === "key"} />}
      {tab === "class" && <ClassQuiz story={story} p={p} />}
    </div>
  );
}

/* ---------- Slides ---------- */
function Slides({ story, p }) {
  const names = useSurahNames();
  const slides = [
    { kind: "title" },
    ...story.chapters.map((c) => ({ kind: "ch", c })),
    { kind: "end" },
  ];
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const go = useCallback((d) => setI((x) => Math.max(0, Math.min(slides.length - 1, x + d))), [slides.length]);
  useEffect(() => {
    const k = (e) => { if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") go(-1); if (e.key === "Escape") setFull(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go]);
  const s = slides[i];
  const art = s.kind === "ch" ? s.c.scenes[0].art : s.kind === "title" ? story.chapters[0].scenes[0].art : story.ending?.[0]?.art || "next";
  return (
    <div className={"tp-deck" + (full ? " full" : "")}>
      <div className="tp-slide" key={i}>
        <div className="tp-slide-art" aria-hidden="true"><Scene art={art} narrow={false} /></div>
        <div className="tp-slide-text">
          {s.kind === "title" && <>
            <small>Stories of the Prophets</small>
            <h2>Prophet {p.name} <span className="arabic" lang="ar">{p.ar}</span></h2>
            <p>{story.subtitle}</p>
            <ol className="tp-toc">{story.chapters.map((c) => <li key={c.n}>{c.title}</li>)}</ol>
          </>}
          {s.kind === "ch" && <>
            <small>Chapter {s.c.n} of {story.chapters.length}</small>
            <h2>{s.c.title} <span className="arabic" lang="ar">{s.c.ar}</span></h2>
            <ul>{s.c.scenes.filter((_, k) => k % Math.ceil(s.c.scenes.length / 4) === 0).slice(0, 4).map((sc, k) => <li key={k}>{firstSentence(sc.text)}</li>)}</ul>
            {quranRanges(s.c).length > 0 && <p className="tp-refs">📖 {quranRanges(s.c).map((r) => `${names[r.surah] || "Surah " + r.surah} ${r.surah}:${r.from}${r.to > r.from ? "–" + r.to : ""}`).join(" · ")}</p>}
            {s.c.lesson && <p className="tp-lesson">💡 {s.c.lesson.text}</p>}
          </>}
          {s.kind === "end" && <>
            <small>Discuss</small>
            <h2>What did we learn?</h2>
            <ul>{story.chapters.filter((c) => c.lesson).slice(0, 4).map((c) => <li key={c.n}>{c.lesson.text.split(".")[0]}.</li>)}</ul>
            <p className="tp-refs">Now take the boss quiz with your class code!</p>
          </>}
        </div>
      </div>
      <div className="tp-controls">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => go(-1)} disabled={i === 0}>← Back</button>
        <span>{i + 1} / {slides.length}</span>
        <button type="button" className="btn btn-gold btn-sm" onClick={() => go(1)} disabled={i === slides.length - 1}>Next →</button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFull((f) => !f)}>{full ? "Exit full screen" : "⛶ Full screen"}</button>
      </div>
      {!full && <p className="small muted">Tip: on a projector, press Full screen and use the arrow keys. The narration and art come from the story itself; open the story to play a chapter to the class.</p>}
    </div>
  );
}

/* ---------- Worksheet / answer key ---------- */
function Sheet({ story, p, answers }) {
  const names = useSurahNames();
  const L = "ABCD";
  return (
    <>
      <div className="no-print tp-print-bar">
        <button type="button" className="btn btn-gold" onClick={() => window.print()}>🖨️ Print {answers ? "answer key" : "worksheet"}</button>
        <small className="muted">Or save as PDF from the print window.</small>
      </div>
      <article className="tp-sheet">
        <header>
          <h2>Prophet {p.name} <span className="arabic" lang="ar">{p.ar} عليه السلام</span>{answers ? " · Answer key" : ""}</h2>
          {!answers && <p className="tp-lines">Name: <span /> Class: <span /> Date: <span /></p>}
        </header>
        {story.chapters.map((c) => {
          const r = quranRanges(c)[0];
          return (
            <section key={c.n} className="tp-q">
              <h3>{c.n}. {c.title}</h3>
              {c.quiz.slice(0, 2).map((q, k) => (
                <div key={k} className="tp-mc">
                  <p>{q[0]}</p>
                  <ol type="A">{q[1].map((o, j) => <li key={j} className={answers && j === q[2] ? "tp-right" : ""}>{o}{answers && j === q[2] ? "  ✓" : ""}</li>)}</ol>
                </div>
              ))}
              {r && <p className="tp-task">📖 Look up {names[r.surah] ? `Surah ${names[r.surah]}` : "Surah " + r.surah}, {r.surah}:{r.from}. {answers ? "Check that students wrote the meaning in their own words." : "In your own words, what does it say?"}</p>}
              {!answers && r && <div className="tp-write" />}
            </section>
          );
        })}
        <section className="tp-q">
          <h3>Think about it</h3>
          <p>Which moment in the story of Prophet {p.name} taught you the most? Why?</p>
          {!answers && <div className="tp-write tall" />}
          {answers && <p className="muted">Open answer. Look for a real moment from the story and a reason.</p>}
        </section>
        <footer className="small muted">DeenNest · Stories of the Prophets · from the Quran and authentic hadith.{answers ? ` Quick key: ${story.chapters.map((c) => `${c.n}) ${c.quiz.slice(0, 2).map((q) => L[q[2]]).join(", ")}`).join("  ")}` : ""}</footer>
      </article>
    </>
  );
}

/* ---------- Class quiz ---------- */
function ClassQuiz({ story, p }) {
  const [classes, setClasses] = useState(null);
  const [name, setName] = useState("");
  const [open, setOpen] = useState(null);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const reload = useCallback(() => api("/api/stories/classes").then((d) => setClasses(d.classes.filter((c) => c.story === story.id))).catch((e) => setError(e.message)), [story.id]);
  useEffect(() => { reload(); }, [reload]);
  useEffect(() => {
    if (!open) return;
    setResults(null);
    const load = () => api(`/api/stories/class?code=${open}`).then(setResults).catch((e) => setError(e.message));
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, [open]);
  const create = async () => {
    setError("");
    try { const c = await api("/api/stories/class", { story: story.id, name: name || `${p.name} class` }); setName(""); await reload(); setOpen(c.code); } catch (e) { setError(e.message); }
  };
  const link = (code) => `${location.origin}/stories/${story.id}/boss?class=${code}`;
  const copy = (code) => { navigator.clipboard?.writeText(link(code)).then(() => { setCopied(code); setTimeout(() => setCopied(""), 1500); }); };
  return (
    <div className="tp-class">
      <div className="card">
        <h3>Start a class quiz</h3>
        <p className="muted small">You get a code. Students open the link (they need a DeenNest account), take the boss quiz for Prophet {p.name}, and their best score shows here.</p>
        <div className="tp-new">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Class name, e.g. Year 6 Maryam" maxLength={60} />
          <button type="button" className="btn btn-gold" onClick={create}>Make a code</button>
        </div>
        {error && <div className="notice" role="alert">{error}</div>}
      </div>
      {classes?.length > 0 && (
        <div className="tp-classes">
          {classes.map((c) => (
            <div key={c.code} className={"card tp-cls" + (open === c.code ? " on" : "")}>
              <div className="tp-cls-head">
                <span className="tp-code">{c.code}</span>
                <span><b>{c.name}</b><small className="muted">{c.students} student{c.students === 1 ? "" : "s"}</small></span>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => copy(c.code)}>{copied === c.code ? "Copied ✓" : "Copy student link"}</button>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => setOpen(open === c.code ? null : c.code)}>{open === c.code ? "Hide results" : "Results"}</button>
              </div>
              {open === c.code && (
                <div className="tp-results">
                  {!results && <p className="muted">Loading…</p>}
                  {results && results.results.length === 0 && <p className="muted">No one has finished yet. Results update every 10 seconds.</p>}
                  {results && results.results.length > 0 && (
                    <table>
                      <thead><tr><th>Student</th><th>Best</th><th>Tries</th></tr></thead>
                      <tbody>{results.results.map((r) => <tr key={r.id}><td>{r.name}</td><td><b>{r.best}/{r.total}</b>{r.best === r.total ? " 🏅" : ""}</td><td>{r.tries}</td></tr>)}</tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
