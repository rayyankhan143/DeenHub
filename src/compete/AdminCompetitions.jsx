import { Fragment, useEffect, useRef, useState } from "react";
import { api, when } from "./api.js";
import { PERK_LOOK } from "./perks.jsx";
import { MATERIALS, findMaterial } from "./materials.js";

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
  return { id: null, title: "", description: "", starts_at: toLocalInput(start), ends_at: toLocalInput(end), seconds_per_question: 10, prize_type: "gold_frame", max_strikes: 5, materials: [], questions: [blankQ()] };
}

export default function AdminCompetitions() {
  const [list, setList] = useState(null);
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const [types, setTypes] = useState({});
  const [cheats, setCheats] = useState(null); // competition id whose cheating view is open
  const [results, setResults] = useState(null); // competition id whose results view is open

  const load = () => api("/api/admin/competitions").then((d) => { setList(d.competitions); setTypes(d.prize_types || {}); }).catch((e) => setMsg({ ok: false, text: e.message }));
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
        max_strikes: Number(form.max_strikes),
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
      setMsg({ ok: true, text: r.ranked != null
        ? `Rewards released. ${r.ranked} players got a participation certificate, the top ${Math.min(3, r.ranked)} got a winner certificate the top ${Math.min(25, r.ranked)} got a Plus prize (1st a free month, then 70% down to 10% off for a month), and the top ${r.top_share} got the gold frame and chat emojis for one season (90 days)${r.fame_share ? ` and the top ${r.fame_share} went on the Wall of Fame` : ""}.${r.removed ? ` ${r.removed} removed for cheating got nothing.` : ""}`
        : "Deleted." });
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
      prize_type: c.prize_type || "gold_frame", max_strikes: c.max_strikes ?? 0,
      materials: c.materials || [],
      questions: c.questions.map((q) => ({ text: q.text, options: [...q.options, "", "", "", ""].slice(0, Math.max(4, q.options.length)), answer: q.answer })),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="card" aria-labelledby="comp-admin" id="competitions">
      <LiveAlerts onOpen={(id) => setCheats(id)} />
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
          <div className="comp-form-row">
            <div className="field">
              <label>Rewards (the same for every competition)</label>
              <p className="small muted" style={{ margin: 0 }}>
                Everyone: participation certificate + 10 XP. Top 10: 750 / 500 / 400 / 300 / 250 / 200 / 150 / 100 / 50 / 25 XP. Top 3: winner certificate.
                Top 15%: 👑 gold frame + ✨ chat emojis for one season. Top 1% (rounded down, so 100+ players): 🏛️ Wall of Fame for life.
              </p>
            </div>
            <div className="field">
              <label>Remove a player after this many warnings (0 = never, I decide)</label>
              <input type="number" min={0} max={20} value={form.max_strikes} onChange={set("max_strikes")} />
            </div>
          </div>
          <MaterialPicker value={form.materials} onChange={(materials) => setForm((f) => ({ ...f, materials }))} />
          <p className="muted small">Tip: keep timers short (10 to 15 seconds). It’s the best defence against someone asking an AI on another phone.</p>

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
                <Fragment key={c.id}>
                <tr>
                  <td><strong>{c.title}</strong><br /><span className="muted small">{c.questions.length} questions{c.materials?.length ? ` · 📚 ${c.materials.length} to revise` : ""}</span></td>
                  <td><span className={"comp-state " + (c.state === "live" ? "live" : c.state === "upcoming" ? "upcoming" : "done")}>{c.state === "finished" ? "Published" : c.state}</span></td>
                  <td className="small">{when(c.starts_at)}<br />→ {when(c.ends_at)}</td>
                  <td>{c.finished}/{c.players}{c.removed ? <><br /><span className="small" style={{ color: "#d13d3d" }}>{c.removed} removed</span></> : null}</td>
                  <td className="row-actions">
                    {c.state !== "finished" && <button type="button" className="link-btn" onClick={() => edit(c)}>Edit</button>}
                    <button type="button" className={"btn btn-sm " + (results === c.id ? "btn-primary" : "btn-ghost")} onClick={() => { setResults(results === c.id ? null : c.id); setCheats(null); }}>
                      📊 Results{c.finished ? ` (${c.finished})` : ""}
                    </button>
                    <button type="button" className={"btn btn-sm " + (c.flagged ? "btn-danger" : "btn-ghost")} onClick={() => { setCheats(cheats === c.id ? null : c.id); setResults(null); }}>
                      🚩 Cheating{c.flagged ? ` (${c.flagged})` : ""}
                    </button>
                    {c.state === "ended" && (
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => act("/api/admin/competitions/publish", c, `Release rewards for "${c.title}"?\n\nEveryone who wasn't removed gets a participation certificate, the top 3 get a winner certificate, everyone gets XP (top 10 more), the top 15% get the gold frame and chat emojis for one season and the top 1% go on the Wall of Fame.\n\nCheck the cheating view first. This can't be undone.`)}>🎁 Release rewards</button>
                    )}
                    {c.released && <span className="muted small">Released to {c.released.players} · top {c.released.top_share} got {PERK_LOOK[c.released.prize]?.icon}</span>}
                    <button type="button" className="link-btn danger" onClick={() => act("/api/admin/competitions/delete", c, `Delete "${c.title}" and all its answers? This can't be undone.`)}>Delete</button>
                  </td>
                </tr>
                {cheats === c.id && <tr><td colSpan={5}><CheatView comp={c} onChange={load} /></td></tr>}
                {results === c.id && <tr><td colSpan={5}><ResultsView comp={c} /></td></tr>}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

