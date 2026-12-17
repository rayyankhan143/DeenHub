// First-run welcome: 3 short screens (what DeenNest is, your goals, your
// location). Shown once to new accounts; finishing or skipping saves
// { done: true } to the account (tracker "intro", see worker/trackers.js), so
// it never comes back on any device. "Intro" in the profile menu replays it.
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";
import { useUserState } from "../state/userState.jsx";
import { useSyncedTracker } from "../state/synced.js";
import { LocationSetup } from "../pages/TodayWidgets.jsx";
import { BRAND } from "../brand.js";
import "./welcome.css";

// Accounts made before the welcome existed don't get it pushed on them.
const SINCE = "2026-12-10";
const OPEN_EVENT = "deenhub:intro";
export const openIntro = () => window.dispatchEvent(new Event(OPEN_EVENT));

const WHAT = [
  ["📖", "Quran & Hadith", "All 114 surahs with recitation, and the six hadith books with gradings."],
  ["🤲", "Daily worship", "Prayer times, duas and adhkar with counters, Sunnah checklist."],
  ["🏮", "Stories & Academy", "Animated Stories of the Prophets, Tajweed, Fiqh and Seerah courses."],
  ["🤝", "Together", "Friends, groups and competitions, with points for good habits."],
];

export const GOALS = [
  { id: "pray", emoji: "🕌", label: "Pray on time", to: "/home" },
  { id: "quran", emoji: "📖", label: "Read the Quran daily", to: "/quran" },
  { id: "dhikr", emoji: "📿", label: "Morning & evening adhkar", to: "/duas" },
  { id: "learn", emoji: "🎓", label: "Learn the basics of my Deen", to: "/academy" },
  { id: "stories", emoji: "🏮", label: "Stories of the Prophets", to: "/stories" },
  { id: "hadith", emoji: "📜", label: "Study authentic hadith", to: "/hadith" },
  { id: "family", emoji: "👨‍👩‍👧", label: "Teach my children", to: "/stories/family" },
  { id: "hifz", emoji: "🧠", label: "Memorise Juz 'Amma", to: "/academy" },
];

const DEFAULTS = { done: false, goals: [] };

export default function Welcome() {
  const { user } = useAuth();
  const { state } = useUserState();
  const navigate = useNavigate();
  const [intro, setIntro, sync] = useSyncedTracker("intro", "deenhub_intro", DEFAULTS, (d) => !!d.done);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [goals, setGoals] = useState([]);

  // Open by itself once we know (from the account) that it hasn't been seen.
  const isNew = String(user?.created_at || "") >= SINCE;
  useEffect(() => {
    if (sync === "saved" && !intro.done && isNew) setOpen(true);
  }, [sync, intro.done, isNew]);

  // Replay from the profile menu.
  useEffect(() => {
    const show = () => { setStep(0); setGoals(intro.goals || []); setOpen(true); };
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, [intro.goals]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  if (!open) return null;

  const finish = (to) => {
    setIntro({ done: true, goals, at: new Date().toISOString().slice(0, 10) });
    setOpen(false);
    if (to) navigate(to);
  };
  const toggle = (id) => setGoals((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]));
  const picked = GOALS.filter((g) => goals.includes(g.id));
  const loc = state.settings.prayer_location;
  const first = (user?.name || "").trim().split(/\s+/)[0];

  return (
    <div className="wl" role="dialog" aria-modal="true" aria-labelledby="wl-title">
      <div className="wl-sky" aria-hidden="true"><span className="wl-stars" /><span className="wl-glow" /></div>
      <div className="wl-card" key={step}>
        <div className="wl-top">
          <div className="wl-dots" aria-label={`Step ${step + 1} of 3`}>
            {[0, 1, 2].map((i) => <span key={i} className={i === step ? "on" : i < step ? "past" : ""} />)}
          </div>
          <button type="button" className="wl-skip" onClick={() => finish()}>Skip</button>
        </div>

        {step === 0 && (
          <>
            <p className="arabic wl-ar" lang="ar">السَّلَامُ عَلَيْكُمْ</p>
            <h2 id="wl-title">Welcome{first ? `, ${first}` : ""}</h2>
            <p className="wl-lead">{BRAND} is one calm place for your Deen: read, worship, learn and grow a little every day. Here's what's inside.</p>
            <ul className="wl-what">
              {WHAT.map(([e, h, t], i) => (
                <li key={h} style={{ "--d": `${120 + i * 90}ms` }}>
                  <span className="wl-emoji" aria-hidden="true">{e}</span>
                  <div><b>{h}</b><small>{t}</small></div>
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn-gold btn-block wl-next" onClick={() => setStep(1)}>Let's begin <span aria-hidden="true">→</span></button>
          </>
        )}

        {step === 1 && (
          <>
            <h2 id="wl-title">What would you like to grow in?</h2>
            <p className="wl-lead">Pick as many as you like. We'll point you to the right place to start.</p>
            <div className="wl-goals">
              {GOALS.map((g, i) => {
                const on = goals.includes(g.id);
                return (
                  <button key={g.id} type="button" aria-pressed={on} className={"wl-goal" + (on ? " on" : "")} style={{ "--d": `${i * 50}ms` }} onClick={() => toggle(g.id)}>
                    <span aria-hidden="true">{g.emoji}</span>{g.label}
                    {on && <span className="wl-tick" aria-hidden="true">✓</span>}
                  </button>
                );
              })}
            </div>
            <div className="wl-row">
              <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>Back</button>
              <button type="button" className="btn btn-gold wl-grow" onClick={() => setStep(2)}>
                {goals.length ? "Next" : "Skip this"} <span aria-hidden="true">→</span>
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 id="wl-title">Where do you pray?</h2>
            <p className="wl-lead">Your city gives you exact prayer times, the Qibla, mosques near you and Ramadan times. You can change it any time in Settings.</p>
            {loc
              ? <p className="wl-loc">📍 <b>{loc.label || loc.city}</b> <span className="muted small">saved</span></p>
              : null}
            <div className="wl-locbox"><LocationSetup compact /></div>
            {picked.length > 0 && (
              <div className="wl-start">
                <p className="small muted">Start with one of your goals:</p>
                <div className="wl-chips">
                  {picked.map((g) => (
                    <button key={g.id} type="button" className="wl-chip" onClick={() => finish(g.to)}>
                      <span aria-hidden="true">{g.emoji}</span>{g.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="wl-row">
              <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
              <button type="button" className="btn btn-gold wl-grow" onClick={() => finish("/home")}>
                {loc ? "Go to my Home" : "Skip for now"} <span aria-hidden="true">→</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
