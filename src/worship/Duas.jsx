import { useState } from "react";
import { Link, Navigate, NavLink, Route, Routes, useParams } from "react-router-dom";
import { SETS, TASBIH } from "./adhkar.js";
import { useUserState } from "../state/userState.jsx";
import { CheckIcon } from "../components/Icons.jsx";
import { useXp } from "../state/xp.jsx";
import { PRAYERS, currentPrayer, useClock, usePrayerTimes } from "../state/prayer.jsx";
import "./worship.css";
import PageHero from "../components/PageHero.jsx";

const buzz = (ms = 12) => {
  try { navigator.vibrate?.(ms); } catch { /* not supported */ }
};

// Duas tab: morning, evening, after-salah and sleep adhkar with tap counters,
// plus a free tasbih counter. Today's counts reset each new day.
export default function Duas() {
  return (
    <section className="ws">
      <PageHero kicker="Duas" title="Duas & Adhkar" arabic="الأذكار والأدعية">
        From Hisn al-Muslim, each with its source. Tap the counter for each one; counts save automatically and reset each new day.
      </PageHero>
      <nav className="ws-tabs anim-up" style={{ "--d": "60ms" }} aria-label="Adhkar sets">
        {SETS.map((s) => (
          <NavLink key={s.id} to={`/duas/${s.id}`} className="ws-tab">{s.label}</NavLink>
        ))}
        <NavLink to="/duas/tasbih" className="ws-tab">Tasbih</NavLink>
      </nav>
      <Routes>
        <Route index element={<Navigate to={new Date().getHours() < 14 ? "morning" : "evening"} replace />} />
        <Route path="tasbih" element={<Tasbih />} />
        <Route path=":setId" element={<SetView />} />
      </Routes>
    </section>
  );
}

function useCounts() {
  const { state, updateProgress } = useUserState();
  const counts = state.progress_tracking.dhikr_counts || {};
  const setCount = (id, n) =>
    updateProgress((p) => ({ ...p, dhikr_counts: { ...(p.dhikr_counts || {}), [id]: n } }));
  return { counts, setCount, updateProgress };
}

