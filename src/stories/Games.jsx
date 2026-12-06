// Games between chapters. They are for fun and memory (the XP comes from the
// chapter quiz), but they are real challenges: timers, lives, combos, stars
// and a saved best score. The action games live in Arcade.jsx.
import { useEffect, useRef, useState } from "react";
import { Hud, Intro, Over, shuffle, starsFor, useBest, useCountdown } from "./GameKit.jsx";
export { GatherGame, SteadyGame, WhispersGame } from "./Arcade.jsx";

/* ---------- Memory: see them all for a moment, then find the pairs ---------- */
export function MemoryGame({ pairs, onDone, title = "Learn the names", sub = "Match each picture with its name." }) {
  const id = `memory-${title}`;
  const [phase, setPhase] = useState("intro");
  const [cards, setCards] = useState([]);
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [streak, setStreak] = useState(0);
  const [t0, setT0] = useState(0);
  const [now, setNow] = useState(0);
  const [best, submit] = useBest(id);
  const [result, setResult] = useState(null);
  const start = () => {
    setCards(shuffle(pairs.flatMap(([e, name], i) => [{ id: `e${i}`, pair: i, face: e, big: true }, { id: `n${i}`, pair: i, face: name }])));
    setOpen([]); setMatched([]); setMoves(0); setStreak(0); setResult(null);
    setPhase("peek");
  };
  useEffect(() => {
    if (phase !== "peek") return;
    const t = setTimeout(() => { setPhase("play"); setT0(performance.now()); }, 2600);
    return () => clearTimeout(t);
  }, [phase]);
  useEffect(() => {
    if (phase !== "play") return;
    const t = setInterval(() => setNow(performance.now()), 250);
    return () => clearInterval(t);
  }, [phase]);
  const secs = phase === "play" ? Math.floor((now - t0) / 1000) : 0;
  const flip = (c) => {
    if (phase !== "play" || open.length === 2 || open.includes(c.id) || matched.includes(c.pair)) return;
    const next = [...open, c.id];
    setOpen(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((x) => cards.find((y) => y.id === x));
      const ok = a.pair === b.pair;
      setStreak((s) => (ok ? s + 1 : 0));
      setTimeout(() => {
        if (ok) {
          const m = [...matched, a.pair];
          setMatched(m);
          if (m.length === pairs.length) {
            const secsNow = Math.floor((performance.now() - t0) / 1000);
            const score = Math.max(0, 1000 - (moves + 1 - pairs.length) * 60 - secsNow * 8);
            setResult({ score, secs: secsNow, moves: moves + 1, stars: starsFor(score, [300, 550, 750]), isNew: submit(score) });
            setPhase("over");
          }
        }
        setOpen([]);
      }, ok ? 300 : 650);
    }
  };
  if (phase === "intro") {
    return <div className="gm"><Intro title={title} sub={sub} best={best} onStart={start}
      how={["All the cards show for 2 seconds. Remember where they are", "Then find every pair in as few moves and seconds as you can", "Matches in a row build a streak"]} /></div>;
  }
  return (
    <div className="gm">
      <Hud items={[["Moves", moves], ["Time", `${secs}s`], ["Streak", streak > 1 ? `🔥 ${streak}` : streak], phase === "peek" && ["", "Remember them!", "ok"]]} />
      <div className="gm-memory">
        {cards.map((c) => {
          const up = phase === "peek" || open.includes(c.id) || matched.includes(c.pair);
          return (
            <button key={c.id} type="button" className={"gm-card" + (up ? " up" : "") + (matched.includes(c.pair) ? " ok" : "")} onClick={() => flip(c)} aria-label={up ? c.face : "Hidden card"}>
              <span className="gm-back">✦</span>
              <span className={"gm-face" + (c.big ? " big" : "")}>{c.face}</span>
            </button>
          );
        })}
      </div>
      {phase === "over" && result && (
        <Over title="All matched" line={`${result.moves} moves in ${result.secs} seconds.`} score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(result.moves)} />
      )}
    </div>
  );
}

/* ---------- Timeline: put the events in order, against the clock ---------- */
export function OrderGame({ items, onDone }) {
  const id = `order-${items[0]}`;
  const total = items.length * 6 + 6;
  const [phase, setPhase] = useState("intro");
  const [deck, setDeck] = useState([]);
  const [placed, setPlaced] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [best, submit] = useBest(id);
  const [result, setResult] = useState(null);
  const finish = (won, sc, leftNow) => {
    const final = won ? sc + Math.round(leftNow) * 10 : sc;
    setResult({ won, score: final, stars: won ? starsFor(final, [items.length * 100, items.length * 140, items.length * 175]) : 0, isNew: won && submit(final) });
    setPhase("over");
  };
  const [left, setLeft] = useCountdown(total, phase === "play", () => finish(false, score, 0));
  const start = () => { setDeck(shuffle(items.map((t, i) => ({ t, i })))); setPlaced([]); setLives(3); setStreak(0); setScore(0); setLeft(total); setResult(null); setPhase("play"); };
  const tap = (c) => {
    if (phase !== "play" || placed.includes(c.i)) return;
    if (c.i === placed.length) {
      const sc = score + 100 + streak * 20;
      const p = [...placed, c.i];
      setPlaced(p); setStreak(streak + 1); setScore(sc);
      if (p.length === items.length) finish(true, sc, left);
    } else {
      setWrong(c.i); setTimeout(() => setWrong(null), 450);
      setStreak(0); setLeft((l) => Math.max(0, l - 3));
      if (lives - 1 <= 0) { setLives(0); finish(false, score, 0); } else setLives(lives - 1);
    }
  };
  if (phase === "intro") {
    return <div className="gm"><Intro title="Rebuild the timeline" best={best} onStart={start} sub="How well were you listening? Put the events of this chapter in the order they happened."
      how={[`${total} seconds on the clock`, "A wrong pick costs a life and 3 seconds (3 lives)", "Right picks in a row give bonus points, and time left is worth 10 each"]} /></div>;
  }
  return (
    <div className="gm">
      <Hud items={[["Score", score], ["Streak", streak > 1 ? `🔥 ${streak}` : streak], ["Lives", "❤".repeat(lives)], ["Time", `${Math.ceil(left)}s`, left < 8 ? "warn" : ""]]} />
      <div className="gk-bar"><i style={{ width: `${(left / total) * 100}%` }} /></div>
      <ol className="gm-placed">
        {items.map((t, i) => <li key={i} className={placed.includes(i) ? "on" : phase === "over" ? "on missed" : ""}>{placed.includes(i) || phase === "over" ? t : "…"}</li>)}
      </ol>
      {phase === "play" && (
        <div className="gm-deck">
          {deck.map((c) => (
            <button key={c.i} type="button" className={"gm-chip" + (placed.includes(c.i) ? " used" : "") + (wrong === c.i ? " wrong" : "")} onClick={() => tap(c)} disabled={placed.includes(c.i)}>{c.t}</button>
          ))}
        </div>
      )}
      {phase === "over" && result && (
        <Over title={result.won ? "Timeline complete" : lives <= 0 ? "Out of lives" : "Out of time"} line={result.won ? null : "The right order is shown above. Have another go?"}
          score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(placed.length)} />
      )}
    </div>
  );
}

