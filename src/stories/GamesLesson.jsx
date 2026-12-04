// Games that teach the lesson of the chapter, not just tapping: real choices,
// building a du'a word by word, Ibrahim's reasoning under the sky, Hajar's
// running between Safa and Marwah, and sharing the water with the she-camel.
// Every game ends with what it teaches. The XP still comes from the quiz.
import { useEffect, useState } from "react";

const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// "What would you do?": everyday situations with the story's lesson in them.
// rounds: [{ q, options: [[text, good, why]] }]
export function ChoiceGame({ title, sub, rounds, onDone }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [good, setGood] = useState(0);
  const [opts, setOpts] = useState(() => shuffle(rounds[0].options));
  const r = rounds[i];
  const choose = (o) => { if (pick) return; setPick(o); if (o[1]) setGood((g) => g + 1); };
  const next = () => {
    if (i + 1 >= rounds.length) { setI(rounds.length); return; }
    setOpts(shuffle(rounds[i + 1].options)); setI(i + 1); setPick(null);
  };
  if (i >= rounds.length) {
    return (
      <div className="gm">
        <p className="gm-title">{title}</p>
        <p className="gm-big" style={{ textAlign: "center" }}>{good} of {rounds.length} wise choices</p>
        <p className="gm-sub" style={{ textAlign: "center" }}>{good === rounds.length ? "Ma shaa Allah, you chose like the believers in the story." : "Every wrong choice here is a lesson learned. That is what the stories are for."}</p>
        <button type="button" className="btn btn-gold" onClick={() => onDone(good)}>Continue →</button>
      </div>
    );
  }
  return (
    <div className="gm">
      <p className="gm-title">{title}</p>
      <p className="gm-sub">{sub} <b>{i + 1}/{rounds.length}</b></p>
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
          <b>{pick[1] ? "✓ Yes." : "Not quite."}</b> {pick[2] || rounds[i].options.find((o) => o[1])[2]}
          <button type="button" className="btn btn-gold btn-sm" onClick={next}>{i + 1 < rounds.length ? "Next →" : "See how you did →"}</button>
        </div>
      )}
    </div>
  );
}

// Build a du'a (or an ayah) word by word, in order. words: [[arabic, meaning]].
export function WordsGame({ title, sub, words, say, meaning, onDone }) {
  const [deck] = useState(() => shuffle(words.map((w, i) => ({ w, i }))));
  const [placed, setPlaced] = useState([]);
  const [wrong, setWrong] = useState(null);
  const tap = (c) => {
    if (placed.includes(c.i)) return;
    if (c.i === placed.length) setPlaced((p) => [...p, c.i]);
    else { setWrong(c.i); setTimeout(() => setWrong(null), 500); }
  };
  const done = placed.length === words.length;
  const pct = (placed.length / words.length) * 100;
  return (
    <div className="gm">
      <p className="gm-title">{title}</p>
      <p className="gm-sub">{sub}</p>
      <div className="gw-built" dir="rtl" lang="ar">
        {placed.map((i) => <span key={i} className="arabic gw-word in">{words[i][0]}</span>)}
        {!done && <span className="gw-slot">؟</span>}
      </div>
      <div className="gw-wall" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
      {!done ? (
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
      ) : (
        <div className="gc-why ok">
          <b>{say}</b> {meaning}
          <button type="button" className="btn btn-gold btn-sm" onClick={() => onDone(words.length)}>I've learned it →</button>
        </div>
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
export function SaiGame({ onDone }) {
  const [runs, setRuns] = useState(0); // finished runs, 0..7
  const [at, setAt] = useState("safa");
  const [moving, setMoving] = useState(false);
  const target = at === "safa" ? "marwah" : "safa";
  const done = runs >= 7;
  const LOOK = ["Is anyone there?", "Nobody yet…", "Still no one.", "Keep going, Allah will not neglect us.", "Look again…", "Nothing… but don't give up.", "Listen! A sound…"];
  const go = (hill) => {
    if (moving || done || hill !== target) return;
    setMoving(true);
    setTimeout(() => { setAt(hill); setRuns((r) => r + 1); setMoving(false); }, 900);
  };
  return (
    <div className="gm">
      <p className="gm-title">Safa and Marwah</p>
      <p className="gm-sub">The water has run out and baby Isma'il is thirsty. Help his mother Hajar search: tap the hill she should run to next. {Math.min(runs, 7)}/7</p>
      <div className="gs-valley">
        <button type="button" className={"gs-hill l" + (target === "safa" && !done ? " glow" : "")} onClick={() => go("safa")}>Safa<br /><small>الصفا</small></button>
        <button type="button" className={"gs-hill r" + (target === "marwah" && !done ? " glow" : "")} onClick={() => go("marwah")}>Marwah<br /><small>المروة</small></button>
        <span className={"gs-hajar" + (moving ? " run" : "")} style={{ left: `${(moving ? target : at) === "safa" ? 18 : 82}%` }} aria-hidden="true" />
        <span className="gs-baby" aria-hidden="true" />
        {done && <span className="gs-spring" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ "--dx": `${(i - 4.5) * 14}px`, animationDelay: `${i * 0.12}s` }} />)}</span>}
        <div className="gm-hud"><span>Runs {Math.min(runs, 7)}/7</span><span>{done ? "💧 Zamzam!" : LOOK[runs]}</span></div>
      </div>
      {done && (
        <div className="gc-why ok">
          <b>Zamzam!</b> After her seventh run an angel struck the ground, and water gushed out. Hajar trusted Allah and still did everything she could. Every pilgrim walks these same seven times in Hajj and 'Umrah, remembering her. (Sahih al-Bukhari 3364)
          <button type="button" className="btn btn-gold btn-sm" onClick={() => onDone(7)}>Continue →</button>
        </div>
      )}
    </div>
  );
}

