import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { api, countdown, when } from "./api.js";
import { useAuth } from "../state/auth.jsx";
import "./arena.css";
import PageHero from "../components/PageHero.jsx";

// Arena tab: live, upcoming and finished competitions.
export default function Arena() {
  return (
    <Routes>
      <Route index element={<List />} />
      <Route path="play/:id" element={<Play />} />
      <Route path="results/:id" element={<Results />} />
    </Routes>
  );
}

function useNow(ms = 1000) {
  const [t, setT] = useState(Date.now());
  useEffect(() => {
    const i = setInterval(() => setT(Date.now()), ms);
    return () => clearInterval(i);
  }, [ms]);
  return t;
}

function List() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const t = useNow();
  useEffect(() => {
    api("/api/competitions").then(setData).catch((e) => setError(e.message));
  }, []);

  const comps = data?.competitions || [];
  const live = comps.filter((c) => c.state === "live" && new Date(c.ends_at) > t);
  const upcoming = comps.filter((c) => c.state === "upcoming");
  const done = comps.filter((c) => c.state === "finished" || c.state === "ended" || (c.state === "live" && new Date(c.ends_at) <= t));

  return (
    <section className="arena">
      <PageHero kicker="Arena" title="Competitions" arabic="المسابقات"
        aside={<div className="xp-pill" title="Your total points"><span>⭐</span><strong>{(user?.xp || 0).toLocaleString("en")}</strong><small>XP</small></div>}>
        Timed quizzes on the Quran, Seerah and more. One attempt each, so make it count.
      </PageHero>

      <Link to="/stories/leaderboard" className="card arena-stories anim-up">
        <span aria-hidden="true">📜⚔️</span>
        <span><b>Weekly story league</b><small className="muted">Beat the boss quiz of each prophet and race your friends. Resets every Monday.</small></span>
        <span aria-hidden="true">→</span>
      </Link>
      {error && <div className="notice" role="alert">{error}</div>}
      {!data && !error && <div className="card arena-skel" />}

      {data && comps.length === 0 && (
        <div className="card center anim-up">
          <p className="arena-empty-icon">🏟️</p>
          <h2>No competitions yet</h2>
          <p className="muted">When the admin opens one, it will show up here.</p>
        </div>
      )}

      {live.length > 0 && <Group title="Live now" items={live} t={t} kind="live" />}
      {upcoming.length > 0 && <Group title="Coming up" items={upcoming} t={t} kind="upcoming" />}
      {done.length > 0 && <Group title="Finished" items={done} t={t} kind="done" />}

      {data && (
        <div className="card prizes anim-up">
          <h2>Prizes</h2>
          <p className="muted small">Ranked by most correct answers, then by speed. The top 3 also get a certificate.</p>
          <ol className="prize-list">
            {data.prizes.map((xp, i) => (
              <li key={i}><span>{["🥇", "🥈", "🥉"][i] || `#${i + 1}`}</span><strong>+{xp} XP</strong></li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

function Group({ title, items, t, kind }) {
  return (
    <div className="arena-group">
      <h2 className="arena-group-title">{kind === "live" && <span className="live-dot" />}{title}</h2>
      <div className="arena-grid">
        {items.map((c, i) => <CompCard key={c.id} c={c} t={t} kind={kind} i={i} />)}
      </div>
    </div>
  );
}

function CompCard({ c, t, kind, i }) {
  const navigate = useNavigate();
  return (
    <article className={"card comp anim-up comp-" + kind} style={{ "--d": `${i * 70}ms` }}>
      <div className="comp-top">
        <span className={"comp-state " + kind}>{kind === "live" ? "Live" : kind === "upcoming" ? "Soon" : c.state === "finished" ? "Results out" : "Closed"}</span>
        <span className="muted small">{c.questions} questions · {c.seconds_per_question}s each</span>
      </div>
      <h3>{c.title}</h3>
      {c.description && <p className="muted comp-desc">{c.description}</p>}
      <p className="small comp-time">
        {kind === "live" && <>Ends in <strong>{countdown(new Date(c.ends_at) - t)}</strong></>}
        {kind === "upcoming" && <>Starts in <strong>{countdown(new Date(c.starts_at) - t)}</strong> · {when(c.starts_at)}</>}
        {kind === "done" && <>Ended {when(c.ends_at)} · {c.players} played</>}
      </p>
      {kind === "live" && !c.attempted && (
        <button type="button" className="btn btn-primary btn-block" onClick={() => navigate(`/arena/play/${c.id}`)}>Start now →</button>
      )}
      {kind === "live" && c.attempted && <p className="comp-done">✓ You’ve played. Results come after it closes.</p>}
      {kind === "done" && c.my_score != null && (
        <p className="comp-done">Your score: <strong>{c.my_score}/{c.my_total}</strong>{c.my_rank ? ` · ${c.my_rank}${c.my_rank === 1 ? "st" : c.my_rank === 2 ? "nd" : c.my_rank === 3 ? "rd" : "th"} place` : ""}</p>
      )}
      {c.state === "finished" && <Link to={`/arena/results/${c.id}`} className="btn btn-ghost btn-block">See the top 10</Link>}
      {c.state === "ended" && <p className="muted small">Waiting for the admin to publish results.</p>}
    </article>
  );
}

// Playing: one question at a time with its own timer. Each answer is stored
// against its own question id, so questions never affect each other.
function Play() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const [phase, setPhase] = useState("ready"); // ready | playing | sending | done | error
  const [game, setGame] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [left, setLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const answersRef = useRef({});

  async function begin() {
    setError("");
    try {
      const g = await api("/api/competitions/start", { id: Number(id) });
      setGame(g);
      setIndex(0);
      setLeft(g.competition.seconds_per_question);
      setPhase("playing");
    } catch (e) {
      setError(e.message);
      setPhase("error");
    }
  }

  async function finish() {
    setPhase("sending");
    try {
      const r = await api("/api/competitions/submit", { id: Number(id), answers: answersRef.current });
      setResult(r);
      setPhase("done");
      refresh?.();
    } catch (e) {
      setError(e.message);
      setPhase("error");
    }
  }

  function next() {
    if (!game) return;
    if (index + 1 >= game.questions.length) finish();
    else {
      setIndex((i) => i + 1);
      setLeft(game.competition.seconds_per_question);
    }
  }

  // Count down; at zero, move on to the next question.
  useEffect(() => {
    if (phase !== "playing") return;
    if (left <= 0) { next(); return; }
    const timer = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, left]); // eslint-disable-line react-hooks/exhaustive-deps

  // Leaving mid-game still submits what was answered (the attempt is already used).
  useEffect(() => {
    const warn = (e) => { if (phase === "playing") { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  function pick(q, choice) {
    if (answersRef.current[q.id] !== undefined) return;
    answersRef.current = { ...answersRef.current, [q.id]: choice };
    setAnswers(answersRef.current);
    try { navigator.vibrate?.(15); } catch { /* not supported */ }
    setTimeout(next, 450);
  }

  if (phase === "ready" || phase === "error") {
    return (
      <section className="arena play">
        <div className="card play-intro anim-up">
          <p className="arena-empty-icon">⏱️</p>
          <h1>Ready?</h1>
          <p className="muted">You get <strong>one attempt</strong>. Each question has its own timer and moves on by itself when time runs out. Don’t refresh or leave once you start.</p>
          {error && <div className="notice" role="alert">{error}</div>}
          {phase === "ready" ? (
            <button type="button" className="btn btn-primary btn-block btn-shine" onClick={begin}>I’m ready, start</button>
          ) : (
            <Link to="/arena" className="btn btn-ghost btn-block">Back to the Arena</Link>
          )}
        </div>
      </section>
    );
  }

  if (phase === "done" || phase === "sending") {
    return (
      <section className="arena play">
        <div className="card play-intro anim-up">
          {phase === "sending" ? <p>Sending your answers…</p> : (
            <>
              <p className="arena-empty-icon pop">🎉</p>
              <h1>Done!</h1>
              <p className="play-score">{result.score}/{result.total}</p>
              <p className="muted">{result.late ? "Your answers arrived too late to count." : "Your answers are saved. Rankings and prizes are announced when the admin publishes the results."}</p>
              <button type="button" className="btn btn-primary btn-block" onClick={() => navigate("/arena")}>Back to the Arena</button>
            </>
          )}
        </div>
      </section>
    );
  }

  const q = game.questions[index];
  const total = game.questions.length;
  const chosen = answers[q.id];
  const secs = game.competition.seconds_per_question;
  return (
    <section className="arena play">
      <div className="play-head">
        <strong>{game.competition.title}</strong>
        <span className="muted">Question {index + 1} of {total}</span>
      </div>
      <div className="play-progress"><span style={{ width: `${(index / total) * 100}%` }} /></div>
      <div key={q.id} className="card play-card">
        <div className={"timer" + (left <= 3 ? " low" : "")} style={{ "--p": left / secs }}><span>{left}</span></div>
        <h2 className="play-q">{q.text}</h2>
        <div className="options">
          {q.options.map((o, i) => (
            <button
              key={i}
              type="button"
              className={"option" + (chosen === i ? " picked" : "")}
              disabled={chosen !== undefined}
              onClick={() => pick(q, i)}
              style={{ "--d": `${i * 60}ms` }}
            >
              <span className="option-key">{String.fromCharCode(65 + i)}</span>{o}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Results() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api(`/api/competitions/leaderboard?id=${Number(id)}`).then(setData).catch((e) => setError(e.message));
  }, [id]);
  return (
    <section className="arena">
      <Link to="/arena" className="q-back">← Arena</Link>
      {error && <div className="notice" role="alert">{error}</div>}
      {data && (
        <>
          <header className="anim-up">
            <span className="badge">🏆 Final results</span>
            <h1>{data.competition.title}</h1>
          </header>
          {data.top.length >= 1 && (
            <div className="podium anim-up">
              {[1, 0, 2].map((i) => data.top[i] && (
                <div key={i} className={"podium-step p" + (i + 1)} style={{ "--d": `${(2 - i) * 150}ms` }}>
                  <span className="podium-medal">{["🥇", "🥈", "🥉"][i]}</span>
                  <strong>{data.top[i].name}</strong>
                  <span className="small">{data.top[i].score}/{data.top[i].total}</span>
                  <div className="podium-block">{i + 1}</div>
                </div>
              ))}
            </div>
          )}
          <div className="card">
            <table className="table board">
              <thead><tr><th>#</th><th>Name</th><th>Score</th><th>XP</th></tr></thead>
              <tbody>
                {data.top.map((r) => (
                  <tr key={r.rank}><td>{r.rank}</td><td>{r.name}</td><td>{r.score}/{r.total}</td><td>+{r.xp}</td></tr>
                ))}
              </tbody>
            </table>
            {data.top.length === 0 && <p className="muted">Nobody took part in this one.</p>}
          </div>
        </>
      )}
    </section>
  );
}