function SetView() {
  const { setId } = useParams();
  const set = SETS.find((s) => s.id === setId);
  const { counts: allCounts, setCount: setRaw, updateProgress } = useCounts();
  const xp = useXp();
  const now = useClock(5000);
  const { windows, location } = usePrayerTimes();
  // After-salah adhkar belong to the current prayer: they start fresh at every adhan.
  const salah = set?.id === "salah";
  const prayer = salah ? currentPrayer(windows, now) : null;
  const suffix = salah ? `@${prayer || "none"}` : "";
  const counts = Object.fromEntries(set ? set.items.map((it) => [it.id, allCounts[it.id + suffix] || 0]) : []);
  const setCount = (id, n) => setRaw(id + suffix, n);
  if (!set) return <p className="muted">That set doesn't exist. <Link to="/duas" className="accent">Back to Duas</Link></p>;

  const done = set.items.filter((it) => (counts[it.id] || 0) >= it.count).length;
  const all = done === set.items.length;

  const tap = (it) => {
    const n = Math.min((counts[it.id] || 0) + 1, it.count);
    buzz(n === it.count ? [20, 40, 20] : 12);
    setCount(it.id, n);
    const finished = set.items.every((x) => (x.id === it.id ? n : counts[x.id] || 0) >= x.count);
    // XP: after-salah adhkar pay 5 once per prayer (when the whole set is done);
    // each morning, evening or sleep dua pays 1 XP once a day.
    if (salah && prayer && finished) xp.claim(`salah:${prayer}`);
    if (!salah && n === it.count && ["morning", "evening", "sleep"].includes(set.id)) xp.claim(`dua:${set.id}:${it.id}`);
    if (finished && (set.id === "morning" || set.id === "evening")) {
      updateProgress((p) => ({
        ...p,
        dhikr_daily_counters: { ...p.dhikr_daily_counters, [`${set.id}_completed`]: true },
      }));
    }
  };
  const resetSet = () => set.items.forEach((it) => setCount(it.id, 0));

  return (
    <div key={set.id} className="ws-set">
      <div className="card ws-summary anim-up">
        <div>
          <h2>{set.label} adhkar</h2>
          <p className="arabic ws-ar" lang="ar">{set.arabic}</p>
          <p className="muted small">{set.when}</p>
          {["morning", "evening", "sleep"].includes(set.id) && <p className="muted small">+1 XP for each dua you finish today.</p>}
        </div>
        <div className="ring" style={{ "--p": done / set.items.length }} aria-label={`${done} of ${set.items.length} done`}>
          <span>{done}/{set.items.length}</span>
        </div>
      </div>
      {salah && (
        <p className="ws-note">
          {prayer
            ? <>Now: after <strong>{PRAYERS.find(([k]) => k === prayer)[1]}</strong>. Finish the whole list for +5 XP (once per prayer). It starts fresh at the next adhan.</>
            : location ? "No prayer time is active right now. You can still read and count, but points start again at the next adhan." : <>Set your city on the <Link to="/home" className="accent">Home</Link> page to earn +5 XP after each prayer.</>}
        </p>
      )}
      {all && <p className="ws-done pop">MashaAllah, you've completed the {set.label.toLowerCase()} adhkar today! 🌟</p>}

      {set.items.map((it, i) => (
        <DhikrCard key={it.id} item={it} n={counts[it.id] || 0} onTap={() => tap(it)} onReset={() => setCount(it.id, 0)} delay={i} />
      ))}
      <button type="button" className="btn btn-ghost" onClick={resetSet}>Reset this set</button>
      <p className="muted small ws-credit">Selected from Hisn al-Muslim (Fortress of the Muslim). Sources are given on each card.</p>
    </div>
  );
}

function DhikrCard({ item, n, onTap, onReset, delay }) {
  const complete = n >= item.count;
  return (
    <article className={"card dhikr anim-up" + (complete ? " complete" : "")} style={{ "--d": `${80 + delay * 50}ms` }}>
      {item.title && <h3 className="dhikr-title">{item.title}</h3>}
      {item.arabic && <p className="arabic dhikr-ar" lang="ar" dir="rtl">{item.arabic}</p>}
      {item.translit && <p className="dhikr-tr">{item.translit}</p>}
      <p className="dhikr-en">{item.meaning}</p>
      {item.quran && (
        <Link to={item.quran.to} className="btn btn-ghost dhikr-quran">Open {item.quran.label} in the Quran tab →</Link>
      )}
      {item.virtue && <p className="dhikr-virtue"><strong>Virtue:</strong> {item.virtue}</p>}
      <div className="dhikr-foot">
        <span className="muted small">{item.source}</span>
        <div className="dhikr-actions">
          {n > 0 && <button type="button" className="link-btn small" onClick={onReset}>Reset</button>}
          <button
            type="button"
            className={"counter" + (complete ? " full" : "")}
            onClick={complete ? undefined : onTap}
            aria-label={complete ? "Completed" : `Count, ${n} of ${item.count}`}
            style={{ "--p": n / item.count }}
          >
            {complete ? <CheckIcon width={22} height={22} /> : <span key={n} className="tick">{n}<small>/{item.count}</small></span>}
          </button>
        </div>
      </div>
    </article>
  );
}

function Tasbih() {
  const { state, updateProgress } = useUserState();
  const { counts, setCount } = useCounts();
  const [pick, setPick] = useState(TASBIH[0].id);
  const [target, setTarget] = useState(33);
  const dhikr = TASBIH.find((t) => t.id === pick);
  const key = "tasbih-" + pick;
  const n = counts[key] || 0;
  const total = state.progress_tracking.dhikr_daily_counters.custom_tasbih_history_total || 0;

  const tap = () => {
    const next = n + 1;
    buzz(target && next % target === 0 ? [30, 50, 30] : 10);
    setCount(key, next);
    updateProgress((p) => ({
      ...p,
      dhikr_daily_counters: {
        ...p.dhikr_daily_counters,
        custom_tasbih_history_total: (p.dhikr_daily_counters.custom_tasbih_history_total || 0) + 1,
      },
    }));
  };

  return (
    <div className="ws-set">
      <div className="chips anim-up">
        {TASBIH.map((t) => (
          <button key={t.id} type="button" className={"chip" + (t.id === pick ? " on" : "")} onClick={() => setPick(t.id)}>
            {t.translit}
          </button>
        ))}
      </div>
      <div className="card tasbih anim-up" style={{ "--d": "60ms" }}>
        <p className="arabic tasbih-ar" lang="ar">{dhikr.arabic}</p>
        <button
          type="button"
          className="tasbih-btn"
          onClick={tap}
          style={{ "--p": target ? (n % target) / target : 0 }}
          aria-label={`Tap to count ${dhikr.translit}. Count ${n}`}
        >
          <span key={n} className="tick big">{n}</span>
          <small>{target ? `round ${Math.floor(n / target) + 1} · ${n % target}/${target}` : "tap to count"}</small>
        </button>
        <div className="tasbih-row">
          <label className="small">
            Target{" "}
            <select value={target} onChange={(e) => setTarget(Number(e.target.value))}>
              <option value={33}>33</option>
              <option value={99}>99</option>
              <option value={100}>100</option>
              <option value={0}>No target</option>
            </select>
          </label>
          <button type="button" className="link-btn small" onClick={() => setCount(key, 0)}>Reset</button>
        </div>
        <p className="muted small">All-time tasbih count: {total.toLocaleString("en")}</p>
      </div>
    </div>
  );
}
