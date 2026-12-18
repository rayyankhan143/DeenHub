// /classes: a teacher's class space. A teacher makes a class, shares the
// join code, sets tasks (a story chapter, an Academy lesson, a surah, or
// anything written) and sees who has done them. Story and Academy tasks
// tick themselves when the student really finishes them.
// A class can also follow a guided program together (a friendly ranking).
import { useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { PROGRAMS, findProgram } from "./programs.js";
import { CodeBox, InviteForm, Loading, PendingInvites, ResetPassword, useAction, useLoad } from "./bits.jsx";
import TaskForm, { KIND_LABEL, autoTicks, due, taskLink } from "./TaskForm.jsx";
import { LiveBoard, LiveList, LiveNew } from "./LiveQuiz.jsx";
import PlanBadge from "../components/PlanBadge.jsx";
import { usePlan } from "../components/PlanGate.jsx";
import { canStart } from "../plans.js";

export default function Classes() {
  return (
    <>
      <PageHero kicker={<>Teacher dashboard <PlanBadge plan="teacher" /></>} title="Classes" arabic="الحلقة">
        For teachers, madrasas and study circles: add students, send tasks, material and exams, run a live quiz, and see everyone's progress.
      </PageHero>
      <Routes>
        <Route index element={<ClassList />} />
        <Route path="quiz/new" element={<LiveNew />} />
        <Route path="quiz/:id" element={<LiveBoard />} />
        <Route path=":id" element={<ClassPage />} />
      </Routes>
    </>
  );
}

function ClassList() {
  const [data, load, error] = useLoad("/api/classes");
  const [run, busy, msg] = useAction(load);
  const [name, setName] = useState("");
  const plan = usePlan();
  const [code, setCode] = useState("");
  const nav = useNavigate();
  if (!data) return <Loading error={error} />;
  const teaching = data.classes.filter((c) => c.teacher);
  const learning = data.classes.filter((c) => !c.teacher);
  return (
    <div className="sp-wrap">
      {[["Classes you teach", teaching], ["Classes you're in", learning]].map(([title, list]) => list.length > 0 && (
        <section key={title} className="card">
          <h2 className="sp-h">{title}</h2>
          <ul className="sp-list">
            {list.map((c) => (
              <li key={c.id}><Link to={`/classes/${c.id}`}><b>{c.name}</b><span className="muted small">{c.teacher ? `${c.students} student${c.students === 1 ? "" : "s"}` : `Teacher: ${c.teacher_name}`} · {c.tasks} task{c.tasks === 1 ? "" : "s"}</span></Link></li>
            ))}
          </ul>
        </section>
      ))}
      <div className="sp-two">
        <form className="card" onSubmit={async (e) => { e.preventDefault(); const r = await run("/api/classes/join", { code }); if (r?.id) nav(`/classes/${r.id}`); }}>
          <h2 className="sp-h">🔑 Join a class</h2>
          <p className="small muted">Type the code your teacher gave you.</p>
          <label className="field"><span>Class code</span><input value={code} maxLength={8} placeholder="ABC123" onChange={(e) => setCode(e.target.value.toUpperCase())} /></label>
          <button className="btn btn-primary" disabled={busy || code.length < 6}>Join</button>
        </form>
        <form className="card" onSubmit={async (e) => { e.preventDefault(); const r = await run("/api/classes/create", { name }); if (r?.id) nav(`/classes/${r.id}`); }}>
          <h2 className="sp-h">🧑‍🏫 Start a class</h2>
          <p className="small muted">For a teacher, an imam or a parent running a study circle.</p>
          <label className="field"><span>Class name</span><input value={name} maxLength={50} placeholder="e.g. Year 5 Islamic Studies" onChange={(e) => setName(e.target.value)} /></label>
          {!canStart("teacher", plan) && <p className="small notice">🔒 Starting a class needs the <Link to="/plan">Teacher plan</Link>. Joining a class with a code is free.</p>}
          <button className="btn btn-primary" disabled={busy || !name.trim() || !canStart("teacher", plan)}>Create class</button>
        </form>
      </div>
      <LiveList />
      {msg && <p className="small muted" role="status">{msg}</p>}
    </div>
  );
}

function ClassPage() {
  const { id } = useParams();
  const [data, load, error] = useLoad(`/api/classes/one?id=${id}`);
  const [run, busy, msg] = useAction(load);
  const nav = useNavigate();
  if (!data) return <Loading error={error} />;
  const c = data.class;
  const prog = c.program ? findProgram(c.program) : null;
  const leave = async () => {
    if (!window.confirm(c.teacher ? "Close this class for everyone? Tasks and the student list will be deleted." : "Leave this class?")) return;
    if (await run("/api/classes/leave", { id: c.id })) nav("/classes");
  };
  return (
    <div className="sp-wrap">
      <p className="small"><Link to="/classes">← All classes</Link></p>
      <h2 className="sp-title">{c.name} <span className="muted small">· {c.teacher ? "you teach this class" : `teacher: ${c.teacher_name}`}</span></h2>
      {c.teacher ? <TeacherView data={data} run={run} busy={busy} prog={prog} /> : <StudentView data={data} run={run} busy={busy} prog={prog} />}
      {msg && <p className="small muted" role="status">{msg}</p>}
      <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={leave}>{c.teacher ? "Close class" : "Leave class"}</button>
    </div>
  );
}

function StudentView({ data, run, busy, prog }) {
  return (
    <>
      <section className="card">
        <h2 className="sp-h">Your tasks</h2>
        {!data.tasks.length && <p className="small muted">No tasks yet. Your teacher will add them here.</p>}
        <ul className="sp-tasks">
          {data.tasks.map((t) => {
            const link = taskLink(t);
            const auto = autoTicks(t);
            return (
              <li key={t.id} className={t.done ? "done" : ""}>
                <span className="sp-task-tick" aria-hidden="true">{t.done ? "✓" : ""}</span>
                <div className="sp-task-main">
                  <b>{t.title}</b>
                  <span className="muted small">{KIND_LABEL[t.kind]} {due(t) && `· ${due(t)}`}</span>
                  {t.note && <p className="small sp-note">{t.note}</p>}
                  {t.kind === "exam" && <Exam t={t} run={run} busy={busy} />}
                  <div className="sp-goal-btns">
                    {link && <Link className="btn btn-primary btn-sm" to={link}>Open</Link>}
                    {t.link && <a className="btn btn-ghost btn-sm" href={t.link} target="_blank" rel="noreferrer">Open link ↗</a>}
                    {t.kind === "exam" ? null : auto ? <span className="muted small">{t.done ? "Done ✓" : "Ticks itself when you finish it"}</span>
                      : <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/classes/tick", { task_id: t.id, done: !t.done })}>{t.done ? "Undo" : "Mark as done"}</button>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      {data.class_xp && <ClassXp cx={data.class_xp} />}
      {prog && (
        <section className="card">
          <h2 className="sp-h">{prog.emoji} Class program: {prog.title}</h2>
          <p className="small">You've done <b>{data.program_done}</b> of {prog.days.length} days. <Link to={`/programs/${prog.id}`}>Open the program</Link></p>
          <ol className="sp-board">
            {data.board.map((b, i) => <li key={i} className={b.me ? "me" : ""}><span>{b.name}</span><b>{b.n}</b></li>)}
          </ol>
        </section>
      )}
    </>
  );
}

// Class XP: earned only inside this class, on its own leaderboard. It never
// counts towards anyone's world XP or levels.
function ClassXp({ cx }) {
  const r = cx.rules;
  return (
    <section className="card class-xp">
      <h2 className="sp-h">⭐ Class XP</h2>
      <p className="small muted">Points for this class only: {r.examRight} for each right exam answer, {r.task} for each task done, and points from this class's live quizzes. They don't add to your world XP.</p>
      {cx.me && <p className="small">You: <b>{cx.me.xp} class XP</b> · {cx.me.rank === 1 ? "top of the class!" : `#${cx.me.rank}`}</p>}
      <ol>
        {cx.top.map((b) => <li key={b.rank} className={b.me ? "me" : ""}><b>{b.rank}</b><span>{b.name}</span><b>{b.xp}</b></li>)}
      </ol>
    </section>
  );
}

function TeacherView({ data, run, busy, prog }) {
  const c = data.class;
  const total = data.tasks.length;
  const exams = data.tasks.filter((x) => x.kind === "exam");
  return (
    <>
      <section className="card">
        <h2 className="sp-h">Invite students</h2>
        <p className="small muted">Students make their own DeenNest account with their email, open <b>Classes</b> and type this code. Or invite them below.</p>
        <CodeBox label="Class code" code={c.code} text={`Join my class "${c.name}" on DeenNest: open Classes and type this code.`} />
        <div className="sp-goal-btns">
          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Make a new code? The old one stops working.") && run("/api/classes/update", { id: c.id, action: "code" })}>New code</button>
        </div>
        <InviteForm who="student" path="/api/classes/invite" extra={{ class_id: c.id }} run={run} busy={busy} />
        <PendingInvites list={data.invites} run={run} busy={busy} />
      </section>

      <section className="card">
        <h2 className="sp-h">Students ({data.students.length})</h2>
        <p className="small muted">⭐ Class XP counts only in this class ({data.class_xp_rules?.examRight} per right exam answer, {data.class_xp_rules?.task} per task, plus live quizzes made for this class). It never adds to world XP, and you never earn any from your own quizzes.</p>
        {!data.students.length ? <p className="small muted">No one has joined yet.</p> : (
          <div className="table-wrap">
            <table className="table sp-table">
              <thead><tr><th>Name</th><th title="Class XP: only for this class, never added to world XP">⭐ Class XP</th><th title="Days in a row with a prayer ticked">🔥</th><th>Prayers (7 days)</th><th>Quran pages</th><th>Story ch.</th><th>Lessons</th>{prog && <th>{prog.short} days</th>}<th>Tasks</th>{exams.map((x) => <th key={x.id} title={x.title}>📝 {x.title.slice(0, 14)}</th>)}<th /></tr></thead>
              <tbody>
                {data.students.map((s) => (
                  <tr key={s.id}>
                    <td><b>{s.name}</b><br /><span className="muted small">{s.username ? `login: ${s.username}` : s.deen_id}</span></td>
                    <td><b>{s.class_xp}</b></td>
                    <td>{s.streak}</td>
                    <td>{s.prayers_week}/35</td>
                    <td>{s.quran_week}</td>
                    <td>{s.chapters}</td>
                    <td>{s.lessons}</td>
                    {prog && <td>{s.program_done}/{prog.days.length}</td>}
                    <td>{s.done.length}/{total}</td>
                    {exams.map((x) => <td key={x.id}>{s.scores[x.id] || "–"}</td>)}
                    <td className="sp-row-btns">{s.username && <ResetPassword run={run} busy={busy} path="/api/classes/student-password" userId={s.id} />}<button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm(`Remove ${s.name} from the class?`) && run("/api/classes/update", { id: c.id, action: "remove", user_id: s.id })}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card">
        <h2 className="sp-h">Tasks</h2>
        <ul className="sp-tasks">
          {data.tasks.map((x) => (
            <li key={x.id}>
              <span className="sp-task-tick" aria-hidden="true">{x.done_count}</span>
              <div className="sp-task-main">
                <b>{x.title}</b>
                <span className="muted small">{KIND_LABEL[x.kind]} · {x.done_count}/{data.students.length} done {due(x) && `· ${due(x)}`}{x.kind === "exam" ? ` · ${x.questions.length} questions${x.avg != null ? ` · average ${x.avg}%` : ""}` : ""}</span>
                {x.link && <a className="small" href={x.link} target="_blank" rel="noreferrer">{x.link}</a>}
                {x.note && <p className="small sp-note">{x.note}</p>}
                <details className="small"><summary>Who has done it</summary>
                  <p>{data.students.filter((s) => s.done.includes(x.id)).map((s) => s.name + (s.scores[x.id] ? ` (${s.scores[x.id]})` : "")).join(", ") || "No one yet."}</p>
                  <p className="muted">Not yet: {data.students.filter((s) => !s.done.includes(x.id)).map((s) => s.name).join(", ") || "everyone is done 🎉"}</p>
                </details>
                <div className="sp-goal-btns"><button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Delete this task?") && run("/api/classes/task", { class_id: c.id, delete: x.id })}>Delete</button></div>
              </div>
            </li>
          ))}
        </ul>
        <TaskForm heading="Send a task, material or exam" button="Send to the class" allowExam busy={busy}
          onSubmit={(b) => run("/api/classes/task", { ...b, class_id: c.id }, "Sent ✓")} />
      </section>

      <section className="card">
        <h2 className="sp-h">Follow a program together</h2>
        <p className="small muted">Your class sees a friendly ranking of days done, and you see each student's days above.</p>
        <select value={c.program} disabled={busy} onChange={(e) => run("/api/classes/update", { id: c.id, action: "program", program: e.target.value })}>
          <option value="">No program</option>
          {PROGRAMS.map((p) => <option key={p.id} value={p.id}>{p.emoji} {p.title}</option>)}
        </select>
      </section>
    </>
  );
}

// A teacher's exam: one try, marked on the server, then the right answers show.
function Exam({ t, run, busy }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState([]);
  if (t.done) {
    return (
      <details className="small sp-exam-done">
        <summary>Your score: <b>{t.score}/{t.total}</b> ({Math.round((t.score / t.total) * 100)}%). See answers</summary>
        <ol>{t.questions.map((q, i) => <li key={i}>{q.q}<br /><span className={q.picked === q.answer ? "ok" : "bad"}>{q.picked === q.answer ? "✓" : "✗"} {q.options[q.picked] ?? "no answer"}</span>{q.picked !== q.answer && <span className="ok"> · right: {q.options[q.answer]}</span>}</li>)}</ol>
      </details>
    );
  }
  if (!open) return <div className="sp-goal-btns"><button type="button" className="btn btn-primary btn-sm" onClick={() => setOpen(true)}>Start exam ({t.questions.length} questions, one try)</button></div>;
  const all = t.questions.every((_, i) => picked[i] != null);
  return (
    <form className="sp-exam" onSubmit={(e) => { e.preventDefault(); if (window.confirm("Hand in? You only get one try.")) run("/api/classes/exam", { task_id: t.id, answers: picked }, "Handed in ✓"); }}>
      {t.questions.map((q, i) => (
        <fieldset key={i}>
          <legend><b>{i + 1}.</b> {q.q}</legend>
          {q.options.map((o, k) => (
            <label key={k} className={"sp-exam-opt" + (picked[i] === k ? " on" : "")}>
              <input type="radio" name={`ex-${t.id}-${i}`} checked={picked[i] === k} onChange={() => { const p = [...picked]; p[i] = k; setPicked(p); }} /> {o}
            </label>
          ))}
        </fieldset>
      ))}
      <button className="btn btn-primary btn-sm" disabled={busy || !all}>{all ? "Hand in" : "Answer every question"}</button>
    </form>
  );
}
