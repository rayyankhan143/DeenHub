import { Suspense, lazy, useEffect, useState } from "react";
import { Link } from "react-router-dom";

// The story card and the daily video are big; Home shows first, they arrive right after.
const ContinueStoryLazy = lazy(() => import("../stories/Stories.jsx").then((m) => ({ default: m.ContinueStory })));
const SurpriseCardLazy = lazy(() => import("../surprise/Surprise.jsx").then((m) => ({ default: m.SurpriseCard })));
// The story card needs all the stories (about 200 KB), so it waits until the
// phone is idle and Home's own content has loaded.
function ContinueStory() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(go, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(go, 1200);
    return () => clearTimeout(t);
  }, []);
  return ready ? <Suspense fallback={null}><ContinueStoryLazy /></Suspense> : null;
}
const SurpriseCard = () => <Suspense fallback={<div className="sv-card-wait" aria-hidden="true" />}><SurpriseCardLazy /></Suspense>;
import DailyCards from "../daily/DailyCards.jsx";
import { ShareAppButton } from "../install/Install.jsx";
import { ramadanInfo } from "../tools/hijri.js";
import { useUserState } from "../state/userState.jsx";
import { FastingReminder, JumuahCard, PrayerCard } from "./TodayWidgets.jsx";
import { useAuth } from "../state/auth.jsx";
import { PRAYERS, currentPrayer, fmtTime, statusOf, useClock, usePrayerTimes } from "../state/prayer.jsx";
import { levelOf } from "../state/levels.js";
import { ALL_SUNNAH_IDS } from "../worship/sunnah.js";
import { BRAND, BRAND_YEAR } from "../brand.js";
import { CountUp, Ring as MoRing, spotlight } from "../components/Motion.jsx";
import { CrescentIcon, DuasIcon, MoonIcon, PeopleIcon, QuranIcon, SunIcon, SunnahIcon } from "../components/Icons.jsx";
import "./home.css";

function greeting(h) {
  if (h < 5) return "Peaceful night";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function hijri(now) {
  try {
    return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(now);
  } catch {
    return "";
  }
}

function until(ms) {
  const m = Math.max(0, Math.round(ms / 60000));
  const h = Math.floor(m / 60);
  return h ? `${h}h ${m % 60}m` : `${m}m`;
}

// What's happening with prayer right now, in one line.
function prayerLine(windows, now) {
  if (!windows) return null;
  const cur = currentPrayer(windows, now);
  if (cur) {
    const [, label] = PRAYERS.find(([k]) => k === cur);
    return { title: `${label} time`, sub: `Ends in ${until(windows[cur].end - now)}`, key: cur };
  }
  const next = PRAYERS.find(([k]) => statusOf(windows[k], now) === "upcoming");
  if (next) return { title: `Next: ${next[1]}`, sub: `At ${fmtTime(windows[next[0]].start)} · in ${until(windows[next[0]].start - now)}`, key: next[0] };
  return { title: "Fajr tomorrow", sub: "Rest well, in shaa Allah", key: "fajr" };
}

// The three things DeenNest is for, matching the three main tabs.
const PURPOSE = [
  { to: "/learn", icon: QuranIcon, label: "Learn", sub: "Quran & stories" },
  { to: "/worship", icon: DuasIcon, label: "Worship", sub: "Prayer & adhkar" },
  { to: "/together", icon: PeopleIcon, label: "Together", sub: "Friends & quizzes" },
];

// Live countdown to the end of this prayer (or the start of the next), ticking each second.
function Countdown({ windows }) {
  const now = useClock(1000);
  const line = prayerLine(windows, now);
  if (!line) return null;
  const cur = currentPrayer(windows, now);
  const target = cur ? windows[cur].end : windows[line.key]?.start;
  const ms = target && target > now ? target - now : 0;
  const s = Math.floor(ms / 1000);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0"), mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0"), ss = String(s % 60).padStart(2, "0");
  return (
    <a href="#today-title" className="hm-next">
      <span className="hm-next-dot" />
      <span className="hm-next-text"><b>{line.title}</b><small>{line.sub}</small></span>
      {ms > 0 && <span className="hm-clock" aria-label={`${hh} hours ${mm} minutes left`}>{hh}<i>:</i>{mm}<i>:</i><em>{ss}</em></span>}
    </a>
  );
}

