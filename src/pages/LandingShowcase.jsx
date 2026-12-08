import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TOOLS } from "../tabs.js";
import { PROPHETS } from "../stories/prophets.js";

// Extra landing sections: Stories of the Prophets, the daily Surprise video,
// Duas & Sunnah, and the tools. All art is drawn here as SVG: people are
// faceless silhouettes only, and prophets are never drawn (only as light).

const STORY_SLIDES = [
  { k: "ark", who: "Nuh", text: "The command came, and the Ark sailed on through waves like mountains.", ref: "Hud 11:40–42" },
  { k: "fire", who: "Ibrahim", text: "They threw him into a blazing fire, and Allah made it cool and safe for him.", ref: "Al-Anbiya 21:68–69" },
  { k: "stars", who: "Yusuf", text: "A boy dreamt of eleven stars, the sun and the moon, bowing down.", ref: "Yusuf 12:4" },
];

function Rain() {
  return (
    <g className="sc-rain">
      {Array.from({ length: 34 }, (_, i) => (
        <line key={i} x1={(i * 37) % 400} y1={-20} x2={(i * 37) % 400 - 8} y2={10} style={{ "--i": i }} />
      ))}
    </g>
  );
}

function StoryArt({ k }) {
  if (k === "ark")
    return (
      <svg viewBox="0 0 400 240" className="sc sc-ark" aria-hidden="true">
        <defs>
          <linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1622" /><stop offset="1" stopColor="#1d3a44" /></linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#skyA)" />
        <rect className="sc-flash" width="400" height="240" fill="#dfefff" />
        <path className="sc-bolt" d="M300 0 L285 60 L298 60 L280 120" stroke="#f3f8ff" strokeWidth="2.5" fill="none" />
        <Rain />
        <g className="sc-boat">
          <path d="M120 160 Q200 186 286 160 L270 186 Q200 200 136 186 Z" fill="#05090c" />
          <rect x="160" y="132" width="82" height="30" rx="3" fill="#05090c" />
          <path d="M156 134 L201 112 L246 134 Z" fill="#05090c" />
          <circle cx="201" cy="146" r="4" fill="#f0b54a" className="sc-lamp" />
        </g>
        <path className="sc-wave w1" d="M-40 185 Q0 165 40 185 T120 185 T200 185 T280 185 T360 185 T440 185 V240 H-40 Z" fill="#0f2b33" />
        <path className="sc-wave w2" d="M-40 200 Q0 180 40 200 T120 200 T200 200 T280 200 T360 200 T440 200 V240 H-40 Z" fill="#0a1f26" />
      </svg>
    );
  if (k === "fire")
    return (
      <svg viewBox="0 0 400 240" className="sc sc-fire" aria-hidden="true">
        <defs>
          <radialGradient id="fireG" cx="50%" cy="100%" r="80%"><stop offset="0" stopColor="#ffcf6b" /><stop offset=".45" stopColor="#e2672a" /><stop offset="1" stopColor="#2a0d06" /></radialGradient>
          <radialGradient id="coolG" cx="50%" cy="70%" r="60%"><stop offset="0" stopColor="#bff3d8" stopOpacity=".95" /><stop offset="1" stopColor="#1f6f50" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="400" height="240" fill="#140805" />
        <rect className="sc-heat" width="400" height="240" fill="url(#fireG)" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} className="sc-flame" style={{ "--i": i }} d={`M${40 + i * 40} 240 Q${30 + i * 40} 180 ${44 + i * 40} ${130 + (i % 3) * 18} Q${64 + i * 40} 190 ${70 + i * 40} 240 Z`} fill="#ff9a3c" />
        ))}
        <circle className="sc-cool" cx="200" cy="170" r="70" fill="url(#coolG)" />
        <circle className="sc-glow" cx="200" cy="178" r="26" fill="#fff6d8" />
        {Array.from({ length: 6 }, (_, i) => (
          <circle key={i} className="sc-leaf" style={{ "--i": i }} cx={160 + i * 16} cy={210} r="3" fill="#7be0b9" />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 400 240" className="sc sc-stars" aria-hidden="true">
      <defs>
        <linearGradient id="skyY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b1c" /><stop offset="1" stopColor="#1b2448" /></linearGradient>
      </defs>
      <rect width="400" height="240" fill="url(#skyY)" />
      <circle className="sc-sun" cx="90" cy="70" r="20" fill="#f6c453" />
      <circle cx="320" cy="62" r="15" fill="#f3e9c6" />
      <circle cx="326" cy="57" r="13" fill="#0d1430" />
      {Array.from({ length: 11 }, (_, i) => {
        const a = (Math.PI * (i + 0.5)) / 11;
        return <circle key={i} className="sc-star" style={{ "--i": i }} cx={200 - Math.cos(a) * 150} cy={150 - Math.sin(a) * 110} r="3.2" fill="#fff6d8" />;
      })}
      <path d="M0 210 Q100 190 200 205 T400 200 V240 H0 Z" fill="#05070f" />
      <circle className="sc-glow" cx="200" cy="200" r="14" fill="#fff6d8" />
    </svg>
  );
}

export function StoriesShowcase() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % STORY_SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);
  const live = PROPHETS.filter((p) => p.live);
  const s = STORY_SLIDES[i];
  return (
    <section id="stories" className="lp-stories reveal" aria-labelledby="stories-title">
      <div className="lp-stories-text">
        <p className="kicker">Stories of the Prophets</p>
        <h2 id="stories-title">Their stories, <em>brought to life</em></h2>
        <p>
          Animated, narrated journeys through the lives of the prophets, in the order Ibn Kathir told them. Every scene shows its ayah or hadith,
          with Alafasy’s recitation. Play games, answer quizzes, collect cards, and unlock the next prophet.
        </p>
        <ul className="lp-stories-list">
          <li>🎬 Cinematic scenes with read-aloud narration</li>
          <li>🎮 Games and a quiz in every chapter</li>
          <li>👨‍👩‍👧 Family mode, story map and a weekly league</li>
        </ul>
        <div className="lp-prophets" aria-label={`${live.length} stories ready`}>
          {live.map((p, n) => (
            <span key={p.id} className="arabic" lang="ar" style={{ "--i": n }} title={p.name}>{p.ar}</span>
          ))}
        </div>
      </div>
      <div className="lp-screen" aria-hidden="true">
        <div className="lp-screen-frame">
          {STORY_SLIDES.map((x, n) => (
            <div key={x.k} className={"lp-scene" + (n === i ? " on" : "")}><StoryArt k={x.k} /></div>
          ))}
          <div className="lp-screen-cap" key={i}>
            <span className="lp-screen-who">{s.who}</span>
            <p>{s.text.split(" ").map((w, n) => <span key={n} style={{ "--i": n }}>{w} </span>)}</p>
            <span className="lp-screen-ref">📖 {s.ref}</span>
          </div>
          <div className="lp-screen-dots">{STORY_SLIDES.map((x, n) => <i key={x.k} className={n === i ? "on" : ""} />)}</div>
        </div>
      </div>
    </section>
  );
}

