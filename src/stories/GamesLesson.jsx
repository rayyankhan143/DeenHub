// Games that teach the lesson of the chapter, not just tapping: real choices,
// building a du'a word by word, Ibrahim's reasoning under the sky, Hajar's
// running between Safa and Marwah, and sharing the water with the she-camel.
// Every game ends with what it teaches. The XP still comes from the quiz.
import { useEffect, useRef, useState } from "react";
import { Hud, Intro, Over, shuffle, starsFor, useBest, useCountdown } from "./GameKit.jsx";

// "What would you do?": everyday situations with the story's lesson in them.
// rounds: [{ q, options: [[text, good, why]] }]. 15 seconds a question;
// quick right answers and streaks score more.
const Q_TIME = 15;
export function ChoiceGame({ title, sub, rounds, onDone }) {
  const [phase, setPhase] = useState("intro");
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [good, setGood] = useState(0);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [opts, setOpts] = useState([]);
  const [best, submit] = useBest(`choice-${title}-${rounds[0].q.slice(0, 20)}`);
  const [result, setResult] = useState(null);
  const [left, setLeft] = useCountdown(Q_TIME, phase === "play" && !pick, () => choose(["(time ran out)", false, null]));
  const r = rounds[i];
  const start = () => { setI(0); setPick(null); setGood(0); setStreak(0); setScore(0); setOpts(shuffle(rounds[0].options)); setLeft(Q_TIME); setResult(null); setPhase("play"); };
  function choose(o) {
    if (pick) return;
    setPick(o);
    if (o[1]) { setGood((g) => g + 1); setScore((sc) => sc + 100 + Math.round(left * 8) + streak * 25); setStreak((x) => x + 1); } else setStreak(0);
  }
  const next = () => {
    if (i + 1 >= rounds.length) {
      setResult({ stars: starsFor(score, [rounds.length * 80, rounds.length * 130, rounds.length * 165]), isNew: submit(score) });
      setPhase("over"); return;
    }
    setOpts(shuffle(rounds[i + 1].options)); setI(i + 1); setPick(null); setLeft(Q_TIME);
  };
  if (phase === "intro") {
    return <div className="gm"><Intro title={title} sub={sub} best={best} onStart={start}
      how={[`${rounds.length} real-life situations, ${Q_TIME} seconds each`, "Pick what the believers in the story would do", "Fast right answers and streaks score more points"]} /></div>;
  }
  if (phase === "over") {
    return (
      <div className="gm">
        <Over title={`${good} of ${rounds.length} wise choices`} line={good === rounds.length ? "Ma shaa Allah, you chose like the believers in the story." : "Every wrong choice here is a lesson learned. That is what the stories are for."}
          score={score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(good)} />
      </div>
    );
  }
  return (
    <div className="gm">
      <Hud items={[["Question", `${i + 1}/${rounds.length}`], ["Score", score], ["Streak", streak > 1 ? `🔥 ${streak}` : streak], ["Time", `${Math.ceil(left)}s`, left < 5 && !pick ? "warn" : ""]]} />
      <div className="gk-bar"><i style={{ width: `${(left / Q_TIME) * 100}%` }} /></div>
      <p className="gc-q">{r.q}</p>
      <div className="gc-opts">
        {opts.map((o) => (
          <button key={o[0]} type="button" className={"gc-opt" + (pick ? (o[1] ? " ok" : pick === o ? " no" : " dim") : "")} onClick={() => choose(o)} disabled={!!pick && pick !== o && !o[1]}>
            {o[0]}
          </button>
        ))}
      </div>
      {pick && (
        <div className={"gc-why" + (pick[1] ? " ok" : "")}>
          <b>{pick[1] ? "✓ Yes." : pick[2] === null ? "Time's up." : "Not quite."}</b> {(pick[1] && pick[2]) || rounds[i].options.find((o) => o[1])[2]}
          <button type="button" className="btn btn-gold btn-sm" onClick={next}>{i + 1 < rounds.length ? "Next →" : "See how you did →"}</button>
        </div>
      )}
    </div>
  );
}

