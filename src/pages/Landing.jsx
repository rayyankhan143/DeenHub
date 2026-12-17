import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Logo, ThemeToggle } from "../components/Layout.jsx";
import "./landing.css";
import "../desk/desk.css";
import ContactForm from "../desk/ContactForm.jsx";
import { BRAND, BRAND_YEAR } from "../brand.js";
import { StoriesShowcase, SurpriseShowcase, WorshipShowcase } from "./LandingShowcase.jsx";
import { PROPHETS } from "../stories/prophets.js";
import { InAppNotice, InstallSteps, ShareAppButton } from "../install/Install.jsx";
import { chromeIntentUrl, inAppBrowser, useInstall } from "../install/install.js";
import "../install/install.css";

const LIVE_STORIES = PROPHETS.filter((p) => p.live).length;

// Fades things in as they scroll into view (adds the class "in").
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// A number that counts up when it scrolls into view.
function CountUp({ to, label, prefix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    let raf;
    const run = () => {
      const start = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - start) / 1600);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { setN(to); return; }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (run(), io.disconnect()), { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return (
    <div className="lp-stat" ref={ref}>
      <span className="lp-stat-num">{prefix}{n}</span>
      <span className="lp-stat-label">{label}</span>
    </div>
  );
}

// Today's real date in the Hijri (Umm al-Qura) calendar, from the browser.
function hijriToday() {
  try {
    return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
  } catch {
    return "";
  }
}

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

// Mouse-follow glow for cards (sets --mx / --my).
function trackGlow(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Lantern({ className }) {
  return (
    <svg className={"lp-lantern " + className} viewBox="0 0 60 150" aria-hidden="true">
      <line x1="30" y1="0" x2="30" y2="46" stroke="currentColor" strokeWidth="1" opacity=".5" />
      <path d="M22 46h16l-3 8H25z" fill="currentColor" opacity=".9" />
      <path d="M18 56h24c4 10 6 22 6 34 0 12-6 22-18 26-12-4-18-14-18-26 0-12 2-24 6-34Z" fill="url(#lg)" stroke="currentColor" strokeWidth="1.2" />
      <path d="M30 58v58M22 60c-3 12-3 34 2 50M38 60c3 12 3 34-2 50" stroke="currentColor" strokeWidth=".8" opacity=".6" fill="none" />
      <path d="M24 118h12l-2 8h-8z" fill="currentColor" opacity=".9" />
      <defs>
        <radialGradient id="lg" cx="50%" cy="55%" r="55%">
          <stop offset="0" stopColor="#ffe7a3" />
          <stop offset=".55" stopColor="#f0b54a" stopOpacity=".85" />
          <stop offset="1" stopColor="#b7791f" stopOpacity=".35" />
        </radialGradient>
      </defs>
    </svg>
  );
}

// The app preview floating in the hero. It tilts with the mouse.
function HeroDevice() {
  const now = useClock();
  const ref = useRef(null);
  const [count, setCount] = useState(21);
  const hijri = hijriToday();
  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
  };
  const reset = () => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); };
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="lp-device-stage" onMouseMove={onMove} onMouseLeave={reset}>
      <div className="lp-device" ref={ref}>
        <div className="lp-dev-top">
          <div>
            <p className="lp-dev-kicker">Assalamu alaikum</p>
            <p className="lp-dev-time">{time}</p>
            {hijri && <p className="lp-dev-hijri">{hijri}</p>}
          </div>
          <div className="lp-dev-ring" style={{ "--p": 0.6 }}><span>3/5</span></div>
        </div>
        <div className="lp-dev-prayers">
          {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].map((p, i) => (
            <span key={p} className={i < 3 ? "on" : i === 3 ? "next" : ""}>
              <i>{i < 3 ? "✓" : ""}</i>{p}
            </span>
          ))}
        </div>
        <div className="lp-dev-verse">
          <p className="arabic" lang="ar">فَٱذْكُرُونِىٓ أَذْكُرْكُمْ</p>
          <p className="lp-dev-small">“So remember Me; I will remember you.” · Al-Baqarah 2:152</p>
        </div>
        <button type="button" className="lp-dev-tasbih" onClick={() => setCount((c) => (c >= 33 ? 1 : c + 1))} aria-label="Tap to count tasbih">
          <span className="lp-dev-tasbih-ring" style={{ "--p": count / 33 }}><b>{count}</b></span>
          <span>
            <span className="arabic" lang="ar">سُبْحَانَ ٱللَّٰهِ</span>
            <span className="lp-dev-small">{count >= 33 ? "MashaAllah, 33 done ✨" : "Tap me to count"}</span>
          </span>
        </button>
      </div>
      <div className="lp-chip c1">🎬 Story of Nuh · Chapter 6</div>
      <div className="lp-chip c2">🏆 2nd in Seerah Quiz</div>
      <div className="lp-chip c3">✨ Today’s surprise video</div>
    </div>
  );
}

