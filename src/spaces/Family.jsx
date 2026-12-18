// /family: parents see their children's prayers, Quran pages, sunnah and
// streak (all from what the children tick in the app), and set their own
// real-life rewards for goals. Server: worker/spaces.js.
import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { PROGRAMS } from "./programs.js";
import { PROPHETS } from "../stories/prophets.js";
import { BirthField, CodeBox, InviteForm, Loading, PendingInvites, PrayerWeek, ResetPassword, useAction, useLoad } from "./bits.jsx";
import { useAuth } from "../state/auth.jsx";
import TaskForm, { KIND_LABEL, autoTicks, due, taskLink } from "./TaskForm.jsx";
import PlanBadge from "../components/PlanBadge.jsx";
import { usePlan } from "../components/PlanGate.jsx";
import { canStart } from "../plans.js";
import FamilyReport from "./FamilyReport.jsx";
import { refreshBell } from "../notify/Bell.jsx";

const KINDS = { prayers: "prayers", quran: "Quran pages", sunnah: "sunnah ticks" };

export default function Family() {
  const [data, load, error] = useLoad("/api/family");
  const [run, busy, msg] = useAction(load);
  if (!data) return <><Hero /><Loading error={error} /></>;
  if (!data.family) return <><Hero /><NoFamily data={data} run={run} busy={busy} msg={msg} /></>;

  const parent = data.family.role === "parent";
  const children = data.members.filter((m) => m.role === "child");
  const me = data.members.find((m) => m.me);
  return (
    <>
      <Hero name={data.family.name} />
      <div className="sp-wrap">
        {parent && <JoinRequests list={data.join_requests} run={run} busy={busy} />}
        {parent && children.length > 0 && <FamilyReport run={run} busy={busy} />}
        {parent ? (
          <section className="card sp-codes">
            <h2 className="sp-h">Add your family <span className="muted small">({data.members.length}/{data.max} people)</span></h2>
            <p className="small muted">Everyone makes their own DeenNest account with their email. Then a child (under 18) opens <b>Family</b> and types the child code, and a second parent (18+) uses the parent code. Or invite them below.</p>
            <div className="sp-code-row">
              <CodeBox label="Child code" code={data.family.child_code} text="Join our family on DeenNest: open Family and type this code." />
              <CodeBox label="Parent code" code={data.family.parent_code} text="Join our family on DeenNest as a parent: open Family and type this code." />
            </div>
            <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Make new codes? The old ones will stop working.") && run("/api/family/codes", {})}>Make new codes</button>
            {data.members.length < data.max && <InviteForm who="family member" path="/api/family/invite" run={run} busy={busy} roles={[["child", "Child (under 18)"], ["parent", "Parent (18+)"]]} />}
            <PendingInvites list={data.invites} run={run} busy={busy} />
          </section>
        ) : (
          <p className="notice small">🏡 You're in <b>{data.family.name}</b>. Your parents can see the prayers and Quran pages you tick, your streak, goals, and your quiz scores. Never your chats or messages.</p>
        )}

        {parent && !children.length && <p className="card tl-empty">No children yet. Share the child code above: once they join, their week shows up here.</p>}
        {!parent && <Member m={me} parent={false} run={run} busy={busy} />}
        {parent && children.filter((m) => m.username).map((m) => (
          <p key={m.id} className="small sp-login card">🔑 {m.name}'s login: <b>{m.username}</b> <ResetPassword run={run} busy={busy} path="/api/family/child-password" userId={m.id} /></p>
        ))}

        <Shared data={data} parent={parent} kids={children} run={run} busy={busy} />

        <Goals data={data} parent={parent} kids={children} run={run} busy={busy} />

        <section className="card">
          <h2 className="sp-h">Everyone in the family</h2>
          <ul className="sp-people">
            {data.members.map((m) => (
              <li key={m.id}>
                <span><b>{m.name}</b> <span className="muted small">{m.role === "parent" ? "Parent" : "Child"} · {m.deen_id}{m.me ? " · you" : ""}</span></span>
                {parent && !m.me && <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm(`Remove ${m.name} from the family?`) && run("/api/family/remove", { user_id: m.id })}>Remove</button>}
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Leave this family?") && run("/api/family/leave", {})}>Leave family</button>
        </section>
        {msg && <p className="small muted" role="status">{msg}</p>}
      </div>
    </>
  );
}

function Hero({ name }) {
  return (
    <PageHero kicker={<>Family dashboard <PlanBadge plan="family" /></>} title={name || "Your family"} arabic="الأسرة">
      Parents see their children's prayers, Quran, stories and streak, share material with them, and set goals with their own rewards.
    </PageHero>
  );
}

function NoFamily({ data, run, busy, msg }) {
  const { user, refresh } = useAuth();
  const [name, setName] = useState("");
  const plan = usePlan();
  const [code, setCode] = useState("");
  const [birth, setBirth] = useState("");
  const needBirth = !user?.birth_date;
  const go = async (path, b) => { if (await run(path, { ...b, birth_date: birth }) && needBirth) refresh?.(); };
  const waiting = data?.my_request;
  if (waiting) {
    return (
      <div className="sp-wrap">
        <section className="card">
          <h2 className="sp-h">⏳ Waiting for a parent</h2>
          <p>You asked to join <b>{waiting.name}</b> as a {waiting.role}. A parent in that family must accept. You'll get a 🔔 notification when they do.</p>
          <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/family/request/cancel", {})}>Cancel my request</button>
        </section>
        {msg && <p className="small muted" role="status">{msg}</p>}
      </div>
    );
  }
  return (
    <div className="sp-wrap">
      {needBirth && <section className="card"><BirthField value={birth} onChange={setBirth} /></section>}
    <div className="sp-two">
      <form className="card" onSubmit={(e) => { e.preventDefault(); go("/api/family/create", { name }); }}>
        <h2 className="sp-h">👨‍👩‍👧 I'm a parent</h2>
        <p className="small muted">Start your family. You'll get a code for your children to join with.</p>
        <label className="field"><span>Family name</span><input value={name} maxLength={40} placeholder="e.g. The Khan family" onChange={(e) => setName(e.target.value)} /></label>
        <p className="small muted">For parents (18 or older).</p>
        {!canStart("family", plan) && <p className="small notice">🔒 Starting a family needs the <Link to="/plan">Family plan</Link>. Joining a family with a code is free.</p>}
        <button className="btn btn-primary" disabled={busy || (needBirth && !birth) || !canStart("family", plan)}>Start our family</button>
      </form>
      <form className="card" onSubmit={(e) => { e.preventDefault(); go("/api/family/join", { code }); }}>
        <h2 className="sp-h">🔑 I have a code</h2>
        <p className="small muted">Type the code your parent gave you. They'll get a request to accept.</p>
        <label className="field"><span>Family code</span><input value={code} maxLength={8} placeholder="ABC123" autoCapitalize="characters" onChange={(e) => setCode(e.target.value.toUpperCase())} /></label>
        <button className="btn btn-primary" disabled={busy || code.length < 6 || (needBirth && !birth)}>Ask to join</button>
      </form>
    </div>
      <p className="small muted">Got an invite from your parent? Open the 🔔 bell at the top to accept it.</p>
      {msg && <p className="small muted" role="status">{msg}</p>}
    </div>
  );
}

function Member({ m, parent, run, busy }) {
  const prayers = m.days.reduce((n, d) => n + d.prayers.length, 0);
  const quran = m.days.reduce((n, d) => n + d.quran, 0);
  const sunnah = m.days.reduce((n, d) => n + d.sunnah, 0);
  const progs = PROGRAMS.filter((p) => m.programs?.[p.id]);
  return (
    <section className="card sp-member">
      <header className="sp-member-head">
        <h2 className="sp-h">{m.name}{m.me ? " (you)" : ""}</h2>
        <span className="sp-streak" title="Days in a row with at least one prayer ticked">🔥 {m.streak} day{m.streak === 1 ? "" : "s"}</span>
      </header>
      <div className="sp-stats">
        <div><b>{prayers}</b><span className="muted small">/35 prayers this week</span></div>
        <div><b>{quran}</b><span className="muted small">Quran pages</span></div>
        <div><b>{sunnah}</b><span className="muted small">sunnah ticks</span></div>
        <div><b>{m.learning?.chapters || 0}</b><span className="muted small">story chapters</span></div>
        <div><b>{m.learning?.lessons || 0}</b><span className="muted small">Academy lessons</span></div>
        <div><b>{(m.xp || 0).toLocaleString()}</b><span className="muted small">XP in total</span></div>
      </div>
      <PrayerWeek days={m.days} />
      {progs.length > 0 && (
        <p className="small sp-progs">{progs.map((p) => <span key={p.id}>{p.emoji} {p.short}: {m.programs[p.id]}/{p.days.length} days</span>)}</p>
      )}
      {m.learning?.stories?.length > 0 && (
        <p className="small sp-progs">{m.learning.stories.map((st) => <span key={st.id}>📜 {PROPHETS.find((p) => p.id === st.id)?.name || st.id}: {st.n} ch.</span>)}</p>
      )}
      <p className="muted small">Only what's ticked in DeenNest shows here. A missing tick doesn't always mean a missed prayer.</p>
    </section>
  );
}

function Goals({ data, parent, kids, run, busy }) {
  const [f, setF] = useState({ child_id: "", kind: "prayers", target: 35, days: 7, reward: "" });
  const goals = data.goals;
  const name = (id) => data.members.find((m) => m.id === id)?.name || "";
  return (
    <section className="card">
      <h2 className="sp-h">🎯 Goals and rewards</h2>
      {!goals.length && <p className="small muted">{parent ? "Set a goal for a child, and the reward you'll give them yourself (a trip, a treat, a book)." : "No goals yet. Ask your parent to set one!"}</p>}
      <ul className="sp-goals">
        {goals.map((g) => (
          <li key={g.id} className={g.given_at ? "given" : g.reached ? "reached" : ""}>
            <div className="sp-goal-top">
              <b>{parent ? `${name(g.child_id)}: ` : ""}{g.target} {KINDS[g.kind]}</b>
              <span className="muted small">{g.start_day} → {g.end_day}</span>
            </div>
            <div className="sp-bar"><span style={{ width: `${Math.min(100, (g.progress / g.target) * 100)}%` }} /></div>
            <p className="small">{g.progress}/{g.target} · Reward: <b>{g.reward}</b>
              {g.given_at ? " · 🎁 given" : g.reached ? (parent ? " · ✅ reached!" : " · ✅ You did it! Tell your parent.") : g.ended ? " · time's up" : ""}
            </p>
            {parent && (
              <div className="sp-goal-btns">
                {g.reached && !g.given_at && <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={() => run("/api/family/goal/update", { id: g.id, action: "given" })}>I gave the reward</button>}
                {!g.reached && !g.ended && <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/family/goal/update", { id: g.id, action: "remind" }, `Reminder sent to ${name(g.child_id)} ✓`)}>🔔 Remind</button>}
                <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/family/goal/update", { id: g.id, action: "delete" })}>Remove</button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {parent && kids.length > 0 && (
        <form className="sp-form" onSubmit={async (e) => { e.preventDefault(); if (await run("/api/family/goal", { ...f, child_id: f.child_id || kids[0].id }, "Goal set ✓")) setF({ ...f, reward: "" }); }}>
          <h3 className="sp-h3">New goal</h3>
          <div className="sp-form-row">
            <label>Child<select value={f.child_id || kids[0].id} onChange={(e) => setF({ ...f, child_id: +e.target.value })}>{kids.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}</select></label>
            <label>Goal<select value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}>{Object.entries(KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
            <label>How many<input type="number" min="1" max="1000" value={f.target} onChange={(e) => setF({ ...f, target: e.target.value })} /></label>
            <label>In days<input type="number" min="1" max="60" value={f.days} onChange={(e) => setF({ ...f, days: e.target.value })} /></label>
          </div>
          <label className="field"><span>Reward you'll give</span><input value={f.reward} maxLength={80} placeholder="e.g. Ice cream on Friday" onChange={(e) => setF({ ...f, reward: e.target.value })} /></label>
          <p className="small muted">Tip: 35 prayers in 7 days = all five every day. Small rewards keep it about Allah, not the prize.</p>
          <button className="btn btn-primary btn-sm" disabled={busy || !f.reward.trim()}>Set goal</button>
        </form>
      )}
      {!parent && <p className="small muted">Want to do more? Try a <Link to="/programs">guided program</Link>.</p>}
    </section>
  );
}

// Material a parent shares: stories, lessons, surahs, notes and links.
function Shared({ data, parent, kids, run, busy }) {
  const [child, setChild] = useState(0);
  const name = (id) => data.members.find((m) => m.id === id)?.name || "";
  const tasks = data.tasks || [];
  if (!parent && !tasks.length) return null;
  return (
    <section className="card">
      <h2 className="sp-h">📚 {parent ? "Shared with your children" : "From your parents"}</h2>
      {!tasks.length && <p className="small muted">Share a story chapter, an Academy lesson, a surah, or your own note or link. It shows up on their Family page.</p>}
      <ul className="sp-tasks">
        {tasks.map((t) => {
          const link = taskLink(t);
          const forIds = t.child_id ? [t.child_id] : kids.map((k) => k.id);
          return (
            <li key={t.id} className={!parent && t.done ? "done" : ""}>
              <span className="sp-task-tick" aria-hidden="true">{parent ? t.done_by.length : t.done ? "✓" : ""}</span>
              <div className="sp-task-main">
                <b>{t.title}</b>
                <span className="muted small">{KIND_LABEL[t.kind]}{parent ? ` · for ${t.child_id ? name(t.child_id) : "everyone"}` : ""} {due(t) && `· ${due(t)}`}
                  {t.due_day && t.due_day < data.day && (parent ? forIds.length > t.done_by.length : !t.done) && <b className="sp-late"> · overdue</b>}</span>
                {t.note && <p className="small sp-note">{t.note}</p>}
                {parent && <p className="small muted">Done: {t.done_by.map(name).join(", ") || "not yet"}{forIds.length > t.done_by.length ? ` · Not yet: ${forIds.filter((i) => !t.done_by.includes(i)).map(name).join(", ")}` : ""}</p>}
                <div className="sp-goal-btns">
                  {link && <Link className="btn btn-primary btn-sm" to={link}>Open</Link>}
                  {t.link && <a className="btn btn-ghost btn-sm" href={t.link} target="_blank" rel="noreferrer">Open link ↗</a>}
                  {parent
                    ? <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Remove this?") && run("/api/family/task", { delete: t.id })}>Remove</button>
                    : autoTicks(t) ? <span className="muted small">{t.done ? "Done ✓" : "Ticks itself when you finish it"}</span>
                      : <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => run("/api/family/tick", { task_id: t.id, done: !t.done })}>{t.done ? "Undo" : "Mark as done"}</button>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {parent && kids.length > 0 && (
        <TaskForm heading="Share something" button="Share" busy={busy} onSubmit={(b) => run("/api/family/task", { ...b, child_id: child }, "Shared ✓")}>
          <label>With<select value={child} onChange={(e) => setChild(+e.target.value)}><option value={0}>All children</option>{kids.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}</select></label>
        </TaskForm>
      )}
    </section>
  );
}

// People who typed the family code and are waiting for a parent to say yes.
function JoinRequests({ list, run, busy }) {
  if (!list?.length) return null;
  const answer = async (id, accept) => { await run("/api/family/request/answer", { id, accept }, accept ? "Added to the family ✓" : "Declined"); refreshBell(); };
  return (
    <section className="card sp-pending">
      <h2 className="sp-h">🏡 Asking to join</h2>
      <p className="small muted">They typed your family code. Only accept people you know.</p>
      <ul className="sp-people">
        {list.map((r) => (
          <li key={r.id}>
            <span><b>{r.name}</b> <span className="muted small">as a {r.role} · {r.deen_id}</span></span>
            <span className="sp-goal-btns">
              <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={() => answer(r.id, true)}>Accept</button>
              <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => answer(r.id, false)}>Decline</button>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
