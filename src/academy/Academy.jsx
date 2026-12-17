import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import { COURSES, CERT_PCT, HIFZ, PASS_MARK, examQuestions, findCourse } from "./courses.js";
import Hifz from "./Hifz.jsx";
import { Ayah, Check, Diagram, Flow, Match, Order, Reveal, Schools, Sort, Steps } from "./Interactive.jsx";
import "./academy.css";
import PageHero from "../components/PageHero.jsx";

// Academy tab: courses, lessons with quizzes, a one-try final exam, retakes.
export default function Academy() {
  return (
    <Routes>
      <Route index element={<CourseList />} />
      <Route path="hifz/*" element={<Hifz />} />
      <Route path=":course" element={<CoursePage />} />
      <Route path=":course/exam" element={<ExamPage />} />
      <Route path=":course/:lesson" element={<LessonPage />} />
    </Routes>
  );
}

export function useProgress() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const reload = useCallback(() => {
    api("/api/academy/progress").then(setData).catch((e) => setError(e.message));
  }, []);
  useEffect(reload, [reload]);
  return { data, error, reload };
}

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function Bar({ value, max }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div className="ac-bar" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}

function CourseList() {
  const { data, error } = useProgress();
  const cards = [...COURSES, HIFZ];
  return (
    <section className="academy">
      <PageHero kicker="Academy" title="Learn step by step" arabic="طلب العلم">
        Interactive lessons with pictures, games and recitation, a quiz after each one, and a final exam. Every lesson you pass earns XP.
      </PageHero>
      {error && <div className="notice" role="alert">{error}</div>}
      <div className="ac-grid">
        {cards.map((c, i) => {
          const isHifz = c.id === "hifz";
          const total = isHifz ? c.last - c.first + 1 : c.lessons.length;
          const done = Object.keys(data?.lessons?.[c.id] || {}).length;
          const exam = data?.exams?.[c.id];
          return (
            <Link key={c.id} to={isHifz ? "hifz" : c.id} className="card ac-card anim-up" style={{ "--d": `${i * 70}ms` }}>
              <span className="ac-emoji" aria-hidden="true">{c.emoji}</span>
              <h2>{c.title}</h2>
              <p className="muted small">{c.blurb}</p>
              <div className="ac-card-foot">
                <Bar value={done} max={total} />
                <span className="small muted">{done}/{total} {isHifz ? "surahs" : "lessons"}</span>
              </div>
              {exam && <span className={`ac-chip ${exam.pct >= CERT_PCT ? "ok" : "bad"}`}>Exam {exam.score}/{exam.total} ({exam.pct}%)</span>}
              {c.certificate && !exam && <span className="ac-chip cert">📜 Certificate course</span>}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function CoursePage() {
  const { course: id } = useParams();
  const course = findCourse(id);
  const { data, reload } = useProgress();
  if (!course) return <NotFoundCourse />;
  const passed = data?.lessons?.[course.id] || {};
  const done = course.lessons.filter((l) => passed[l.id]).length;
  const allDone = done === course.lessons.length;
  const exam = data?.exams?.[course.id];
  const retake = data?.retakes?.[course.id];
  const qCount = examQuestions(course).length;

  return (
    <section className="academy">
      <Link to="/academy" className="ac-back">← All courses</Link>
      <header className="ac-hero anim-up">
        <span className="ac-emoji big" aria-hidden="true">{course.emoji}</span>
        <h1>{course.title}</h1>
        <p className="muted">{course.blurb}</p>
        <Bar value={done} max={course.lessons.length} />
        <p className="small muted">{done} of {course.lessons.length} lessons passed</p>
      </header>
      {course.note && <div className="ac-note small">ℹ️ {course.note}</div>}

      <ol className="ac-lessons">
        {course.lessons.map((l, i) => (
          <li key={l.id} className="anim-up" style={{ "--d": `${i * 50}ms` }}>
            <Link to={l.id} className={`card ac-lesson ${passed[l.id] ? "done" : ""}`}>
              <span className="ac-num">{passed[l.id] ? "✓" : i + 1}</span>
              <span className="ac-lesson-title">{l.title}</span>
              {passed[l.id] && <span className="small muted">{passed[l.id].score}/{passed[l.id].total}</span>}
            </Link>
          </li>
        ))}
      </ol>

      <section className={`card ac-exam ${allDone ? "" : "locked"}`}>
        <h2>📝 Final exam</h2>
        {!exam && !allDone && <p className="muted">Pass all {course.lessons.length} lesson quizzes to open the exam ({qCount} questions).</p>}
        {!exam && allDone && (
          <>
            <p>{qCount} questions from every lesson. You get <strong>one try</strong>. {course.certificate ? `Score ${CERT_PCT}% or more to earn a certificate.` : `Score ${CERT_PCT}% or more to pass.`}</p>
            <Link to="exam" className="btn btn-primary">Start the exam</Link>
          </>
        )}
        {exam && <ExamResult course={course} exam={exam} retake={retake} onChange={reload} />}
      </section>
    </section>
  );
}

function ExamResult({ course, exam, retake, onChange }) {
  const passed = exam.pct >= CERT_PCT;
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function ask(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/api/academy/retake", { course: course.id, reason });
      onChange();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div>
      <p className="ac-score"><strong>{exam.score}/{exam.total}</strong> ({exam.pct}%)</p>
      <p className={passed ? "ac-pass" : "ac-fail"}>{passed ? "✅ Passed" : `Below ${CERT_PCT}%`}</p>
      {passed && course.certificate && <p><Link to="/certificates">📜 See your certificate</Link></p>}
      <div className="ac-lock">🔒 This exam is locked after one try.</div>
      {retake === "pending" && <p className="muted">⏳ Your retake request is waiting for an admin.</p>}
      {retake === "rejected" && <p className="muted">Your last retake request was declined. You can ask again.</p>}
      {retake !== "pending" && (
        <form onSubmit={ask} className="ac-retake">
          <label className="field">
            <span>Request a retake</span>
            <textarea rows={2} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Optional: why would you like another try?" />
          </label>
          <button className="btn btn-ghost" type="submit" disabled={busy}>{busy ? "Sending…" : "Request Retake"}</button>
          {msg && <p className="notice" role="alert">{msg}</p>}
        </form>
      )}
    </div>
  );
}

function NotFoundCourse() {
  return (
    <section className="academy">
      <Link to="/academy" className="ac-back">← All courses</Link>
      <div className="card center"><p>That course doesn’t exist.</p></div>
    </section>
  );
}

// Turns "(Al-Baqarah 2:30)" style references into links to the Quran tab.
function withAyahLinks(text) {
  const parts = [];
  const re = /\b(\d{1,3}):(\d{1,3})\b/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    const s = Number(m[1]), a = Number(m[2]);
    if (s < 1 || s > 114) continue;
    parts.push(text.slice(last, m.index));
    parts.push(<Link key={m.index} to={`/quran/${s}#surah-${s}-ayah-${a}`}>{m[0]}</Link>);
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return parts;
}

function Flashcard({ card }) {
  const [flip, setFlip] = useState(false);
  const [root, letters, meaning, examples] = card;
  return (
    <button type="button" className={`ac-flash ${flip ? "flip" : ""}`} onClick={() => setFlip((f) => !f)} aria-pressed={flip}>
      <span className="ac-flash-inner">
        <span className="ac-flash-face front">
          <span className="arabic ac-root" lang="ar">{root}</span>
          <span className="small muted">{letters}</span>
        </span>
        <span className="ac-flash-face back">
          <strong>{meaning}</strong>
          {examples.map((x) => <span key={x} className="small" lang="ar" dir="auto">{x}</span>)}
        </span>
      </span>
    </button>
  );
}

export function Blocks({ body }) {
  return body.map(([type, v], i) => {
    switch (type) {
      case "h": return <h2 key={i} className="ac-h">{v}</h2>;
      case "tip": return <p key={i} className="ac-tip">💡 {withAyahLinks(v)}</p>;
      case "warn": return <p key={i} className="ac-warn">⚠️ {withAyahLinks(v)}</p>;
      case "list": return <ul key={i} className="ac-list">{v.map((x, j) => <li key={j}>{withAyahLinks(x)}</li>)}</ul>;
      case "table":
        return (
          <div key={i} className="ac-table-wrap">
            <table className="ac-table">
              <thead><tr>{v.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{v.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k} dir="auto">{withAyahLinks(c)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        );
      case "time":
        return (
          <ol key={i} className="ac-time">
            {v.map(([when, what], j) => (
              <li key={j} className="anim-up" style={{ "--d": `${j * 80}ms` }}><span className="ac-when">{when}</span><span>{what}</span></li>
            ))}
          </ol>
        );
      case "reveal": return <Reveal key={i} items={v} />;
      case "check": return <Check key={i} v={v} />;
      case "sort": return <Sort key={i} v={v} />;
      case "order": return <Order key={i} v={v} />;
      case "flow": return <Flow key={i} v={v} />;
      case "steps": return <Steps key={i} v={v} />;
      case "schools": return <Schools key={i} v={v} />;
      case "match": return <Match key={i} v={v} />;
      case "ayah": return <Ayah key={i} v={v} />;
      case "diagram": return <Diagram key={i} v={v} />;
      case "ar": return <p key={i} className="arabic ia-ar big" lang="ar" dir="rtl">{v}</p>;
      case "cards": return <div key={i} className="ac-cards">{v.map((c) => <Flashcard key={c[0]} card={c} />)}</div>;
      default: return <p key={i}>{withAyahLinks(v)}</p>;
    }
  });
}

// Shows options in a random order but reports the original option index.
function Question({ n, q, options, picked, onPick, result }) {
  const order = useMemo(() => shuffle(options.map((_, i) => i)), [options]);
  return (
    <fieldset className={`ac-q ${result === true ? "right" : result === false ? "wrong" : ""}`}>
      <legend><span className="ac-qn">{n}</span> {q}</legend>
      {order.map((oi) => (
        <label key={oi} className={`ac-opt ${picked === oi ? "picked" : ""}`}>
          <input type="radio" name={`q${n}`} checked={picked === oi} disabled={result !== undefined} onChange={() => onPick(oi)} />
          <span dir="auto">{options[oi]}</span>
        </label>
      ))}
      {result === true && <p className="ac-right">✓ Correct</p>}
      {result === false && <p className="ac-wrong">✗ Not quite</p>}
    </fieldset>
  );
}

function LessonPage() {
  const { course: cid, lesson: lid } = useParams();
  const course = findCourse(cid);
  const idx = course ? course.lessons.findIndex((l) => l.id === lid) : -1;
  const lesson = course?.lessons[idx];
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { refresh } = useAuth();

  useEffect(() => {
    setAnswers([]);
    setResult(null);
    setError("");
    window.scrollTo(0, 0);
  }, [lid]);

  if (!lesson) return <NotFoundCourse />;
  const next = course.lessons[idx + 1];

  async function submit(e) {
    e.preventDefault();
    if (answers.filter((a) => a !== undefined).length < lesson.quiz.length) {
      setError("Answer every question first.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const r = await api("/api/academy/lesson", { course: course.id, lesson: lesson.id, answers });
      setResult(r);
      if (r.xp) refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="academy ac-read">
      <Link to={`/academy/${course.id}`} className="ac-back">← {course.title}</Link>
      <header className="anim-up">
        <span className="small muted">Lesson {idx + 1} of {course.lessons.length}</span>
        <h1>{lesson.title}</h1>
      </header>
      <div className="ac-body anim-up"><Blocks body={lesson.body} /></div>

      <form className="card ac-quiz" onSubmit={submit} key={lesson.id}>
        <h2>Quick quiz</h2>
        <p className="muted small">Get {PASS_MARK} of {lesson.quiz.length} right to pass the lesson.</p>
        {lesson.quiz.map(([q, opts], i) => (
          <Question key={i} n={i + 1} q={q} options={opts} picked={answers[i]} result={result?.correct?.[i]}
            onPick={(oi) => setAnswers((a) => { const c = [...a]; c[i] = oi; return c; })} />
        ))}
        {error && <p className="notice" role="alert">{error}</p>}
        {!result && <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Checking…" : "Check my answers"}</button>}
        {result && (
          <div className={`ac-result ${result.passed ? "ok" : "bad"}`} role="status">
            <p className="ac-score"><strong>{result.score}/{result.total}</strong></p>
            <p>{result.passed ? `Lesson passed!${result.xp ? ` +${result.xp} XP` : ""}` : `You need ${PASS_MARK} to pass. Read the lesson again and retry.`}</p>
            <div className="ac-actions">
              {!result.passed && <button type="button" className="btn btn-ghost" onClick={() => { setResult(null); setAnswers([]); }}>Try again</button>}
              {result.passed && next && <Link className="btn btn-primary" to={`/academy/${course.id}/${next.id}`}>Next lesson →</Link>}
              {result.passed && !next && <Link className="btn btn-primary" to={`/academy/${course.id}`}>Go to the final exam →</Link>}
            </div>
          </div>
        )}
      </form>
    </article>
  );
}

function ExamPage() {
  const { course: cid } = useParams();
  const course = findCourse(cid);
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const qs = useMemo(() => (course ? shuffle(examQuestions(course)) : []), [course]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { data } = useProgress();

  if (!course) return <NotFoundCourse />;
  const taken = data?.exams?.[course.id];
  if (taken && !result) {
    return (
      <section className="academy">
        <Link to={`/academy/${course.id}`} className="ac-back">← {course.title}</Link>
        <div className="card center"><p>🔒 You’ve already taken this exam: {taken.score}/{taken.total} ({taken.pct}%).</p>
          <button className="btn btn-ghost" onClick={() => navigate(`/academy/${course.id}`)}>Back to the course</button></div>
      </section>
    );
  }
  const answered = Object.keys(answers).length;

  async function submit(e) {
    e.preventDefault();
    if (answered < qs.length && !window.confirm(`You’ve answered ${answered} of ${qs.length}. Unanswered questions count as wrong. Submit anyway?`)) return;
    setBusy(true);
    setError("");
    try {
      const r = await api("/api/academy/exam", { course: course.id, answers });
      setResult(r);
      refresh();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="academy ac-read">
      <Link to={`/academy/${course.id}`} className="ac-back">← {course.title}</Link>
      <header className="anim-up">
        <span className="badge">📝 Final exam</span>
        <h1>{course.title}</h1>
        {!result && <p className="muted">{qs.length} questions. One try only. {answered}/{qs.length} answered.</p>}
      </header>
      {!result && <div className="ac-sticky"><Bar value={answered} max={qs.length} /></div>}
      {result && (
        <div className={`card ac-result big ${result.passed ? "ok" : "bad"} anim-up`} role="status">
          <p className="ac-score"><strong>{result.score}/{result.total}</strong> ({result.pct}%)</p>
          <p>{result.passed ? `🎉 Passed! +${result.xp} XP` : `Below ${CERT_PCT}%. You can ask an admin for a retake from the course page.`}</p>
          {result.certificate && <p>📜 Your certificate is ready. <Link to="/certificates">Open the Certificate Vault</Link></p>}
        </div>
      )}
      <form onSubmit={submit} className="ac-quiz">
        {qs.map((q, i) => (
          <Question key={q.key} n={i + 1} q={q.q} options={q.options} picked={answers[q.key]} result={result?.correct?.[q.key]}
            onPick={(oi) => setAnswers((a) => ({ ...a, [q.key]: oi }))} />
        ))}
        {error && <p className="notice" role="alert">{error}</p>}
        {!result && <button className="btn btn-primary btn-block" type="submit" disabled={busy}>{busy ? "Marking…" : "Submit exam"}</button>}
      </form>
    </section>
  );
}