function Tasbih() {
  const [n, setN] = useState(0);
  const [burst, setBurst] = useState(0);
  const tap = () => {
    setN((c) => {
      const next = c >= 33 ? 1 : c + 1;
      if (next === 33) setBurst((b) => b + 1);
      return next;
    });
    if (navigator.vibrate) navigator.vibrate(8);
  };
  return (
    <button type="button" className="lp-tasbih" onClick={tap} aria-label={`Tasbih counter, ${n} of 33. Tap to count.`}>
      <span className="lp-tasbih-ring" style={{ "--p": n / 33 }}>
        <b key={n} className="pop">{n}</b>
        {burst > 0 && n === 33 && <span key={burst} className="lp-burst" aria-hidden="true" />}
      </span>
      <span className="lp-tasbih-hint">{n === 33 ? "MashaAllah! Tap to start again" : "Try it: tap to count"}</span>
    </button>
  );
}

const FEATURES = [
  { k: "quran", title: "The Quran, recited", text: "All 114 surahs from quran.com with translation and ayah-by-ayah audio that highlights as it plays." },
  { k: "prayer", title: "Prayers on time", text: "Real prayer times for your city. Log each one inside its window, with a gentle alert 15 minutes before it ends." },
  { k: "tasbih", title: "Duas and tasbih", text: "Morning, evening, after-salah and sleep adhkar from Hisn al-Muslim, each with its source, and a counter that feels real." },
  { k: "hadith", title: "Hadith with grades", text: "The six major collections, chapter by chapter, with a clear Sahih, Hasan or Da'if badge on every hadith." },
  { k: "academy", title: "An academy in your pocket", text: "Tajweed, Fiqh, Seerah and Quranic meanings, with quizzes, exams and certificates." },
  { k: "arena", title: "Compete and grow together", text: "Quiz competitions with study material, a fair one-try rule, XP for the top 10 and certificates for the winners. Plus friends, groups and chat." },
];

function FeatureArt({ k }) {
  if (k === "quran")
    return (
      <div className="fa fa-quran" aria-hidden="true">
        <p className="arabic">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <div className="fa-wave">{Array.from({ length: 28 }, (_, i) => <span key={i} style={{ "--i": i }} />)}</div>
      </div>
    );
  if (k === "prayer")
    return (
      <div className="fa fa-prayer" aria-hidden="true">
        {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].map((p, i) => (
          <span key={p} style={{ "--i": i }} className={i < 4 ? "on" : ""}><i />{p}</span>
        ))}
      </div>
    );
  if (k === "tasbih") return <div className="fa fa-tasbih"><Tasbih /></div>;
  if (k === "hadith")
    return (
      <div className="fa fa-hadith" aria-hidden="true">
        <span className="g ok">Sahih</span><span className="g ok2">Hasan</span><span className="g bad">Da'if</span>
        <p>Bukhari · Muslim · Abu Dawud · Tirmidhi · Nasa'i · Ibn Majah</p>
      </div>
    );
  if (k === "academy")
    return (
      <div className="fa fa-academy" aria-hidden="true">
        {[["Tajweed", 0.75], ["Fiqh", 1], ["Seerah", 0.5]].map(([t, p]) => (
          <div key={t} className="fa-course"><span>{t}</span><i style={{ "--p": p }} /></div>
        ))}
        <span className="fa-cert">📜 Certificate earned</span>
      </div>
    );
  return (
    <div className="fa fa-arena" aria-hidden="true">
      {[["🥇", "Aisha", 980], ["🥈", "Yusuf", 940], ["🥉", "Maryam", 905]].map(([m, n, s], i) => (
        <div key={n} className="fa-row" style={{ "--i": i }}><span>{m}</span><b>{n}</b><em>{s} XP</em></div>
      ))}
    </div>
  );
}

