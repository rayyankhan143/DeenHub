// Stories of the prophets (Qisas al-Anbiya): a journey in order, starting with
// Adam. Each story is a cinematic, scene-by-scene experience with the real
// ayat on screen, games between chapters and a quiz for XP.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import { PROPHETS, UNLOCK_ALL, findProphet, honorific } from "./prophets.js";
import { STORIES } from "./all.js";
import Scene from "./Scenes.jsx";
import { GatherGame, MemoryGame, OrderGame, SortGame, SteadyGame, WhispersGame } from "./Games.jsx";
import { GranaryGame, LocustsGame } from "./ArcadeMore.jsx";
import { RiverGame, ScalesGame } from "./GamesMusa.jsx";
import { AntsGame, SlingGame } from "./GamesKings.jsx";
import { TracksGame } from "./GamesMuhammad.jsx";
import { ChoiceGame, LessonCard, ReasonGame, SaiGame, TurnsGame, WordsGame } from "./GamesLesson.jsx";
import { ayahAudio, loadSource, narrateScene, newRun, stopAll, unlock, wait } from "./narrator.js";
import { introFor } from "./script.js";
import { CinemaFx, ambienceOn, cutFor, moodFor, setAmbience, shakeFor, shotFor, toggleAmbience, useLean, wakeAmbience } from "./Cinema.jsx";
import { CardsPage, HubLinks, LeaderboardPage, MapPage, QuranPanel, RankCard, WebPage, useBadges } from "./Extras.jsx";
import Boss from "./Boss.jsx";
import Family from "./Family.jsx";
import Teach, { TeachIndex } from "./Teach.jsx";
import Clip from "./Clip.jsx";
import "./stories.css";
import "./extras.css";
import "./cinema.css";

export default function Stories() {
  return (
    <Routes>
      <Route index element={<Journey />} />
      <Route path="map" element={<WithProgress page={MapPage} />} />
      <Route path="web" element={<WithProgress page={WebPage} />} />
      <Route path="cards" element={<WithProgress page={CardsPage} />} />
      <Route path="leaderboard" element={<LeaderboardPage />} />
      <Route path="family" element={<Family />} />
      <Route path="teach" element={<TeachIndex />} />
      <Route path="teach/:id" element={<Teach />} />
      <Route path=":id/boss" element={<Boss />} />
      <Route path=":id/clip" element={<Clip />} />
      <Route path=":id" element={<StoryIntro />} />
      <Route path=":id/play/:chapter" element={<Player />} />
    </Routes>
  );
}

function WithProgress({ page: Page }) {
  const { progress } = useStoryProgress();
  return <Page progress={progress || {}} />;
}

