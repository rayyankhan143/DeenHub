// /classes: a teacher's class space. A teacher makes a class, shares the
// join code, sets tasks (a story chapter, an Academy lesson, a surah, or
// anything written) and sees who has done them. Story and Academy tasks
// tick themselves when the student really finishes them.
// A class can also follow a guided program together (a friendly ranking).
import { useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { PROPHETS } from "../stories/prophets.js";
import { COURSES } from "../academy/courses.js";
import { PROGRAMS, findProgram } from "./programs.js";
import { CodeBox, Loading, useAction, useLoad } from "./bits.jsx";

export default function Classes() {
  return (
    <>
      <PageHero kicker="Class space" title="Classes" arabic="الحلقة">
        For teachers, madrasas and study circles: share a code, set tasks from DeenNest, and see who has done them.
      </PageHero>
      <Routes>
        <Route index element={<ClassList />} />
        <Route path=":id" element={<ClassPage />} />
      </Routes>
    </>
  );
}

function ClassList() {
  const [data, load, error] = useLoad("/api/classes");
  const [run, busy, msg] = useAction(load);
  const [name, setName] = useState("");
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
          <p className="small muted">For a teacher, an imam or a parent running a study circle. Free.</p>
          <label className="field"><span>Class name</span><input value={name} maxLength={50} placeholder="e.g. Year 5 Islamic Studies" onChange={(e) => setName(e.target.value)} /></label>
          <button className="btn btn-primary" disabled={busy || !name.trim()}>Create class</button>
        </form>
      </div>
      {msg && <p className="small muted" role="status">{msg}</p>}
    </div>
  );
}

