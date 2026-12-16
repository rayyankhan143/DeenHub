// Admin page: write a course (lessons + final quiz), save as a draft,
// preview it, then publish. Shown on /courses for everyone once published.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../compete/api.js";

const EMPTY = { id: null, title: "", teacher: "", blurb: "", lessons: [{ title: "", body: "" }], quiz: [{ q: "", a: ["", "", "", ""], right: 0 }], published: false };

export default function AdminCourses() {
  const [list, setList] = useState(null);
  const [edit, setEdit] = useState(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const load = () => api("/api/admin/courses").then((r) => setList(r.courses)).catch((e) => setMsg(e.message));
  useEffect(() => { load(); }, []);

  const save = async (published) => {
    setBusy(true);
    setMsg("");
    try {
      const r = await api("/api/admin/courses", { ...edit, published });
      setEdit({ ...edit, id: r.id, published });
      setMsg(published ? "Published ✓ Everyone can see it on Courses." : "Saved as a draft ✓");
      load();
    } catch (e) { setMsg(e.message); }
    setBusy(false);
  };
  const del = async (c) => {
    if (!window.confirm(`Delete "${c.title}"? Learners' progress is deleted too (certificates they earned stay).`)) return;
    await api("/api/admin/courses", { delete: c.id }).catch((e) => setMsg(e.message));
    load();
  };
  const set = (k, v) => setEdit({ ...edit, [k]: v });
  const setL = (i, k, v) => set("lessons", edit.lessons.map((l, j) => (j === i ? { ...l, [k]: v } : l)));
  const setQ = (i, v) => set("quiz", edit.quiz.map((q, j) => (j === i ? { ...q, ...v } : q)));

  return (
    <section className="card" style={{ marginTop: 20 }}>
      <h2 style={{ marginTop: 0 }}>📘 Courses</h2>
      <p className="small muted">Write a course for a teacher or academy: lessons, then a final quiz (75% gets a certificate). Courses are free; payments can come later.</p>
      {!edit && (
        <>
          <ul className="sp-people">
            {(list || []).map((c) => (
              <li key={c.id}>
                <span><b>{c.title}</b> <span className="muted small">{c.published ? "Published" : "Draft"} · {c.lessons.length} lessons · {c.quiz.length} questions · {c.learners} learners · {c.passed} passed</span></span>
                <span className="sp-goal-btns">
                  <Link className="btn btn-ghost btn-sm" to={`/courses/${c.id}`}>View</Link>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEdit({ ...c, quiz: c.quiz.map((q) => ({ ...q, a: [...q.a, "", "", "", ""].slice(0, 4) })) })}>Edit</button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => del(c)}>Delete</button>
                </span>
              </li>
            ))}
          </ul>
          {list && !list.length && <p className="small muted">No courses yet.</p>}
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setEdit(structuredClone(EMPTY))}>+ New course</button>
        </>
      )}
      {edit && (
        <div className="sp-form">
          <label className="field"><span>Title</span><input value={edit.title} maxLength={80} onChange={(e) => set("title", e.target.value)} /></label>
          <label className="field"><span>Taught by (teacher or academy name)</span><input value={edit.teacher} maxLength={80} onChange={(e) => set("teacher", e.target.value)} /></label>
          <label className="field"><span>Short description</span><textarea rows={2} maxLength={400} value={edit.blurb} onChange={(e) => set("blurb", e.target.value)} /></label>

          <h3 className="sp-h3">Lessons</h3>
          <p className="small muted">Plain text. A blank line starts a new paragraph; lines starting with "- " become a list. Quote Quran and hadith only from reliable sources, with the reference.</p>
          {edit.lessons.map((l, i) => (
            <fieldset key={i} className="sp-fieldset">
              <legend>Lesson {i + 1}</legend>
              <input value={l.title} placeholder="Lesson title" maxLength={90} onChange={(e) => setL(i, "title", e.target.value)} />
              <textarea rows={6} value={l.body} placeholder="Lesson text" onChange={(e) => setL(i, "body", e.target.value)} />
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => set("lessons", edit.lessons.filter((_, j) => j !== i))}>Remove lesson</button>
            </fieldset>
          ))}
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => set("lessons", [...edit.lessons, { title: "", body: "" }])}>+ Add lesson</button>

          <h3 className="sp-h3">Final quiz</h3>
          <p className="small muted">At least 3 questions. Tick the right answer. Make the wrong answers believable and about the same length.</p>
          {edit.quiz.map((q, i) => (
            <fieldset key={i} className="sp-fieldset">
              <legend>Question {i + 1}</legend>
              <input value={q.q} placeholder="Question" maxLength={300} onChange={(e) => setQ(i, { q: e.target.value })} />
              {q.a.map((a, j) => (
                <label key={j} className="sp-opt">
                  <input type="radio" name={`right${i}`} checked={q.right === j} onChange={() => setQ(i, { right: j })} aria-label={`Answer ${j + 1} is right`} />
                  <input value={a} placeholder={`Answer ${j + 1}${j > 1 ? " (optional)" : ""}`} maxLength={160} onChange={(e) => setQ(i, { a: q.a.map((x, k) => (k === j ? e.target.value : x)) })} />
                </label>
              ))}
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => set("quiz", edit.quiz.filter((_, j) => j !== i))}>Remove question</button>
            </fieldset>
          ))}
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => set("quiz", [...edit.quiz, { q: "", a: ["", "", "", ""], right: 0 }])}>+ Add question</button>

          <div className="sp-goal-btns" style={{ marginTop: 16 }}>
            <button type="button" className="btn btn-ghost btn-sm" disabled={busy || !edit.title.trim()} onClick={() => save(false)}>Save draft</button>
            <button type="button" className="btn btn-primary btn-sm" disabled={busy || !edit.title.trim()} onClick={() => save(true)}>Publish</button>
            {edit.id && <Link className="btn btn-ghost btn-sm" to={`/courses/${edit.id}`}>Preview</Link>}
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setEdit(null); setMsg(""); }}>Close</button>
          </div>
        </div>
      )}
      {msg && <p className="small muted" role="status">{msg}</p>}
    </section>
  );
}
