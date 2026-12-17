import { useCallback, useEffect, useRef, useState } from "react";
import { HallOfFame, PerkName, usePerks } from "./perks.jsx";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { api, countdown, when } from "./api.js";
import { useAuth } from "../state/auth.jsx";
import "./arena.css";
import PageHero from "../components/PageHero.jsx";
import { findMaterial } from "./materials.js";

// Arena tab: live, upcoming and finished competitions.
export default function Arena() {
  return (
    <Routes>
      <Route index element={<List />} />
      <Route path="play/:id" element={<Play />} />
      <Route path="results/:id" element={<Results />} />
    </Routes>
  );
}

function useNow(ms = 1000) {
  const [t, setT] = useState(Date.now());
  useEffect(() => {
    const i = setInterval(() => setT(Date.now()), ms);
    return () => clearInterval(i);
  }, [ms]);
  return t;
}

function List() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const t = useNow();
  useEffect(() => {
    api("/api/competitions").then(setData).catch((e) => setError(e.message));
  }, []);

  const comps = data?.competitions || [];
  const live = comps.filter((c) => c.state === "live" && new Date(c.ends_at) > t);
  const upcoming = comps.filter((c) => c.state === "upcoming");
  const done = comps.filter((c) => c.state === "finished" || c.state === "ended" || (c.state === "live" && new Date(c.ends_at) <= t));

  return (
    <section className="arena">
      <PageHero kicker="Arena" title="Competitions" arabic="المسابقات"
        aside={<div className="xp-pill" title="Your total points"><span>⭐</span><strong>{(user?.xp || 0).toLocaleString("en")}</strong><small>XP</small></div>}>
        Timed quizzes on the Quran, Seerah and more. One attempt each, so make it count.
      </PageHero>

      <Link to="/stories/leaderboard" className="card arena-stories anim-up">
        <span aria-hidden="true">📜⚔️</span>
        <span><b>Weekly story league</b><small className="muted">Beat the boss quiz of each prophet and race your friends. Resets every Monday.</small></span>
        <span aria-hidden="true">→</span>
      </Link>
      {error && <div className="notice" role="alert">{error}</div>}
      {!data && !error && <div className="card arena-skel" />}

      {data && comps.length === 0 && (
        <div className="card center anim-up">
          <p className="arena-empty-icon">🏟️</p>
          <h2>No competitions yet</h2>
          <p className="muted">When the admin opens one, it will show up here.</p>
        </div>
      )}

      {live.length > 0 && <Group title="Live now" items={live} t={t} kind="live" />}
      {upcoming.length > 0 && <Group title="Coming up" items={upcoming} t={t} kind="upcoming" />}
      {done.length > 0 && <Group title="Finished" items={done} t={t} kind="done" />}

      <HallOfFame />

      {data && (
        <div className="card prizes anim-up">
          <h2>Prizes</h2>
          <p className="muted small">Ranked by most correct answers, then by speed. Everyone who plays fairly gets a participation certificate and 10 XP. The top 10 win up to 750 XP, the top 3 a winner certificate, the top 15% a gold frame and exclusive chat emojis for a season, and the top 1% a lifetime place on the Wall of Fame.</p>
          <ol className="prize-list">
            {data.prizes.map((xp, i) => (
              <li key={i}><span>{["🥇", "🥈", "🥉"][i] || `#${i + 1}`}</span><strong>+{xp} XP</strong></li>
            ))}
          </ol>
          {data.plan_prizes?.length > 0 && (
            <>
              <h3 className="plan-prize-h">🎁 Plus prizes</h3>
              <p className="muted small">Winners claim them on the <Link to="/rewards#prizes">My prizes</Link> page. 1st place gets 1 month of Plus free straight away. You get only your best one. (This is separate from the free week every account can try.)</p>
              <ul className="plan-prize-list">
                {data.plan_prizes.map((p, i, all) => {
                  const from = i ? all[i - 1].upTo + 1 : 1;
                  return <li key={p.upTo}><span>{from === p.upTo ? ordinalPlace(p.upTo) : `${ordinalPlace(from)}–${ordinalPlace(p.upTo)}`}</span><strong>{p.label}</strong></li>;
                })}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
}

function Group({ title, items, t, kind }) {
  return (
    <div className="arena-group">
      <h2 className="arena-group-title">{kind === "live" && <span className="live-dot" />}{title}</h2>
      <div className="arena-grid">
        {items.map((c, i) => <CompCard key={c.id} c={c} t={t} kind={kind} i={i} />)}
      </div>
    </div>
  );
}

function CompCard({ c, t, kind, i }) {
  const navigate = useNavigate();
  return (
    <article className={"card comp anim-up comp-" + kind} style={{ "--d": `${i * 70}ms` }}>
      <div className="comp-top">
        <span className={"comp-state " + kind}>{kind === "live" ? "Live" : kind === "upcoming" ? "Soon" : c.state === "finished" ? "Results out" : "Closed"}</span>
        <span className="muted small">{c.questions} questions · {c.seconds_per_question}s each</span>
      </div>
      <h3>{c.title}</h3>
      {c.description && <p className="muted comp-desc">{c.description}</p>}
      {c.materials?.length > 0 && kind !== "done" && <StudyList c={c} />}
      <p className="small comp-time">
        {kind === "live" && <>Ends in <strong>{countdown(new Date(c.ends_at) - t)}</strong></>}
        {kind === "upcoming" && <>Starts in <strong>{countdown(new Date(c.starts_at) - t)}</strong> · {when(c.starts_at)}</>}
        {kind === "done" && <>Ended {when(c.ends_at)} · {c.players} played</>}
      </p>
      {kind === "live" && !c.attempted && (
        <button type="button" className="btn btn-primary btn-block" onClick={() => navigate(`/arena/play/${c.id}`)}>Start now →</button>
      )}
      {kind === "live" && c.in_progress && (
        <button type="button" className="btn btn-primary btn-block" onClick={() => navigate(`/arena/play/${c.id}`)}>Continue (your timer kept running) →</button>
      )}
      {kind === "live" && c.attempted && !c.in_progress && <p className="comp-done">✓ You’ve played. Results come after it closes.</p>}
      {kind === "done" && c.my_score != null && (
        <p className="comp-done">Your score: <strong>{c.my_score}/{c.my_total}</strong>{c.my_rank ? ` · ${c.my_rank}${c.my_rank === 1 ? "st" : c.my_rank === 2 ? "nd" : c.my_rank === 3 ? "rd" : "th"} place` : ""}</p>
      )}
      {c.state === "finished" && <Link to={`/arena/results/${c.id}`} className="btn btn-ghost btn-block">See the top 10</Link>}
      {c.state === "ended" && <p className="muted small">Waiting for the admin to publish results.</p>}
    </article>
  );
}

// Study material picked by the admin: open it to revise, then tick it off.
function StudyList({ c }) {
  const [studied, setStudied] = useState(c.studied || []);
  const [busy, setBusy] = useState("");
  const items = c.materials.map(findMaterial).filter(Boolean);
  if (!items.length) return null;
  const done = items.filter((m) => studied.includes(m.key)).length;
  async function tick(m) {
    setBusy(m.key);
    try {
      const r = await api("/api/competitions/study", { id: c.id, item: m.key, done: !studied.includes(m.key) });
      setStudied(r.studied);
    } catch { /* keep as it was */ } finally { setBusy(""); }
  }
  return (
    <div className="study">
      <div className="study-head">
        <b>📚 Revise first</b>
        <span className={"study-count" + (done === items.length ? " all" : "")}>{done === items.length ? "✓ All revised" : `${done}/${items.length} revised`}</span>
      </div>
      <p className="muted small study-hint">Open each one to revise, then tap its ✓ when you're done.</p>
      <div className="study-bar"><i style={{ width: `${(done / items.length) * 100}%` }} /></div>
      <ul className="study-list">
        {items.map((m) => {
          const on = studied.includes(m.key);
          return (
            <li key={m.key} className={on ? "on" : ""}>
              <Link to={m.to} className="study-open"><span aria-hidden="true">{m.icon}</span><span><b>{m.label}</b><small className="muted">{m.note}</small></span></Link>
              <button type="button" className={"study-tick" + (on ? " on" : "")} disabled={busy === m.key} aria-pressed={on} title={on ? "Revised (tap to undo)" : "Tap when you've revised this"} aria-label={`${m.label}: ${on ? "revised" : "mark as revised"}`} onClick={() => tick(m)}>
                ✓
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// Playing, with anti-cheat. The server sends one question at a time (in this
// player's own shuffled order) and times every answer itself. This screen
// keeps the player in full screen, hides the question when they leave, blocks
// copy/paste/right-click and reports anything suspicious as a flag.
const canFullscreen = () => !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
const isFullscreen = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function enterFullscreen() {
  const el = document.documentElement;
  const go = el.requestFullscreen || el.webkitRequestFullscreen;
  try { return Promise.resolve(go?.call(el, { navigationUI: "hide" })).catch(() => {}); } catch { return Promise.resolve(); }
}
function leaveFullscreen() {
  try { if (isFullscreen()) (document.exitFullscreen || document.webkitExitFullscreen)?.call(document); } catch { /* already out */ }
}

const FLAG_TEXT = {
  fullscreen_exit: "You left full screen.",
  tab_hidden: "You switched away from the competition.",
  window_blur: "You clicked outside the competition window.",
  screenshot_key: "Screenshots aren’t allowed.",
  copy: "Copying isn’t allowed.",
  paste: "Pasting isn’t allowed.",
  devtools: "Developer tools aren’t allowed.",
};

function Play() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [phase, setPhase] = useState("ready"); // ready | playing | done | removed | error
  const [game, setGame] = useState(null);
  const [q, setQ] = useState(null);
  const [left, setLeft] = useState(0);
  const [picked, setPicked] = useState(null);
  const [strikes, setStrikes] = useState(0);
  const [warning, setWarning] = useState("");
  const [away, setAway] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);
  const lastFlag = useRef({});
  const cid = Number(id);

  const report = useCallback((kind, detail = "") => {
    const t = Date.now();
    if (t - (lastFlag.current[kind] || 0) < 1500) return;
    lastFlag.current[kind] = t;
    if (FLAG_TEXT[kind]) setWarning(FLAG_TEXT[kind]);
    api("/api/competitions/flag", { id: cid, kind, detail }).then((r) => {
      if (r.strikes) setStrikes(r.strikes);
      if (r.disqualified) { setPhase("removed"); leaveFullscreen(); }
    }).catch(() => {});
  }, [cid]);

  function show(question) {
    setQ(question);
    setPicked(null);
    setLeft(question.seconds_left);
    busy.current = false;
  }

  async function begin() {
    setError("");
    if (canFullscreen()) await enterFullscreen();
    try {
      const g = await api("/api/competitions/start", { id: cid });
      setGame(g.competition);
      setStrikes(g.strikes || 0);
      setPhase("playing");
      show(g.question);
      if (!canFullscreen()) report("no_fullscreen", navigator.userAgent.slice(0, 120));
      if (window.screen?.isExtended) report("second_screen", "More than one screen is connected");
    } catch (e) {
      leaveFullscreen();
      setError(e.message);
      setPhase(e.code === "removed" ? "removed" : "error");
    }
  }

  async function send(choice) {
    if (busy.current || !q) return;
    busy.current = true;
    setPicked(choice);
    try { navigator.vibrate?.(15); } catch { /* not supported */ }
    try {
      const r = await api("/api/competitions/answer", { id: cid, index: q.index, choice });
      if (r.done) { setPhase("done"); leaveFullscreen(); return; }
      setTimeout(() => show(r.question), choice >= 0 ? 300 : 0);
    } catch (e) {
      if (e.code === "removed") { setPhase("removed"); leaveFullscreen(); return; }
      busy.current = false;
      setWarning(e.message);
    }
  }

  // Countdown; at zero the question counts as unanswered and the next one comes.
  useEffect(() => {
    if (phase !== "playing" || !q || picked !== null) return;
    if (left <= 0) { send(-1); return; }
    const timer = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, left, q, picked]); // eslint-disable-line react-hooks/exhaustive-deps

  // The guard: watches full screen, tab switches, focus, keys, copy and paste.
  useEffect(() => {
    if (phase !== "playing") return;
    const fsOK = canFullscreen();
    const check = () => setAway(document.hidden || !document.hasFocus() || (fsOK && !isFullscreen()));
    const onFs = () => { if (fsOK && !isFullscreen()) report("fullscreen_exit"); check(); };
    const onVis = () => { if (document.hidden) report("tab_hidden"); check(); };
    const onBlur = () => setTimeout(() => {
      if (!document.hidden && !document.hasFocus() && (!fsOK || isFullscreen())) report("window_blur");
      check();
    }, 300);
    const stop = (kind) => (e) => { e.preventDefault(); report(kind); };
    const onKey = (e) => {
      const k = (e.key || "").toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (k === "printscreen" || (e.metaKey && e.shiftKey && ["3", "4", "5", "s"].includes(k))) {
        e.preventDefault();
        try { navigator.clipboard?.writeText(" "); } catch { /* not allowed */ }
        setAway(true);
        setTimeout(check, 1500);
        return report("screenshot_key", e.key);
      }
      if (k === "f12" || (mod && e.shiftKey && ["i", "j", "c"].includes(k))) { e.preventDefault(); return report("devtools", e.key); }
      if (mod && ["c", "x"].includes(k)) { e.preventDefault(); return report("copy"); }
      if (mod && k === "v") { e.preventDefault(); return report("paste"); }
      if (mod && ["p", "s", "u", "a", "f"].includes(k)) { e.preventDefault(); return report("shortcut", e.key); }
    };
    const noRight = (e) => { e.preventDefault(); report("right_click"); };
    const noDefault = (e) => e.preventDefault();
    const warnLeave = (e) => { e.preventDefault(); e.returnValue = ""; };

    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", check);
    document.addEventListener("keydown", onKey, true);
    const onKeyUp = (e) => { if (e.key === "PrintScreen") onKey(e); };
    document.addEventListener("keyup", onKeyUp, true);
    const onCopy = stop("copy"), onPaste = stop("paste");
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCopy);
    document.addEventListener("paste", onPaste);
    document.addEventListener("contextmenu", noRight);
    document.addEventListener("selectstart", noDefault);
    document.addEventListener("dragstart", noDefault);
    window.addEventListener("beforeunload", warnLeave);
    document.body.classList.add("exam-mode");
    check();
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("webkitfullscreenchange", onFs);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", check);
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("keyup", onKeyUp, true);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCopy);
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("contextmenu", noRight);
      document.removeEventListener("selectstart", noDefault);
      document.removeEventListener("dragstart", noDefault);
      window.removeEventListener("beforeunload", warnLeave);
      document.body.classList.remove("exam-mode");
    };
  }, [phase, report]);

  useEffect(() => () => leaveFullscreen(), []);

  if (phase === "ready" || phase === "error") {
    return (
      <section className="arena play">
        <div className="card play-intro anim-up">
          <p className="arena-empty-icon">🛡️</p>
          <h1>Ready?</h1>
          <p className="muted">You get <strong>one attempt</strong>. Questions come one at a time with a short timer, in your own random order.</p>
          <ul className="play-rules">
            <li>The quiz runs in <strong>full screen</strong>. Leaving it hides the question, but your timer keeps going.</li>
            <li>Switching tabs or apps, copying, pasting and screenshots are <strong>logged and the admin is alerted</strong>.</li>
            <li>Too many warnings and you can be removed, with no certificate.</li>
          </ul>
          {error && <div className="notice" role="alert">{error}</div>}
          {phase === "ready" ? (
            <button type="button" className="btn btn-primary btn-block btn-shine" onClick={begin}>Enter full screen and start</button>
          ) : (
            <Link to="/arena" className="btn btn-ghost btn-block">Back to the Arena</Link>
          )}
        </div>
      </section>
    );
  }

  if (phase === "done" || phase === "removed") {
    return (
      <section className="arena play">
        <div className="card play-intro anim-up">
          {phase === "done" ? (
            <>
              <p className="arena-empty-icon pop">🎉</p>
              <h1>Done!</h1>
              <p className="muted">Your answers are saved. Rankings, certificates and prizes come when the admin releases the rewards after the competition closes.</p>
            </>
          ) : (
            <>
              <p className="arena-empty-icon">⛔</p>
              <h1>Removed</h1>
              <p className="muted">You were removed from this competition after too many warnings. If you think this is a mistake, contact the admin from the Help page.</p>
            </>
          )}
          <button type="button" className="btn btn-primary btn-block" onClick={() => navigate("/arena")}>Back to the Arena</button>
        </div>
      </section>
    );
  }

  if (!q) return null;
  const secs = game.seconds_per_question;
  const mark = `${user?.name || ""} · ${user?.deen_id || ""}`;
  return (
    <section className="arena play exam" onCopy={(e) => e.preventDefault()}>
      <div className="play-head">
        <strong>{game.title}</strong>
        <span className="muted">Question {q.index + 1} of {q.total}</span>
        {strikes > 0 && <span className="strikes" title="Warnings">⚠️ {strikes}{game.max_strikes ? ` / ${game.max_strikes}` : ""}</span>}
      </div>
      <div className="play-progress"><span style={{ width: `${(q.index / q.total) * 100}%` }} /></div>
      <div key={q.index} className="card play-card">
        <div className="watermark" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i}>{mark}</span>)}</div>
        <div className={"timer" + (left <= 3 ? " low" : "")} style={{ "--p": left / secs }}><span>{left}</span></div>
        <h2 className="play-q">{q.text}</h2>
        <div className="options">
          {q.options.map((o, i) => (
            <button key={i} type="button" className={"option" + (picked === i ? " picked" : "")} disabled={picked !== null} onClick={() => send(i)} style={{ "--d": `${i * 60}ms` }}>
              <span className="option-key">{String.fromCharCode(65 + i)}</span>{o}
            </button>
          ))}
        </div>
      </div>
      {warning && !away && (
        <div className="notice exam-warn" role="alert" onAnimationEnd={() => setWarning("")}>⚠️ {warning} The admin has been told.</div>
      )}
      {away && (
        <div className="exam-cover" role="alertdialog" aria-label="Return to the competition">
          <div className="card">
            <p className="arena-empty-icon">🛡️</p>
            <h2>Come back to the quiz</h2>
            <p className="muted">The question is hidden while you’re away. <strong>Your timer is still running</strong> and this was logged for the admin.</p>
            <button type="button" className="btn btn-primary btn-block" onClick={async () => { if (canFullscreen()) await enterFullscreen(); window.focus(); setAway(document.hidden || (canFullscreen() && !isFullscreen())); }}>
              {canFullscreen() ? "Return to full screen" : "Continue"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function Results() {
  const { id } = useParams();
  const perks = usePerks();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api(`/api/competitions/leaderboard?id=${Number(id)}`).then(setData).catch((e) => setError(e.message));
  }, [id]);
  return (
    <section className="arena">
      <Link to="/arena" className="q-back">← Arena</Link>
      {error && <div className="notice" role="alert">{error}</div>}
      {data && (
        <>
          <header className="anim-up">
            <span className="badge">🏆 Final results</span>
            <h1>{data.competition.title}</h1>
            <p className="muted">{data.players} {data.players === 1 ? "player" : "players"} took part</p>
          </header>
          {data.top.length >= 1 && (
            <div className="podium anim-up">
              {[1, 0, 2].map((i) => data.top[i] && (
                <div key={i} className={"podium-step p" + (i + 1)} style={{ "--d": `${(2 - i) * 150}ms` }}>
                  <span className="podium-medal">{["🥇", "🥈", "🥉"][i]}</span>
                  <strong><PerkName map={perks} userId={data.top[i].user_id}>{data.top[i].name}</PerkName></strong>
                  <span className="small">{data.top[i].score}/{data.top[i].total}</span>
                  <div className="podium-block">{i + 1}</div>
                </div>
              ))}
            </div>
          )}
          <div className="card">
            <table className="table board">
              <thead><tr><th>#</th><th>Name</th><th>Score</th><th>XP</th><th>Prize</th></tr></thead>
              <tbody>
                {data.top.map((r) => (
                  <tr key={r.rank}><td>{r.rank}</td><td><PerkName map={perks} userId={r.user_id}>{r.name}</PerkName></td><td>{r.score}/{r.total}</td><td>+{r.xp}</td><td className="small">{r.plan_prize || ""}</td></tr>
                ))}
              </tbody>
            </table>
            {data.top.length === 0 && <p className="muted">Nobody took part in this one.</p>}
          </div>
        </>
      )}
    </section>
  );
}

const ordinalPlace = (n) => n + (n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th");