const FAQ = [
  [`Is ${BRAND} really free?`, "Yes. There are no ads and no paid plans for personal use. It runs on free services, so it can stay free, in shaa Allah."],
  ["Where do the Quran and Hadith come from?", "Quran text, translations and recitations come from quran.com. Hadith come from an open collection of the six major books, with the grading shown on each one. We never write our own versions of sacred texts."],
  ["Can I use it on my phone?", "Yes. It works in any browser, and you can install it on your home screen like an app."],
  ["What about my privacy?", "Your password is stored only as a secure hash, your prayer location stays on your device, and we never sell your data."],
  ["Can a madrasa or school use it?", "That's on the way. A class space for teachers, with assignments, progress tracking and parent reports, is being built now."],
];

// The public front page. Visitors see only this until they log in or sign up.
// The landing page's main action: "Download the app".
// Android (Chrome etc.): opens the real install box. Inside WhatsApp's own
// browser on Android: reopens the page in Chrome. iPhone and computers: a
// sheet with the steps for that device. Already installed: opens the app.
const DownloadCtx = { open: () => {} };

function useDownload() {
  const ins = useInstall();
  const go = () => {
    if (ins.installed) { window.location.href = "/home"; return; }
    if (ins.platform === "android" && inAppBrowser()) { window.location.href = chromeIntentUrl(); return; }
    if (ins.canPrompt) { ins.prompt(); return; }
    DownloadCtx.open();
  };
  return { ins, go };
}

const DlGlyph = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12M7 10l5 5 5-5" /><path d="M5 20h14" />
  </svg>
);

function DownloadButton({ className = "", sub = true, label = "Download the app" }) {
  const { ins, go } = useDownload();
  if (ins.installed) return <Link to="/home" className={"btn btn-gold lp-dl " + className}><DlGlyph /><span className="lp-dl-text"><b>Open {BRAND}</b></span></Link>;
  return (
    <button type="button" className={"btn btn-gold lp-dl " + className} onClick={go}>
      <DlGlyph />
      <span className="lp-dl-text">
        <b>{label}</b>
        {sub && <small>Free · Android &amp; iPhone · no app store</small>}
      </span>
    </button>
  );
}

// "Get the app" in the top bar.
function InstallNavButton() {
  const { ins, go } = useDownload();
  if (ins.installed) return null;
  return <button type="button" className="btn btn-ghost lp-install-btn" onClick={go}><DlGlyph /><span className="lp-hide-xs">Download</span></button>;
}

