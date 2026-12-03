// Short games between chapters. They are for fun and memory; the XP comes
// from the chapter quiz.
import { useEffect, useRef, useState } from "react";

const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// Match each picture with its name.
export function MemoryGame({ pairs, onDone }) {
  const [cards] = useState(() => shuffle(pairs.flatMap(([e, name], i) => [{ id: `e${i}`, pair: i, face: e, big: true }, { id: `n${i}`, pair: i, face: name }])));
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const flip = (c) => {
    if (open.length === 2 || open.includes(c.id) || matched.includes(c.pair)) return;
    const next = [...open, c.id];
    setOpen(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((id) => cards.find((x) => x.id === id));
      setTimeout(() => {
        if (a.pair === b.pair) setMatched((m) => [...m, a.pair]);
        setOpen([]);
      }, a.pair === b.pair ? 350 : 800);
    }
  };
  const done = matched.length === pairs.length;
  return (
    <div className="gm">
      <p className="gm-title">Learn the names</p>
      <p className="gm-sub">Match each picture with its name. {moves} moves</p>
      <div className="gm-memory">
        {cards.map((c) => {
          const up = open.includes(c.id) || matched.includes(c.pair);
          return (
            <button key={c.id} type="button" className={"gm-card" + (up ? " up" : "") + (matched.includes(c.pair) ? " ok" : "")} onClick={() => flip(c)} aria-label={up ? c.face : "Hidden card"}>
              <span className="gm-back">✦</span>
              <span className={"gm-face" + (c.big ? " big" : "")}>{c.face}</span>
            </button>
          );
        })}
      </div>
      {done && <button type="button" className="btn btn-gold" onClick={() => onDone(moves)}>Well done, continue →</button>}
    </div>
  );
}