function Hero() {
  const { user } = useAuth();
  const now = useClock(30000);
  const { windows } = usePrayerTimes();
  const first = (user?.name || "").trim().split(/\s+/)[0];
  const lv = levelOf(user?.xp || 0);
  const pct = lv.max ? 100 : Math.round((lv.into / lv.need) * 100);
  return (
    <section className="hm-hero spot" aria-label="Welcome" onPointerMove={spotlight}>
      <div className="hm-hero-bg" aria-hidden="true"><span className="hm-moon" /><span className="hm-stars" /></div>
      <div className="hm-hero-main">
        <p className="hm-greet">Assalamu alaikum{first ? `, ${first}` : ""} · {greeting(now.getHours())}</p>
        <h1 className="hm-title">Grow closer to Allah, one day at a time.</h1>
        <p className="hm-purpose">{BRAND} keeps your deen in one calm place: pray on time, understand the Quran, and grow with people who care.</p>
        <nav className="hm-pillars" aria-label="What DeenNest is for">
          {PURPOSE.map((p) => (
            <Link key={p.to} to={p.to} className="hm-pillar">
              <span className="hm-pillar-icon" aria-hidden="true"><p.icon width={20} height={20} /></span>
              <span><b>{p.label}</b><small>{p.sub}</small></span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="hm-hero-side">
        <p className="hm-date">{now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })} · <Link to="/calendar" className="hm-hijri">{hijri(now)}</Link></p>
        {windows ? <Countdown windows={windows} /> : (
          <a href="#today-title" className="hm-next"><span className="hm-next-dot" /><span><b>Set your city</b><small>for prayer times and reminders</small></span></a>
        )}
        <Link to="/rewards" className="hm-level" style={{ color: "inherit", textDecoration: "none" }}>
          <MoRing value={pct} max={100} size={58} stroke={5} className="hm-level-ring">{lv.icon}</MoRing>
          <span className="hm-level-text">
            <span className="hm-level-top"><span>{lv.level ? `Level ${lv.level} · ${lv.name}` : "Newcomer"}</span><span><CountUp value={user?.xp || 0} /> XP</span></span>
            <small>{lv.max ? "Legend, the top level. MashaAllah!" : `${lv.toNext.toLocaleString("en")} XP to unlock: ${lv.next.reward.toLowerCase()}`}</small>
          </span>
        </Link>
      </div>
    </section>
  );
}

function TodayTiles() {
  const { state } = useUserState();
  const dc = state.progress_tracking.dhikr_daily_counters;
  const sunnahDone = state.progress_tracking.completed_sunnah_ids.length;
  const tiles = [
    { to: "/duas/morning", title: "Morning adhkar", sub: dc.morning_completed ? "Done today" : "After Fajr", done: dc.morning_completed, icon: SunIcon },
    { to: "/duas/evening", title: "Evening adhkar", sub: dc.evening_completed ? "Done today" : "After Asr", done: dc.evening_completed, icon: MoonIcon },
    { to: "/sunnah", title: "Sunnah habits", sub: `${sunnahDone} of ${ALL_SUNNAH_IDS.length} today`, ring: [sunnahDone, ALL_SUNNAH_IDS.length] },
    { to: "/duas/tasbih", title: "Tasbih", sub: "Count your dhikr", icon: SunnahIcon },
  ];
  const doneCount = [dc.morning_completed, dc.evening_completed].filter(Boolean).length;
  return (
    <section aria-labelledby="tiles-title">
      <div className="hm-sec-head">
        <div><p className="hm-eyebrow">Today</p><h2 id="tiles-title" className="hm-h2">Your worship</h2></div>
        <span className="hm-sec-meta">{doneCount}/2 adhkar · {sunnahDone} sunnah</span>
      </div>
      <div className="hm-tiles">
        {tiles.map((t, i) => (
          <Link key={t.to} to={t.to} onPointerMove={spotlight} className={"card spot hm-tile anim-up" + (t.done ? " done" : "")} style={{ "--d": `${i * 60}ms` }}>
            {t.ring ? <MoRing value={t.ring[0]} max={t.ring[1]} size={48} stroke={5} className="hm-ring"><CountUp value={t.ring[0]} /></MoRing>
              : <span className="hm-tile-icon">{t.done ? "✓" : <t.icon width={22} height={22} />}</span>}
            <span className="hm-tile-text"><b>{t.title}</b><small>{t.sub}</small></span>
            <span className="hm-tile-go" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// A banner during Ramadan, and a countdown in the 90 days before it.
function RamadanBanner() {
  const info = ramadanInfo(new Date());
  if (!info || (!info.now && info.inDays > 90)) return null;
  return (
    <Link to="/ramadan" className="hm-ramadan anim-up">
      <span className="hm-ramadan-moon" aria-hidden="true"><CrescentIcon width={30} height={30} /></span>
      <span className="hm-ramadan-text">
        <b>{info.now ? `Ramadan Mubarak · day ${info.today}` : `Ramadan is ${info.inDays} days away`}</b>
        <small>{info.now ? "Suhoor and iftar countdown, and your 30-day tracker" : "See Ramadan mode and get ready"}</small>
      </span>
      <span className="hm-ramadan-go" aria-hidden="true">→</span>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="hm-notes">
        <RamadanBanner />
        <FastingReminder />
      </div>
      <PrayerCard />
      <JumuahCard />
      <TodayTiles />
      <section className="hm-spaces" aria-label="Family and classes">
        <Link to="/family" className="card hm-space"><span aria-hidden="true">🏡</span><b>Create a family</b><span className="muted small">Link your children's accounts and see their prayers and Quran</span></Link>
        <Link to="/classes" className="card hm-space"><span aria-hidden="true">🧑‍🏫</span><b>Create a class</b><span className="muted small">For teachers: invite students, send tasks and exams</span></Link>
      </section>
      <section className="hm-duo" aria-label="Watch and learn">
        <SurpriseCard />
        <ContinueStory />
      </section>
      <DailyCards />

      <section className="card in-share hm-share" aria-label="Share DeenNest">
        <div><b>Share the reward</b><p className="muted small">Send {BRAND} to your family WhatsApp group. Whoever is guided by it, you share in their good.</p></div>
        <ShareAppButton className="btn btn-primary" label="Share on WhatsApp" />
      </section>

      <footer className="foot">
        <span>© {BRAND_YEAR} {BRAND}</span>
        <span>Made with care for the Ummah</span>
      </footer>
    </>
  );
}
