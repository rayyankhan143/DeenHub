// Boss quiz: a hard, timed quiz over a whole story. 10 questions picked by the
// server from every chapter, 15 seconds each. A perfect score wins the
// prophet's badge (+30 XP once). Scores count in the weekly league, and a
// teacher's class code sends the result to the teacher.
import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import { findProphet } from "./prophets.js";
import { STORIES } from "./all.js";
import Scene from "./Scenes.jsx";
import { BOSS_XP } from "./extras.js";

export default function Boss() {
  const { id } = useParams();
  const [sp] = useSearchParams();
  const story = STORIES[id];
  const p = findProphet(id);
  const { refresh } = useAuth();
  const [phase, setPhase] = useState("intro"); // intro | play | result
  const [code, setCode] = useState(sp.get("class") || "");
  const [run, setRun] = useState(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const [left, setLeft] = useState(15);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);

  const qs = run ? run.picks.map(([n, k]) => story.chapters.find((c) => c.n === n).quiz[k]) : [];
  const q = qs[i];

  const begin = async () => {
    setError(""); setBusy(true);
    try {
      const r = await api("/api/stories/boss/start", { story: id, classCode: code.trim() || undefined });
      setRun(r); setI(0); setAnswers([]); setPicked(null); setLeft(r.seconds); setPhase("play");
    } catch (e) { setError(e.message); }
    setBusy(false);
  };

  const finish = async (all) => {
    setBusy(true);
    try {
      const r = await api("/api/stories/boss/submit", { run: run.run, answers: all });
      setResult(r);
      if (r.xp) refresh();
    } catch (e) { setError(e.message); setResult({ score: 0, total: all.length, points: 0 }); }
    setBusy(false);
    setPhase("result");
  };

  const choose = (k) => {
    if (picked !== null) return;
    clearInterval(timer.current);
    setPicked(k);
    const all = [...answers, k];
    setTimeout(() => {
      setAnswers(all); setPicked(null);
      if (i + 1 < qs.length) { setI(i + 1); setLeft(run.seconds); } else finish(all);
    }, k === -1 ? 900 : 700);
  };

  useEffect(() => {
    if (phase !== "play" || picked !== null) return;
    timer.current = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(timer.current);
  }, [phase, i, picked]);
  useEffect(() => { if (phase === "play" && left <= 0 && picked === null) choose(-1); }); // eslint-disable-line react-hooks/exhaustive-deps

  if (!story) return <div className="card">Story not found. <Link to="/stories">Back</Link></div>;
  const art = story.chapters[story.chapters.length - 1].scenes[0].art;

  return (
    <div className="bq">
      <Link to={`/stories/${id}`} className="sx-back">← Prophet {p.name}</Link>
      <div className="bq-stage card">
        <div className="bq-art" aria-hidden="true"><Scene art={art} narrow={false} /></div>
        <div className="bq-inner">
          {phase === "intro" && (
            <div className="bq-intro anim-up">
              <p className="bq-kicker">Boss quiz</p>
              <h1>Prophet {p.name} <span className="arabic" lang="ar">{p.ar}</span></h1>
              <ul className="bq-rules">
                <li>⚔️ 10 hard questions from the whole story</li>
                <li>⏱️ 15 seconds each. No going back.</li>
                <li>🏅 Get all 10 right for the {p.name} badge (+{BOSS_XP} XP, once)</li>
                <li>🏆 Your best score counts in this week's league</li>
              </ul>
              <label className="bq-code"><span>Class code from a teacher (optional)</span>
                <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} maxLength={8} placeholder="e.g. K7QM2X" autoCapitalize="characters" />
              </label>
              {error && <div className="notice" role="alert">{error}</div>}
              <button type="button" className="btn btn-gold btn-lg" onClick={begin} disabled={busy}>{busy ? "Getting ready…" : "Face the boss quiz"}</button>
            </div>
          )}

          {phase === "play" && q && (
            <div className="bq-play" key={i}>
              <div className="bq-top">
                <span>Question {i + 1} of {qs.length}</span>
                <span className={"bq-time" + (left <= 5 ? " low" : "")}>⏱ {Math.max(0, left)}s</span>
              </div>
              <div className="bq-timebar"><i style={{ width: `${(Math.max(0, left) / run.seconds) * 100}%` }} /></div>
              <small className="muted">From chapter {run.picks[i][0]}: {story.chapters.find((c) => c.n === run.picks[i][0]).title}</small>
              <h2 className="qz-q">{q[0]}</h2>
              <div className="qz-opts">
                {q[1].map((o, k) => (
                  <button key={k} type="button" className={"qz-opt" + (picked !== null ? (k === q[2] ? " right" : picked === k ? " wrong" : " dim") : "")} onClick={() => choose(k)}>{o}</button>
                ))}
              </div>
              {picked === -1 && <p className="bq-timeout">Time's up!</p>}
            </div>
          )}

          {phase === "result" && result && (
            <div className="bq-result anim-up">
              {result.perfect ? <span className="bq-medal" aria-hidden="true">🏅</span> : <span className="pl-seal" aria-hidden="true">✦</span>}
              <p className="bq-kicker">{result.perfect ? "Perfect score!" : "Boss quiz complete"}</p>
              <h2>{result.score}/{result.total} correct · {result.points} points</h2>
              {result.badgeNew && <p className="pl-xp">You earned the {p.name} badge · +{result.xp} XP</p>}
              {result.perfect && !result.badgeNew && <p className="muted">You already have this badge. MashaAllah!</p>}
              {!result.perfect && <p className="muted">Get all {result.total} right to earn the badge. Each try picks new questions.</p>}
              {result.late && <p className="notice">That took too long to reach the server, so it counted as zero.</p>}
              {code && <p className="small muted">Your result was sent to class {code}.</p>}
              {error && <p className="notice">{error}</p>}
              <div className="gm-row">
                <button type="button" className="btn btn-gold" onClick={() => setPhase("intro")}>Try again</button>
                <Link to="/stories/leaderboard" className="btn btn-ghost">Weekly league</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
