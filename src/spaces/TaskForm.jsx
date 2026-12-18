// Share material or set a task: a story chapter, an Academy lesson, a surah,
// a written task (with an optional link), or (classes only) an exam.
import { useState } from "react";
import { PROPHETS } from "../stories/prophets.js";
import { COURSES } from "../academy/courses.js";
import { QuestionEditor, packQuestions } from "./bits.jsx";
import { SIN_VIDEOS, SMALL_SINS, sinTitle } from "../sins/lessons.js";

export const KIND_LABEL = { story: "📜 Story chapter", academy: "🎓 Academy lesson", surah: "📖 Quran surah", sin: "🧡 Sins lesson", text: "✏️ Note, link or task", exam: "📝 Exam (one try)" };

export function taskLink(t) {
  if (t.kind === "story") return `/stories/${t.ref.split(":")[0]}`;
  if (t.kind === "academy") { const [c, l] = t.ref.split(":"); return `/academy/${c}/${l}`; }
  if (t.kind === "surah") return `/quran/${t.ref}`;
  if (t.kind === "sin") return `/sins/${t.ref}`;
  return null;
}
export const due = (t) => (t.due_day ? `due ${new Date(t.due_day + "T12:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" })}` : "");
export const autoTicks = (t) => t.kind === "story" || t.kind === "academy" || t.kind === "exam" || t.kind === "sin";

export default function TaskForm({ heading, button, allowExam, onSubmit, busy, children }) {
  const first = { kind: "story", story: "adam", chapter: 1, course: COURSES[0].id, lesson: COURSES[0].lessons[0].id, surah: 1, sin: SIN_VIDEOS[0].id, title: "", note: "", link: "", due_day: "", questions: [QuestionEditor.blank()] };
  const [t, setT] = useState(first);
  const course = COURSES.find((x) => x.id === t.course) || COURSES[0];
  const kinds = Object.entries(KIND_LABEL).filter(([k]) => allowExam || k !== "exam");
  const autoTitle = () => {
    if (t.kind === "story") return `Story of ${PROPHETS.find((p) => p.id === t.story)?.name}, chapter ${t.chapter}`;
    if (t.kind === "academy") return course.lessons.find((l) => l.id === t.lesson)?.title || "";
    if (t.kind === "surah") return `Read surah ${t.surah}`;
    if (t.kind === "sin") return sinTitle(t.sin);
    return "";
  };
  const submit = async (e) => {
    e.preventDefault();
    const ref = t.kind === "story" ? `${t.story}:${t.chapter}` : t.kind === "academy" ? `${t.course}:${t.lesson}` : t.kind === "surah" ? String(t.surah) : t.kind === "sin" ? t.sin : "";
    const ok = await onSubmit({
      kind: t.kind, ref, title: t.title.trim() || autoTitle(), note: t.note, link: t.link.trim(), due_day: t.due_day,
      ...(t.kind === "exam" ? { questions: packQuestions(t.questions) } : {}),
    });
    if (ok) setT({ ...first, kind: t.kind });
  };
  return (
    <form className="sp-form" onSubmit={submit}>
      <h3 className="sp-h3">{heading}</h3>
      <div className="sp-form-row">
        {children}
        <label>Kind<select value={t.kind} onChange={(e) => setT({ ...t, kind: e.target.value })}>{kinds.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        {t.kind === "story" && <>
          <label>Prophet<select value={t.story} onChange={(e) => setT({ ...t, story: e.target.value })}>{PROPHETS.filter((p) => p.live).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <label>Chapter<input type="number" min="1" max="20" value={t.chapter} onChange={(e) => setT({ ...t, chapter: e.target.value })} /></label>
        </>}
        {t.kind === "academy" && <>
          <label>Course<select value={t.course} onChange={(e) => { const co = COURSES.find((x) => x.id === e.target.value); setT({ ...t, course: co.id, lesson: co.lessons[0].id }); }}>{COURSES.map((co) => <option key={co.id} value={co.id}>{co.title}</option>)}</select></label>
          <label>Lesson<select value={t.lesson} onChange={(e) => setT({ ...t, lesson: e.target.value })}>{course.lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</select></label>
        </>}
        {t.kind === "surah" && <label>Surah number<input type="number" min="1" max="114" value={t.surah} onChange={(e) => setT({ ...t, surah: e.target.value })} /></label>}
        {t.kind === "sin" && <label>Lesson<select value={t.sin} onChange={(e) => setT({ ...t, sin: e.target.value })}>
          <optgroup label="Animated videos">{SIN_VIDEOS.map((v) => <option key={v.id} value={v.id}>{v.icon} {v.sin}: {v.title}</option>)}</optgroup>
          <optgroup label="Small slips (one card)">{SMALL_SINS.map((v) => <option key={v.id} value={v.id}>{v.icon} {v.title}</option>)}</optgroup>
        </select></label>}
        <label>Due (optional)<input type="date" value={t.due_day} onChange={(e) => setT({ ...t, due_day: e.target.value })} /></label>
      </div>
      <label className="field"><span>Title</span><input value={t.title} maxLength={90} placeholder={autoTitle() || (t.kind === "exam" ? "e.g. Wudu test" : "e.g. Learn the du'a for entering the mosque")} onChange={(e) => setT({ ...t, title: e.target.value })} /></label>
      <label className="field"><span>Note (optional)</span><textarea rows={2} maxLength={600} value={t.note} onChange={(e) => setT({ ...t, note: e.target.value })} /></label>
      {t.kind !== "exam" && <label className="field"><span>Link (optional: a PDF, video or page)</span><input type="url" value={t.link} maxLength={400} placeholder="https://" onChange={(e) => setT({ ...t, link: e.target.value })} /></label>}
      {t.kind === "exam" && <QuestionEditor questions={t.questions} onChange={(questions) => setT({ ...t, questions })} />}
      <p className="small muted">{t.kind === "sin" ? "This ticks itself when they finish watching or reading it." : t.kind === "story" || t.kind === "academy" ? "This ticks itself when it's passed." : t.kind === "exam" ? "One try each. It's marked straight away and you see every score." : "They tick this themselves."}</p>
      <button className="btn btn-primary btn-sm" disabled={busy || ((t.kind === "text" || t.kind === "exam") && !t.title.trim())}>{button}</button>
    </form>
  );
}
