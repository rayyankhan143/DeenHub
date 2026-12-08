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
import "./tools.css";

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
      <div className="rd-bar"><span style={{ width: `${Math.round(pct * 100)}%` }} /><i style={{ left: `${Math.round(pct * 100)}%` }}>{pct >= 1 ? "🌙" : "☀️"}</i></div>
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
      <p className="rd-dua-kicker">📜 Hadith</p>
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
          {[["🌙", counts.fast, "fasts"], ["🕌", counts.taraweeh, "taraweeh"], ["📖", counts.quran, "juz read"]].map(([e, n, l]) => (
            <div key={l} className="card rd-stat"><span aria-hidden="true">{e}</span><b>{n}<small>/{total}</small></b><small className="muted">{l}</small></div>
          ))}
        </div>
      </div>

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
                  {n > 20 && ODD_NIGHTS.has(n) && <span className="rd-odd" title="Odd night of the last ten (the night before this day)">✨</span>}
                </header>
                <div className="rd-ticks">
                  <button type="button" disabled={!open} aria-pressed={!!entry.fast} className={entry.fast ? "on" : ""} onClick={() => toggle(n, "fast")} title="Fasted">🌙</button>
                  <button type="button" disabled={!open} aria-pressed={!!entry.taraweeh} className={entry.taraweeh ? "on" : ""} onClick={() => toggle(n, "taraweeh")} title="Taraweeh">🕌</button>
                  <button type="button" disabled={!open} aria-pressed={!!entry.quran} className={entry.quran ? "on" : ""} onClick={() => toggle(n, "quran")} title={`Read Juz ${Math.min(n, 30)}`}>📖</button>
                </div>
                {n <= 30 && <Link to={`/quran/juz/${n}`} className="rd-juz small">Juz {n} →</Link>}
              </article>
            );
          })}
        </div>
        <p className="small muted">🌙 fasted · 🕌 prayed taraweeh · 📖 read the day's juz. ✨ marks the odd nights of the last ten. Saved on this device.</p>
      </section>

      <section className="rd-duas" aria-label="Duas">
        <figure className="card rd-dua">
          <p className="rd-dua-kicker">🍽️ When breaking the fast</p>
          <p className="arabic rd-dua-ar" lang="ar" dir="rtl">ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ</p>
          <p className="rd-dua-tr">Dhahaba al-zama', wabtallat al-'uruq, wa thabata al-ajr in sha' Allah</p>
          <p className="rd-dua-en">“The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.”</p>
          <figcaption>Sunan Abi Dawud 2357 · graded Hasan by al-Albani</figcaption>
        </figure>
        <figure className="card rd-dua gold">
          <p className="rd-dua-kicker">✨ For Laylat al-Qadr</p>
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