// The steps sheet (iPhone, computers, or when the browser can't install by itself).
function DownloadSheet() {
  const [open, setOpen] = useState(false);
  const ins = useInstall();
  useEffect(() => { DownloadCtx.open = () => setOpen(true); return () => { DownloadCtx.open = () => {}; }; }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  if (!open) return null;
  const ios = ins.platform.startsWith("ios");
  return (
    <div className="lp-sheet-wrap" onClick={() => setOpen(false)}>
      <div className="lp-sheet card" role="dialog" aria-modal="true" aria-labelledby="sheet-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="in-x lp-sheet-x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        <div className="lp-sheet-head">
          <img src="/icon-192.png" alt="" width="56" height="56" />
          <div>
            <h2 id="sheet-title">Download {BRAND}</h2>
            <p className="muted small">{ios ? "On iPhone it takes 3 taps, about 10 seconds." : "It takes about 10 seconds."}</p>
          </div>
        </div>
        <InAppNotice />
        <InstallSteps platform={ins.platform} />
      </div>
    </div>
  );
}

// Sticky "Download" bar at the bottom on phones, once the hero button has scrolled away.
function StickyDownload() {
  const { ins } = useDownload();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 520);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (ins.installed) return null;
  return (
    <aside className={"lp-sticky" + (show ? " on" : "")} aria-label={`Download ${BRAND}`} aria-hidden={!show}>
      <img src="/icon-192.png" alt="" width="40" height="40" />
      <div className="lp-sticky-text"><b>{BRAND} app</b><small>Free · works offline</small></div>
      <DownloadButton sub={false} label="Download" className="lp-sticky-btn" />
    </aside>
  );
}

// Install DeenNest without an account: one-tap install where possible, plus
// the steps for iPhone, Android and computers.
function InstallSection() {
  const ins = useInstall();
  return (
    <section id="install" className="lp-section lp-install" aria-labelledby="install-title">
      <div className="lp-install-card reveal">
        <div className="lp-install-text">
          <p className="kicker">Get the app</p>
          <h2 id="install-title">Put {BRAND} on your <em>home screen</em></h2>
          <p className="muted">No app store and no account needed to install. Its own icon, full screen, quick to open, and the Quran keeps working without internet.</p>
          {ins.installed ? (
            <p className="lp-install-done">✓ {BRAND} is installed on this device.</p>
          ) : (
            <DownloadButton className="lp-dl-xl" />
          )}
          <ul className="lp-install-perks">
            <li>✓ Free, no sign-up to install</li><li>✓ Updates by itself</li><li>✓ Prayer alerts on your phone</li>
          </ul>
          <InAppNotice />
          <div className="lp-install-share"><ShareAppButton label="Send to family on WhatsApp" /></div>
        </div>
        {!ins.installed && <div className="lp-install-steps"><InstallSteps platform={ins.platform} /></div>}
      </div>
    </section>
  );
}