// Share the water, day by day, as Salih told them (26:155, 54:28), and
// don't touch the she-camel with harm.
const TEMPT = ["Take her day too", "Chase her away", "Nobody will notice", "Everyone else is doing it"];
export function TurnsGame({ onDone, days = 8 }) {
  const [day, setDay] = useState(0);
  const [slips, setSlips] = useState(0);
  const [flash, setFlash] = useState("");
  const [tempt, setTempt] = useState(() => TEMPT[0]);
  const whose = day % 2 === 0 ? "camel" : "people";
  const done = day >= days;
  const choose = (who) => {
    if (done) return;
    if (who !== whose) { setSlips((s) => s + 1); setFlash(who === "harm" ? "That is exactly what Salih warned them against." : "Not today: the water is shared, a day each."); setTimeout(() => setFlash(""), 1400); return; }
    setFlash(""); setDay((d) => d + 1); setTempt(TEMPT[(day + 1) % TEMPT.length]);
  };
  return (
    <div className="gm">
      <p className="gm-title">A day each</p>
      <p className="gm-sub">“She has a day to drink, and you have a day to drink, each on a known day.” Keep the promise for {days} days. Whose turn is it at the well?</p>
      <div className="gt-days">{Array.from({ length: days }, (_, i) => <span key={i} className={i < day ? "on" : i === day ? "now" : ""}>{i % 2 === 0 ? "🐪" : "👥"}</span>)}</div>
      {!done ? (
        <>
          <p className="gc-q">Day {day + 1}</p>
          <div className="gc-opts">
            <button type="button" className="gc-opt" onClick={() => choose("camel")}>🐪 The she-camel drinks</button>
            <button type="button" className="gc-opt" onClick={() => choose("people")}>👥 The people drink</button>
            <button type="button" className="gc-opt tempt" onClick={() => choose("harm")}>😈 {tempt}</button>
          </div>
          {flash && <p className="gc-why">{flash}</p>}
        </>
      ) : (
        <div className="gc-why ok">
          <b>Promise kept{slips ? ` (${slips} slip${slips > 1 ? "s" : ""})` : ""}.</b> The she-camel was a test: would they keep a simple promise to Allah? A believer keeps their word, even when nobody is watching, and never harms what Allah has protected.
          <button type="button" className="btn btn-gold btn-sm" onClick={() => onDone(days - slips)}>Continue →</button>
        </div>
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