const FLAG_LABEL = {
  fullscreen_exit: "Left full screen",
  tab_hidden: "Switched tab or app",
  window_blur: "Clicked outside the window",
  screenshot_key: "Screenshot key",
  copy: "Tried to copy",
  paste: "Tried to paste",
  devtools: "Opened developer tools",
  shortcut: "Blocked shortcut",
  right_click: "Right-click",
  no_fullscreen: "Device can't do full screen (iPhone)",
  second_screen: "Second screen connected",
  resumed: "Left and came back (refresh)",
  late_answer: "Answer arrived too late",
  too_fast: "Answered impossibly fast",
  removed: "Removed",
  restored: "Put back by admin",
};
const BAD = new Set(["fullscreen_exit", "tab_hidden", "window_blur", "screenshot_key", "copy", "paste", "devtools", "too_fast", "late_answer"]);
const clock = (iso) => new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

// The cheating view: each player, their warnings, and every flag with its time.
function CheatView({ comp, onChange }) {
  const [data, setData] = useState(null);
  const [open, setOpen] = useState({});
  const [err, setErr] = useState("");
  const load = () => api(`/api/admin/competitions/cheats?id=${comp.id}`).then(setData).catch((e) => setErr(e.message));
  useEffect(() => { load(); const t = setInterval(load, 15000); return () => clearInterval(t); }, [comp.id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function remove(p, undo) {
    if (!undo && !window.confirm(`Remove ${p.name} from "${comp.title}"? They won't get any certificate or prize.`)) return;
    try { await api("/api/admin/competitions/remove", { id: comp.id, user_id: p.user_id, undo }); load(); onChange?.(); } catch (e) { setErr(e.message); }
  }

  return (
    <div className="cheat-panel">
      <h3>🚩 Cheating check · {comp.title}</h3>
      <p className="muted small">Most warnings first. Refreshes every 15 seconds. {comp.max_strikes ? `Players are removed automatically at ${comp.max_strikes} warnings.` : "Automatic removal is off, you decide."}</p>
      {err && <div className="notice">{err}</div>}
      {!data && !err && <p className="muted">Loading…</p>}
      {data && data.players.length === 0 && <p className="muted">Nobody has played yet.</p>}
      {data?.players.map((p) => {
        const counts = {};
        for (const f of p.flags) counts[f.kind] = (counts[f.kind] || 0) + 1;
        const status = p.disqualified ? "Removed" : p.finished_at ? "Finished" : `Playing (question ${p.q_index + 1})`;
        return (
          <div key={p.user_id} className="cheat-row">
            <div className="cheat-row-top">
              <strong>{p.name}</strong>
              <span className="muted small">{p.email}</span>
              <span className={"cheat-badge" + (p.disqualified ? " removed" : p.strikes ? " bad" : "")}>{p.strikes ? `⚠️ ${p.strikes} warnings` : "✓ Clean"}</span>
              <span className="muted small">{status} · {p.score}/{p.total} · {Math.round((p.time_ms || 0) / 1000)}s</span>
              <span className="spacer" />
              {p.flags.length > 0 && <button type="button" className="link-btn small" onClick={() => setOpen((o) => ({ ...o, [p.user_id]: !o[p.user_id] }))}>{open[p.user_id] ? "Hide log" : `See log (${p.flags.length})`}</button>}
              {comp.state !== "finished" && (p.disqualified
                ? <button type="button" className="btn btn-ghost btn-sm" onClick={() => remove(p, true)}>Put back</button>
                : <button type="button" className="btn btn-danger btn-sm" onClick={() => remove(p, false)}>Remove</button>)}
            </div>
            {Object.keys(counts).length > 0 && (
              <div className="cheat-badges">
                {Object.entries(counts).map(([k, n]) => <span key={k} className={"cheat-badge" + (BAD.has(k) ? " bad" : "")}>{FLAG_LABEL[k] || k} × {n}</span>)}
              </div>
            )}
            {open[p.user_id] && (
              <ol className="cheat-log">
                {p.flags.map((f, i) => <li key={i}><strong>{clock(f.at)}</strong> {FLAG_LABEL[f.kind] || f.kind}{f.detail ? ` · ${f.detail}` : ""}</li>)}
              </ol>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Live alerts while the admin page is open: a red popup and a beep when
// someone leaves full screen, switches away or takes a screenshot.
function LiveAlerts({ onOpen }) {
  const [alerts, setAlerts] = useState([]);
  const since = useRef(null);
  useEffect(() => {
    let stop = false;
    const tick = async () => {
      try {
        const d = await api(`/api/admin/competitions/alerts${since.current === null ? "" : `?since=${since.current}`}`);
        if (stop) return;
        if (d.alerts.length) {
          setAlerts((a) => [...a, ...d.alerts].slice(-5));
          beep();
        }
        since.current = d.last ?? since.current ?? 0;
      } catch { /* try again next time */ }
    };
    tick();
    const t = setInterval(tick, 10000);
    return () => { stop = true; clearInterval(t); };
  }, []);
  if (!alerts.length) return null;
  return (
    <div className="cheat-alerts" role="alert">
      {alerts.map((a) => (
        <div key={a.id} className="cheat-alert">
          <span>⚠️ <strong>{a.name}</strong>: {FLAG_LABEL[a.kind] || a.kind} in “{a.title}” at {clock(a.at)}
            <br /><button type="button" style={{ textDecoration: "underline", fontSize: "0.85rem", margin: 0, padding: 0 }} onClick={() => onOpen(a.competition_id)}>Open cheating view</button>
          </span>
          <button type="button" aria-label="Dismiss" onClick={() => setAlerts((x) => x.filter((y) => y.id !== a.id))}>✕</button>
        </div>
      ))}
    </div>
  );
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = 880; g.gain.value = 0.08;
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.25);
  } catch { /* no sound */ }
}

// Ticks for the study material players should revise before playing.
function MaterialPicker({ value, onChange }) {
  const groups = [...new Set(MATERIALS.map((m) => m.group))];
  const toggle = (k) => onChange(value.includes(k) ? value.filter((x) => x !== k) : [...value, k].slice(0, 12));
  return (
    <fieldset className="q-edit mat-pick">
      <legend>📚 Study material (optional)</legend>
      <p className="muted small">Players see these on the competition card, can open them to revise, and tick each one off. You'll see who revised in Results.</p>
      {groups.map((g) => (
        <div key={g}>
          <p className="mat-pick-group">{g}</p>
          <div className="mat-chips">
            {MATERIALS.filter((m) => m.group === g).map((m) => (
              <button type="button" key={m.key} className={"mat-chip" + (value.includes(m.key) ? " on" : "")} aria-pressed={value.includes(m.key)} onClick={() => toggle(m.key)}>
                {value.includes(m.key) ? "✓" : m.icon} {m.label.replace(/^Story of /, "")}
              </button>
            ))}
          </div>
        </div>
      ))}
    </fieldset>
  );
}

const secs = (ms) => (ms == null ? "" : `${(ms / 1000).toFixed(1)}s`);

// Results view: everyone who has finished, ranked, with each of their answers.
function ResultsView({ comp }) {
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(null);
  const [err, setErr] = useState("");
  const load = () => api(`/api/admin/competitions/answers?id=${comp.id}`).then(setData).catch((e) => setErr(e.message));
  useEffect(() => { load(); const t = comp.state === "live" ? setInterval(load, 20000) : null; return () => t && clearInterval(t); }, [comp.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const mats = data?.competition.materials || [];
  let place = 0;
  return (
    <div className="cheat-panel res-panel">
      <h3>📊 Results · {comp.title}</h3>
      <p className="muted small">
        Best score first, then fastest. You can see someone's answers as soon as they finish{comp.state === "live" ? " (refreshes every 20 seconds while it's live)" : ""}.
        {comp.state !== "finished" ? " Players only see their own score after the competition closes." : ""}
      </p>
      {err && <div className="notice">{err}</div>}
      {!data && !err && <p className="muted">Loading…</p>}
      {data && data.players.length === 0 && <p className="muted">Nobody has played yet.</p>}
      {data && data.players.length > 0 && (
        <div className="table-wrap">
          <table className="table res-table">
            <thead><tr><th>#</th><th>Player</th><th>Score</th><th>Time</th>{mats.length > 0 && <th>Revised</th>}<th></th></tr></thead>
            <tbody>
              {data.players.map((p) => {
                const counted = p.finished && !p.removed;
                if (counted) place += 1;
                const pos = p.rank ?? (counted ? place : null);
                return (
                  <Fragment key={p.user_id}>
                    <tr className={p.removed ? "res-removed" : ""}>
                      <td><strong>{pos ? (["🥇", "🥈", "🥉"][pos - 1] || pos) : "–"}</strong></td>
                      <td><strong>{p.name}</strong><br /><span className="muted small">{p.email}</span></td>
                      <td>
                        {p.finished || p.removed ? <strong>{p.score}/{p.total}</strong> : <span className="muted small">Playing (Q{p.answers.filter((a) => a.picked !== null).length + 1})</span>}
                        {p.removed && <><br /><span className="small" style={{ color: "#d13d3d" }}>Removed</span></>}
                        {p.xp ? <><br /><span className="small muted">+{p.xp} XP</span></> : null}
                        {p.plan_prize && <><br /><span className="small plan-prize-tag">🎁 {p.plan_prize}</span></>}
                      </td>
                      <td className="small">{secs(p.time_ms)}</td>
                      {mats.length > 0 && <td className="small" title={p.studied.map((k) => findMaterial(k)?.label || k).join(", ")}>{p.studied.filter((k) => mats.includes(k)).length}/{mats.length}</td>}
                      <td><button type="button" className="link-btn small" onClick={() => setOpen(open === p.user_id ? null : p.user_id)}>{open === p.user_id ? "Hide answers" : "See answers"}</button></td>
                    </tr>
                    {open === p.user_id && (
                      <tr><td colSpan={mats.length ? 6 : 5}>
                        <ol className="res-answers">
                          {data.questions.map((q, i) => {
                            const a = p.answers[i];
                            return (
                              <li key={i} className={a.picked === null ? "skip" : a.right ? "ok" : "bad"}>
                                <span className="res-mark">{a.picked === null ? "·" : a.right ? "✓" : "✗"}</span>
                                <span>
                                  <b>{q.text}</b>
                                  <small>
                                    {a.picked === null ? "Not reached" : a.picked < 0 ? "No answer (time ran out)" : <>Picked: {q.options[a.picked]}</>}
                                    {!a.right && <> · Right answer: <b>{q.options[q.answer]}</b></>}
                                    {a.ms != null && <> · {secs(a.ms)}</>}
                                  </small>
                                </span>
                              </li>
                            );
                          })}
                        </ol>
                      </td></tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
