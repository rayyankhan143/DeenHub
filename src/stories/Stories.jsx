// Stories of the prophets (Qisas al-Anbiya): a journey in order, starting with
// Adam. Each story is a cinematic, scene-by-scene experience with the real
// ayat on screen, games between chapters and a quiz for XP.
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import { audioUrl, cleanTranslation, getJSON } from "../quran/api.js";
import { loadHadith } from "../daily/daily.js";
import { PROPHETS, findProphet, honorific } from "./prophets.js";
import { STORIES } from "./adam.js";
import Scene from "./Scenes.jsx";
import { GatherGame, MemoryGame, OrderGame, WhispersGame } from "./Games.jsx";
import "./stories.css";

export default function Stories() {
  return (
    <Routes>
      <Route index element={<Journey />} />
      <Route path=":id" element={<StoryIntro />} />
      <Route path=":id/play/:chapter" element={<Player />} />
    </Routes>
  );
}

export function useStoryProgress() {
  const [progress, setProgress] = useState(null);
  const reload = useCallback(() => { api("/api/stories/progress").then((d) => setProgress(d.progress || {})).catch(() => setProgress({})); }, []);
  useEffect(reload, [reload]);
  return { progress, reload };
}

const isDone = (progress, story) => !!story && story.chapters.every((c) => progress?.[story.id]?.[c.n]);
const nextChapter = (progress, story) => story.chapters.find((c) => !progress?.[story.id]?.[c.n]) || null;

// Which prophet the visitor is on now (the first story not finished).
function currentIndex(progress) {
  const i = PROPHETS.findIndex((p) => !isDone(progress, STORIES[p.id]));
  return i < 0 ? PROPHETS.length - 1 : i;
}

/* ---------------- Journey map ---------------- */
function Journey() {
  const { progress } = useStoryProgress();
  const cur = currentIndex(progress);
  return (
    <>
      <PageHero kicker="Qisas al-Anbiya" title="Stories of the Prophets" arabic="قصص الأنبياء">
        One journey, in order, from the first human to the final messenger. Each story unlocks the next. Told from the Quran and authentic hadith, with no faces shown.
      </PageHero>
      <ol className="sj-path">
        {PROPHETS.map((p, i) => {
          const story = STORIES[p.id];
          const done = isDone(progress, story);
          const open = i <= cur && p.live;
          const state = done ? "done" : open ? "open" : "locked";
          const inner = (
            <>
              <span className="sj-node" aria-hidden="true">{done ? "✓" : state === "locked" ? "🔒" : i + 1}</span>
              <span className="sj-text">
                <span className="sj-name"><b>{p.name}</b> <span className="arabic" lang="ar">{p.ar}</span> {honorific(p) && <small className="arabic sj-as" lang="ar">{honorific(p)}</small>}</span>
                <small className="muted">{p.tagline}</small>
                {state === "open" && <span className="sj-tag">{progress && nextChapter(progress, story)?.n > 1 ? "Continue" : "Begin"} →</span>}
                {state === "locked" && <span className="sj-tag muted">{p.live ? `Finish ${PROPHETS[i - 1]?.name} to unlock` : "Coming soon"}</span>}
              </span>
            </>
          );
          return (
            <li key={p.id} className={"sj-step " + state + (i % 2 ? " right" : "")} style={{ "--d": `${Math.min(i, 8) * 50}ms` }}>
              {state === "locked" ? <div className="card sj-card">{inner}</div> : <Link to={`/stories/${p.id}`} className="card sj-card">{inner}</Link>}
            </li>
          );
        })}
      </ol>
    </>
  );
}

