// /family: parents see their children's prayers, Quran pages, sunnah and
// streak (all from what the children tick in the app), and set their own
// real-life rewards for goals. Server: worker/spaces.js.
import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { PROGRAMS } from "./programs.js";
import { CodeBox, Loading, PrayerWeek, useAction, useLoad } from "./bits.jsx";

const KINDS = { prayers: "prayers", quran: "Quran pages", sunnah: "sunnah ticks" };

export default function Family() {
  const [data, load, error] = useLoad("/api/family");
  const [run, busy, msg] = useAction(load);
  if (!data) return <><Hero /><Loading error={error} /></>;
  if (!data.family) return <><Hero /><NoFamily run={run} busy={busy} msg={msg} /></>;

  const parent = data.family.role === "parent";
  const children = data.members.filter((m) => m.role === "child");
  const me = data.members.find((m) => m.me);
  return (
    <>
      <Hero name={data.family.name} />
      <div className="sp-wrap">
        {parent ? (
          <section className="card sp-codes">
            <h2 className="sp-h">Invite your family</h2>
            <p className="small muted">Each child makes their own DeenNest account, opens <b>Family</b> and types the child code. A second parent uses the parent code.</p>
            <div className="sp-code-row">
              <CodeBox label="Child code" code={data.family.child_code} text="Join our family on DeenNest: open Family and type this code." />
              <CodeBox label="Parent code" code={data.family.parent_code} text="Join our family on DeenNest as a parent: open Family and type this code." />
            </div>
            <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => window.confirm("Make new codes? The old ones will stop working.") && run("/api/family/codes", {})}>Make new codes</button>
          </section>
        ) : (
          <p className="notice small">🏡 You're in <b>{data.family.name}</b>. Your parents can see the prayers and Quran pages you tick in the app, your streak and your goals. Nothing else (no chats, no messages).</p>
        )}

        {parent && !children.length && <p className="card tl-empty">No children yet. Share the child code above: once they join, their week shows up here.</p>}
        {(parent ? children : [me]).map((m) => <Member key={m.id} m={m} />)}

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
    <PageHero kicker="Family" title={name || "Your family"} arabic="الأسرة">
      Parents see their children's prayers, Quran reading and streak, and set goals with their own rewards. Free for every family.
    </PageHero>
  );
}

function NoFamily({ run, busy, msg }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  return (
    <div className="sp-wrap sp-two">
      <form className="card" onSubmit={(e) => { e.preventDefault(); run("/api/family/create", { name }); }}>
        <h2 className="sp-h">👨‍👩‍👧 I'm a parent</h2>
        <p className="small muted">Start your family. You'll get a code for your children to join with.</p>
        <label className="field"><span>Family name</span><input value={name} maxLength={40} placeholder="e.g. The Khan family" onChange={(e) => setName(e.target.value)} /></label>
        <button className="btn btn-primary" disabled={busy}>Start our family</button>
      </form>
      <form className="card" onSubmit={(e) => { e.preventDefault(); run("/api/family/join", { code }); }}>
        <h2 className="sp-h">🔑 I have a code</h2>
        <p className="small muted">Type the code your parent gave you.</p>
        <label className="field"><span>Family code</span><input value={code} maxLength={8} placeholder="ABC123" autoCapitalize="characters" onChange={(e) => setCode(e.target.value.toUpperCase())} /></label>
        <button className="btn btn-primary" disabled={busy || code.length < 6}>Join family</button>
      </form>
      {msg && <p className="small muted" role="status">{msg}</p>}
    </div>
  );
}

function Member({ m }) {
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
        <div><b>{(m.xp || 0).toLocaleString()}</b><span className="muted small">XP in total</span></div>
      </div>
      <PrayerWeek days={m.days} />
      {progs.length > 0 && (
        <p className="small sp-progs">{progs.map((p) => <span key={p.id}>{p.emoji} {p.short}: {m.programs[p.id]}/{p.days.length} days</span>)}</p>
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
