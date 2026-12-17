// Live class quiz. Teacher: /classes (list), /classes/quiz/new, /classes/quiz/:id (live board).
// Student: /quiz (type the code) and /quiz/:code (play, one question at a time, 20 s each).
// Server: worker/livequiz.js (the right answer is only sent after you answer).
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { api } from "../compete/api.js";
import { CodeBox, Loading, QuestionEditor, packQuestions, useAction, useLoad } from "./bits.jsx";

export function LiveList() {
  const [data, load] = useLoad("/api/live");
  const [run, busy] = useAction(load);
  return (
    <section className="card">
      <h2 className="sp-h">🎮 Live class quiz</h2>
      <p className="small muted">Write a quick quiz, show the code, and students join on their phones. You see every answer and the ranking live.</p>
      {data?.quizzes?.length > 0 && (
        <ul className="sp-list">
          {data.quizzes.map((z) => (
            <li key={z.id} className="sp-live-row">
              <Link to={`/classes/quiz/${z.id}`}><b>{z.title}</b><span className="muted small">Code {z.code} · {z.players} joined · {z.status === "open" ? "🟢 open" : "closed"}</span></Link>
              <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Delete this quiz and its answers?") && run("/api/live/update", { id: z.id, action: "delete" })}>Delete</button>
            </li>
          ))}
        </ul>
      )}
      <div className="sp-goal-btns">
        <Link className="btn btn-primary btn-sm" to="/classes/quiz/new">+ New live quiz</Link>
        <Link className="btn btn-ghost btn-sm" to="/quiz">I have a quiz code</Link>
      </div>
    </section>
  );
}

export function LiveNew() {
  const [title, setTitle] = useState("");
  const [qs, setQs] = useState([QuestionEditor.blank()]);
  const [classId, setClassId] = useState(() => new URLSearchParams(location.search).get("class") || "");
  const [mine, setMine] = useState([]);
  useEffect(() => { api("/api/classes").then((d) => setMine((d.classes || []).filter((c) => c.teacher))).catch(() => {}); }, []);
  const [run, busy, msg] = useAction();
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    const r = await run("/api/live/create", { title, questions: packQuestions(qs), class_id: Number(classId) || 0 });
    if (r?.id) nav(`/classes/quiz/${r.id}`);
  };
  return (
    <div className="sp-wrap">
      <p className="small"><Link to="/classes">← Classes</Link></p>
      <form className="card sp-form" onSubmit={submit}>
        <h2 className="sp-h">🎮 New live quiz</h2>
        <label className="field"><span>Title</span><input value={title} maxLength={90} placeholder="e.g. Story of Yusuf, chapter 1" onChange={(e) => setTitle(e.target.value)} /></label>
        {mine.length > 0 && (
          <label className="field"><span>For which class? (gives Class XP)</span>
            <select value={classId} onChange={(e) => setClassId(e.target.value)}>
              <option value="">No class (just for fun, no Class XP)</option>
              {mine.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
        )}
        <QuestionEditor questions={qs} onChange={setQs} />
        <p className="small muted">Each question gets 20 seconds. Right answers score 500, plus up to 500 more for being quick.</p>
        <button className="btn btn-primary" disabled={busy || !title.trim()}>Make quiz and get the code</button>
        {msg && <p className="small muted" role="status">{msg}</p>}
      </form>
    </div>
  );
}

const sec = (ms) => (ms == null ? "" : `${(ms / 1000).toFixed(1)}s`);