const KIND_LABEL = { story: "📜 Story chapter", academy: "🎓 Academy lesson", surah: "📖 Quran surah", text: "✏️ Other task" };
function taskLink(t) {
  if (t.kind === "story") return `/stories/${t.ref.split(":")[0]}`;
  if (t.kind === "academy") { const [c, l] = t.ref.split(":"); return `/academy/${c}/${l}`; }
  if (t.kind === "surah") return `/quran/${t.ref}`;
  return null;
}
const due = (t) => (t.due_day ? `due ${new Date(t.due_day + "T12:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" })}` : "");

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
            const auto = t.kind === "story" || t.kind === "academy";
            return (
              <li key={t.id} className={t.done ? "done" : ""}>
                <span className="sp-task-tick" aria-hidden="true">{t.done ? "✓" : ""}</span>
                <div className="sp-task-main">
                  <b>{t.title}</b>
                  <span className="muted small">{KIND_LABEL[t.kind]} {due(t) && `· ${due(t)}`}</span>
                  {t.note && <p className="small sp-note">{t.note}</p>}
                  <div className="sp-goal-btns">
                    {link && <Link className="btn btn-primary btn-sm" to={link}>Open</Link>}
                    {auto ? <span className="muted small">{t.done ? "Done ✓" : "Ticks itself when you finish it"}</span>
                      : <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/classes/tick", { task_id: t.id, done: !t.done })}>{t.done ? "Undo" : "Mark as done"}</button>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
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

function TeacherView({ data, run, busy, prog }) {
  const c = data.class;
  const [t, setT] = useState({ kind: "story", story: "adam", chapter: 1, course: COURSES[0].id, lesson: COURSES[0].lessons[0].id, surah: 1, title: "", note: "", due_day: "" });
  const total = data.tasks.length;
  const course = COURSES.find((x) => x.id === t.course) || COURSES[0];
  const autoTitle = () => {
    if (t.kind === "story") return `Story of ${PROPHETS.find((p) => p.id === t.story)?.name}, chapter ${t.chapter}`;
    if (t.kind === "academy") return course.lessons.find((l) => l.id === t.lesson)?.title || "";
    if (t.kind === "surah") return `Read surah ${t.surah}`;
    return "";
  };
  const add = async (e) => {
    e.preventDefault();
    const ref = t.kind === "story" ? `${t.story}:${t.chapter}` : t.kind === "academy" ? `${t.course}:${t.lesson}` : t.kind === "surah" ? String(t.surah) : "";
    if (await run("/api/classes/task", { class_id: c.id, kind: t.kind, ref, title: t.title.trim() || autoTitle(), note: t.note, due_day: t.due_day }, "Task added ✓")) setT({ ...t, title: "", note: "" });
  };
  return (
    <>
      <section className="card">
        <h2 className="sp-h">Invite students</h2>
        <p className="small muted">Students make a DeenNest account, open <b>Classes</b> and type this code.</p>
        <CodeBox label="Class code" code={c.code} text={`Join my class "${c.name}" on DeenNest: open Classes and type this code.`} />
        <div className="sp-goal-btns">
          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Make a new code? The old one stops working.") && run("/api/classes/update", { id: c.id, action: "code" })}>New code</button>
        </div>
      </section>

      <section className="card">
        <h2 className="sp-h">Students ({data.students.length})</h2>
        {!data.students.length ? <p className="small muted">No one has joined yet.</p> : (
          <div className="table-wrap">
            <table className="table sp-table">
              <thead><tr><th>Name</th><th title="Days in a row with a prayer ticked">🔥</th><th>Prayers (7 days)</th><th>Quran pages</th>{prog && <th>{prog.short} days</th>}<th>Tasks</th><th /></tr></thead>
              <tbody>
                {data.students.map((s) => (
                  <tr key={s.id}>
                    <td><b>{s.name}</b><br /><span className="muted small">{s.deen_id}</span></td>
                    <td>{s.streak}</td>
                    <td>{s.prayers_week}/35</td>
                    <td>{s.quran_week}</td>
                    {prog && <td>{s.program_done}/{prog.days.length}</td>}
                    <td>{s.done.length}/{total}</td>
                    <td><button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm(`Remove ${s.name} from the class?`) && run("/api/classes/update", { id: c.id, action: "remove", user_id: s.id })}>Remove</button></td>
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
                <span className="muted small">{KIND_LABEL[x.kind]} · {x.done_count}/{data.students.length} done {due(x) && `· ${due(x)}`}</span>
                {x.note && <p className="small sp-note">{x.note}</p>}
                <details className="small"><summary>Who has done it</summary>
                  <p>{data.students.filter((s) => s.done.includes(x.id)).map((s) => s.name).join(", ") || "No one yet."}</p>
                  <p className="muted">Not yet: {data.students.filter((s) => !s.done.includes(x.id)).map((s) => s.name).join(", ") || "everyone is done 🎉"}</p>
                </details>
                <div className="sp-goal-btns"><button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Delete this task?") && run("/api/classes/task", { class_id: c.id, delete: x.id })}>Delete</button></div>
              </div>
            </li>
          ))}
        </ul>
        <form className="sp-form" onSubmit={add}>
          <h3 className="sp-h3">Add a task</h3>
          <div className="sp-form-row">
            <label>Kind<select value={t.kind} onChange={(e) => setT({ ...t, kind: e.target.value })}>{Object.entries(KIND_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
            {t.kind === "story" && <>
              <label>Prophet<select value={t.story} onChange={(e) => setT({ ...t, story: e.target.value })}>{PROPHETS.filter((p) => p.live).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
              <label>Chapter<input type="number" min="1" max="20" value={t.chapter} onChange={(e) => setT({ ...t, chapter: e.target.value })} /></label>
            </>}
            {t.kind === "academy" && <>
              <label>Course<select value={t.course} onChange={(e) => { const co = COURSES.find((x) => x.id === e.target.value); setT({ ...t, course: co.id, lesson: co.lessons[0].id }); }}>{COURSES.map((co) => <option key={co.id} value={co.id}>{co.title}</option>)}</select></label>
              <label>Lesson<select value={t.lesson} onChange={(e) => setT({ ...t, lesson: e.target.value })}>{course.lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</select></label>
            </>}
            {t.kind === "surah" && <label>Surah number<input type="number" min="1" max="114" value={t.surah} onChange={(e) => setT({ ...t, surah: e.target.value })} /></label>}
            <label>Due (optional)<input type="date" value={t.due_day} onChange={(e) => setT({ ...t, due_day: e.target.value })} /></label>
          </div>
          <label className="field"><span>Title</span><input value={t.title} maxLength={90} placeholder={autoTitle() || "e.g. Learn the du'a for entering the mosque"} onChange={(e) => setT({ ...t, title: e.target.value })} /></label>
          <label className="field"><span>Note for students (optional)</span><textarea rows={2} maxLength={600} value={t.note} onChange={(e) => setT({ ...t, note: e.target.value })} /></label>
          <p className="small muted">{t.kind === "story" || t.kind === "academy" ? "This ticks itself when a student passes it." : "Students tick this themselves."}</p>
          <button className="btn btn-primary btn-sm" disabled={busy || (t.kind === "text" && !t.title.trim())}>Add task</button>
        </form>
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
