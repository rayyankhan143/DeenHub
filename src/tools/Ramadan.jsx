// /ramadan: suhoor and iftar countdown, a 30-day tracker (fast, taraweeh,
// one juz a day), the last ten nights, and duas with their sources.
// Outside Ramadan it counts down and lets people see how it will work.
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { LocationSetup } from "../pages/TodayWidgets.jsx";
import { fmtTime, useClock, usePrayerTimes } from "../state/prayer.jsx";
import { loadHadith } from "../daily/daily.js";
import { ramadanInfo, sameDay } from "./hijri.js";
import { useXp } from "../state/xp.jsx";
import { MoonIcon, SunIcon, MosqueIcon, QuranIcon, HandsIcon, TrophyIcon, HadithIcon, SparkleIcon, PlateIcon } from "../components/Icons.jsx";
import "./tools.css";

// Ramadan challenge: four things a day, +10 XP each (checked on the server,
// only during Ramadan). Fasting every day (29+) gives a one-time +250 bonus.
const CHALLENGE = [
  { id: "fast", icon: MoonIcon, label: "I fasted today", track: "fast" },
  { id: "taraweeh", icon: MosqueIcon, label: "I prayed taraweeh", track: "taraweeh" },
  { id: "juz", icon: QuranIcon, label: "I read today's juz", track: "quran" },
  { id: "charity", icon: HandsIcon, label: "I gave charity today" },
];

function Challenge({ info, log, toggle }) {
  const xp = useXp();
  const [stat, setStat] = useState(null);
  useEffect(() => {
    if (!info.now) return;
    fetch(`/api/xp/ramadan?day=${xp.day}`, { credentials: "same-origin" }).then((r) => (r.ok ? r.json() : null)).then(setStat).catch(() => {});
  }, [info.now, xp.day]);
  const claim = async (c) => {
    const action = `ramadan:${c.id}`;
    if (xp.has(action)) return;
    if (c.track && !log[info.today]?.[c.track]) toggle(info.today, c.track);
    const got = await xp.claim(action);
    if (got && c.id === "fast") setStat((s) => (s ? { ...s, fasts: s.fasts + 1, done: s.done || got > 10 } : s));
  };
  const fasts = stat?.fasts || 0;
  return (
    <section className="card rd-challenge" aria-labelledby="rd-ch">
      <h2 id="rd-ch" className="rm-h rd-h-icon"><TrophyIcon width={20} height={20} /> Ramadan challenge</h2>
      <p className="muted small">
        {info.now ? "Tick what you did today: +10 XP each, once a day. Be honest, Allah sees it all." : "Opens on the first day of Ramadan. Each day: fast, taraweeh, a juz and some charity, +10 XP each."}
        {" "}Fast every day of Ramadan for a one-time <b>+250 XP</b> bonus.
      </p>
      <div className="rd-ch-row">
        {CHALLENGE.map((c) => {
          const on = xp.has(`ramadan:${c.id}`);
          return (
            <button key={c.id} type="button" className={"rd-ch-btn" + (on ? " on" : "")} disabled={!info.now || on} aria-pressed={on} onClick={() => claim(c)}>
              <span aria-hidden="true"><c.icon width={22} height={22} /></span>{c.label}<small>{on ? "Done" : "+10 XP"}</small>
            </button>
          );
        })}
      </div>
      {info.now && (
        <div className="rd-ch-bonus">
          <div className="rd-bar"><span style={{ width: `${Math.min(100, Math.round((fasts / 29) * 100))}%` }} /></div>
          <small className="muted">{stat?.done ? "Bonus earned: every fast done. Taqabbal Allah!" : `${fasts} of 29 fasts towards the +250 XP bonus`}</small>
        </div>
      )}
    </section>
  );
}

const ODD_NIGHTS = new Set([21, 23, 25, 27, 29]);

