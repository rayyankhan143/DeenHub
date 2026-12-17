import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";
import { api } from "../compete/api.js";
import { cleanTranslation, getChapters, loadAyahAudio, loadVerses } from "../quran/api.js";
import { stopRecitation } from "../quran/audio.js";
import { useAuth } from "../state/auth.jsx";
import { HIFZ } from "./courses.js";
import { useProgress } from "./Academy.jsx";

// Memorisation of Juz 'Amma and Juz Tabarak: listen (always at normal speed), hide the text to
// test yourself, then answer 3 questions built from the surah's own ayat.
export default function Hifz() {
  return (
    <Routes>
      <Route index element={<SurahList />} />
      <Route path=":surah" element={<Memorise />} />
    </Routes>
  );
}

const RECITER = 7; // Mishary Rashid Alafasy

function useJuzAmma() {
  const [chapters, setChapters] = useState(null);
  useEffect(() => {
    getChapters()
      .then((all) => setChapters(all.filter((c) => c.id >= HIFZ.first && c.id <= HIFZ.last)))
      .catch(() => setChapters([]));
  }, []);
  return chapters;
}

function SurahList() {
  const chapters = useJuzAmma();
  const { data } = useProgress();
  const done = data?.lessons?.hifz || {};
  const byId = new Map((chapters || []).map((c) => [c.id, c]));
  const total = HIFZ.last - HIFZ.first + 1;
  const count = Object.keys(done).filter((k) => Number(k) >= HIFZ.first && Number(k) <= HIFZ.last).length;
  return (
    <section className="academy">
      <Link to="/academy" className="ac-back">← All courses</Link>
      <header className="ac-hero anim-up">
        <span className="ac-emoji big" aria-hidden="true">🎧</span>
        <h1>{HIFZ.title}</h1>
        <p className="muted">{HIFZ.blurb}</p>
        <p className="small muted">{count} of {total} memorised. Start from An-Nās and work backwards, the way most children learn, then go on to Juz Tabārak.</p>
      </header>
      {HIFZ.juz.map((j) => {
        const nums = [];
        for (let n = j.last; n >= j.first; n--) nums.push(n); // short surahs first
        const got = nums.filter((n) => done[n]).length;
        return (
          <section key={j.n} className="hz-juz">
            <h2 className="ac-h">Juz {j.n}: {j.name} <span className="small muted">({got}/{nums.length})</span></h2>
            <div className="hz-grid">
              {nums.map((n, i) => {
                const c = byId.get(n);
                return (
                  <Link key={n} to={String(n)} className={`card hz-item ${done[n] ? "done" : ""} anim-up`} style={{ "--d": `${Math.min(i, 20) * 25}ms` }}>
                    <span className="hz-num">{done[n] ? "✓" : n}</span>
                    <span className="hz-name">
                      <strong>{c?.name_simple || `Surah ${n}`}</strong>
                      {c && <span className="small muted">{c.verses_count} ayat</span>}
                    </span>
                    {c && <span className="arabic hz-ar" lang="ar">{c.name_arabic}</span>}
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </section>
  );
}

const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

// Three questions from the surah: which ayah opens it, then "what comes next" twice.
function buildQuiz(verses) {
  const text = (v) => v.text_uthmani;
  const qs = [];
  const unique = [...new Set(verses.map(text))];
  qs.push({ q: "Which ayah opens this surah?", options: shuffle([unique[0], ...shuffle(unique.slice(1)).slice(0, 3)]), answer: unique[0] });
  // An ayah repeated in the surah (e.g. 77:15, 77:19, …) has more than one
  // "next", so it is never used as a prompt.
  const seen = new Map();
  verses.forEach((v) => seen.set(text(v), (seen.get(text(v)) || 0) + 1));
  let pool = verses.slice(0, -1).map((_, i) => i).filter((i) => seen.get(text(verses[i])) === 1);
  if (!pool.length) pool = verses.slice(0, -1).map((_, i) => i);
  const starts = shuffle(pool).slice(0, 2);
  for (const i of starts) {
    const right = text(verses[i + 1]);
    // Some surahs repeat an ayah word for word (e.g. 94:5–6), so drop duplicates.
    const others = [...new Set(shuffle(verses).map(text))].filter((t) => t !== right && t !== text(verses[i])).slice(0, 3);
    qs.push({ q: "What comes after this ayah?", prompt: text(verses[i]), options: shuffle([right, ...others]), answer: right });
  }
  while (qs.length < 3) qs.push(qs[qs.length - 1]);
  return qs;
}

function Memorise() {
  const { surah } = useParams();
  const n = Number(surah);
  const valid = n >= HIFZ.first && n <= HIFZ.last;
  const chapters = useJuzAmma();
  const ch = chapters?.find((c) => c.id === n);
  const [verses, setVerses] = useState(null);
  const [audio, setAudio] = useState(null);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(-1);
  const [repeat, setRepeat] = useState(false);
  const [hide, setHide] = useState(false);
  const [heardAll, setHeardAll] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [picks, setPicks] = useState({});
  const [saved, setSaved] = useState(null);
  const el = useRef(null);
  const { refresh } = useAuth();
  const { data } = useProgress();
  const already = !!data?.lessons?.hifz?.[n];

  useEffect(() => {
    if (!valid) return;
    let alive = true;
    setVerses(null);
    setAudio(null);
    setQuiz(null);
    setPicks({});
    setSaved(null);
    setHeardAll(false);
    Promise.all([
      loadVerses({ kind: "chapter", id: n, translationId: 20 }),
      loadAyahAudio({ kind: "chapter", id: n, reciterId: RECITER }).catch(() => new Map()),
    ])
      .then(([v, a]) => { if (alive) { setVerses(v); setAudio(a); } })
      .catch(() => alive && setError("Couldn’t load this surah from quran.com. Check your internet and try again."));
    return () => { alive = false; el.current?.pause(); };
  }, [n, valid]);

  function play(i) {
    const v = verses?.[i];
    const url = v && audio?.get(v.verse_key);
    if (!url || !el.current) return;
    stopRecitation();
    el.current.src = url;
    el.current.playbackRate = 1;
    el.current.play().catch(() => {});
    setPlaying(i);
  }
  function onEnded() {
    if (repeat) return play(playing);
    if (playing + 1 < verses.length) return play(playing + 1);
    setPlaying(-1);
    setHeardAll(true);
  }
  function stop() {
    el.current?.pause();
    setPlaying(-1);
  }

  const score = quiz ? quiz.filter((q, i) => picks[i] === q.answer).length : 0;
  const finished = quiz && Object.keys(picks).length === quiz.length;

  useEffect(() => {
    if (finished && score === quiz.length && !saved) {
      api("/api/academy/memorized", { surah: n })
        .then((r) => { setSaved(r); if (r.xp) refresh(); })
        .catch((e) => setSaved({ error: e.message }));
    }
  }, [finished, score, quiz, saved, n, refresh]);

  const hasAudio = useMemo(() => audio && audio.size > 0, [audio]);

  if (!valid) return <section className="academy"><Link to="/academy/hifz" className="ac-back">← Memorisation</Link><p>That surah isn’t in this course.</p></section>;

  return (
    <section className="academy ac-read">
      <Link to="/academy/hifz" className="ac-back">← Memorisation</Link>
      <header className="ac-hero anim-up">
        <span className="small muted">Surah {n}{already ? " · ✓ memorised" : ""}</span>
        <h1>{ch?.name_simple || `Surah ${n}`} <span className="arabic" lang="ar">{ch?.name_arabic}</span></h1>
        {ch && <p className="muted">{ch.translated_name?.name} · {ch.verses_count} ayat</p>}
      </header>
      {error && <div className="notice" role="alert">{error}</div>}
      {!verses && !error && <p className="muted">Loading…</p>}

      {verses && (
        <>
          <div className="card hz-player">
            {playing < 0
              ? <button className="btn btn-primary" onClick={() => play(0)} disabled={!hasAudio}>▶ Play the surah</button>
              : <button className="btn btn-primary" onClick={stop}>⏸ Stop</button>}
            <label className="hz-toggle"><input type="checkbox" checked={repeat} onChange={(e) => setRepeat(e.target.checked)} /> Repeat each ayah</label>
            <label className="hz-toggle"><input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} /> Hide the text</label>
            <p className="small muted">Speed is fixed at 1.0× so you learn the natural pace. Recited by Mishary Rashid Alafasy (quran.com).</p>
            <audio ref={el} onEnded={onEnded} onRateChange={(e) => { if (e.currentTarget.playbackRate !== 1) e.currentTarget.playbackRate = 1; }} preload="none" />
          </div>

          <ol className={`hz-ayat ${hide ? "hidden" : ""}`}>
            {verses.map((v, i) => (
              <li key={v.verse_key} className={playing === i ? "now" : ""}>
                <button type="button" className="hz-ayah" onClick={() => play(i)} aria-label={`Play ayah ${i + 1}`}>
                  <span className="arabic" lang="ar">{v.text_uthmani} <span className="q-end">{(i + 1).toLocaleString("ar-EG")}</span></span>
                </button>
                {!hide && v.translations?.[0]?.text && <p className="small muted">{cleanTranslation(v.translations[0].text)}</p>}
              </li>
            ))}
          </ol>

          <section className="card ac-quiz">
            <h2>Test yourself</h2>
            {!quiz && (
              <>
                <p className="muted small">{heardAll || already ? "Ready? Three quick questions from this surah." : "Listen to the whole surah once to unlock the test."}</p>
                <button className="btn btn-primary" disabled={!(heardAll || already || !hasAudio)} onClick={() => { setHide(true); stop(); setQuiz(buildQuiz(verses)); }}>Start the test</button>
              </>
            )}
            {quiz && quiz.map((q, i) => (
              <fieldset key={i} className={`ac-q ${picks[i] === undefined ? "" : picks[i] === q.answer ? "right" : "wrong"}`}>
                <legend><span className="ac-qn">{i + 1}</span> {q.q}</legend>
                {q.prompt && <p className="arabic hz-prompt" lang="ar">{q.prompt}</p>}
                {q.options.map((o) => (
                  <label key={o} className={`ac-opt hz-opt ${picks[i] === o ? "picked" : ""}`}>
                    <input type="radio" name={`hq${i}`} disabled={picks[i] !== undefined} checked={picks[i] === o} onChange={() => setPicks((p) => ({ ...p, [i]: o }))} />
                    <span className="arabic" lang="ar">{o}</span>
                  </label>
                ))}
              </fieldset>
            ))}
            {finished && (
              <div className={`ac-result ${score === quiz.length ? "ok" : "bad"}`} role="status">
                <p className="ac-score"><strong>{score}/{quiz.length}</strong></p>
                {score === quiz.length
                  ? <p>MashaAllah, memorised!{saved?.xp ? ` +${saved.xp} XP` : ""}{saved?.error ? ` (${saved.error})` : ""}</p>
                  : <p>Listen again and have another go.</p>}
                <div className="ac-actions">
                  <button className="btn btn-ghost" onClick={() => { setQuiz(buildQuiz(verses)); setPicks({}); }}>New questions</button>
                  {n > HIFZ.first && <Link className="btn btn-primary" to={`/academy/hifz/${n - 1}`}>Next surah →</Link>}
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </section>
  );
}