/* ---------- Rapid sort: each card has a fuse, and it gets shorter ---------- */
export function SortGame({ title, sub, bins, items, onDone }) {
  const id = `sort-${title}`;
  const [phase, setPhase] = useState("intro");
  const [deck, setDeck] = useState([]);
  const [i, setI] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [flash, setFlash] = useState("");
  const [fuse, setFuse] = useState(1);
  const [best, submit] = useBest(id);
  const [result, setResult] = useState(null);
  const drag = useRef(null);
  const card = deck[i];
  const fuseFor = (k) => Math.max(1.8, 5 - k * 0.3);
  const start = () => { setDeck(shuffle(items)); setI(0); setLives(3); setCombo(0); setScore(0); setResult(null); setPhase("play"); };
  const finish = (sc, lv) => { setResult({ score: sc, won: lv > 0, stars: lv > 0 ? starsFor(sc, [items.length * 70, items.length * 110, items.length * 150]) : 0, isNew: lv > 0 && submit(sc) }); setPhase("over"); };
  const answer = (b, timedOut = false) => {
    if (phase !== "play" || !card) return;
    let lv = lives, sc = score;
    if (!timedOut && card[1] === b) {
      sc = score + 50 + Math.round(fuse * 40) + combo * 15; setScore(sc); setCombo(combo + 1); setFlash("ok");
    } else {
      lv = lives - 1; setLives(lv); setCombo(0); setFlash(timedOut ? "late" : "no");
    }
    setTimeout(() => setFlash(""), 350);
    if (lv <= 0 || i + 1 >= deck.length) { finish(sc, lv); return; }
    setI(i + 1);
  };
  // the fuse burns down on each card
  useEffect(() => {
    if (phase !== "play") return;
    const dur = fuseFor(i), t0 = performance.now();
    setFuse(1);
    const t = setInterval(() => {
      const f = 1 - (performance.now() - t0) / 1000 / dur;
      setFuse(Math.max(0, f));
      if (f <= 0) { clearInterval(t); answer(-1, true); }
    }, 50);
    return () => clearInterval(t);
  }, [phase, i]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (phase !== "play") return;
    const k = (e) => { if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); answer(0); } if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); answer(1); } };
    window.addEventListener("keydown", k, true);
    return () => window.removeEventListener("keydown", k, true);
  });
  if (phase === "intro") {
    return <div className="gm"><Intro title={title} sub={sub} best={best} onStart={start}
      how={[`Send each card left (${bins[0]}) or right (${bins[1]})`, "Tap a side, swipe the card, or use ← →", "Each card has a fuse that gets shorter. Too slow or wrong = lose a life (3 lives)", "Fast answers and combos score more"]} /></div>;
  }
  return (
    <div className="gm">
      <Hud items={[["Score", score], ["Combo", combo > 1 ? `🔥 ${combo}` : combo], ["Lives", "❤".repeat(Math.max(0, lives))], ["Card", `${Math.min(i + 1, deck.length)}/${deck.length}`]]} />
      {phase === "play" && card && (
        <div className="gk-sort">
          <button type="button" className="gk-bin l" onClick={() => answer(0)}>← {bins[0]}</button>
          <div key={i} className={"gk-card " + flash}
            onPointerDown={(e) => { drag.current = e.clientX; }}
            onPointerUp={(e) => { if (drag.current == null) return; const dx = e.clientX - drag.current; drag.current = null; if (Math.abs(dx) > 40) answer(dx < 0 ? 0 : 1); }}>
            <span>{card[0]}</span>
            <i className="gk-fuse" style={{ width: `${fuse * 100}%`, background: fuse < 0.3 ? "#ff7a6a" : undefined }} />
          </div>
          <button type="button" className="gk-bin r" onClick={() => answer(1)}>{bins[1]} →</button>
        </div>
      )}
      {phase === "over" && result && (
        <Over title={result.won ? "All sorted" : "Out of lives"} score={result.score} stars={result.stars} best={best} newBest={result.isNew} onRetry={start} onDone={() => onDone(lives)} />
      )}
    </div>
  );
}
