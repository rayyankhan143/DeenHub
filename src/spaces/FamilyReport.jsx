// Parents only: the family report on /family. A child never sees this.
// Per child: this week vs last week, 4-week charts (prayers, Quran pages, time in
// the app), a 14-day prayer grid, the prayer missed most, every quiz try with its
// score (passed or not), what they learned, alerts, and praise / reminders.
// Server: GET /api/family/report and POST /api/family/cheer in worker/spaces.js.
import { useState } from "react";
import { Link } from "react-router-dom";
import { PROPHETS } from "../stories/prophets.js";
import { COURSES, UNITS } from "../academy/courses.js";
import { Loading, useLoad } from "./bits.jsx";

const PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const PRAISE = [
  "MashaAllah, I'm so proud of you!",
  "May Allah bless your efforts ❤️",
  "Well done on your prayers this week!",
  "JazakAllahu khayran for learning today.",
];
const NUDGE = [
  "Don't forget your prayers today 🤲",
  "Time for a little Quran today?",
  "Your shared lesson is waiting for you.",
];

export function refName(kind, ref) {
  const [a, b] = String(ref).split(":");
  if (kind === "story") return `${PROPHETS.find((p) => p.id === a)?.name || a}, chapter ${b}`;
  if (kind === "academy") {
    const c = COURSES.find((x) => x.id === a);
    return c?.lessons.find((l) => l.id === b)?.title || `${c?.title || a} lesson`;
  }
  if (kind === "academy-unit") { const u = (UNITS[a] || []).find((x) => x.id === b); return `${COURSES.find((x) => x.id === a)?.title || a}: unit exam${u ? `, ${u.title}` : ""}`; }
  if (kind === "academy-exam") return `${COURSES.find((x) => x.id === a)?.title || a}: final exam`;
  if (kind === "course") return "Course final quiz";
  return ref;
}
const KIND_ICON = { story: "📜", academy: "🎓", "academy-exam": "🏅", "academy-unit": "🎁", course: "📘" };
const dayLabel = (d) => new Date(d + "T12:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" });
const mins = (m) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`);

function Trend({ now, before, unit = "" }) {
  if (before === now) return <span className="muted small">same as last week</span>;
  const up = now > before;
  return <span className={"small " + (up ? "up" : "down")}>{up ? "▲" : "▼"} {Math.abs(now - before)}{unit} vs last week</span>;
}

function Bars({ days, k, max, tone = "", fmt = (v) => v }) {
  const top = Math.max(max || 0, ...days.map((d) => d[k]), 1);
  return (
    <>
      <div className={"fr-bars " + tone} role="img" aria-label={`Last 28 days: ${days.map((d) => fmt(d[k])).join(", ")}`}>
        {days.map((d, i) => (
          <span key={d.day} className={(d[k] ? "" : "zero") + (i === days.length - 1 ? " today" : "")}
            style={{ height: `${Math.max(3, (d[k] / top) * 100)}%` }} title={`${dayLabel(d.day)}: ${fmt(d[k])}`} />
        ))}
      </div>
      <div className="fr-axis"><span>{dayLabel(days[0].day)}</span><span>Today</span></div>
    </>
  );
}

function alertsFor(c) {
  const out = [];
  const d = c.days;
  const y = d[d.length - 2];
  if (y && y.prayers === 0) out.push({ t: `No prayers ticked yesterday (${dayLabel(y.day)}).` });
  else if (y && y.prayers < 5) out.push({ t: `${y.prayers} of 5 prayers ticked yesterday.` });
  if (c.most_missed?.[1] >= 5) out.push({ t: `${c.most_missed[0][0].toUpperCase() + c.most_missed[0].slice(1)} is the prayer missed most: ${c.most_missed[1]} of the last 14 days.` });
  const fails = c.attempts.filter((a) => !a.passed && !c.attempts.some((b) => b.passed && b.kind === a.kind && b.ref === a.ref));
  const seen = new Set();
  for (const f of fails) {
    const key = f.kind + f.ref;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ t: `Not passed yet: ${refName(f.kind, f.ref)} (best try ${f.score}/${f.total}). Maybe go through it together?` });
  }
  if (c.week.minutes === 0 && c.last_week.minutes > 0) out.push({ t: "Hasn't opened DeenNest this week." });
  if (c.week.prayers >= 30) out.push({ t: `${c.week.prayers}/35 prayers this week. MashaAllah! Send some praise?`, good: true });
  if (c.streak >= 7) out.push({ t: `🔥 ${c.streak}-day prayer streak.`, good: true });
  return out.slice(0, 6);
}

export default function FamilyReport({ run, busy }) {
  const [data, , error] = useLoad("/api/family/report");
  const [pick, setPick] = useState(0);
  if (!data) return <section className="card"><Loading error={error} /></section>;
  if (!data.children.length) return null;
  const c = data.children[Math.min(pick, data.children.length - 1)];
  const wk = c.week, lw = c.last_week;
  const alerts = alertsFor(c);
  const grid = c.days.slice(-14);
  return (
    <section className="card fr">
      <div className="fr-head">
        <h2 className="sp-h">📊 Parent report</h2>
        <span className="fr-badge">PARENTS ONLY</span>
      </div>
      <p className="small muted">Only you and other parents see this. It comes from what {c.name} does in DeenNest. Their chats and messages are never shown.</p>
      {data.children.length > 1 && (
        <div className="fr-tabs" role="tablist">
          {data.children.map((k, i) => (
            <button key={k.id} type="button" role="tab" aria-selected={k.id === c.id} className={"chip" + (k.id === c.id ? " active" : "")} onClick={() => setPick(i)}>{k.name}</button>
          ))}
        </div>
      )}

      {alerts.length > 0 && <ul className="fr-alerts">{alerts.map((a) => <li key={a.t} className={a.good ? "good" : ""}>{a.good ? "🌟" : "⚠️"} {a.t}</li>)}</ul>}

      <h3 className="sp-h3">This week</h3>
      <div className="fr-kpis">
        <div className="fr-kpi"><b>{wk.prayers}<small className="muted">/35</small></b><span className="small muted">prayers</span><br /><Trend now={wk.prayers} before={lw.prayers} /></div>
        <div className="fr-kpi"><b>{wk.quran}</b><span className="small muted">Quran pages</span><br /><Trend now={wk.quran} before={lw.quran} /></div>
        <div className="fr-kpi"><b>{wk.sunnah}</b><span className="small muted">sunnah ticks</span><br /><Trend now={wk.sunnah} before={lw.sunnah} /></div>
        <div className="fr-kpi"><b>{mins(wk.minutes)}</b><span className="small muted">in the app</span><br /><Trend now={wk.minutes} before={lw.minutes} unit="m" /></div>
        <div className="fr-kpi"><b>🔥 {c.streak}</b><span className="small muted">day streak · best {c.best_streak}</span></div>
        <div className="fr-kpi"><b>{wk.chapters + wk.lessons}</b><span className="small muted">{wk.chapters} story ch. · {wk.lessons} lessons</span></div>
        <div className="fr-kpi"><b>{wk.quizzes}</b><span className="small muted">quiz tries</span></div>
      </div>

      <div className="fr-two">
        <div className="fr-chart">
          <h3>Prayers a day <span className="muted small">last 4 weeks</span></h3>
          <Bars days={c.days} k="prayers" max={5} fmt={(v) => `${v}/5`} />
        </div>
        <div className="fr-chart">
          <h3>Quran pages <span className="muted small">last 4 weeks</span></h3>
          <Bars days={c.days} k="quran" tone="amber" />
        </div>
        <div className="fr-chart">
          <h3>Time in the app <span className="muted small">minutes a day</span></h3>
          <Bars days={c.days} k="minutes" tone="blue" fmt={mins} />
        </div>
        <div className="fr-chart">
          <h3>Each prayer <span className="muted small">last 14 days</span></h3>
          <div className="fr-grid" role="table" aria-label="Prayers ticked in the last 14 days">
            {PRAYERS.map((p) => (
              <div key={p} style={{ display: "contents" }} role="row">
                <span className="lbl" role="rowheader">{p}</span>
                {grid.map((d) => <i key={d.day} className={d.five.includes(p) ? "on" : ""} title={`${p} · ${dayLabel(d.day)}`} role="cell" />)}
              </div>
            ))}
          </div>
          <div className="fr-axis"><span>{dayLabel(grid[0].day)}</span><span>Today</span></div>
        </div>
      </div>

      <div className="fr-two">
        <div>
          <h3 className="sp-h3">Quiz scores <span className="muted small">every try, passed or not</span></h3>
          {!c.attempts.length && !c.class_exams.length && <p className="small muted">No quizzes in the last 4 weeks.</p>}
          <ul className="fr-tries">
            {c.attempts.map((a, i) => (
              <li key={i}>
                <span>{KIND_ICON[a.kind] || "📝"} {refName(a.kind, a.ref)} <span className="muted small">· {dayLabel(a.day)}</span></span>
                <span className={a.passed ? "pass" : "fail"}>{a.score}/{a.total} {a.passed ? "✓" : "✗"}</span>
              </li>
            ))}
            {c.class_exams.map((e, i) => (
              <li key={"c" + i}>
                <span>🧑‍🏫 {e.title} <span className="muted small">· {e.class_name}</span></span>
                <span className="pass">{e.score}/{e.total}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="sp-h3">Learned lately</h3>
          {!c.learned.length && <p className="small muted">Nothing finished in the last 4 weeks yet. Share a story chapter or lesson below.</p>}
          <ul className="fr-tries">
            {c.learned.map((l, i) => (
              <li key={i}><span>{KIND_ICON[l.kind]} {refName(l.kind, l.ref)}</span><span className="muted small">{dayLabel(String(l.at).slice(0, 10))}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <Cheer child={c} run={run} busy={busy} />
      <p className="small muted">A missing tick doesn't always mean a missed prayer: they may have prayed and not ticked. Use this to encourage, not to punish. <Link to="/programs">Guided programs</Link> are a good next step.</p>
    </section>
  );
}

function Cheer({ child, run, busy }) {
  const [text, setText] = useState("");
  // Which button was just sent ("own" = the Send box), shown as "Sent ✓" for a few seconds.
  const [sent, setSent] = useState(null);
  const [failed, setFailed] = useState("");
  const send = async (t, kind = "cheer", key = t) => {
    if (sent) return;
    setFailed("");
    if (await run("/api/family/cheer", { child_id: child.id, text: t, kind }, `Sent to ${child.name} ✓`)) {
      setText(""); setSent(key);
      setTimeout(() => setSent(null), 3500);
    } else setFailed("Couldn't send. Please try again.");
  };
  const chip = (t, kind, label) => {
    const done = sent === t;
    return <button key={t} type="button" className={"chip" + (done ? " chip-sent" : "")} disabled={busy || !!sent} onClick={() => send(t, kind)}>{done ? `✓ Sent to ${child.name}` : label}</button>;
  };
  return (
    <div className="fr-cheer-box">
      <h3 className="sp-h3">💚 Encourage {child.name}</h3>
      <p className="small muted">It arrives in their Inbox.</p>
      <div className="fr-cheer">{PRAISE.map((t) => chip(t, "cheer", t))}</div>
      <div className="fr-cheer">{NUDGE.map((t) => chip(t, "nudge", `🔔 ${t}`))}</div>
      <form className="fr-cheer-row" onSubmit={(e) => { e.preventDefault(); if (text.trim()) send(text.trim(), "cheer", "own"); }}>
        <input value={text} maxLength={200} placeholder="Or write your own…" aria-label={`Message to ${child.name}`} onChange={(e) => setText(e.target.value)} />
        <button className={"btn btn-primary btn-sm" + (sent === "own" ? " chip-sent" : "")} disabled={busy || !!sent || !text.trim()}>{sent === "own" ? "Sent ✓" : busy ? "Sending…" : "Send"}</button>
      </form>
      <p className="small" role="status" aria-live="polite">{sent ? `✓ Sent. ${child.name} will see it in their Inbox.` : failed}</p>
    </div>
  );
}