export function LiveBoard() {
  const { id } = useParams();
  const [data, load, error] = useLoad(`/api/live/board?id=${id}`);
  const [run, busy] = useAction(load);
  useEffect(() => { const t = setInterval(load, 4000); return () => clearInterval(t); }, [load]);
  if (!data) return <Loading error={error} />;
  const z = data.quiz;
  return (
    <div className="sp-wrap">
      <p className="small"><Link to="/classes">← Classes</Link></p>
      <h2 className="sp-title">{z.title} <span className="muted small">· {z.status === "open" ? "🟢 open" : "closed"} · updates by itself</span></h2>
      <section className="card sp-live-code">
        <p className="small muted">Students open <b>{location.host}/quiz</b> and type:</p>
        <CodeBox label="Quiz code" code={z.code} text={`Join my DeenNest quiz "${z.title}": open ${location.origin}/quiz and type this code.`} />
        <div className="sp-goal-btns">
          {z.status === "open"
            ? <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/live/update", { id: z.id, action: "close" })}>Close quiz</button>
            : <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={() => run("/api/live/update", { id: z.id, action: "open" })}>Open again</button>}
        </div>
      </section>
      <section className="card">
        <h2 className="sp-h">Ranking ({data.players.length} joined)</h2>
        {!data.players.length ? <p className="small muted">Waiting for students to join…</p> : (
          <div className="table-wrap">
            <table className="table sp-table sp-live-table">
              <thead><tr><th>#</th><th>Name</th><th>Points</th><th>Right</th>{z.questions.map((_, i) => <th key={i}>Q{i + 1}</th>)}</tr></thead>
              <tbody>
                {data.players.map((p, r) => (
                  <tr key={p.id}>
                    <td>{r + 1}</td>
                    <td><b>{p.name}</b><br /><span className="muted small">{p.answered}/{z.questions.length} answered</span></td>
                    <td><b>{p.score}</b></td>
                    <td>{p.right}/{z.questions.length}</td>
                    {z.questions.map((q, i) => {
                      const a = p.answers[i];
                      return <td key={i} className={a ? (a.right ? "ok" : "bad") : "muted"} title={a ? `${q.options[a.picked] ?? "no answer"} · ${sec(a.ms)}` : "not yet"}>{a ? `${a.right ? "✓" : "✗"} ${sec(a.ms)}` : "·"}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section className="card">
        <h2 className="sp-h">Questions and how the class did</h2>
        <ol className="sp-live-qs">
          {z.questions.map((q, i) => {
            const got = data.players.map((p) => p.answers[i]).filter(Boolean);
            return (
              <li key={i}>
                <b>{q.q}</b>
                <ul>{q.options.map((o, k) => <li key={k} className={k === q.answer ? "ok" : ""}>{k === q.answer ? "✓ " : ""}{o} <span className="muted small">· {got.filter((a) => a.picked === k).length} picked</span></li>)}</ul>
                {got.length > 0 && <p className="small muted">{Math.round((got.filter((a) => a.right).length / got.length) * 100)}% got it right</p>}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

// ---------- student side ----------
export default function LivePlay() {
  const { code } = useParams();
  return (
    <>
      {!code && <PageHero kicker="Class quiz" title="Live quiz" arabic="مسابقة">Type the code your teacher shows you, then answer each question before the time runs out.</PageHero>}
      {code ? <Play code={code} /> : <JoinBox />}
    </>
  );
}

function JoinBox() {
  const [code, setCode] = useState("");
  const [run, busy, msg] = useAction();
  const nav = useNavigate();
  return (
    <div className="sp-wrap">
      <form className="card sp-live-join" onSubmit={async (e) => { e.preventDefault(); const r = await run("/api/live/join", { code }); if (r?.code) nav(`/quiz/${r.code}`); }}>
        <label className="field"><span>Quiz code</span><input value={code} maxLength={8} placeholder="ABC123" autoCapitalize="characters" onChange={(e) => setCode(e.target.value.toUpperCase())} /></label>
        <button className="btn btn-primary btn-block" disabled={busy || code.length < 6}>Join quiz</button>
        {msg && <p className="small muted" role="status">{msg}</p>}
      </form>
    </div>
  );
}

function Play({ code }) {
  const [s, setS] = useState(null);
  const [err, setErr] = useState("");
  const [result, setResult] = useState(null);
  const [left, setLeft] = useState(0);
  const sending = useRef(false);
  const load = async () => {
    try { setS(await api(`/api/live/play?code=${encodeURIComponent(code)}`)); setErr(""); } catch (e) { setErr(e.message); }
  };
  useEffect(() => { load(); }, [code]); // eslint-disable-line react-hooks/exhaustive-deps
  // Count down; at zero the question is sent as unanswered.
  useEffect(() => {
    if (!s?.question || result) return undefined;
    const end = Date.now() + s.ms_left;
    const tick = () => { const l = Math.max(0, end - Date.now()); setLeft(l); if (l <= 0) answer(-1); };
    tick();
    const t = setInterval(tick, 200);
    return () => clearInterval(t);
  }, [s, result]); // eslint-disable-line react-hooks/exhaustive-deps

  async function answer(k) {
    if (sending.current || result) return;
    sending.current = true;
    try { setResult({ ...(await api("/api/live/answer", { code, index: s.index, picked: k })), picked: k }); }
    catch (e) { setErr(e.message); }
    finally { sending.current = false; }
  }
  const next = () => { setResult(null); load(); };

  if (err && !s) return <div className="sp-wrap"><Loading error={err} /><p className="small"><Link to="/quiz">← Type another code</Link></p></div>;
  if (!s) return <Loading />;
  if (s.finished || s.closed) {
    return (
      <div className="sp-wrap">
        <section className="card sp-live-end">
          <h2 className="sp-h">{s.finished ? "🎉 All done!" : "The teacher has closed this quiz"}</h2>
          <p>{s.title}</p>
          <p className="sp-live-score"><b>{s.score}</b> points</p>
          <p className="small muted">Your teacher can see your answers.</p>
          <Link className="btn btn-ghost btn-sm" to="/quiz">Join another quiz</Link>
        </section>
      </div>
    );
  }
  const q = s.question;
  return (
    <div className="sp-wrap">
      <section className="card sp-live-play">
        <div className="sp-live-top">
          <span className="muted small">Question {s.index + 1} of {s.total}</span>
          <span className="sp-live-pts">{s.score + (result?.points || 0)} pts</span>
        </div>
        {!result && <div className="sp-live-timer" aria-label={`${Math.ceil(left / 1000)} seconds left`}><span style={{ width: `${(left / (s.seconds * 1000)) * 100}%` }} /></div>}
        <h2 className="sp-live-q">{q.q}</h2>
        <div className="sp-live-opts">
          {q.options.map((o, k) => {
            const cls = result ? (k === result.answer ? " right" : k === result.picked ? " wrong" : " dim") : "";
            return <button key={k} type="button" className={`sp-live-opt o${k}${cls}`} disabled={!!result} onClick={() => answer(k)}>{o}</button>;
          })}
        </div>
        {result && (
          <div className="sp-live-res" role="status">
            <p><b>{result.right ? `✓ Right! +${result.points}` : result.picked === -1 ? "⏰ Time's up" : "✗ Not this time"}</b></p>
            <button type="button" className="btn btn-primary" onClick={next}>{s.index + 1 < s.total ? "Next question" : "See my score"}</button>
          </div>
        )}
        {err && <p className="small muted">{err}</p>}
      </section>
    </div>
  );
}