// Build a du'a (or an ayah) word by word, in order. words: [[arabic, meaning]].
// Against the clock: every wrong tile costs 3 seconds.
export function WordsGame({ title, sub, words, say, meaning, onDone }) {
  const total = 12 + words.length * 5;
  const [phase, setPhase] = useState("intro");
  const [deck, setDeck] = useState([]);
  const [placed, setPlaced] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [slips, setSlips] = useState(0);
  const [best, submit] = useBest(`words-${say}`);
  const [result, setResult] = useState(null);
  const [left, setLeft] = useCountdown(total, phase === "play", () => { setResult({ won: false, score: 0, stars: 0 }); setPhase("over"); });
  const start = () => { setDeck(shuffle(words.map((w, i) => ({ w, i })))); setPlaced([]); setSlips(0); setLeft(total); setResult(null); setPhase("play"); };
  const tap = (c) => {
    if (phase !== "play" || placed.includes(c.i)) return;
    if (c.i === placed.length) {
      const p = [...placed, c.i]; setPlaced(p);
      if (p.length === words.length) {
        const score = Math.round(left * 10) + words.length * 50 - slips * 30;
        setResult({ won: true, score, stars: slips === 0 && left > total / 2 ? 3 : slips <= 1 ? 2 : 1, isNew: submit(score) });
        setPhase("over");
      }
    } else { setWrong(c.i); setSlips((x) => x + 1); setLeft((l) => Math.max(0, l - 3)); setTimeout(() => setWrong(null), 500); }
  };
  if (phase === "intro") {
    return <div className="gm"><Intro title={title} sub={sub} best={best} onStart={start}
      how={["Build it word by word, from the first word (right to left)", "You only get the meaning of the next word as a clue", `${total} seconds. A wrong tile costs 3 seconds`]} /></div>;
  }
  const done = placed.length === words.length;
  const pct = (placed.length / words.length) * 100;
  return (
    <div className="gm">
      <Hud items={[["Words", `${placed.length}/${words.length}`], ["Slips", slips], ["Time", `${Math.ceil(left)}s`, left < 8 ? "warn" : ""]]} />
      <div className="gk-bar"><i style={{ width: `${(left / total) * 100}%` }} /></div>
      <div className="gw-built" dir="rtl" lang="ar">
        {placed.map((i) => <span key={i} className="arabic gw-word in">{words[i][0]}</span>)}
        {!done && <span className="gw-slot">؟</span>}
      </div>
      <div className="gw-wall" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
      {phase === "play" ? (
        <>
          <p className="gw-hint">Next word means: <b>“{words[placed.length][1]}”</b></p>
          <div className="gw-deck">
            {deck.map((c) => (
              <button key={c.i} type="button" className={"gw-tile" + (placed.includes(c.i) ? " used" : "") + (wrong === c.i ? " wrong" : "")} onClick={() => tap(c)} disabled={placed.includes(c.i)}>
                <span className="arabic" lang="ar">{c.w[0]}</span>
              </button>
            ))}
          </div>
        </>
      ) : result && (
        <>
          <div className="gc-why ok"><b>{say}</b> {meaning}</div>
          <Over title={result.won ? "You built it" : "Out of time"} score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(placed.length)} />
        </>
      )}
    </div>
  );
}