// Time left until the next video (midnight in Makkah, UTC+3).
function useNextVideo() {
  const [left, setLeft] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const mk = now + 3 * 3600e3;
      const next = Math.ceil(mk / 86400e3) * 86400e3 - 3 * 3600e3;
      const s = Math.max(0, Math.floor((next - now) / 1000));
      const h = String(Math.floor(s / 3600)).padStart(2, "0");
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      const sec = String(s % 60).padStart(2, "0");
      setLeft(`${h}:${m}:${sec}`);
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return left;
}

export function SurpriseShowcase() {
  const left = useNextVideo();
  return (
    <section id="surprise" className="lp-section lp-split lp-surprise" aria-labelledby="surprise-title">
      <div className="lp-video reveal" aria-hidden="true">
        <svg viewBox="0 0 320 400" className="lp-video-art">
          <defs>
            <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#10213a" /><stop offset=".55" stopColor="#6a4a6b" /><stop offset=".85" stopColor="#e7a861" /><stop offset="1" stopColor="#f6d48f" />
            </linearGradient>
            <radialGradient id="sunG"><stop offset="0" stopColor="#fff2c4" /><stop offset="1" stopColor="#f6c453" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="320" height="400" fill="url(#dawn)" />
          <circle className="v-sun" cx="160" cy="330" r="70" fill="url(#sunG)" />
          <g fill="#0b1410">
            <path d="M0 330 H320 V400 H0 Z" />
            <path d="M110 330 V270 Q160 205 210 270 V330 Z" />
            <rect x="152" y="222" width="16" height="22" rx="3" />
            <path d="M160 206 l3 9 h-6 z" />
            <rect x="64" y="210" width="16" height="120" />
            <path d="M60 210 Q72 180 84 210 Z" />
            <rect x="240" y="210" width="16" height="120" />
            <path d="M236 210 Q248 180 260 210 Z" />
          </g>
          <g className="v-birds" fill="none" stroke="#0b1410" strokeWidth="2">
            <path d="M40 120 q8 -8 16 0 q8 -8 16 0" /><path d="M90 96 q6 -6 12 0 q6 -6 12 0" /><path d="M250 140 q7 -7 14 0 q7 -7 14 0" />
          </g>
          <g fill="#0b1410" className="v-walker">
            <circle cx="0" cy="356" r="6" />
            <path d="M-7 364 Q0 360 7 364 L9 392 H-9 Z" />
          </g>
        </svg>
        <div className="lp-video-ui">
          <span className="lp-video-badge">✨ Today’s surprise</span>
          <p className="lp-video-cap">A short story, a lesson, and an ayah to keep in your heart today.</p>
          <div className="lp-video-bar"><i /></div>
        </div>
      </div>
      <div className="reveal" style={{ "--d": "120ms" }}>
        <p className="kicker">Daily Surprise</p>
        <h2 id="surprise-title">A one-minute <em>animated video</em>, every day</h2>
        <p className="muted">
          Open the app and a new short film is waiting: a moment from the Seerah, a story of the prophets or a hadith brought to life, narrated and recited,
          with its sources shown at the end. Everyone sees the same one, so you can talk about it together.
        </p>
        <div className="lp-countdown">
          <span className="muted small">Next video in</span>
          <b>{left}</b>
        </div>
      </div>
    </section>
  );
}

