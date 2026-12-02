import { Link } from "react-router-dom";
import { PILLARS } from "../tabs.js";
import { useUserState } from "../state/userState.jsx";
import { FastingReminder, JumuahCard, PrayerCard } from "./TodayWidgets.jsx";
import { useAuth } from "../state/auth.jsx";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function TodayLinks() {
  const { state } = useUserState();
  const dc = state.progress_tracking.dhikr_daily_counters;
  const sunnahDone = state.progress_tracking.completed_sunnah_ids.length;
  return (
    <div className="today-links">
      <Link to="/duas/morning" className={"today-link" + (dc.morning_completed ? " on" : "")}>{dc.morning_completed ? "✓" : "🌅"} Morning adhkar</Link>
      <Link to="/duas/evening" className={"today-link" + (dc.evening_completed ? " on" : "")}>{dc.evening_completed ? "✓" : "🌙"} Evening adhkar</Link>
      <Link to="/duas/salah" className="today-link">🤲 After-salah adhkar</Link>
      <Link to="/sunnah" className={"today-link" + (sunnahDone ? " on" : "")}>✨ {sunnahDone} sunnah{sunnahDone === 1 ? "" : "s"} today</Link>
      <Link to="/academy" className="today-link">🎓 Academy</Link>
      <Link to="/arena" className="today-link">🏆 Arena</Link>
    </div>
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

      <FastingReminder />
      <PrayerCard />
      <TodayLinks />
      <JumuahCard />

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