/* ---------------- Story intro (chapters) ---------------- */
function StoryIntro() {
  const { id } = useParams();
  const p = findProphet(id);
  const story = STORIES[id];
  const { progress } = useStoryProgress();
  if (!p || !story) {
    return (
      <div className="card sj-soon">
        <h2>{p ? `The story of ${p.name} is coming soon` : "Story not found"}</h2>
        <p className="muted">Finish the stories before it, in shaa Allah it will be here soon.</p>
        <Link to="/stories" className="btn btn-primary">Back to the journey</Link>
      </div>
    );
  }
  const next = progress ? nextChapter(progress, story) : null;
  const all = progress && !next;
  return (
    <>
      <div className="sj-intro">
        <div className="sj-intro-art"><Scene art={story.chapters[0].scenes[0].art} /></div>
        <div className="sj-intro-text">
          <p className="sj-kicker">Story {PROPHETS.indexOf(p) + 1} of {PROPHETS.length}</p>
          <h1>Prophet {p.name} <span className="arabic" lang="ar">{p.ar} {honorific(p)}</span></h1>
          <p>{story.subtitle}</p>
          <Link to={`/stories/${id}/play/${all ? "end" : next?.n || 1}`} className="btn btn-gold">{all ? "Watch the ending again" : next?.n > 1 ? `Continue: Chapter ${next.n}` : "Begin the story"}</Link>
        </div>
      </div>
      <ol className="sj-chapters">
        {story.chapters.map((c) => {
          const done = !!progress?.[id]?.[c.n];
          const open = c.n === 1 || !!progress?.[id]?.[c.n - 1];
          return (
            <li key={c.n}>
              {open ? (
                <Link to={`/stories/${id}/play/${c.n}`} className={"card sj-ch" + (done ? " done" : "")}>
                  <span className="sj-ch-n">{done ? "✓" : c.n}</span>
                  <span><b>{c.title}</b> <span className="arabic muted" lang="ar">{c.ar}</span><small className="muted">{c.scenes.length} scenes{c.game ? " · game" : ""} · quiz{done ? ` · ${progress[id][c.n].score}/${progress[id][c.n].total}` : ""}</small></span>
                </Link>
              ) : (
                <div className="card sj-ch locked"><span className="sj-ch-n">🔒</span><span><b>{c.title}</b><small className="muted">Finish chapter {c.n - 1} first</small></span></div>
              )}
            </li>
          );
        })}
        <li>
          {all ? <Link to={`/stories/${id}/play/end`} className="card sj-ch done"><span className="sj-ch-n">★</span><span><b>The ending</b><small className="muted">And what comes next…</small></span></Link>
            : <div className="card sj-ch locked"><span className="sj-ch-n">★</span><span><b>The ending</b><small className="muted">Unlocks after chapter {story.chapters.length}</small></span></div>}
        </li>
      </ol>
      <p className="small muted sj-sources">Narration is our own short retelling. Every ayah is shown from quran.com (Saheeh International), and hadith from Sahih al-Bukhari. Isra'iliyyat details (such as the serpent and the peacock) are left out, as Ibn Kathir advises.</p>
    </>
  );
}

/* ---------------- Ayah / hadith card ---------------- */
function SourceCard({ scene }) {
  const [items, setItems] = useState(null);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  useEffect(() => {
    let alive = true;
    setItems(null);
    if (scene.hadith) {
      loadHadith(scene.hadith.n, scene.hadith.book)
        .then((h) => alive && setItems(h.english.toLowerCase().includes(scene.hadith.mustInclude) ? [{ kind: "hadith", ...h }] : []))
        .catch(() => alive && setItems([]));
    } else if (scene.ayat?.length) {
      Promise.all(scene.ayat.map((k) => getJSON(`/verses/by_key/${k}?language=en&words=false&translations=20&fields=text_uthmani`).then((d) => ({ kind: "ayah", key: k, arabic: d.verse.text_uthmani, english: cleanTranslation(d.verse.translations?.[0]?.text || "") }))))
        .then((v) => alive && setItems(v)).catch(() => alive && setItems([]));
    } else setItems([]);
    return () => { alive = false; audio.current?.pause(); setPlaying(false); };
  }, [scene]);

  const listen = async () => {
    if (playing) { audio.current?.pause(); setPlaying(false); return; }
    try {
      const keys = scene.ayat;
      const urls = await Promise.all(keys.map((k) => getJSON(`/recitations/7/by_ayah/${k}`).then((d) => audioUrl(d.audio_files[0].url))));
      let i = 0;
      const a = audio.current || (audio.current = new Audio());
      const play = () => { a.src = urls[i]; a.play().catch(() => setPlaying(false)); };
      a.onended = () => { i += 1; if (i < urls.length) play(); else setPlaying(false); };
      setPlaying(true);
      play();
    } catch { setPlaying(false); }
  };

  // A hadith reference is always shown, even if its text could not be loaded.
  if (!items?.length) {
    if (!scene.hadith || items === null) return null;
    return <figure className="pl-source pl-source-ref"><figcaption><span>{scene.hadith.ref}</span></figcaption></figure>;
  }
  const ref = items[0].kind === "hadith" ? scene.hadith.ref : `Quran ${items[0].key}${items.length > 1 ? `–${items[items.length - 1].key.split(":")[1]}` : ""}`;
  return (
    <figure className="pl-source">
      <div className="pl-src-ar arabic" lang="ar" dir="rtl">{items.map((x) => x.arabic).filter(Boolean).join(" ۝ ")}</div>
      <p className="pl-src-en">{items.map((x) => `“${x.english}”`).join(" ")}</p>
      <figcaption>
        <span>{ref}{items[0].kind === "hadith" ? "" : " · Saheeh International"}</span>
        {items[0].kind === "ayah" && <button type="button" className="pl-listen" onClick={listen}>{playing ? "❚❚ Pause" : "▶ Listen"}</button>}
      </figcaption>
    </figure>
  );
}

