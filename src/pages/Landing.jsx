import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Logo, ThemeToggle } from "../components/Layout.jsx";
import { PILLARS } from "../tabs.js";
import "./landing.css";
import "../desk/desk.css";
import ContactForm from "../desk/ContactForm.jsx";

const WORDS = ["Deen", "Quran", "Salah", "Adhkar", "Sunnah"];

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
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="rotator" aria-label={WORDS[0]}>
      <span key={i} className="accent rot-word" aria-hidden="true">{WORDS[i]}</span>
    </span>
  );
}

// A number that counts up when it scrolls into view.
function CountUp({ to, label }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    let raf;
    const run = () => {
      const start = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - start) / 1400);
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
      <span className="lp-stat-num">{n}</span>
      <span className="muted">{label}</span>
    </div>
  );
}

// The animated phone in the hero: it cycles through three little screens.
function PhoneDemo() {
  const [screen, setScreen] = useState(0);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setScreen((s) => (s + 1) % 3), 4200);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (screen !== 1) return;
    setCount(0);
    const t = setInterval(() => setCount((c) => Math.min(33, c + 1)), 110);
    return () => clearInterval(t);
  }, [screen]);

  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="phone-tabs">
          {["Quran", "Tasbih", "Sunnah"].map((t, i) => (
            <span key={t} className={i === screen ? "on" : ""}>{t}</span>
          ))}
        </div>
        {screen === 0 && (
          <div className="ps ps-quran" key="q">
            <p className="ps-kicker">Surah Al-Fatihah · 1</p>
            <p className="arabic ps-ar">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
            <div className="ps-wave">{Array.from({ length: 18 }, (_, i) => <span key={i} style={{ "--i": i }} />)}</div>
            <p className="ps-sub">Mishary Rashid Alafasy</p>
          </div>
        )}
        {screen === 1 && (
          <div className="ps ps-tasbih" key="t">
            <p className="arabic ps-ar">سُبْحَانَ اللَّهِ</p>
            <div className="ps-counter" style={{ "--p": count / 33 }}>
              <span>{count}</span>
            </div>
            <p className="ps-sub">{count === 33 ? "MashaAllah! ✨" : "Tap to count"}</p>
          </div>
        )}
        {screen === 2 && (
          <div className="ps ps-sunnah" key="s">
            {["Say Bismillah before eating", "Smile at your brother", "Make wudu before sleep", "Drink while sitting"].map((t, i) => (
              <div key={t} className="ps-check" style={{ "--i": i }}><span className="ps-box">✓</span>{t}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Card that glows where the mouse is.
function GlowCard({ children, className = "", style }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return <article className={"card glow " + className} style={style} onMouseMove={onMove}>{children}</article>;
}

// The public front page. Visitors see only this until they log in or sign up.
export default function Landing() {
  useReveal();
  return (
    <div className="landing lp">
      <div className="lp-bg" aria-hidden="true">
        <span className="orb o1" /><span className="orb o2" /><span className="orb o3" />
        <svg className="lp-star" viewBox="0 0 200 200">
          <g fill="none" stroke="currentColor" strokeWidth="0.8">
            <rect x="50" y="50" width="100" height="100" />
            <rect x="50" y="50" width="100" height="100" transform="rotate(45 100 100)" />
            <circle cx="100" cy="100" r="36" />
            <circle cx="100" cy="100" r="82" />
          </g>
        </svg>
      </div>

      <header className="landing-header">
        <div className="wrap landing-nav">
          <Logo />
          <nav className="landing-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="landing-actions">
            <ThemeToggle />
            <Link to="/login" className="btn btn-ghost hide-sm">Log in</Link>
            <Link to="/signup" className="btn btn-primary">Sign up</Link>
          </div>
        </div>
      </header>

      <main className="wrap landing-main">
        <section className="lp-hero">
          <div className="lp-hero-text">
            <span className="badge lp-badge"><span className="dot" /> Free and ad-free, in shaa Allah</span>
            <h1>
              Everything for your <RotatingWord />,<br />in one place
            </h1>
            <p className="lead">
              Read and listen to the Quran, learn from authentic Hadith, keep up your daily adhkar and build Sunnah
              habits, all in one calm, beautiful app.
            </p>
            <div className="hero-cta">
              <Link to="/signup" className="btn btn-primary btn-shine">Create a free account →</Link>
              <Link to="/login" className="btn btn-ghost">Log in</Link>
            </div>
          </div>
          <div className="lp-hero-art">
            <PhoneDemo />
            <div className="float-chip c1">🕌 5/5 prayers today</div>
            <div className="float-chip c2">📖 Ayah 255 bookmarked</div>
            <div className="float-chip c3">📿 33 × SubhanAllah</div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track arabic">
            {Array.from({ length: 2 }, (_, k) => (
              <span key={k}>القرآن الكريم ۞ الحديث الشريف ۞ الأذكار ۞ السنة النبوية ۞ الدعاء ۞ التسبيح ۞ </span>
            ))}
          </div>
        </div>

        <section className="lp-stats reveal">
          <CountUp to={114} label="Surahs with audio" />
          <CountUp to={30} label="Juz" />
          <CountUp to={6} label="Hadith collections" />
          <CountUp to={22} label="Daily sunnahs" />
        </section>

        <figure className="verse reveal">
          <div className="arabic verse-ar" lang="ar" dir="rtl">أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ</div>
          <p className="verse-en">“Unquestionably, by the remembrance of Allah hearts are assured.”</p>
          <figcaption className="verse-ref">Surah Ar-Ra‘d 13:28 · Sahih International</figcaption>
        </figure>

        <section id="features" aria-labelledby="features-title">
          <div className="section-head center reveal">
            <h2 id="features-title">What you’ll find on DeenHub</h2>
            <p className="muted">Simple tools to help you stay connected to the Quran and Sunnah every day.</p>
          </div>
          <div className="lp-features">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <GlowCard key={p.path} className="pillar reveal" style={{ "--d": `${i * 80}ms` }}>
                  <div className="pillar-top">
                    <span className="pillar-icon"><Icon /></span>
                    {!p.live && <span className="soon">Soon</span>}
                  </div>
                  <h3>{p.label}</h3>
                  <p className="arabic pillar-ar" lang="ar">{p.arabic}</p>
                  <p className="muted">{p.blurb}</p>
                </GlowCard>
              );
            })}
          </div>
        </section>

        <section id="how" aria-labelledby="how-title">
          <div className="section-head center reveal">
            <h2 id="how-title">How it works</h2>
            <p className="muted">Getting started takes less than a minute.</p>
          </div>
          <ol className="steps lp-steps">
            {[
              ["Create your account", "Sign up for free with your name and email."],
              ["Build your routine", "Choose what to read, learn and remember each day."],
              ["Grow every day", "Tick off your prayers, adhkar and Sunnah habits."],
            ].map(([h, t], i) => (
              <li key={h} className="card reveal" style={{ "--d": `${i * 120}ms` }}>
                <h3>{h}</h3>
                <p className="muted">{t}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="lp-contact" aria-labelledby="contact-title">
          <div className="reveal">
            <h2 id="contact-title">Get in touch</h2>
            <p className="muted">Questions, ideas, or want to help build DeenHub? Send us a message and we'll get back to you, in shaa Allah.</p>
          </div>
          <div className="card reveal" style={{ "--d": "100ms" }}><ContactForm /></div>
        </section>

        <section className="cta-band lp-cta reveal">
          <h2>Start your journey today</h2>
          <p>Create your free account in less than a minute.</p>
          <Link to="/signup" className="btn btn-light btn-shine">Sign up free</Link>
        </section>

        <footer className="foot">
          <span>© 2026 DeenHub</span>
          <span>Made with care for the Ummah</span>
        </footer>
      </main>
    </div>
  );
}