export function useStoryProgress() {
  const [progress, setProgress] = useState(null);
  const [open, setOpen] = useState([]); // stories opened for a running competition
  const reload = useCallback(() => {
    api("/api/stories/progress").then((d) => { setProgress(d.progress || {}); setOpen(d.open || []); }).catch(() => setProgress({}));
  }, []);
  useEffect(reload, [reload]);
  return { progress, reload, open };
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
  const { progress, open: compOpen } = useStoryProgress();
  const { badges } = useBadges();
  const cur = currentIndex(progress);
  return (
    <>
      <PageHero kicker="Qisas al-Anbiya" title="Stories of the Prophets" arabic="قصص الأنبياء">
        One journey, in order, from the first human to the final messenger. Each story unlocks the next. Told from the Quran and authentic hadith, with no faces shown.
      </PageHero>
      {progress && <RankCard progress={progress} badges={badges} />}
      <HubLinks />
      <ol className="sj-path">
        {PROPHETS.map((p, i) => {
          const story = STORIES[p.id];
          const done = isDone(progress, story);
          const open = (UNLOCK_ALL || i <= cur || compOpen.includes(p.id)) && p.live;
          const state = done ? "done" : open ? "open" : "locked";
          const inner = (
            <>
              <span className="sj-node" aria-hidden="true">{done ? "✓" : state === "locked" ? "🔒" : i + 1}</span>
              <span className="sj-text">
                <span className="sj-name"><b>{p.name}</b> <span className="arabic" lang="ar">{p.ar}</span> {honorific(p) && <small className="arabic sj-as" lang="ar">{honorific(p)}</small>}{badges.includes(p.id) && <span className="sx-badge-mini" title="Boss quiz badge">🏅</span>}</span>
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
  const { progress, open: compOpen } = useStoryProgress();
  const { badges } = useBadges();
  const free = UNLOCK_ALL || compOpen.includes(id);
  const [qOpen, setQOpen] = useState(0);
  if (!p || !story) {
    return (
      <div className="card sj-soon">
        <h2>{p ? `The story of ${p.name} is coming soon` : "Story not found"}</h2>
        <p className="muted">Finish the stories before it, in shaa Allah it will be here soon.</p>
        <Link to="/stories" className="btn btn-primary">Back to the journey</Link>
      </div>
    );
  }
  const pi = PROPHETS.indexOf(p);
  if (!free && progress && pi > 0 && !isDone(progress, STORIES[PROPHETS[pi - 1].id])) {
    return (
      <div className="card sj-soon">
        <h2>🔒 The story of {p.name} is still locked</h2>
        <p className="muted">The journey goes in order. Finish the story of {PROPHETS[pi - 1].name} first to open this one.</p>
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
          <div className="sx-intro-tools">
            {all || free ? <Link to={`/stories/${id}/boss`} className="btn btn-sm btn-primary">{badges.includes(id) ? "🏅 Boss quiz (badge earned)" : "⚔️ Boss quiz"}</Link>
              : <span className="btn btn-sm btn-ghost sx-dis" title="Finish every chapter first">🔒 Boss quiz</span>}
            <Link to={`/stories/${id}/clip`} className="btn btn-sm btn-ghost">🎬 Make a clip</Link>
            <Link to="/stories/family" className="btn btn-sm btn-ghost">👨‍👩‍👧 Family mode</Link>
            <Link to={`/stories/teach/${id}`} className="btn btn-sm btn-ghost">🍎 Teacher pack</Link>
          </div>
        </div>
      </div>
      <ol className="sj-chapters">
        {story.chapters.map((c) => {
          const done = !!progress?.[id]?.[c.n];
          const open = free || c.n === 1 || !!progress?.[id]?.[c.n - 1];
          return (
            <li key={c.n}>
              {open ? (
                <div className="sx-ch-wrap">
                  <Link to={`/stories/${id}/play/${c.n}`} className={"card sj-ch" + (done ? " done" : "")}>
                    <span className="sj-ch-n">{done ? "✓" : c.n}</span>
                    <span><b>{c.title}</b> <span className="arabic muted" lang="ar">{c.ar}</span><small className="muted">{c.scenes.length} scenes{c.game ? " · game" : ""} · quiz{done ? ` · ${progress[id][c.n].score}/${progress[id][c.n].total}` : ""}</small></span>
                  </Link>
                  <button type="button" className={"sx-qbtn" + (qOpen === c.n ? " on" : "")} onClick={() => setQOpen(qOpen === c.n ? 0 : c.n)} aria-expanded={qOpen === c.n}>📖 Where in the Quran</button>
                  {qOpen === c.n && <div className="card sx-qwrap anim-up"><QuranPanel chapter={c} /></div>}
                </div>
              ) : (
                <div className="card sj-ch locked"><span className="sj-ch-n">🔒</span><span><b>{c.title}</b><small className="muted">Finish chapter {c.n - 1} first</small></span></div>
              )}
            </li>
          );
        })}
        <li>
          {all || free ? <Link to={`/stories/${id}/play/end`} className="card sj-ch done"><span className="sj-ch-n">★</span><span><b>The ending</b><small className="muted">And what comes next…</small></span></Link>
            : <div className="card sj-ch locked"><span className="sj-ch-n">★</span><span><b>The ending</b><small className="muted">Unlocks after chapter {story.chapters.length}</small></span></div>}
        </li>
      </ol>
      <p className="small muted sj-sources">Narration is our own short retelling. Every ayah is shown from quran.com (Saheeh International) and recited by Mishary Alafasy, and every hadith shows its reference. {story.sources}</p>
    </>
  );
}

/* ---------------- Ayah / hadith card ---------------- */
function SourceCard({ scene, reciting }) {
  const [items, setItems] = useState(null);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  useEffect(() => {
    let alive = true;
    setItems(null);
    loadSource(scene).then((v) => alive && setItems(v));
    return () => { alive = false; audio.current?.pause(); setPlaying(false); };
  }, [scene]);

  const listen = async () => {
    if (playing) { audio.current?.pause(); setPlaying(false); return; }
    try {
      stopAll();
      const urls = await Promise.all(scene.ayat.map(ayahAudio));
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
    <figure className={"pl-source" + (reciting ? " reciting" : "")}>
      <div className="pl-src-ar arabic" lang="ar" dir="rtl">{items.map((x) => x.arabic).filter(Boolean).join(" ۝ ")}</div>
      <p className="pl-src-en">{items.map((x) => `“${x.english}”`).join(" ")}</p>
      <figcaption>
        <span>{ref}{items[0].kind === "hadith" ? "" : " · Saheeh International"}</span>
        {items[0].kind === "ayah" && (reciting ? <span className="pl-listen on">◉ Reciting</span> : <button type="button" className="pl-listen" onClick={listen}>{playing ? "❚❚ Pause" : "▶ Listen"}</button>)}
      </figcaption>
    </figure>
  );
}

/* ---------------- Art with a crossfade ---------------- */
// The old picture fades and blurs away while the new one grows in, like a
// film cut, instead of jumping.
// Each scene gets its own camera shot (push in, pan, crane up…) and its own
// kind of cut (zoom, whip pan, flash of light, iris, dip to black).
function ArtStage({ art, shot = "push", cut = "zoom", shake = false }) {
  const [layers, setLayers] = useState([{ art, k: 0, shot, cut, shake }]);
  useEffect(() => {
    setLayers((ls) => (ls[ls.length - 1].art === art ? ls : [...ls.slice(-1), { art, k: ls[ls.length - 1].k + 1, shot, cut, shake }]));
  }, [art]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (layers.length < 2) return;
    const t = setTimeout(() => setLayers((ls) => ls.slice(-1)), 1300);
    return () => clearTimeout(t);
  }, [layers]);
  return layers.map((l, i) => (
    <div key={l.k} className={`pl-stage shot-${l.shot} cut-${l.cut}` + (l.shake ? " shake" : "") + (i < layers.length - 1 ? " out" : "")}><Scene art={l.art} narrow={false} /></div>
  ));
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
  const { progress, reload, open: compOpen } = useStoryProgress();
  const isEnd = chParam === "end";
  const chapter = isEnd ? null : story?.chapters.find((c) => c.n === Number(chParam));
  const scenes = useMemo(() => (isEnd ? (story ? [...story.ending, story.next] : []) : chapter?.scenes || []), [isEnd, story, chapter]);
  const [phase, setPhase] = useState("title"); // title | scene | game | lesson | quiz | result | finale
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  // Auto = the story is read aloud, the verses are recited, and it moves on by
  // itself. Manual = tap through (a scene can still be read aloud on request).
  const [mode, setModeState] = useState(() => { try { return localStorage.getItem("deenhub_story_mode") || "auto"; } catch { return "auto"; } });
  const auto = mode === "auto";
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState("idle"); // idle | voice | recite
  const [readOnce, setReadOnce] = useState(0); // manual mode: "read this scene" taps
  const setMode = (m) => { setModeState(m); setPaused(false); try { localStorage.setItem("deenhub_story_mode", m); } catch { /* ignore */ } };

  useEffect(() => { setPhase("title"); setIdx(0); setResult(null); setError(""); setReadOnce(0); }, [chParam]);
  useEffect(() => {
    document.body.classList.add("pl-open");
    return () => { document.body.classList.remove("pl-open"); stopAll(); };
  }, []);

  const locked = !UNLOCK_ALL && !compOpen.includes(id) && progress && story && (isEnd ? !isDone(progress, story) : chapter && chapter.n > 1 && !progress[id]?.[chapter.n - 1]);
  const advance = useCallback(() => {
    if (phase === "title") { setPhase("scene"); setIdx(0); return; }
    if (phase !== "scene") return;
    if (idx + 1 < scenes.length) { setIdx(idx + 1); return; }
    if (isEnd) setPhase("finale");
    else setPhase(chapter.game ? "game" : "quiz");
  }, [phase, idx, scenes.length, isEnd, chapter]);
  const back = () => { if (phase === "scene" && idx > 0) setIdx(idx - 1); else if (phase === "scene") setPhase("title"); };

  // Auto mode: read each scene aloud (or, with no voice in this browser, give
  // time to read), then move on. Games and quizzes wait for the visitor.
  useEffect(() => {
    if (!auto || paused || phase !== "scene") return;
    const scene = scenes[idx];
    if (!scene) return;
    const run = newRun();
    (async () => {
      {
        const intro = idx === 0 ? introFor(p.name, chapter) : "";
        const t0 = Date.now();
        await narrateScene(scene, run, { intro, onStep: setStep, index: idx + (chapter?.n || 0) });
        // If this device has no working voice, speech "ends" at once: still
        // leave enough time to read the scene.
        const minRead = scene.text.split(/\s+/).length * 280 + 2500;
        await wait(Math.max(900, minRead - (Date.now() - t0)), run);
      }
      if (!run.cancelled) advance();
    })();
    return () => { run.cancelled = true; stopAll(); setStep("idle"); };
  }, [auto, paused, phase, idx, scenes, advance, isEnd, chapter, p]);

  // Manual mode: read just this scene aloud when asked.
  useEffect(() => {
    if (auto || !readOnce || phase !== "scene" || !scenes[idx]) return;
    const run = newRun();
    narrateScene(scenes[idx], run, { onStep: setStep, index: idx + (chapter?.n || 0) });
    return () => { run.cancelled = true; stopAll(); setStep("idle"); };
  }, [readOnce]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setReadOnce(0); }, [idx, phase]);

  const start = (m) => { if (m === "auto") unlock(); wakeAmbience(); setMode(m); advance(); };
  const toggleAuto = () => {
    if (!auto) { unlock(); setMode("auto"); if (phase === "title") advance(); return; }
    if (paused) unlock();
    setPaused((x) => !x);
  };

  useEffect(() => {
    const key = (e) => {
      if (e.key === "ArrowRight" || (e.key === " " && phase !== "title")) { e.preventDefault(); advance(); }
      if (e.key === "ArrowLeft") back();
      if (e.key === "Escape") navigate(`/stories/${id}`);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  // Cinema layer: the mood of the scene drives particles, colour and sound.
  const frameRef = useRef(null);
  useLean(frameRef);
  const [ambience, setAmbienceOn] = useState(ambienceOn);
  const moodScene = phase === "scene" ? scenes[idx] : phase === "title" ? scenes[0] : null;
  const mood = moodScene ? moodFor(moodScene) : "dust";
  useEffect(() => {
    setAmbience(phase === "scene" || phase === "title" || phase === "finale" ? mood : null);
  }, [mood, phase]);
  useEffect(() => () => setAmbience(null), []);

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

  // After a game, show what the chapter teaches before the quiz.
  const afterGame = () => setPhase(chapter?.lesson ? "lesson" : "quiz");
  const scene = phase === "scene" ? scenes[idx] : null;
  const art = phase === "title" ? (isEnd ? "earth" : chapter.scenes[0].art) : scene?.art || (phase === "finale" ? "next" : chapter?.scenes[chapter.scenes.length - 1].art);
  const last = isEnd || chapter.n === story.chapters.length;
  const isNextTeaser = isEnd && phase === "scene" && idx === scenes.length - 1;

  return (
    <div className={"pl pl-" + (phase === "title" ? "opening" : phase)} role="dialog" aria-label={`Story of ${p.name}`}>
      <header className="pl-top">
        <Link to={`/stories/${id}`} className="pl-close" aria-label="Close story">✕</Link>
        <div className="pl-chap">{isEnd ? "The ending" : `Chapter ${chapter.n} · ${chapter.title}`}</div>
        <button type="button" className={"pl-auto cx-snd" + (ambience ? " on" : "")} onClick={() => setAmbienceOn(toggleAmbience())} aria-pressed={ambience} title={ambience ? "Turn the background sound off" : "Turn the background sound on"}>{ambience ? "🎧" : "🔇"}<span className="cx-snd-label"> Sound</span></button>
        {phase !== "title" && <span className="pl-modes">
          <button type="button" className={"pl-auto" + (auto && !paused ? " on" : "")} onClick={toggleAuto} aria-pressed={auto && !paused} title={auto ? (paused ? "Carry on reading aloud" : "Pause the reading") : "Read aloud and play by itself"}>{auto ? (paused ? "▶ Resume" : "❚❚ Pause") : "▶ Auto"}</button>
          {auto && <button type="button" className="pl-auto" onClick={() => setMode("manual")} title="Tap through by yourself">Manual</button>}
        </span>}
        {phase === "scene" && !isEnd && <Link to={`/stories/${id}/clip?ch=${chapter.n}&s=${idx}`} className="pl-auto" title="Make a short video of this scene to share">🎬<span className="cx-snd-label"> Clip</span></Link>}
        {phase === "scene" && <div className="pl-dots" aria-label={`Scene ${idx + 1} of ${scenes.length}`}>{scenes.map((_, i) => <span key={i} className={i <= idx ? "on" : ""} />)}</div>}
      </header>

      <div className="pl-body">
        <section className="pl-art" aria-hidden="true">
          <div className={`pl-frame cx-frame cx-m-${mood}` + (phase === "title" ? " cx-opening" : "")} ref={frameRef}>
            <ArtStage art={art} shot={shotFor(idx + (chapter?.n || 0))} cut={phase === "scene" && idx > 0 ? cutFor(idx + (chapter?.n || 0)) : "zoom"} shake={!!scene && shakeFor(scene)} />
            <CinemaFx mood={mood} frameRef={frameRef} />
            <div className="cx-grade" />
            <div className="cx-flare" />
            <div className="cx-bars"><i /><i /></div>
            {isNextTeaser && story.next.id && <p className="pl-next-name">Next: Prophet {findProphet(story.next.id).name} <span className="arabic" lang="ar">{findProphet(story.next.id).ar}</span> 🔒</p>}
          </div>
        </section>
        <section className="pl-side">
      {phase === "title" && (
        <div className="pl-title">
          <span className="pl-title-kicker">{isEnd ? `Prophet ${p.name}` : `Chapter ${chapter.n}`}</span>
          <span className="pl-title-main" aria-label={isEnd ? "The Ending" : chapter.title}>{(() => { let n = 0; return (isEnd ? "The Ending" : chapter.title).split(" ").map((w, j) => <span key={j} className="cx-word" aria-hidden="true">{w.split("").map((ch, i) => <span key={i} style={{ animationDelay: `${0.5 + n++ * 0.045}s` }}>{ch}</span>)}</span>); })()}</span>
          <span className="pl-title-ar arabic" lang="ar">{isEnd ? "الخاتمة" : chapter.ar}</span>
          <span className="pl-mode-pick">
            <button type="button" className={"pl-mode" + (auto ? " pick" : "")} onClick={() => start("auto")}>
              <b>🔊 Auto</b><small>The narrator tells the story and the verses are recited. It plays by itself.</small>
            </button>
            <button type="button" className={"pl-mode" + (!auto ? " pick" : "")} onClick={() => start("manual")}>
              <b>👆 Manual</b><small>I'll read and tap through myself.</small>
            </button>
          </span>
        </div>
      )}

      {phase === "scene" && (
        <div className="pl-bottom" key={`t-${idx}`}>
          <p className="pl-text" aria-label={scene.text}>{scene.text.split(" ").map((w, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${0.15 + i * 0.045}s` }}>{w} </span>)}</p>
          <SourceCard scene={scene} reciting={step === "recite"} />
          <div className="pl-nav">
            <button type="button" className="btn btn-ghost btn-sm pl-back" onClick={back}>← Back</button>
            {auto && !paused && step !== "idle" && <span className="pl-speaking" aria-live="polite">{step === "recite" ? "📖 Reciting…" : "🔊 Reading…"}</span>}
            {!auto && <button type="button" className="btn btn-ghost btn-sm" onClick={() => (step === "idle" ? setReadOnce((n) => n + 1) : (stopAll(), setReadOnce(0)))}>{step === "idle" ? "🔊 Read aloud" : "■ Stop"}</button>}
            <button type="button" className="btn btn-gold" onClick={advance}>{idx + 1 < scenes.length ? "Next →" : isEnd ? "Finish" : chapter.game ? "Play the game →" : "Take the quiz →"}</button>
          </div>
        </div>
      )}

      {phase === "game" && (
        <div className="pl-panel">
          {chapter.game === "choice" && <ChoiceGame {...story.play[chapter.n]} onDone={afterGame} />}
          {chapter.game === "words" && <WordsGame {...story.play[chapter.n]} onDone={afterGame} />}
          {chapter.game === "reason" && <ReasonGame onDone={afterGame} />}
          {chapter.game === "sai" && <SaiGame onDone={afterGame} />}
          {chapter.game === "turns" && <TurnsGame onDone={afterGame} />}
          {chapter.game === "memory" && <MemoryGame pairs={story.names} onDone={afterGame} />}
          {chapter.game === "whispers" && <WhispersGame onDone={afterGame} />}
          {chapter.game === "order" && <OrderGame items={story.order} onDone={afterGame} />}
          {chapter.game === "gather" && <GatherGame onDone={afterGame} />}
          {chapter.game === "signs" && <MemoryGame pairs={story.signs} title="The signs of Allah" sub="Nuh pointed his people to the signs around them. Match each sign with its name." onDone={afterGame} />}
          {chapter.game === "pairs" && <MemoryGame pairs={story.pairs} title="Two of every kind" sub="Match the pairs and bring them aboard the ark." onDone={afterGame} />}
          {chapter.game === "steady" && <SteadyGame onDone={afterGame} />}
          {chapter.game === "granary" && <GranaryGame onDone={afterGame} />}
          {chapter.game === "locusts" && <LocustsGame onDone={afterGame} />}
          {chapter.game === "sort" && <SortGame {...story.sorts[chapter.n]} onDone={afterGame} />}
          {chapter.game === "match" && <MemoryGame {...story.match[chapter.n]} onDone={afterGame} />}
          {chapter.game === "scales" && <ScalesGame onDone={afterGame} />}
          {chapter.game === "sling" && <SlingGame onDone={afterGame} />}
          {chapter.game === "ants" && <AntsGame onDone={afterGame} />}
          {chapter.game === "tracks" && <TracksGame onDone={afterGame} />}
          {(chapter.game === "nile" || chapter.game === "sea") && <RiverGame mode={chapter.game} onDone={afterGame} />}
          <button type="button" className="pl-skip" onClick={afterGame}>Skip game</button>
        </div>
      )}

      {phase === "lesson" && chapter.lesson && <div className="pl-panel"><LessonCard lesson={chapter.lesson} onDone={() => setPhase("quiz")} /></div>}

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
            {!story.next.id ? <p className="muted">You have finished the whole journey of the prophets, from Adam to Muhammad ﷺ. MashaAllah! Go back to any story to earn its cards and boss badge.</p>
              : STORIES[story.next.id] ? <p className="muted">The story of Prophet {findProphet(story.next.id).name} is now open.</p>
              : <p className="muted">The story of Prophet {findProphet(story.next.id).name} is being prepared. It will unlock here, in shaa Allah.</p>}
            <div className="gm-row">
              {story.next.id && STORIES[story.next.id] ? <Link to={`/stories/${story.next.id}`} className="btn btn-gold">Begin Prophet {findProphet(story.next.id).name} →</Link>
                : <Link to="/stories" className="btn btn-gold">Back to the journey</Link>}
              <Link to={`/stories/${id}`} className="btn btn-ghost">Chapters</Link>
            </div>
          </div>
        </div>
      )}
        </section>
      </div>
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
        <span>{next ? `Chapter ${next.n} of ${story.chapters.length} · Prophet ${p.name}` : (PROPHETS[i + 1] ? `Next: Prophet ${PROPHETS[i + 1].name}` : "The whole journey is complete, mashaAllah")}</span>
      </span>
      <span className="sj-home-go" aria-hidden="true">▶</span>
    </Link>
  );
}