/* ---------------- Quiz ---------------- */
function Quiz({ chapter, onSubmit }) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const q = chapter.quiz[i];
  const choose = (k) => { if (picked === null) setPicked(k); };
  const next = () => {
    const a = [...answers, picked];
    setAnswers(a); setPicked(null);
    if (i + 1 < chapter.quiz.length) setI(i + 1); else onSubmit(a);
  };
  return (
    <div className="gm">
      <p className="gm-title">Chapter quiz · {i + 1} of {chapter.quiz.length}</p>
      <h2 className="qz-q">{q[0]}</h2>
      <div className="qz-opts">
        {q[1].map((o, k) => (
          <button key={k} type="button" className={"qz-opt" + (picked !== null ? (k === q[2] ? " right" : picked === k ? " wrong" : " dim") : "")} onClick={() => choose(k)}>{o}</button>
        ))}
      </div>
      {picked !== null && <button type="button" className="btn btn-gold" onClick={next}>{i + 1 < chapter.quiz.length ? "Next question →" : "Finish chapter"}</button>}
    </div>
  );
}

/* ---------------- Player ---------------- */
function Player() {
  const { id, chapter: chParam } = useParams();
  const story = STORIES[id];
  const p = findProphet(id);
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const { progress, reload } = useStoryProgress();
  const isEnd = chParam === "end";
  const chapter = isEnd ? null : story?.chapters.find((c) => c.n === Number(chParam));
  const scenes = isEnd ? [...story.ending, story.next] : chapter?.scenes || [];
  const [phase, setPhase] = useState("title"); // title | scene | game | quiz | result | finale
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [auto, setAuto] = useState(() => { try { return localStorage.getItem("deenhub_story_auto") === "1"; } catch { return false; } });
  const toggleAuto = () => setAuto((a) => { try { localStorage.setItem("deenhub_story_auto", a ? "0" : "1"); } catch {} return !a; });

  useEffect(() => { setPhase("title"); setIdx(0); setResult(null); setError(""); }, [chParam]);
  useEffect(() => {
    document.body.classList.add("pl-open");
    return () => document.body.classList.remove("pl-open");
  }, []);

  const locked = progress && story && (isEnd ? !isDone(progress, story) : chapter && chapter.n > 1 && !progress[id]?.[chapter.n - 1]);
  const advance = useCallback(() => {
    if (phase === "title") { setPhase("scene"); setIdx(0); return; }
    if (phase !== "scene") return;
    if (idx + 1 < scenes.length) { setIdx(idx + 1); return; }
    if (isEnd) setPhase("finale");
    else setPhase(chapter.game ? "game" : "quiz");
  }, [phase, idx, scenes.length, isEnd, chapter]);
  const back = () => { if (phase === "scene" && idx > 0) setIdx(idx - 1); else if (phase === "scene") setPhase("title"); };

  // Autoplay: move on by itself, giving time to read (games and quizzes wait).
  useEffect(() => {
    if (!auto || (phase !== "scene" && phase !== "title")) return;
    const words = phase === "scene" ? scenes[idx]?.text.split(/\s+/).length || 0 : 0;
    const extra = phase === "scene" && (scenes[idx]?.ayat?.length || scenes[idx]?.hadith) ? 6000 : 0;
    const t = setTimeout(advance, phase === "title" ? 3000 : Math.max(6000, words * 330 + 2500 + extra));
    return () => clearTimeout(t);
  }, [auto, phase, idx, scenes, advance]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); advance(); }
      if (e.key === "ArrowLeft") back();
      if (e.key === "Escape") navigate(`/stories/${id}`);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  if (!story || (!chapter && !isEnd)) return <div className="card">Chapter not found. <Link to="/stories">Back</Link></div>;
  if (locked) return <div className="card sj-soon"><h2>This part is still locked</h2><p className="muted">Finish the chapter before it first.</p><Link className="btn btn-primary" to={`/stories/${id}`}>Back to the chapters</Link></div>;

  const submit = async (answers) => {
    setError("");
    try {
      const r = await api("/api/stories/chapter", { story: id, chapter: chapter.n, answers });
      setResult(r);
      setPhase("result");
      if (r.xp) refresh();
      reload();
    } catch (e) { setError(e.message); setPhase("result"); setResult({ passed: false, score: 0, total: chapter.quiz.length, xp: 0 }); }
  };

  const scene = phase === "scene" ? scenes[idx] : null;
  const art = phase === "title" ? (isEnd ? "earth" : chapter.scenes[0].art) : scene?.art || (phase === "finale" ? "next" : chapter?.scenes[chapter.scenes.length - 1].art);
  const last = isEnd || chapter.n === story.chapters.length;
  const isNextTeaser = isEnd && phase === "scene" && idx === scenes.length - 1;

  return (
    <div className="pl" role="dialog" aria-label={`Story of ${p.name}`}>
      <div className="pl-stage" key={`${chParam}-${phase}-${idx}`}>
        <Scene art={art} />
      </div>
      <div className="pl-motes" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i * 1.3) % 9}s`, animationDuration: `${9 + (i % 5) * 2}s` }} />)}</div>
      <div className="pl-vignette" aria-hidden="true" />

      <header className="pl-top">
        <Link to={`/stories/${id}`} className="pl-close" aria-label="Close story">✕</Link>
        <div className="pl-chap">{isEnd ? "The ending" : `Chapter ${chapter.n} · ${chapter.title}`}</div>
        <button type="button" className={"pl-auto" + (auto ? " on" : "")} onClick={toggleAuto} aria-pressed={auto} title="Play the scenes by themselves">{auto ? "❚❚ Auto" : "▶ Auto"}</button>
        {phase === "scene" && <div className="pl-dots" aria-label={`Scene ${idx + 1} of ${scenes.length}`}>{scenes.map((_, i) => <span key={i} className={i <= idx ? "on" : ""} />)}</div>}
      </header>

      {phase === "title" && (
        <button type="button" className="pl-title" onClick={advance}>
          <span className="pl-title-kicker">{isEnd ? `Prophet ${p.name}` : `Chapter ${chapter.n}`}</span>
          <span className="pl-title-main">{isEnd ? "The Ending" : chapter.title}</span>
          <span className="pl-title-ar arabic" lang="ar">{isEnd ? "الخاتمة" : chapter.ar}</span>
          <span className="pl-tap">Tap to begin</span>
        </button>
      )}

      {phase === "scene" && (
        <div className="pl-bottom" key={`t-${idx}`}>
          {isNextTeaser && <p className="pl-next-name">Next: Prophet {findProphet(story.next.id).name} <span className="arabic" lang="ar">{findProphet(story.next.id).ar}</span> 🔒</p>}
          <p className="pl-text" aria-label={scene.text}>{scene.text.split(" ").map((w, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${0.15 + i * 0.045}s` }}>{w} </span>)}</p>
          <SourceCard scene={scene} />
          <div className="pl-nav">
            <button type="button" className="btn btn-ghost btn-sm pl-back" onClick={back}>← Back</button>
            <button type="button" className="btn btn-gold" onClick={advance}>{idx + 1 < scenes.length ? "Next →" : isEnd ? "Finish" : chapter.game ? "Play the game →" : "Take the quiz →"}</button>
          </div>
        </div>
      )}

      {phase === "game" && (
        <div className="pl-panel">
          {chapter.game === "memory" && <MemoryGame pairs={story.names} onDone={() => setPhase("quiz")} />}
          {chapter.game === "whispers" && <WhispersGame onDone={() => setPhase("quiz")} />}
          {chapter.game === "order" && <OrderGame items={story.order} onDone={() => setPhase("quiz")} />}
          {chapter.game === "gather" && <GatherGame onDone={() => setPhase("quiz")} />}
          <button type="button" className="pl-skip" onClick={() => setPhase("quiz")}>Skip game</button>
        </div>
      )}

      {phase === "quiz" && <div className="pl-panel"><Quiz chapter={chapter} onSubmit={submit} /></div>}

      {phase === "result" && result && (
        <div className="pl-panel">
          <div className="gm pl-result">
            {result.passed ? (
              <>
                <span className="pl-seal" aria-hidden="true">✦</span>
                <p className="gm-title">Chapter {chapter.n} complete</p>
                <h2 className="qz-q">{result.score}/{result.total} correct</h2>
                {result.xp > 0 ? <p className="pl-xp">+{result.xp} XP{result.storyDone ? " (including the story bonus)" : ""}</p> : <p className="muted">You already earned the XP for this chapter.</p>}
                <button type="button" className="btn btn-gold" onClick={() => navigate(`/stories/${id}/play/${last ? "end" : chapter.n + 1}`)}>{last ? "Watch the ending →" : `Chapter ${chapter.n + 1} →`}</button>
              </>
            ) : (
              <>
                <p className="gm-title">Almost</p>
                <h2 className="qz-q">{result.score}/{result.total} correct</h2>
                <p className="muted">{error || `Get at least ${result.total - 1} right to finish the chapter.`}</p>
                <div className="gm-row">
                  <button type="button" className="btn btn-ghost" onClick={() => { setPhase("scene"); setIdx(0); }}>Watch again</button>
                  <button type="button" className="btn btn-gold" onClick={() => setPhase("quiz")}>Try the quiz again</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {phase === "finale" && (
        <div className="pl-panel">
          <div className="gm pl-result">
            <span className="pl-seal big" aria-hidden="true">✦</span>
            <p className="gm-title">Story complete</p>
            <h2 className="qz-q">Prophet {p.name} <span className="arabic" lang="ar">{honorific(p)}</span></h2>
            <p className="muted">The story of Prophet {findProphet(story.next.id).name} is being prepared. It will unlock here, in shaa Allah.</p>
            <div className="gm-row">
              <Link to="/stories" className="btn btn-gold">Back to the journey</Link>
              <Link to={`/stories/${id}`} className="btn btn-ghost">Chapters</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Home card ---------------- */
export function ContinueStory() {
  const { progress } = useStoryProgress();
  if (!progress) return null;
  let i = currentIndex(progress);
  // The next prophet's story isn't built yet: show the last one as finished.
  while (i > 0 && !STORIES[PROPHETS[i].id]) i -= 1;
  const p = PROPHETS[i];
  const story = STORIES[p.id];
  if (!story) return null;
  const next = nextChapter(progress, story);
  const started = Object.keys(progress[p.id] || {}).length > 0;
  const art = next ? next.scenes[0].art : "next";
  return (
    <Link to={next ? `/stories/${p.id}/play/${next.n}` : `/stories/${p.id}`} className="sj-home anim-up">
      <span className="sj-home-art"><Scene art={art} narrow={false} /></span>
      <span className="sj-home-text">
        <small>Stories of the Prophets</small>
        <b>{next ? (started ? `Continue: ${next.title}` : `Begin with Prophet ${p.name}`) : `Prophet ${p.name}: story complete ✓`}</b>
        <span>{next ? `Chapter ${next.n} of ${story.chapters.length} · Prophet ${p.name}` : `Next: Prophet ${PROPHETS[i + 1]?.name}, coming soon`}</span>
      </span>
      <span className="sj-home-go" aria-hidden="true">▶</span>
    </Link>
  );
}