// Ibrahim under the night sky (6:76-79): each thing rises and then sets.
const SKY = [
  { e: "⭐", name: "a star", when: "the night covered him", end: "I do not love things that disappear." },
  { e: "🌙", name: "the moon", when: "he saw the moon rising", end: "Unless my Lord guides me, I will be among those who are lost." },
  { e: "☀️", name: "the sun", when: "he saw the sun rising, bigger than all", end: "O my people, I am free from what you join with Allah." },
];
export function ReasonGame({ onDone }) {
  const [i, setI] = useState(0);
  const [stage, setStage] = useState("rise"); // rise | ask | set | why
  const [pick, setPick] = useState(null);
  const s = SKY[i];
  useEffect(() => {
    if (stage !== "rise") return;
    const t = setTimeout(() => setStage("ask"), 1600);
    return () => clearTimeout(t);
  }, [stage, i]);
  const answer = (yes) => { setPick(yes); setStage("set"); setTimeout(() => setStage("why"), 1700); };
  const next = () => { if (i + 1 < SKY.length) { setI(i + 1); setStage("rise"); setPick(null); } else setI(SKY.length); };
  if (i >= SKY.length) {
    return (
      <div className="gm">
        <p className="gm-title">The One who never sets</p>
        <div className="gr-sky end"><span className="gr-glow" /></div>
        <p className="arabic gw-built" dir="rtl" lang="ar">إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا</p>
        <p className="gm-sub" style={{ textAlign: "center" }}>“I have turned my face to the One who created the heavens and the earth.” (6:79) Everything we can see comes and goes. Allah is always there.</p>
        <button type="button" className="btn btn-gold" onClick={() => onDone(3)}>Continue →</button>
      </div>
    );
  }
  return (
    <div className="gm">
      <p className="gm-title">Think like Ibrahim</p>
      <p className="gm-sub">His people worshipped the stars, the moon and the sun. Ibrahim showed them, step by step, why none of these can be God.</p>
      <div className="gr-sky">
        <span key={i + stage} className={"gr-body " + (stage === "rise" ? "rise" : stage === "ask" ? "up" : "set")}>{s.e}</span>
        <span className="gr-hill" />
      </div>
      {stage === "ask" && (
        <>
          <p className="gc-q">When {s.when}, his people said: this is our lord. Watch it. Can {s.name} be the Lord who looks after us?</p>
          <div className="gc-opts two">
            <button type="button" className="gc-opt" onClick={() => answer(true)}>It's {i === 2 ? "huge and bright" : "beautiful"}, maybe</button>
            <button type="button" className="gc-opt" onClick={() => answer(false)}>Let's see if it stays</button>
          </div>
        </>
      )}
      {stage === "set" && <p className="gc-q">…and it sets. It's gone.</p>}
      {stage === "why" && (
        <div className={"gc-why" + (pick ? "" : " ok")}>
          <b>{pick ? "Look again: it disappeared." : "✓ Wise."}</b> When it set, Ibrahim said: “{s.end}” The Lord never sets, never sleeps and never leaves us.
          <button type="button" className="btn btn-gold btn-sm" onClick={next}>{i + 1 < SKY.length ? "Keep watching the sky →" : "So who is the Lord? →"}</button>
        </div>
      )}
    </div>
  );
}

// Hajar runs seven times between Safa and Marwah, then Zamzam springs up.
// Run by tapping left and right in turn (or ← →); the thirst bar keeps
// dropping, so keep a steady rhythm. Same key twice = a stumble.
const LOOK = ["Is anyone there?", "Nobody yet…", "Still no one.", "Keep going, Allah will not neglect us.", "Look again…", "Nothing… but don't give up.", "Listen! A sound…"];
export function SaiGame({ onDone }) {
  const [phase, setPhase] = useState("intro");
  const [pos, setPos] = useState(0); // 0..1 across the valley
  const [runs, setRuns] = useState(0);
  const [water, setWater] = useState(100);
  const [stumble, setStumble] = useState(false);
  const [best, submit] = useBest("sai", true);
  const [result, setResult] = useState(null);
  const lastFoot = useRef(null);
  const t0 = useRef(0);
  const st = useRef({ pos: 0, runs: 0 });
  const start = () => { st.current = { pos: 0, runs: 0 }; setPos(0); setRuns(0); setWater(100); lastFoot.current = null; t0.current = performance.now(); setResult(null); setPhase("play"); };
  useEffect(() => {
    if (phase !== "play") return;
    const t = setInterval(() => setWater((w) => {
      const n = w - 0.55 - st.current.runs * 0.06;
      if (n <= 0) { setResult({ won: false, runs: st.current.runs, stars: 0 }); setPhase("over"); return 0; }
      return n;
    }), 100);
    return () => clearInterval(t);
  }, [phase]);
  const step = (foot) => {
    if (phase !== "play") return;
    if (foot === lastFoot.current) { setStumble(true); setTimeout(() => setStumble(false), 300); st.current.pos = Math.max(0, st.current.pos - 0.04); setPos(st.current.pos); return; }
    lastFoot.current = foot;
    const goingRight = st.current.runs % 2 === 0;
    st.current.pos += 0.055;
    if (st.current.pos >= 1) {
      st.current.pos = 0; st.current.runs += 1; setRuns(st.current.runs); setWater((w) => Math.min(100, w + 6));
      if (st.current.runs >= 7) {
        const t = Math.round((performance.now() - t0.current) / 100) / 10;
        setResult({ won: true, t, stars: starsFor(t, [40, 30, 23], true), isNew: submit(t) }); setPhase("over");
      }
    }
    setPos(st.current.pos);
    return goingRight;
  };
  useEffect(() => {
    if (phase !== "play") return;
    const k = (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); step(e.key === "ArrowLeft" ? "L" : "R"); } };
    window.addEventListener("keydown", k, true);
    return () => window.removeEventListener("keydown", k, true);
  });
  if (phase === "intro") {
    return <div className="gm"><Intro title="Safa and Marwah" best={best} unit="s" onStart={start}
      sub="The water has run out and baby Isma'il is thirsty. Run with Hajar between the two hills, seven times, before the thirst bar runs out."
      how={["Tap the two foot buttons in turn: left, right, left, right (or ← →)", "The same foot twice makes you stumble back", "Each run you finish gives back a little water. 7 runs"]} /></div>;
  }
  const goingRight = runs % 2 === 0;
  const x = goingRight ? pos : 1 - pos;
  return (
    <div className="gm">
      <Hud items={[["Runs", `${Math.min(runs, 7)}/7`], ["Water", `${Math.round(water)}%`, water < 25 ? "warn" : ""], ["", phase === "play" ? LOOK[Math.min(runs, 6)] : ""]]} />
      <div className="gk-bar water"><i style={{ width: `${water}%` }} /></div>
      <div className="gs-valley">
        <span className="gs-hill l static">Safa<br /><small>الصفا</small></span>
        <span className="gs-hill r static">Marwah<br /><small>المروة</small></span>
        <span className={"gs-hajar" + (phase === "play" ? " run" : "") + (stumble ? " stumble" : "")} style={{ left: `${14 + x * 72}%`, transform: goingRight ? undefined : "scaleX(-1)" }} aria-hidden="true" />
        <span className="gs-baby" aria-hidden="true" />
        {result?.won && <span className="gs-spring" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ "--dx": `${(i - 4.5) * 14}px`, animationDelay: `${i * 0.12}s` }} />)}</span>}
      </div>
      {phase === "play" && (
        <div className="gk-feet">
          <button type="button" className={"gk-foot" + (lastFoot.current === "L" ? " used" : "")} onPointerDown={(e) => { e.preventDefault(); step("L"); }}>🦶 Left</button>
          <button type="button" className={"gk-foot" + (lastFoot.current === "R" ? " used" : "")} onPointerDown={(e) => { e.preventDefault(); step("R"); }}>Right 🦶</button>
        </div>
      )}
      {phase === "over" && result && (
        <>
          {result.won && <div className="gc-why ok"><b>Zamzam!</b> After her seventh run an angel struck the ground, and water gushed out. Hajar trusted Allah and still did everything she could. Every pilgrim walks these same seven times in Hajj and 'Umrah, remembering her.</div>}
          <Over title={result.won ? "Seven runs" : "Too thirsty"} line={result.won ? null : `You made ${result.runs} runs. Keep a steady rhythm.`} score={result.won ? result.t : result.runs} unit={result.won ? "s" : " runs"}
            stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(7)} />
        </>
      )}
    </div>
  );
}

