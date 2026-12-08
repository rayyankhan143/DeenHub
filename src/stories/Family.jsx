// Family mode: a parent and a child read a chapter together, then pass the
// phone and quiz each other, and finish with questions to talk about.
// Everything stays on this device.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PROPHETS } from "./prophets.js";
import { STORIES } from "./all.js";
import Scene from "./Scenes.jsx";
import { SubHero } from "./Extras.jsx";

const KEY = "deenhub_family";
const TALK = [
  "What was the bravest thing in this chapter?",
  "What would you have done in their place?",
  "Which part made you think of Allah's mercy?",
  "What is one thing we can do this week because of this story?",
  "Which ayah or hadith in this chapter do you want to remember?",
];

function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }

export default function Family() {
  const saved = load();
  const ids = PROPHETS.filter((p) => STORIES[p.id]).map((p) => p.id);
  const [a, setA] = useState(saved.a || "Parent");
  const [b, setB] = useState(saved.b || "Child");
  const [pid, setPid] = useState(saved.pid || ids[0]);
  const [ch, setCh] = useState(saved.ch || 1);
  const [step, setStep] = useState("setup"); // setup | read | quiz | talk | done
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const [ti, setTi] = useState(0);
  const story = STORIES[pid];
  const chapter = story.chapters.find((c) => c.n === Number(ch)) || story.chapters[0];
  const names = [a || "Player 1", b || "Player 2"];
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ a, b, pid, ch })); } catch { /* ignore */ } }, [a, b, pid, ch]);

  const turn = qi % 2; // who answers
  const asker = names[1 - turn], answerer = names[turn];
  const q = chapter.quiz[qi];
  const choose = (k) => {
    if (picked !== null) return;
    setPicked(k);
    if (k === q[2]) setScore((s) => s.map((v, i) => (i === turn ? v + 1 : v)));
  };
  const nextQ = () => { setPicked(null); if (qi + 1 < chapter.quiz.length) setQi(qi + 1); else { setStep("talk"); setTi(0); } };
  const restart = () => { setStep("setup"); setQi(0); setPicked(null); setScore([0, 0]); };
  const talk = [chapter.lesson?.text ? `This chapter teaches: “${chapter.lesson.text}” Do you agree? Why?` : null, ...TALK].filter(Boolean);

  return (
    <>
      <SubHero title="Family mode" arabic="وضع العائلة">
        Read a chapter together, then pass the phone and quiz each other. Made for a parent and child, or any two people.
      </SubHero>
      <div className="fm card">
        {step === "setup" && (
          <div className="fm-setup anim-up">
            <div className="fm-names">
              <label><span>First player</span><input value={a} onChange={(e) => setA(e.target.value.slice(0, 20))} /></label>
              <span className="fm-vs" aria-hidden="true">&amp;</span>
              <label><span>Second player</span><input value={b} onChange={(e) => setB(e.target.value.slice(0, 20))} /></label>
            </div>
            <div className="fm-names">
              <label><span>Prophet</span>
                <select value={pid} onChange={(e) => { setPid(e.target.value); setCh(1); }}>{ids.map((id) => <option key={id} value={id}>{PROPHETS.find((p) => p.id === id).name}</option>)}</select>
              </label>
              <label><span>Chapter</span>
                <select value={chapter.n} onChange={(e) => setCh(Number(e.target.value))}>{story.chapters.map((c) => <option key={c.n} value={c.n}>{c.n}. {c.title}</option>)}</select>
              </label>
            </div>
            <div className="fm-preview"><Scene art={chapter.scenes[0].art} narrow={false} /></div>
            <button type="button" className="btn btn-gold btn-lg" onClick={() => setStep("read")}>Start together</button>
          </div>
        )}

        {step === "read" && (
          <div className="fm-step anim-up">
            <p className="fm-kicker">Step 1 of 3 · Read together</p>
            <h2>{chapter.title}</h2>
            <p>Sit together and watch the chapter. Take turns reading the words out loud, or press Auto and listen to the narrator. Pause to talk whenever you like.</p>
            <div className="gm-row">
              <Link to={`/stories/${pid}/play/${chapter.n}`} className="btn btn-gold">Open the chapter ↗</Link>
              <button type="button" className="btn btn-primary" onClick={() => setStep("quiz")}>We've read it. Quiz time →</button>
            </div>
            <p className="small muted">When the chapter ends, come back to this page (Stories → Family mode). Your names and chapter are remembered.</p>
          </div>
        )}

        {step === "quiz" && q && (
          <div className="fm-step" key={qi}>
            <p className="fm-kicker">Step 2 of 3 · Quiz each other · {qi + 1} of {chapter.quiz.length}</p>
            <div className="fm-pass anim-up"><b>{asker}</b>, read this question out loud. <b>{answerer}</b> answers.</div>
            <h2 className="qz-q">{q[0]}</h2>
            <div className="qz-opts">
              {q[1].map((o, k) => <button key={k} type="button" className={"qz-opt" + (picked !== null ? (k === q[2] ? " right" : picked === k ? " wrong" : " dim") : "")} onClick={() => choose(k)}>{o}</button>)}
            </div>
            <div className="fm-score"><span>{names[0]}: <b>{score[0]}</b></span><span>{names[1]}: <b>{score[1]}</b></span></div>
            {picked !== null && <button type="button" className="btn btn-gold" onClick={nextQ}>{qi + 1 < chapter.quiz.length ? `Pass to ${names[(qi + 1) % 2 === 0 ? 1 : 0]} →` : "Talk about it →"}</button>}
          </div>
        )}

        {step === "talk" && (
          <div className="fm-step anim-up" key={"t" + ti}>
            <p className="fm-kicker">Step 3 of 3 · Talk about it · {ti + 1} of {talk.length}</p>
            <div className="fm-talk"><span aria-hidden="true">💬</span><p>{talk[ti]}</p></div>
            <p className="small muted">{names[ti % 2]} answers first, then {names[(ti + 1) % 2]}.</p>
            <div className="gm-row">
              {ti + 1 < talk.length ? <button type="button" className="btn btn-ghost" onClick={() => setTi(ti + 1)}>Next question</button> : null}
              <button type="button" className="btn btn-gold" onClick={() => setStep("done")}>We're done</button>
            </div>
          </div>
        )}

        {step === "done" && (
          <div className="fm-step center anim-up">
            <span className="bq-medal" aria-hidden="true">🤝</span>
            <h2>{score[0] === score[1] ? "A draw. Well done, both of you!" : `${names[score[0] > score[1] ? 0 : 1]} wins this round!`}</h2>
            <p className="muted">{names[0]} {score[0]} · {names[1]} {score[1]}. The real win is learning it together.</p>
            <div className="gm-row">
              {story.chapters.find((c) => c.n === chapter.n + 1) && <button type="button" className="btn btn-gold" onClick={() => { setCh(chapter.n + 1); setQi(0); setScore([0, 0]); setStep("read"); }}>Next chapter →</button>}
              <button type="button" className="btn btn-ghost" onClick={restart}>Change chapter</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
