// /courses: courses written by an admin (an academy or teacher's course,
// shown with "Taught by ..."). Read every lesson, then pass the final quiz
// with 75% or more for a certificate. One try a day.
// Courses are free for now; a paid option can be added later.
import { useState } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { api } from "../compete/api.js";
import { Loading, useLoad } from "./bits.jsx";

export default function Courses() {
  return (
    <Routes>
      <Route index element={<CourseList />} />
      <Route path=":id" element={<CoursePage />} />
    </Routes>
  );
}

function CourseList() {
  const [data, , error] = useLoad("/api/courses");
  return (
    <>
      <PageHero kicker="Courses" title="Courses from teachers" arabic="دورات">
        Short courses written by teachers and academies, each with a final quiz and a certificate.
      </PageHero>
      {!data ? <Loading error={error} /> : (
        <div className="sp-wrap sp-grid">
          {!data.courses.length && <p className="card tl-empty">No courses yet. New ones will appear here. Meanwhile, try the <Link to="/academy">Academy</Link>.</p>}
          {data.courses.map((c) => (
            <Link key={c.id} to={`/courses/${c.id}`} className="card sp-prog">
              <span className="sp-prog-emoji" aria-hidden="true">{c.pct >= 75 ? "🎓" : "📘"}</span>
              <h2 className="sp-h">{c.title}</h2>
              {c.teacher && <p className="small">Taught by <b>{c.teacher}</b></p>}
              <p className="small muted">{c.blurb}</p>
              <div className="sp-bar"><span style={{ width: `${c.lessons ? (c.read / c.lessons) * 100 : 0}%` }} /></div>
              <p className="small">{c.read}/{c.lessons} lessons{c.pct != null ? ` · quiz ${c.pct}%` : ""}</p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

// Plain text: blank line = new paragraph, lines starting with "- " = list.
function Body({ text }) {
  return text.split(/\n\s*\n/).map((block, i) => {
    const lines = block.split("\n");
    if (lines.every((l) => /^\s*- /.test(l))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{l.replace(/^\s*- /, "")}</li>)}</ul>;
    return <p key={i}>{lines.map((l, j) => <span key={j}>{j > 0 && <br />}{l}</span>)}</p>;
  });
}

function CoursePage() {
  const { id } = useParams();
  const [data, load, error] = useLoad(`/api/courses/one?id=${id}`);
  const [open, setOpen] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  if (!data) return <Loading error={error} />;
  const c = data.course;
  const allRead = data.read.length >= c.lessons.length;
  const passed = data.exam?.pct >= data.cert_pct;
  const markRead = async (i) => {
    try { await api("/api/courses/read", { id: c.id, lesson: i }); await load(); } catch (e) { setMsg(e.message); }
    setOpen(i + 1 < c.lessons.length ? i + 1 : null);
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!window.confirm("Hand in your answers? If you score under 75% you can try again after 24 hours.")) return;
    setBusy(true);
    try { setResult(await api("/api/courses/exam", { id: c.id, answers: c.quiz.map((_, i) => answers[i] ?? -1) })); await load(); } catch (e2) { setMsg(e2.message); }
    setBusy(false);
  };
  return (
    <>
      <PageHero kicker={c.teacher ? `Taught by ${c.teacher}` : "Course"} title={c.title} arabic="دورة">{c.blurb}</PageHero>
      <div className="sp-wrap">
        <p className="small"><Link to="/courses">← All courses</Link>{!c.published && " · (draft: only admins can see this)"}</p>
        <section className="card">
          <h2 className="sp-h">Lessons ({data.read.length}/{c.lessons.length} read)</h2>
          <ol className="sp-lessons">
            {c.lessons.map((l, i) => (
              <li key={i} className={data.read.includes(i) ? "done" : ""}>
                <button type="button" className="sp-lesson-btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <span>{data.read.includes(i) ? "✓" : i + 1}</span> {l.title}
                </button>
                {open === i && (
                  <div className="sp-lesson">
                    <Body text={l.body} />
                    {!data.read.includes(i) ? <button type="button" className="btn btn-primary btn-sm" onClick={() => markRead(i)}>I've read this</button>
                      : <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(i + 1 < c.lessons.length ? i + 1 : null)}>Next</button>}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="card">
          <h2 className="sp-h">Final quiz</h2>
          {passed ? (
            <p>🎓 You passed with <b>{data.exam.pct}%</b> ({data.exam.score}/{data.exam.total}). Your certificate is in <Link to="/certificates">Certificates</Link>{result?.xp ? <> and you earned <b>+{result.xp} XP</b></> : null}.</p>
          ) : !allRead ? (
            <p className="small muted">Read every lesson first, then the quiz opens. Score {data.cert_pct}% or more for a certificate.</p>
          ) : data.exam?.retake_in_ms > 0 ? (
            <p className="small">Last try: <b>{data.exam.pct}%</b>. You can try again in about {Math.ceil(data.exam.retake_in_ms / 3600e3)} hours. Read the lessons again meanwhile.</p>
          ) : (
            <form onSubmit={submit}>
              <p className="small muted">{c.quiz.length} questions. You need {data.cert_pct}% for the certificate.</p>
              <ol className="sp-quiz">
                {c.quiz.map((q, i) => (
                  <li key={i}>
                    <p><b>{q.q}</b></p>
                    {q.a.map((a, j) => (
                      <label key={j} className="sp-opt">
                        <input type="radio" name={`q${i}`} checked={answers[i] === j} onChange={() => setAnswers({ ...answers, [i]: j })} /> {a}
                      </label>
                    ))}
                  </li>
                ))}
              </ol>
              <button className="btn btn-primary" disabled={busy || Object.keys(answers).length < c.quiz.length}>Hand in</button>
            </form>
          )}
          {result && !result.passed && <p className="small">You scored {result.pct}% ({result.score}/{result.total}). Not quite: read the lessons again and try tomorrow.</p>}
          {result?.certificate && <p className="sp-finish">🎉 Congratulations! You earned a certificate.</p>}
          {msg && <p className="small muted" role="status">{msg}</p>}
        </section>
      </div>
    </>
  );
}
