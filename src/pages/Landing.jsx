import { Link } from "react-router-dom";
import { Logo, ThemeToggle } from "../components/Layout.jsx";
import { PILLARS } from "../tabs.js";

// The public front page. Visitors see only this until they log in or sign up.
export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <div className="wrap landing-nav">
          <Logo />
          <nav className="landing-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
          </nav>
          <div className="landing-actions">
            <ThemeToggle />
            <Link to="/login" className="btn btn-ghost hide-sm">Log in</Link>
            <Link to="/signup" className="btn btn-primary">Sign up</Link>
          </div>
        </div>
      </header>

      <main className="wrap landing-main">
        <section className="hero landing-hero">
          <span className="badge">Free and ad-free, in shaa Allah</span>
          <h1>
            Everything for your <span className="accent">Deen</span>, in one place
          </h1>
          <p className="lead">
            Read the Quran, learn from authentic Hadith, keep up your daily adhkar and build Sunnah habits, all in one
            calm app.
          </p>
          <div className="hero-cta">
            <Link to="/signup" className="btn btn-primary">Create a free account</Link>
            <Link to="/login" className="btn btn-ghost">I already have an account</Link>
          </div>

          <figure className="verse">
            <div className="arabic verse-ar" lang="ar" dir="rtl">أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ</div>
            <p className="verse-en">“Unquestionably, by the remembrance of Allah hearts are assured.”</p>
            <figcaption className="verse-ref">Surah Ar-Ra‘d 13:28 · Sahih International</figcaption>
          </figure>
        </section>

        <section id="features" aria-labelledby="features-title">
          <div className="section-head">
            <h2 id="features-title">What you’ll find on DeenHub</h2>
            <p className="muted">Simple tools to help you stay connected to the Quran and Sunnah every day.</p>
          </div>
          <div className="pillars">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <article key={p.path} className="card pillar">
                  <div className="pillar-top">
                    <span className="pillar-icon"><Icon /></span>
                  </div>
                  <h3>{p.label}</h3>
                  <p className="arabic pillar-ar" lang="ar">{p.arabic}</p>
                  <p className="muted">{p.blurb}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="how" aria-labelledby="how-title">
          <div className="section-head">
            <h2 id="how-title">How it works</h2>
            <p className="muted">Getting started takes less than a minute.</p>
          </div>
          <ol className="steps">
            <li className="card"><h3>Create your account</h3><p className="muted">Sign up for free with your name and email.</p></li>
            <li className="card"><h3>Build your routine</h3><p className="muted">Choose what to read, learn and remember each day.</p></li>
            <li className="card"><h3>Grow every day</h3><p className="muted">Tick off your prayers, adhkar and Sunnah habits.</p></li>
          </ol>
        </section>

        <section className="cta-band">
          <h2>Be among the first to join</h2>
          <p>Create your free account and start today.</p>
          <Link to="/signup" className="btn btn-light">Sign up free</Link>
        </section>

        <footer className="foot">
          <span>© 2026 DeenHub</span>
          <span>Made with care for the Ummah</span>
        </footer>
      </main>
    </div>
  );
}