function until(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m ${String(sec).padStart(2, "0")}s`;
}

function useTracker(year) {
  const key = `deenhub_ramadan_${year}`;
  const [log, setLog] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } });
  const toggle = (day, field) => setLog((l) => {
    const next = { ...l, [day]: { ...l[day], [field]: !l[day]?.[field] } };
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* ignore */ }
    return next;
  });
  return [log, toggle];
}

function FastCard({ inRamadan }) {
  const now = useClock(1000);
  const { location, timings, windows } = usePrayerTimes();
  if (!location) return <div className="card rd-fast"><h2 className="rm-h">Set your city for suhoor and iftar times</h2><LocationSetup compact /></div>;
  if (!windows) return <div className="card rd-fast"><p className="muted">Loading today's times…</p></div>;
  const fajr = windows.fajr.start, maghrib = windows.maghrib.start;
  let title, big, pct = 0;
  if (now < fajr) { title = "Suhoor ends in"; big = until(fajr - now); }
  else if (now < maghrib) { title = "Iftar in"; big = until(maghrib - now); pct = (now - fajr) / (maghrib - fajr); }
  else if (inRamadan && now - maghrib < 3600000) { title = "Iftar time has come"; big = "Taqabbal Allah"; pct = 1; }
  else { title = "Suhoor ends tomorrow around"; big = fmtTime(fajr); pct = 1; }
  return (
    <section className="rd-fast" aria-label="Fasting times">
      <p className="rd-fast-label">{inRamadan ? title : `Today · ${title.toLowerCase()}`}</p>
      <p className="rd-fast-big">{big}</p>
      <div className="rd-bar"><span style={{ width: `${Math.round(pct * 100)}%` }} /><i style={{ left: `${Math.round(pct * 100)}%` }}>{pct >= 1 ? <MoonIcon width={16} height={16} /> : <SunIcon width={16} height={16} />}</i></div>
      <div className="rd-times">
        <span><small>Suhoor ends (Fajr)</small><b>{fmtTime(fajr)}</b>{timings?.Imsak && <small>Imsak {timings.Imsak.slice(0, 5)}</small>}</span>
        <span><small>Iftar (Maghrib)</small><b>{fmtTime(maghrib)}</b></span>
      </div>
    </section>
  );
}

function RamadanHadith() {
  const [h, setH] = useState(null);
  useEffect(() => { loadHadith(38).then(setH).catch(() => {}); }, []);
  if (!h) return null;
  return (
    <figure className="card rd-dua">
      <p className="rd-dua-kicker"><HadithIcon width={16} height={16} /> Hadith</p>
      {h.arabic && <p className="arabic rd-dua-ar" lang="ar" dir="rtl">{h.arabic}</p>}
      <p className="rd-dua-en">“{h.english}”</p>
      <figcaption>{h.ref}</figcaption>
    </figure>
  );
}

export default function Ramadan() {
  const today = new Date();
  const info = useMemo(() => ramadanInfo(today), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [log, toggle] = useTracker(info?.year || 0);
  if (!info) return null;

  const counts = Object.values(log).reduce((a, d) => ({ fast: a.fast + !!d.fast, taraweeh: a.taraweeh + !!d.taraweeh, quran: a.quran + !!d.quran }), { fast: 0, taraweeh: 0, quran: 0 });
  const total = info.days.length;
  const lastTen = info.now && info.today >= 20;

  return (
    <>
      <PageHero kicker={info.now ? `Ramadan ${info.year} AH · day ${info.today}` : `Ramadan ${info.year} AH`} title={info.now ? "Ramadan Mubarak" : "Ramadan mode"} arabic="رمضان"
        aside={<div className="tl-today"><b>{info.now ? `Day ${info.today}` : `${info.inDays} days`}</b><small>{info.now ? `of ${total}` : `until ${info.days[0].toLocaleDateString(undefined, { day: "numeric", month: "short" })}`}</small></div>}>
        {info.now
          ? lastTen ? "The last ten nights are here. Seek Laylat al-Qadr in the odd nights." : "Track your fasts, taraweeh and a juz a day. May Allah accept it from you."
          : "When Ramadan starts, this page turns into your daily companion: suhoor and iftar countdown, a 30-day tracker and the last ten nights."}
      </PageHero>

      <div className="rd-top">
        <FastCard inRamadan={info.now} />
        <div className="rd-stats">
          {[[MoonIcon, counts.fast, "fasts"], [MosqueIcon, counts.taraweeh, "taraweeh"], [QuranIcon, counts.quran, "juz read"]].map(([E, n, l]) => (
            <div key={l} className="card rd-stat"><span aria-hidden="true"><E width={24} height={24} /></span><b>{n}<small>/{total}</small></b><small className="muted">{l}</small></div>
          ))}
        </div>
      </div>

      <Challenge info={info} log={log} toggle={toggle} />

      <section aria-labelledby="rd-track">
        <h2 id="rd-track" className="hm-h2">{info.now ? "Your Ramadan" : "Your Ramadan tracker (opens on day 1)"}</h2>
        <div className="rd-grid">
          {info.days.map((d, i) => {
            const n = i + 1;
            const open = d <= today || sameDay(d, today);
            const entry = log[n] || {};
            return (
              <article key={n} className={"card rd-day" + (sameDay(d, today) ? " today" : "") + (n > 20 ? " last10" : "") + (!open ? " locked" : "")}>
                <header>
                  <b>{n}</b>
                  <small className="muted">{d.toLocaleDateString(undefined, { day: "numeric", month: "short" })}</small>
                  {n > 20 && ODD_NIGHTS.has(n) && <span className="rd-odd" title="Odd night of the last ten (the night before this day)"><SparkleIcon width={15} height={15} /></span>}
                </header>
                <div className="rd-ticks">
                  <button type="button" disabled={!open} aria-pressed={!!entry.fast} className={entry.fast ? "on" : ""} onClick={() => toggle(n, "fast")} title="Fasted" aria-label="Fasted"><MoonIcon width={17} height={17} /></button>
                  <button type="button" disabled={!open} aria-pressed={!!entry.taraweeh} className={entry.taraweeh ? "on" : ""} onClick={() => toggle(n, "taraweeh")} title="Taraweeh" aria-label="Taraweeh"><MosqueIcon width={17} height={17} /></button>
                  <button type="button" disabled={!open} aria-pressed={!!entry.quran} className={entry.quran ? "on" : ""} onClick={() => toggle(n, "quran")} title={`Read Juz ${Math.min(n, 30)}`} aria-label={`Read Juz ${Math.min(n, 30)}`}><QuranIcon width={17} height={17} /></button>
                </div>
                {n <= 30 && <Link to={`/quran/juz/${n}`} className="rd-juz small">Juz {n} →</Link>}
              </article>
            );
          })}
        </div>
        <p className="small muted rd-legend"><span><MoonIcon width={14} height={14} /> fasted</span><span><MosqueIcon width={14} height={14} /> prayed taraweeh</span><span><QuranIcon width={14} height={14} /> read the day's juz</span><span><SparkleIcon width={14} height={14} /> odd nights of the last ten</span><span>Saved on this device.</span></p>
      </section>

      <section className="rd-duas" aria-label="Duas">
        <figure className="card rd-dua">
          <p className="rd-dua-kicker"><PlateIcon width={16} height={16} /> When breaking the fast</p>
          <p className="arabic rd-dua-ar" lang="ar" dir="rtl">ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ</p>
          <p className="rd-dua-tr">Dhahaba al-zama', wabtallat al-'uruq, wa thabata al-ajr in sha' Allah</p>
          <p className="rd-dua-en">“The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.”</p>
          <figcaption>Sunan Abi Dawud 2357 · graded Hasan by al-Albani</figcaption>
        </figure>
        <figure className="card rd-dua gold">
          <p className="rd-dua-kicker"><SparkleIcon width={16} height={16} /> For Laylat al-Qadr</p>
          <p className="arabic rd-dua-ar" lang="ar" dir="rtl">اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي</p>
          <p className="rd-dua-tr">Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni</p>
          <p className="rd-dua-en">“O Allah, You are Pardoning and You love to pardon, so pardon me.”</p>
          <figcaption>Jami' at-Tirmidhi 3513 · graded Sahih by al-Albani</figcaption>
        </figure>
        <RamadanHadith />
      </section>
      <p className="small muted">Ramadan dates follow the Umm al-Qura calendar. Your local start may be a day earlier or later.</p>
    </>
  );
}