// Tap the whispers before they reach the heart.
export function WhispersGame({ onDone, seconds = 25 }) {
  const [wisps, setWisps] = useState([]);
  const [pops, setPops] = useState([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [left, setLeft] = useState(seconds);
  const [started, setStarted] = useState(false);
  const id = useRef(0);
  const over = left <= 0 || lives <= 0;

  useEffect(() => {
    if (!started || over) return;
    const spawn = setInterval(() => {
      const a = Math.random() * Math.PI * 2;
      const k = id.current++;
      setWisps((w) => [...w, { k, x: 50 + Math.cos(a) * 62, y: 50 + Math.sin(a) * 62, dur: 3.6 - Math.min(1.6, k * 0.05) }]);
    }, 650);
    const tick = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => { clearInterval(spawn); clearInterval(tick); };
  }, [started, over]);

  const hit = (w, e) => {
    e.stopPropagation();
    setWisps((list) => list.filter((x) => x.k !== w.k));
    setScore((s) => s + 1);
    const box = e.currentTarget.parentElement.getBoundingClientRect();
    const p = { k: w.k, x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 };
    setPops((ps) => [...ps, p]);
    setTimeout(() => setPops((ps) => ps.filter((x) => x.k !== p.k)), 900);
  };
  const reached = (w) => {
    setWisps((list) => list.filter((x) => x.k !== w.k));
    setLives((l) => l - 1);
  };

  return (
    <div className="gm">
      <p className="gm-title">Guard your heart</p>
      <p className="gm-sub">Shaytan whispers from every side. Tap the whispers before they reach the heart, and seek refuge in Allah.</p>
      <div className="gm-field">
        <div className={"gm-heart" + (over ? "" : " beat")}>{lives > 0 ? "🤍" : "🖤"}</div>
        {!over && wisps.map((w) => (
          <button key={w.k} type="button" className="gm-wisp" style={{ "--sx": `${w.x}%`, "--sy": `${w.y}%`, animationDuration: `${w.dur}s` }} onAnimationEnd={() => reached(w)} onPointerDown={(e) => hit(w, e)} aria-label="Whisper" />
        ))}
        {pops.map((p) => <span key={p.k} className="gm-pop arabic" style={{ left: `${p.x}%`, top: `${p.y}%` }}>أَعُوذُ بِاللَّهِ</span>)}
        <div className="gm-hud"><span>⏱ {Math.max(0, left)}s</span><span>{"❤️".repeat(Math.max(0, lives))}</span><span>✦ {score}</span></div>
        {!started && <div className="gm-overlay"><button type="button" className="btn btn-gold" onClick={() => setStarted(true)}>Start</button></div>}
        {over && (
          <div className="gm-overlay">
            <p className="gm-big">{lives > 0 ? "Your heart is safe" : "The whispers got through"}</p>
            <p>You pushed away {score} whispers.</p>
            <div className="gm-row">
              <button type="button" className="btn btn-ghost" onClick={() => { setWisps([]); setScore(0); setLives(3); setLeft(seconds); setStarted(true); }}>Play again</button>
              <button type="button" className="btn btn-gold" onClick={() => onDone(score)}>Continue →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Put the events of the story in order.
export function OrderGame({ items, onDone }) {
  const [deck] = useState(() => shuffle(items.map((t, i) => ({ t, i }))));
  const [placed, setPlaced] = useState([]);
  const [wrong, setWrong] = useState(null);
  const tap = (c) => {
    if (placed.includes(c.i)) return;
    if (c.i === placed.length) setPlaced((p) => [...p, c.i]);
    else { setWrong(c.i); setTimeout(() => setWrong(null), 500); }
  };
  const done = placed.length === items.length;
  return (
    <div className="gm">
      <p className="gm-title">What happened first?</p>
      <p className="gm-sub">Tap the events in the order they happened.</p>
      <ol className="gm-placed">
        {items.map((t, i) => <li key={i} className={placed.includes(i) ? "on" : ""}>{placed.includes(i) ? t : "…"}</li>)}
      </ol>
      <div className="gm-deck">
        {deck.map((c) => (
          <button key={c.i} type="button" className={"gm-chip" + (placed.includes(c.i) ? " used" : "") + (wrong === c.i ? " wrong" : "")} onClick={() => tap(c)} disabled={placed.includes(c.i)}>{c.t}</button>
        ))}
      </div>
      {done && <button type="button" className="btn btn-gold" onClick={() => onDone(items.length)}>Perfect, continue →</button>}
    </div>
  );
}

// Gather earth of every colour, as Adam was made from earth taken from all
// over the land. Grains fall; tap to collect them.
const EARTH = [["#f1e0b0", "white sand"], ["#c0532d", "red earth"], ["#3d2616", "black soil"], ["#a47148", "brown clay"]];
export function GatherGame({ onDone, goal = 24, seconds = 30 }) {
  const [grains, setGrains] = useState([]);
  const [got, setGot] = useState([0, 0, 0, 0]);
  const [left, setLeft] = useState(seconds);
  const [started, setStarted] = useState(false);
  const id = useRef(0);
  const total = got.reduce((a, b) => a + b, 0);
  const won = total >= goal;
  const over = won || left <= 0;

  useEffect(() => {
    if (!started || over) return;
    const spawn = setInterval(() => {
      const k = id.current++;
      setGrains((g) => [...g, { k, c: k % 4, x: 8 + Math.random() * 84, dur: 3.2 + Math.random() * 1.6 }]);
    }, 480);
    const tick = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => { clearInterval(spawn); clearInterval(tick); };
  }, [started, over]);

  const take = (g, e) => {
    e.stopPropagation();
    setGrains((list) => list.filter((x) => x.k !== g.k));
    setGot((n) => n.map((v, i) => (i === g.c ? v + 1 : v)));
  };
  const restart = () => { setGrains([]); setGot([0, 0, 0, 0]); setLeft(seconds); setStarted(true); };

  return (
    <div className="gm">
      <p className="gm-title">A handful of earth</p>
      <p className="gm-sub">Adam was made from earth gathered from all over the land. Tap the falling grains to gather {goal}, of every colour.</p>
      <div className="gm-field gm-earth">
        {!over && grains.map((g) => (
          <button key={g.k} type="button" className="gm-grain" style={{ left: `${g.x}%`, background: EARTH[g.c][0], animationDuration: `${g.dur}s` }}
            onAnimationEnd={() => setGrains((list) => list.filter((x) => x.k !== g.k))} onPointerDown={(e) => take(g, e)} aria-label={EARTH[g.c][1]} />
        ))}
        <div className="gm-bowl" style={{ "--fill": `${Math.min(100, (total / goal) * 100)}%` }} />
        <div className="gm-hud"><span>⏱ {Math.max(0, left)}s</span><span>{EARTH.map(([c], i) => <i key={c} className="gm-dot" style={{ background: c }}>{got[i]}</i>)}</span><span>{total}/{goal}</span></div>
        {!started && <div className="gm-overlay"><button type="button" className="btn btn-gold" onClick={() => setStarted(true)}>Start</button></div>}
        {over && (
          <div className="gm-overlay">
            <p className="gm-big">{won ? "Earth of every colour" : "Time is up"}</p>
            <p>{won ? "That is why the children of Adam come in every colour." : `You gathered ${total} grains.`}</p>
            <div className="gm-row">
              <button type="button" className="btn btn-ghost" onClick={restart}>Play again</button>
              <button type="button" className="btn btn-gold" onClick={() => onDone(total)}>Continue →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
