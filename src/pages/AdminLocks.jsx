// Admin dashboard: everything that is locked, and what opens it.
// Pages come from the menus (src/tabs.js) and their plan from src/plans.js,
// so this list stays right when a page or a plan changes.
import { SECTIONS, TOOLS } from "../tabs.js";
import { PLAN_LABEL, planFor } from "../plans.js";
import { GIFTS } from "../gifts/gifts.js";
import { VIDEOS } from "../surprise/videos.js";
import { SIN_GIFT_COUNT } from "../sins/lessons.js";

const PAGES = (() => {
  const seen = new Set();
  const out = [];
  for (const s of SECTIONS) for (const g of s.groups) for (const it of g.items) {
    if (!it || seen.has(it.path)) continue;
    seen.add(it.path);
    out.push({ name: it.label, where: `${s.label} tab`, path: it.path });
  }
  for (const t of TOOLS) if (!seen.has(t.path)) { seen.add(t.path); out.push({ name: t.label, where: "Tools", path: t.path }); }
  for (const [path, name, where] of [["/certificates", "Certificates", "Profile menu"], ["/gifts", `All ${GIFTS.length} Gift videos`, "Admin dashboard"], ["/surprise", `All ${VIDEOS.length} Surprise videos`, "Admin dashboard"]]) out.push({ name, where, path });
  return out;
})();

const OPENS = {
  free: "Everyone (Free forever)",
  plus: "Plus, Family, Teacher, free week",
  admin: "Admins only",
};

// Locks inside pages, not tied to a plan.
const RULES = [
  ["Start a family", "Family plan (or the free week). Joining a family with a code is free."],
  ["Start a class, run a live quiz", "Teacher plan (or the free week). Joining a class with a code is free."],
  ["Stories of the Prophets", "Each prophet opens after the one before, each chapter after the one before. Stories picked for a running competition are open to all."],
  ["Academy units", "Unit 2 opens after the unit 1 exam (75%), and so on. The final exam needs every unit."],
  ["Gift videos", `Can't be browsed. Earned: one per Academy unit exam, one per whole course, and ${SIN_GIFT_COUNT} hidden in random Sins videos (different for each account). An earned gift can be watched again where it was earned.`],
  ["Daily Surprise video", `Home shows today's video to Plus accounts only. Video N plays on day N of the month (Makkah date). Pioneer level (5,000 XP) sees tomorrow's a day early.`],
  ["Programs (Ramadan, Hajj, New Muslim)", "One day opens each day after starting."],
  ["Arena competitions", "One try per competition."],
  ["Academy final exam", "One try; a retake needs your approval (Exam retakes)."],
  ["Level rewards", "Frames, titles, emojis and prizes open at their XP level."],
];

export default function AdminLocks() {
  return (
    <section className="card">
      <h2 style={{ marginTop: 0 }}>🔒 Locked features</h2>
      <p className="muted small">What each plan opens. You (admin) always have everything. Change someone's plan in the Accounts table.</p>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Feature</th><th>Where</th><th>Who can open it</th></tr></thead>
          <tbody>
            {PAGES.map((p) => {
              const need = planFor(p.path);
              const label = p.path === "/family" || p.path === "/classes" ? "Everyone can join; starting one needs " + (p.path === "/family" ? "Family" : "Teacher") : OPENS[need] || PLAN_LABEL[need];
              return <tr key={p.path}><td>{p.name}</td><td className="small muted">{p.where} · {p.path}</td><td><span className={`plan-badge plan-${need}`}>{PLAN_LABEL[need] || need}</span> <span className="small">{label}</span></td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <h3>Other locks</h3>
      <div className="table-wrap">
        <table className="table">
          <tbody>{RULES.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td className="small">{b}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