// Share the water, day by day, as Salih told them (26:155, 54:28), and
// don't touch the she-camel with harm. The days go faster and faster, and
// the buttons swap places.
const TEMPT = ["Take her day too", "Chase her away", "Nobody will notice", "Everyone else is doing it", "Just this once", "Hurt the camel"];
export function TurnsGame({ onDone, days = 14 }) {
  const [phase, setPhase] = useState("intro");
  const [day, setDay] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [flash, setFlash] = useState("");
  const [order, setOrder] = useState(["camel", "people", "harm"]);
  const [best, submit] = useBest("turns");
  const [result, setResult] = useState(null);
  const limit = Math.max(1.3, 3.4 - day * 0.16);
  const [left, setLeft] = useCountdown(limit, phase === "play", () => choose("late"));
  const whose = day % 2 === 0 ? "camel" : "people";
  const start = () => { setDay(0); setLives(3); setScore(0); setFlash(""); setOrder(shuffle(["camel", "people", "harm"])); setLeft(3.4); setResult(null); setPhase("play"); };
  function choose(who) {
    if (phase !== "play") return;
    let lv = lives, sc = score;
    if (who === whose) { sc = score + 50 + Math.round(left * 30); setScore(sc); setFlash(""); }
    else { lv = lives - 1; setLives(lv); setFlash(who === "harm" ? "That is exactly what Salih warned them against." : who === "late" ? "Too slow! The promise has a time." : "Not today: the water is shared, a day each."); }
    if (lv <= 0 || day + 1 >= days) {
      const won = lv > 0;
      setResult({ won, stars: won ? (lv === 3 ? 3 : lv === 2 ? 2 : 1) : 0, isNew: won && submit(sc) });
      setPhase("over"); return;
    }
    setDay(day + 1); setOrder(shuffle(["camel", "people", "harm"])); setLeft(Math.max(1.3, 3.4 - (day + 1) * 0.16));
  }
  const LABEL = { camel: "🐪 The she-camel drinks", people: "👥 The people drink", harm: `😈 ${TEMPT[day % TEMPT.length]}` };
  if (phase === "intro") {
    return <div className="gm"><Intro title="A day each" best={best} onStart={start}
      sub="“She has a day to drink, and you have a day to drink, each on a known day.” Keep the promise for 14 days."
      how={["Each day, pick whose turn it is at the well, fast", "The days get shorter, and the buttons swap places", "Wrong turn, too slow, or harming the camel = lose a life (3 lives)"]} /></div>;
  }
  return (
    <div className="gm">
      <Hud items={[["Day", `${Math.min(day + 1, days)}/${days}`], ["Score", score], ["Lives", "❤".repeat(Math.max(0, lives))]]} />
      <div className="gt-days">{Array.from({ length: days }, (_, i) => <span key={i} className={i < day ? "on" : i === day ? "now" : ""}>{i % 2 === 0 ? "🐪" : "👥"}</span>)}</div>
      {phase === "play" && (
        <>
          <div className="gk-bar"><i style={{ width: `${(left / limit) * 100}%`, transition: "none" }} /></div>
          <div className="gc-opts">
            {order.map((o) => <button key={o} type="button" className={"gc-opt" + (o === "harm" ? " tempt" : "")} onClick={() => choose(o)}>{LABEL[o]}</button>)}
          </div>
          {flash && <p className="gc-why">{flash}</p>}
        </>
      )}
      {phase === "over" && result && (
        <>
          {result.won && <div className="gc-why ok"><b>Promise kept.</b> The she-camel was a test: would they keep a simple promise to Allah? A believer keeps their word, even when nobody is watching.</div>}
          <Over title={result.won ? "Promise kept" : "The promise was broken"} line={result.won ? null : flash} score={score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(day)} />
        </>
      )}
    </div>
  );
}

// Shown after every game: what the chapter teaches.
export function LessonCard({ lesson, onDone }) {
  return (
    <div className="gm pl-result">
      <span className="pl-seal" aria-hidden="true">✦</span>
      <p className="gm-title">The lesson</p>
      <p className="gl-text">{lesson.text}</p>
      {lesson.ar && <p className="arabic gl-ar" dir="rtl" lang="ar">{lesson.ar}</p>}
      {lesson.ref && <p className="muted gl-ref">{lesson.ref}</p>}
      <button type="button" className="btn btn-gold" onClick={onDone}>Take the quiz →</button>
    </div>
  );
}
