import { Link } from "react-router-dom";
import { ACADEMY, ARENA, COMMUNITY, PILLARS, STORIES, TOOLS } from "../tabs.js";
import { ContinueStory } from "../stories/Stories.jsx";
import { SurpriseCard } from "../surprise/Surprise.jsx";
import DailyCards from "../daily/DailyCards.jsx";
import { ramadanInfo } from "../tools/hijri.js";
import { useUserState } from "../state/userState.jsx";
import { FastingReminder, JumuahCard, PrayerCard } from "./TodayWidgets.jsx";
import { useAuth } from "../state/auth.jsx";
import { PRAYERS, currentPrayer, fmtTime, statusOf, useClock, usePrayerTimes } from "../state/prayer.jsx";
import { levelOf } from "../state/levels.js";
import { ALL_SUNNAH_IDS } from "../worship/sunnah.js";
import { BRAND, BRAND_YEAR } from "../brand.js";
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

function Hero() {
  const { user } = useAuth();
  const now = useClock(1000);
  const { windows } = usePrayerTimes();
  const first = (user?.name || "").trim().split(/\s+/)[0];
  const line = prayerLine(windows, now);
  const lv = levelOf(user?.xp || 0);
  return (
    <section className="hm-hero" aria-label="Today">
      <div className="hm-hero-bg" aria-hidden="true"><span className="hm-moon" /><span className="hm-stars" /></div>
      <div className="hm-hero-main">
        <p className="hm-greet">Assalamu alaikum{first ? `, ${first}` : ""} · {greeting(now.getHours())}</p>
        <p className="hm-clock">{now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
        <p className="hm-date">{now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })} · <Link to="/calendar" className="hm-hijri">{hijri(now)}</Link></p>
      </div>
      <div className="hm-hero-side">
        {line ? (
          <a href="#today-title" className="hm-next">
            <span className="hm-next-dot" />
            <span><b>{line.title}</b><small>{line.sub}</small></span>
          </a>
        ) : (
          <a href="#today-title" className="hm-next"><span className="hm-next-dot" /><span><b>Set your city</b><small>for prayer times and reminders</small></span></a>
        )}
        <Link to="/rewards" className="hm-level" style={{ color: "inherit", textDecoration: "none" }}>
          <div className="hm-level-top"><span>{lv.icon} {lv.level ? `Level ${lv.level} · ${lv.name}` : "Newcomer"}</span><span>{(user?.xp || 0).toLocaleString("en")} XP</span></div>
          <div className="hm-level-bar"><span style={{ width: `${lv.max ? 100 : Math.round((lv.into / lv.need) * 100)}%` }} /></div>
          <small>{lv.max ? "Legend, the top level. MashaAllah!" : `${lv.toNext.toLocaleString("en")} XP to unlock: ${lv.next.reward.toLowerCase()}`}</small>
        </Link>
      </div>
    </section>
  );
}

function Ring({ value, max, children }) {
  return (
    <span className="hm-ring" style={{ "--p": max ? Math.min(1, value / max) : 0 }}>
      <span>{children}</span>
    </span>
  );
}

function TodayTiles() {
  const { state } = useUserState();
  const dc = state.progress_tracking.dhikr_daily_counters;
  const sunnahDone = state.progress_tracking.completed_sunnah_ids.length;
  const tiles = [
    { to: "/duas/morning", title: "Morning adhkar", sub: dc.morning_completed ? "Done today" : "After Fajr", done: dc.morning_completed, icon: "🌅" },
    { to: "/duas/evening", title: "Evening adhkar", sub: dc.evening_completed ? "Done today" : "After Asr", done: dc.evening_completed, icon: "🌙" },
    { to: "/sunnah", title: "Sunnah habits", sub: `${sunnahDone} of ${ALL_SUNNAH_IDS.length} today`, ring: [sunnahDone, ALL_SUNNAH_IDS.length] },
    { to: "/duas/tasbih", title: "Tasbih", sub: "Count your dhikr", icon: "📿" },
  ];
  return (
    <section aria-labelledby="tiles-title">
      <h2 id="tiles-title" className="hm-h2">Today’s worship</h2>
      <div className="hm-tiles">
        {tiles.map((t, i) => (
          <Link key={t.to} to={t.to} className={"card hm-tile anim-up" + (t.done ? " done" : "")} style={{ "--d": `${i * 60}ms` }}>
            {t.ring ? <Ring value={t.ring[0]} max={t.ring[1]}>{t.ring[0]}</Ring> : <span className="hm-tile-icon">{t.done ? "✓" : t.icon}</span>}
            <span className="hm-tile-text"><b>{t.title}</b><small>{t.sub}</small></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section aria-labelledby="tools-title">
      <h2 id="tools-title" className="hm-h2">Tools</h2>
      <div className="hm-tools">
        {TOOLS.map((t, i) => {
          const Icon = t.icon;
          return (
            <Link key={t.path} to={t.path} className="hm-tool anim-up" style={{ "--d": `${i * 30}ms` }}>
              <span className="hm-tool-icon"><Icon /></span>
              <span>{t.short || t.label}</span>
            </Link>
          );
        })}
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
      <span className="hm-ramadan-moon" aria-hidden="true">🌙</span>
      <span className="hm-ramadan-text">
        <b>{info.now ? `Ramadan Mubarak · day ${info.today}` : `Ramadan is ${info.inDays} days away`}</b>
        <small>{info.now ? "Suhoor and iftar countdown, and your 30-day tracker" : "See Ramadan mode and get ready"}</small>
      </span>
      <span className="hm-ramadan-go" aria-hidden="true">→</span>
    </Link>
  );
}

function Explore() {
  const items = [...PILLARS.slice(0, 4), STORIES, ACADEMY, COMMUNITY, PILLARS[4]];
  const arabic = { "/stories": "قصص الأنبياء", "/academy": "الأكاديمية", "/community": "المجتمع", "/arena": "المسابقات" };
  return (
    <section aria-labelledby="explore-title">
      <h2 id="explore-title" className="hm-h2">Explore {BRAND}</h2>
      <div className="hm-explore">
        {items.map((p, i) => {
          const Icon = p.icon;
          const soon = p.piece && !p.live;
          return (
            <Link key={p.path} to={p.path} className="card hm-ex anim-up" style={{ "--d": `${i * 40}ms` }}>
              <span className="hm-ex-icon"><Icon /></span>
              <span className="hm-ex-label">{p.label}{soon && <span className="soon">Soon</span>}</span>
              <span className="arabic hm-ex-ar" lang="ar">{p.arabic || arabic[p.path]}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <SurpriseCard />
      <RamadanBanner />
      <FastingReminder />
      <PrayerCard />
      <TodayTiles />
      <ContinueStory />
      <JumuahCard />

      <DailyCards />

      <Tools />
      <Explore />

      <footer className="foot">
        <span>© {BRAND_YEAR} {BRAND}</span>
        <span>Made with care for the Ummah</span>
      </footer>
    </>
  );
}
