import { Link } from "react-router-dom";
import { PILLARS } from "../tabs.js";
import { useUserState } from "../state/userState.jsx";
import { CheckIcon } from "../components/Icons.jsx";
import { useAuth } from "../state/auth.jsx";

const PRAYERS = [
  ["fajr", "Fajr", "الفجر"],
  ["dhuhr", "Dhuhr", "الظهر"],
  ["asr", "Asr", "العصر"],
  ["maghrib", "Maghrib", "المغرب"],
  ["isha", "Isha", "العشاء"],
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function TodayCard() {
  const { state, togglePrayer } = useUserState();
  const prayers = state.progress_tracking.completed_prayers;
  const dc = state.progress_tracking.dhikr_daily_counters;
  const sunnahDone = state.progress_tracking.completed_sunnah_ids.length;
  const done = PRAYERS.filter(([k]) => prayers[k]).length;
  const date = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

  return (
    <section className="card today" aria-labelledby="today-title">
      <div className="today-head">
        <div>
          <h2 id="today-title">Today’s prayers</h2>
          <p className="muted">{date}</p>
        </div>
        <div className="ring" style={{ "--p": done / 5 }} aria-label={`${done} of 5 prayed`}>
          <span>{done}/5</span>
        </div>
      </div>
      <div className="prayers">
        {PRAYERS.map(([key, en, ar]) => (
          <button
            key={key}
            type="button"
            className={"prayer" + (prayers[key] ? " done" : "")}
            aria-pressed={prayers[key]}
            onClick={() => togglePrayer(key)}
          >
            <span className="prayer-check" aria-hidden="true">{prayers[key] && <CheckIcon width={16} height={16} />}</span>
            <span className="prayer-en">{en}</span>
            <span className="prayer-ar arabic" lang="ar">{ar}</span>
          </button>
        ))}
      </div>
      <div className="today-links">
        <Link to="/duas/morning" className={"today-link" + (dc.morning_completed ? " on" : "")}>
          {dc.morning_completed ? "✓" : "🌅"} Morning adhkar
        </Link>
        <Link to="/duas/evening" className={"today-link" + (dc.evening_completed ? " on" : "")}>
          {dc.evening_completed ? "✓" : "🌙"} Evening adhkar
        </Link>
        <Link to="/sunnah" className={"today-link" + (sunnahDone ? " on" : "")}>
          ✨ {sunnahDone} sunnah{sunnahDone === 1 ? "" : "s"} today
        </Link>
      </div>
      <p className="muted small">
        {done === 5 ? "MashaAllah, all five prayed today!" : "Tap a prayer once you’ve prayed it. It resets each new day."}
      </p>
    </section>
  );
}

export default function Home() {
  const { user } = useAuth();
  const first = (user?.name || "").trim().split(/\s+/)[0];
  return (
    <>
      <section className="hero">
        <span className="badge">Assalamu alaikum{first ? `, ${first}` : ""} · {greeting()}</span>
        <h1>
          Everything for your <span className="accent">Deen</span>, in one place
        </h1>
        <p className="lead">
          Read the Quran, learn from authentic Hadith, keep up your daily adhkar and build Sunnah habits. Calm, simple and
          free of ads.
        </p>

        <figure className="verse">
          <div className="arabic verse-ar" lang="ar" dir="rtl">أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ</div>
          <p className="verse-en">“Unquestionably, by the remembrance of Allah hearts are assured.”</p>
          <figcaption className="verse-ref">Surah Ar-Ra‘d 13:28 · Sahih International</figcaption>
        </figure>
      </section>

      <TodayCard />

      <section aria-labelledby="pillars-title">
        <div className="section-head">
          <h2 id="pillars-title">Explore DeenHub</h2>
          <p className="muted">Quran, Hadith, Duas and Sunnah are ready. QuranBuddy is coming, in shaa Allah.</p>
        </div>
        <div className="pillars">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <Link key={p.path} to={p.path} className="card pillar">
                <div className="pillar-top">
                  <span className="pillar-icon"><Icon /></span>
                  {!p.live && <span className="soon">Soon</span>}
                </div>
                <h3>{p.label}</h3>
                <p className="arabic pillar-ar" lang="ar">{p.arabic}</p>
                <p className="muted">{p.blurb}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="foot">
        <span>© 2026 DeenHub</span>
        <span>Made with care for the Ummah</span>
      </footer>
    </>
  );
}