export function WorshipShowcase() {
  return (
    <section className="lp-section" aria-labelledby="tools-title">
      <div className="lp-head reveal">
        <p className="kicker">Duas, Sunnah and tools</p>
        <h2 id="tools-title">Little things, <em>every day</em></h2>
        <p className="muted">Morning and evening adhkar with tap counters, a daily Sunnah checklist that ticks itself as you go, and the tools a Muslim reaches for.</p>
      </div>
      <div className="lp-worship reveal">
        <div className="lp-sunnah">
          {["Miswak on waking", "Two rak‘ah before Fajr", "Morning adhkar", "Spread salam", "Lie on your right side"].map((t, n) => (
            <span key={t} style={{ "--i": n }} className={n < 3 ? "on" : ""}><i>{n < 3 ? "✓" : ""}</i>{t}</span>
          ))}
        </div>
        <ul className="lp-tools">
          {TOOLS.map((t, n) => {
            const Icon = t.icon;
            return (
              <li key={t.path} style={{ "--d": `${n * 50}ms` }} className="reveal">
                <span className="lp-tool-ic"><Icon /></span>
                <b>{t.short || t.label}</b>
                <span className="arabic" lang="ar">{t.arabic}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="lp-center reveal"><Link to="/signup" className="btn btn-primary">Open your daily tools</Link></p>
    </section>
  );
}
