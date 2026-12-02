import { useEffect, useState } from "react";
import { api, when } from "./api.js";

// Admin tools for competitions: create, edit, delete, publish results.
const blankQ = () => ({ text: "", options: ["", "", "", ""], answer: 0 });

function toLocalInput(iso) {
  const d = iso ? new Date(iso) : new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function blankForm() {
  const start = new Date(Date.now() + 5 * 60000);
  const end = new Date(start.getTime() + 24 * 3600000);
  return { id: null, title: "", description: "", starts_at: toLocalInput(start), ends_at: toLocalInput(end), seconds_per_question: 10, questions: [blankQ()] };
}

export default function AdminCompetitions() {
  const [list, setList] = useState(null);
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => api("/api/admin/competitions").then((d) => setList(d.competitions)).catch((e) => setMsg({ ok: false, text: e.message }));
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setQ = (i, patch) => setForm((f) => ({ ...f, questions: f.questions.map((q, j) => (j === i ? { ...q, ...patch } : q)) }));

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const body = {
        ...form,
        starts_at: new Date(form.starts_at).toISOString(),
        ends_at: new Date(form.ends_at).toISOString(),
        seconds_per_question: Number(form.seconds_per_question),
        questions: form.questions.map((q) => {
          const opts = q.options.map((o) => o.trim());
          const kept = opts.filter(Boolean);
          return { text: q.text, options: kept, answer: kept.indexOf(opts[q.answer]) };
        }),
      };
      const r = await api("/api/admin/competitions", body);
      setMsg({ ok: true, text: r.note || "Saved! Users can see it in the Arena tab." });
      setForm(null);
      load();
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  async function act(path, c, confirmText) {
    if (!window.confirm(confirmText)) return;
    setMsg(null);
    try {
      const r = await api(path, { id: c.id });
      setMsg({ ok: true, text: r.ranked != null ? `Results published. ${r.ranked} players ranked, XP and certificates given.` : "Deleted." });
      load();
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    }
  }

  function edit(c) {
    setForm({
      id: c.id, title: c.title, description: c.description,
      starts_at: toLocalInput(c.starts_at), ends_at: toLocalInput(c.ends_at),
      seconds_per_question: c.seconds_per_question,
      questions: c.questions.map((q) => ({ text: q.text, options: [...q.options, "", "", "", ""].slice(0, Math.max(4, q.options.length)), answer: q.answer })),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="card" aria-labelledby="comp-admin">
      <div className="section-head admin-comp-head">
        <div>
          <h2 id="comp-admin">🏆 Competitions</h2>
          <p className="muted">Create a quiz. Users see it in the Arena tab and get one attempt each.</p>
        </div>
        {!form && <button type="button" className="btn btn-primary" onClick={() => setForm(blankForm())}>+ New competition</button>}
      </div>
      {msg && <div className={"notice" + (msg.ok ? " ok" : "")} role="status">{msg.text}</div>}

      {form && (
        <form className="comp-form" onSubmit={save}>
          <div className="field"><label>Title</label><input value={form.title} onChange={set("title")} placeholder="e.g. Seerah Quiz Night" required /></div>
          <div className="field"><label>Description (optional)</label><textarea rows={2} value={form.description} onChange={set("description")} /></div>
          <div className="comp-form-row">
            <div className="field"><label>Starts</label><input type="datetime-local" value={form.starts_at} onChange={set("starts_at")} required /></div>
            <div className="field"><label>Ends</label><input type="datetime-local" value={form.ends_at} onChange={set("ends_at")} required /></div>
            <div className="field"><label>Seconds per question</label><input type="number" min={5} max={120} value={form.seconds_per_question} onChange={set("seconds_per_question")} /></div>
          </div>

          {form.questions.map((q, i) => (
            <fieldset key={i} className="q-edit">
              <legend>Question {i + 1}</legend>
              <div className="field"><input value={q.text} onChange={(e) => setQ(i, { text: e.target.value })} placeholder="Type the question" required /></div>
              {q.options.map((o, j) => (
                <label key={j} className={"opt-edit" + (q.answer === j ? " right" : "")}>
                  <input type="radio" name={`ans-${i}`} checked={q.answer === j} onChange={() => setQ(i, { answer: j })} title="Correct answer" />
                  <input value={o} onChange={(e) => setQ(i, { options: q.options.map((x, k) => (k === j ? e.target.value : x)) })} placeholder={`Option ${String.fromCharCode(65 + j)}${j < 2 ? "" : " (optional)"}`} />
                </label>
              ))}
              <p className="muted small">Tick the circle next to the correct answer.</p>
              {form.questions.length > 1 && (
                <button type="button" className="link-btn small" onClick={() => setForm((f) => ({ ...f, questions: f.questions.filter((_, k) => k !== i) }))}>Remove question</button>
              )}
            </fieldset>
          ))}
          <div className="comp-form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setForm((f) => ({ ...f, questions: [...f.questions, blankQ()] }))}>+ Add question</button>
            <span className="spacer" />
            <button type="button" className="btn btn-ghost" onClick={() => setForm(null)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : form.id ? "Save changes" : "Create competition"}</button>
          </div>
        </form>
      )}

      {list && list.length === 0 && !form && <p className="muted">No competitions yet.</p>}
      {list && list.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Title</th><th>Status</th><th>When</th><th>Players</th><th></th></tr></thead>
            <tbody>
              {list.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.title}</strong><br /><span className="muted small">{c.questions.length} questions</span></td>
                  <td><span className={"comp-state " + (c.state === "live" ? "live" : c.state === "upcoming" ? "upcoming" : "done")}>{c.state === "finished" ? "Published" : c.state}</span></td>
                  <td className="small">{when(c.starts_at)}<br />→ {when(c.ends_at)}</td>
                  <td>{c.finished}/{c.players}</td>
                  <td className="row-actions">
                    {c.state !== "finished" && <button type="button" className="link-btn" onClick={() => edit(c)}>Edit</button>}
                    {c.state !== "finished" && (
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => act("/api/admin/competitions/publish", c, `Publish results for "${c.title}"? This ranks everyone, gives XP to the top 10 and certificates to the top 3. It can't be undone.`)}>Upload results</button>
                    )}
                    <button type="button" className="link-btn danger" onClick={() => act("/api/admin/competitions/delete", c, `Delete "${c.title}" and all its answers? This can't be undone.`)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