export default function Landing() {
  useReveal();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="lp">
      <header className={"lp-nav" + (scrolled ? " scrolled" : "")}>
        <div className="lp-nav-inner">
          <Logo />
          <nav className="lp-links" aria-label="Sections">
            <a href="#features">Features</a>
            <a href="#stories">Stories</a>
            <a href="#surprise">Daily video</a>
            <a href="#academy">Academy</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="lp-actions">
            <ThemeToggle />
            <InstallNavButton />
            <Link to="/login" className="btn btn-ghost lp-hide-sm">Log in</Link>
            <Link to="/signup" className="btn btn-primary">Get started</Link>
          </div>
        </div>
      </header>

      {/* Hero: a night sky with lanterns, always dark */}
      <section className="lp-hero" aria-labelledby="hero-title">
        <div className="lp-sky" aria-hidden="true">
          <span className="lp-stars s1" /><span className="lp-stars s2" /><span className="lp-stars s3" />
          <span className="lp-moon" />
          <span className="lp-aurora a1" /><span className="lp-aurora a2" />
          <Lantern className="l1" /><Lantern className="l2" /><Lantern className="l3" />
          <div className="lp-pattern" />
        </div>
        <div className="lp-hero-inner">
          <div className="lp-hero-text">
            <span className="lp-pill"><span className="lp-pill-dot" /> Free forever · No ads · Made for the Ummah</span>
            <h1 id="hero-title">
              Your Deen,<br />
              <em>beautifully</em> in one place.
            </h1>
            <p className="lp-lead">
              Quran with recitation, authentic Hadith, animated Stories of the Prophets, a new surprise video every day, competitions, duas, prayer times and an Islamic academy. All in one calm, beautiful app.
            </p>
            <div className="lp-cta">
              <DownloadButton className="lp-dl-xl lp-dl-glow" />
              <Link to="/signup" className="btn lp-btn-glass lp-btn-lg">Start free in the browser <span aria-hidden="true">→</span></Link>
            </div>
            <ul className="lp-trust">
              <li>✓ 114 surahs with audio</li>
              <li>✓ 6 hadith collections</li>
              <li>✓ {LIVE_STORIES} prophets’ stories</li>
              <li><a href="#install">✓ Install on your phone</a></li>
            </ul>
          </div>
          <HeroDevice />
        </div>
        <div className="lp-arch-edge" aria-hidden="true" />
      </section>

      <div className="lp-marquee" aria-hidden="true">
        <div className="lp-marquee-track arabic">
          {Array.from({ length: 2 }, (_, k) => (
            <span key={k}>القرآن الكريم ۞ الحديث الشريف ۞ الأذكار ۞ السنة النبوية ۞ الصلاة ۞ التجويد ۞ السيرة ۞ الفقه ۞ </span>
          ))}
        </div>
      </div>

      <main className="lp-main">
        <section className="lp-stats reveal" aria-label={`${BRAND} in numbers`}>
          <CountUp to={114} label="Surahs with audio" />
          <CountUp to={6} label="Hadith collections" />
          <CountUp to={LIVE_STORIES} label="Prophets’ stories" />
          <CountUp to={4} label="Academy courses" />
          <CountUp to={0} label="Ads, ever" />
        </section>

        <section id="features" className="lp-section" aria-labelledby="features-title">
          <div className="lp-head reveal">
            <p className="kicker">Everything you need</p>
            <h2 id="features-title">One home for your <em>daily worship</em></h2>
            <p className="muted">Each part is built with care, sourced properly, and designed to be a joy to open every day.</p>
          </div>
          <div className="lp-bento">
            {FEATURES.map((f, i) => (
              <article key={f.k} className={`lp-tile t-${f.k} reveal`} style={{ "--d": `${(i % 3) * 90}ms` }} onMouseMove={trackGlow}>
                <FeatureArt k={f.k} />
                <div className="lp-tile-text">
                  <h3>{f.title}</h3>
                  <p className="muted">{f.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <StoriesShowcase />

        <SurpriseShowcase />

        <WorshipShowcase />

        <figure className="lp-verse reveal">
          <span className="lp-verse-star" aria-hidden="true">۞</span>
          <div className="arabic" lang="ar" dir="rtl">أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ</div>
          <p>“Unquestionably, by the remembrance of Allah hearts are assured.”</p>
          <figcaption>Surah Ar-Ra‘d 13:28 · Sahih International</figcaption>
        </figure>

        <section id="academy" className="lp-section lp-split" aria-labelledby="academy-title">
          <div className="reveal">
            <p className="kicker">{BRAND} Academy</p>
            <h2 id="academy-title">Learn your Deen, <em>step by step</em></h2>
            <p className="muted">Short lessons with a quiz after each one, a final exam, and a certificate when you pass. Memorise Juz ʿAmma with recitation that stays at its natural pace.</p>
            <ul className="lp-list">
              <li><b>Tajweed</b> · makharij, noon and meem rules, qalqalah, madd</li>
              <li><b>Quranic Meanings</b> · the 25 prophets and 30 root words</li>
              <li><b>Fiqh</b> · wudu, salah, qadha', qurbani, kaffarah</li>
              <li><b>Seerah</b> · from Makkah to Madinah, as a timeline</li>
            </ul>
            <Link to="/signup" className="btn btn-primary">Start learning free</Link>
          </div>
          <div className="lp-cert reveal" style={{ "--d": "120ms" }} aria-hidden="true">
            <div className="lp-cert-inner">
              <p className="kicker">Certificate of Achievement</p>
              <p className="lp-cert-seal">۞</p>
              <p className="muted small">This is awarded to</p>
              <p className="lp-cert-name">Your name here</p>
              <p className="small">for completing the <b>Fiqh Academy</b></p>
              <p className="lp-cert-score">Final exam · 26/30 (87%)</p>
            </div>
          </div>
        </section>

        <section id="schools" className="lp-schools reveal" aria-labelledby="schools-title">
          <div className="lp-schools-text">
            <span className="lp-soon">Coming soon</span>
            <h2 id="schools-title">For madrasas, schools and teachers</h2>
            <p>A class space where teachers set memorisation and lessons, follow every student’s progress and prayer streaks, run class competitions with certificates, and send parents a weekly report.</p>
          </div>
          <ul className="lp-schools-grid">
            {[["📚", "Assign surahs and lessons"], ["📈", "Track each student"], ["🏆", "Class competitions"], ["✉️", "Weekly parent reports"]].map(([i, t]) => (
              <li key={t}><span>{i}</span>{t}</li>
            ))}
          </ul>
        </section>

        <section className="lp-section" aria-labelledby="how-title">
          <div className="lp-head reveal">
            <p className="kicker">Getting started</p>
            <h2 id="how-title">Ready in under a minute</h2>
          </div>
          <ol className="lp-steps">
            {[
              ["Create your free account", "Just your name, email and a password."],
              ["Set your city", "Get accurate prayer times and gentle reminders."],
              ["Grow a little every day", "Pray, read, remember and learn, and watch your progress build."],
            ].map(([h, t], i) => (
              <li key={h} className="reveal" style={{ "--d": `${i * 120}ms` }}>
                <span className="lp-step-n">{i + 1}</span>
                <h3>{h}</h3>
                <p className="muted">{t}</p>
              </li>
            ))}
          </ol>
        </section>

        <InstallSection />

        <section id="faq" className="lp-section lp-faq" aria-labelledby="faq-title">
          <div className="lp-head reveal">
            <p className="kicker">Questions</p>
            <h2 id="faq-title">Frequently asked</h2>
          </div>
          <div className="lp-faq-list">
            {FAQ.map(([q, a], i) => (
              <details key={q} className="reveal" style={{ "--d": `${i * 60}ms` }}>
                <summary>{q}<span aria-hidden="true">+</span></summary>
                <p className="muted">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="lp-section lp-contact" aria-labelledby="contact-title">
          <div className="reveal">
            <p className="kicker">Contact</p>
            <h2 id="contact-title">Get in touch</h2>
            <p className="muted">Questions, ideas, or a madrasa that wants to join early? Send a message and we’ll reply, in shaa Allah.</p>
          </div>
          <div className="card reveal" style={{ "--d": "100ms" }}><ContactForm /></div>
        </section>
      </main>

      <section className="lp-final" aria-labelledby="final-title">
        <div className="lp-sky" aria-hidden="true"><span className="lp-stars s1" /><span className="lp-stars s2" /><div className="lp-pattern" /></div>
        <div className="lp-final-inner reveal">
          <p className="arabic lp-final-ar" lang="ar">رَبِّ زِدْنِى عِلْمًا</p>
          <p className="lp-final-tr">“My Lord, increase me in knowledge.” · Ta-Ha 20:114</p>
          <h2 id="final-title">Begin today. It’s free.</h2>
          <div className="lp-final-cta">
            <DownloadButton className="lp-dl-xl" />
            <Link to="/signup" className="btn lp-btn-glass lp-btn-lg">Create your account <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <StickyDownload />
      <DownloadSheet />

      <footer className="lp-foot">
        <div className="lp-foot-inner">
          <div><Logo /><p className="muted small">Everything for your Deen, in one place.</p></div>
          <nav aria-label="Footer">
            <a href="#features">Features</a><a href="#stories">Stories</a><a href="#surprise">Daily video</a><a href="#academy">Academy</a><a href="#schools">For schools</a><a href="#install">Download the app</a><a href="#faq">FAQ</a><a href="#contact">Contact</a>
          </nav>
          <p className="muted small">© {BRAND_YEAR} {BRAND} · Quran data from quran.com</p>
        </div>
      </footer>
    </div>
  );
}
