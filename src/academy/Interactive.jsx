import { useEffect, useMemo, useRef, useState } from "react";
import { cleanTranslation, getJSON } from "../quran/api.js";
import { ayahAudio } from "../stories/script.js";
import { stopRecitation } from "../quran/audio.js";
import { Art } from "./Art.jsx";

// Interactive lesson blocks. Course files are plain data (the server imports
// them too), so each block is written as ["type", value] and drawn here.

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ["reveal", [[front, back], ...]]: tap a card to turn it over.
export function Reveal({ items }) {
  const [open, setOpen] = useState({});
  return (
    <div className="ia-reveal">
      {items.map(([front, back], i) => (
        <button key={i} type="button" className={`ia-rcard ${open[i] ? "open" : ""}`} aria-expanded={!!open[i]}
          onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}>
          <span className={`ia-rfront ${/[\u0600-\u06ff]/.test(front) ? "arabic ia-rfront-ar" : ""}`} dir="auto">{front}</span>
          {open[i] ? <span className="ia-rback" dir="auto">{back}</span> : <span className="ia-rhint">Tap to reveal</span>}
        </button>
      ))}
    </div>
  );
}

// ["check", { q, options, answer, why }]: one practice question, not scored.
export function Check({ v }) {
  const [pick, setPick] = useState(null);
  const order = useMemo(() => shuffle(v.options.map((_, i) => i)), [v]);
  const done = pick !== null;
  return (
    <div className={`ia-box ia-check ${done ? (pick === v.answer ? "right" : "wrong") : ""}`}>
      <span className="ia-tag">🤔 Quick check</span>
      <p className="ia-q">{v.q}</p>
      <div className="ia-opts">
        {order.map((oi) => (
          <button key={oi} type="button" disabled={done}
            className={`ia-opt ${done && oi === v.answer ? "is-right" : ""} ${pick === oi && oi !== v.answer ? "is-wrong" : ""}`}
            onClick={() => setPick(oi)}>{v.options[oi]}</button>
        ))}
      </div>
      {done && (
        <p className="ia-why" role="status">
          {pick === v.answer ? "✓ Right. " : "✗ Not quite. "}{v.why}
          {pick !== v.answer && <button type="button" className="ia-link" onClick={() => setPick(null)}>Try again</button>}
        </p>
      )}
    </div>
  );
}

// ["sort", { prompt, bins: [..], items: [[text, binIndex, why], ...] }]
export function Sort({ v }) {
  const items = useMemo(() => shuffle(v.items.map((it, i) => ({ text: it[0], bin: it[1], why: it[2], i }))), [v]);
  const [placed, setPlaced] = useState({});
  const done = Object.keys(placed).length === items.length;
  const right = items.filter((it) => placed[it.i] === it.bin).length;
  return (
    <div className="ia-box ia-sort">
      <span className="ia-tag">🧩 Sort it</span>
      <p className="ia-q">{v.prompt}</p>
      <ul className="ia-sort-list">
        {items.map((it) => {
          const p = placed[it.i];
          const ok = p === it.bin;
          return (
            <li key={it.i} className={p === undefined ? "" : ok ? "right" : "wrong"}>
              <span className={`ia-sort-text ${/^[\u0600-\u06ff]/.test(it.text) ? "arabic ia-sort-ar" : ""}`} dir="auto">{it.text}</span>
              {p === undefined ? (
                <span className="ia-bins">
                  {v.bins.map((b, bi) => (
                    <button key={bi} type="button" className="ia-bin" onClick={() => setPlaced((s) => ({ ...s, [it.i]: bi }))}>{b}</button>
                  ))}
                </span>
              ) : (
                <span className="ia-sort-res">{ok ? "✓" : "✗"} {v.bins[it.bin]}{it.why ? <em>. {it.why}</em> : null}</span>
              )}
            </li>
          );
        })}
      </ul>
      {done && (
        <p className="ia-why" role="status">
          <strong>{right}/{items.length}</strong> right. {right === items.length ? "MashaAllah!" : "Read the red ones again."}
          <button type="button" className="ia-link" onClick={() => setPlaced({})}>Do it again</button>
        </p>
      )}
    </div>
  );
}

// ["order", { prompt, items: [first, second, ...] }]: tap the steps in order.
export function Order({ v }) {
  const pool = useMemo(() => shuffle(v.items.map((t, i) => ({ t, i }))), [v]);
  const [got, setGot] = useState([]);
  const [shake, setShake] = useState(null);
  const done = got.length === v.items.length;
  function tap(it) {
    if (it.i === got.length) setGot((g) => [...g, it.i]);
    else {
      setShake(it.i);
      setTimeout(() => setShake(null), 450);
    }
  }
  return (
    <div className="ia-box ia-order">
      <span className="ia-tag">🔢 Put in order</span>
      <p className="ia-q">{v.prompt}</p>
      <ol className="ia-order-got">
        {got.map((i) => <li key={i} className="anim-up">{v.items[i]}</li>)}
        {!done && <li className="ia-order-next">Tap step {got.length + 1}…</li>}
      </ol>
      {!done && (
        <div className="ia-opts">
          {pool.filter((it) => !got.includes(it.i)).map((it) => (
            <button key={it.i} type="button" className={`ia-opt ${shake === it.i ? "is-wrong shake" : ""}`} onClick={() => tap(it)}>{it.t}</button>
          ))}
        </div>
      )}
      {done && <p className="ia-why" role="status">✓ All in order. <button type="button" className="ia-link" onClick={() => setGot([])}>Again</button></p>}
    </div>
  );
}

// ["flow", { title, start, nodes: { id: { q, options: [[label, nextId]] } | { end, tone } } }]
export function Flow({ v }) {
  const [path, setPath] = useState([v.start]);
  const node = v.nodes[path[path.length - 1]];
  return (
    <div className="ia-box ia-flow">
      <span className="ia-tag">🧭 {v.title}</span>
      <ol className="ia-flow-path">
        {path.slice(0, -1).map((id, i) => <li key={i} className="small muted">{v.nodes[id].q} <strong>{path[i + 1] && v.nodes[id].options.find((o) => o[1] === path[i + 1])?.[0]}</strong></li>)}
      </ol>
      {node.q ? (
        <div className="anim-up" key={path.length}>
          <p className="ia-q">{node.q}</p>
          <div className="ia-opts">
            {node.options.map(([label, next]) => <button key={label} type="button" className="ia-opt" onClick={() => setPath((p) => [...p, next])}>{label}</button>)}
          </div>
        </div>
      ) : (
        <p className={`ia-flow-end ${node.tone || ""} anim-up`} key={path.length}>{node.end}</p>
      )}
      {path.length > 1 && <button type="button" className="ia-link" onClick={() => setPath([v.start])}>↺ Start again</button>}
    </div>
  );
}

// ["steps", { art, items: [{ t, d, ar, zone, pose }] }]: a step-by-step walkthrough with a picture.
export function Steps({ v }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const s = v.items[i];
  const last = v.items.length - 1;
  useEffect(() => {
    if (!auto) return;
    if (i >= last) { setAuto(false); return; }
    const t = setTimeout(() => setI((n) => n + 1), 3200);
    return () => clearTimeout(t);
  }, [auto, i, last]);
  return (
    <div className="ia-box ia-steps">
      <span className="ia-tag">👣 Step by step</span>
      <div className="ia-steps-grid">
        {v.art && <div className="ia-art"><Art kind={v.art} zone={s.zone} pose={s.pose} step={i} /></div>}
        <div className="ia-step anim-up" key={i}>
          <span className="ia-step-n">Step {i + 1} of {v.items.length}</span>
          <h3>{s.t}</h3>
          {s.ar && <p className="arabic ia-ar" lang="ar" dir="rtl">{s.ar}</p>}
          <p>{s.d}</p>
        </div>
      </div>
      <div className="ia-dots" role="tablist">
        {v.items.map((_, n) => <button key={n} type="button" role="tab" aria-selected={n === i} aria-label={`Step ${n + 1}`} className={n === i ? "on" : n < i ? "seen" : ""} onClick={() => { setAuto(false); setI(n); }} />)}
      </div>
      <div className="ia-nav">
        <button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => { setAuto(false); setI((n) => Math.max(0, n - 1)); }}>← Back</button>
        <button type="button" className="btn btn-ghost" onClick={() => { if (i >= last) setI(0); setAuto((a) => !a); }}>{auto ? "⏸ Pause" : "▶ Play all"}</button>
        <button type="button" className="btn btn-primary" disabled={i === last} onClick={() => { setAuto(false); setI((n) => Math.min(last, n + 1)); }}>Next →</button>
      </div>
    </div>
  );
}

// ["schools", { topic, Hanafi, Maliki, Shafii, Hanbali }]: tap a school to see its view.
const SCHOOLS = [["Hanafi", "Hanafi"], ["Maliki", "Maliki"], ["Shafii", "Shāfiʿī"], ["Hanbali", "Ḥanbalī"]];
export function Schools({ v }) {
  const [s, setS] = useState("Hanafi");
  return (
    <div className="ia-box ia-schools">
      <span className="ia-tag">⚖️ The four schools: {v.topic}</span>
      <div className="ia-tabs" role="tablist">
        {SCHOOLS.map(([k, label]) => <button key={k} type="button" role="tab" aria-selected={s === k} className={s === k ? "on" : ""} onClick={() => setS(k)}>{label}</button>)}
      </div>
      <p className="anim-up" key={s} role="tabpanel">{v[s]}</p>
    </div>
  );
}

// ["match", { prompt, pairs: [[left, right], ...] }]: tap a word, then its meaning.
export function Match({ v }) {
  const right = useMemo(() => shuffle(v.pairs.map((p, i) => ({ t: p[1], i }))), [v]);
  const [sel, setSel] = useState(null);
  const [done, setDone] = useState([]);
  const [bad, setBad] = useState(null);
  function pick(i) {
    if (sel === null) return;
    if (i === sel) { setDone((d) => [...d, i]); setSel(null); }
    else { setBad(i); setTimeout(() => setBad(null), 450); }
  }
  const all = done.length === v.pairs.length;
  return (
    <div className="ia-box ia-match">
      <span className="ia-tag">🔗 Match them</span>
      <p className="ia-q">{v.prompt}</p>
      <div className="ia-match-cols">
        <div>
          {v.pairs.map((p, i) => (
            <button key={i} type="button" disabled={done.includes(i)} className={`ia-opt ${sel === i ? "sel" : ""} ${done.includes(i) ? "is-right" : ""}`} onClick={() => setSel(i)}>
              <span dir="auto" className={/[\u0600-\u06ff]/.test(p[0]) ? "arabic ia-match-ar" : ""}>{p[0]}</span>
            </button>
          ))}
        </div>
        <div>
          {right.map((r) => (
            <button key={r.i} type="button" disabled={done.includes(r.i)} className={`ia-opt ${done.includes(r.i) ? "is-right" : ""} ${bad === r.i ? "is-wrong shake" : ""}`} onClick={() => pick(r.i)}>{r.t}</button>
          ))}
        </div>
      </div>
      {all ? <p className="ia-why">✓ All matched! <button type="button" className="ia-link" onClick={() => setDone([])}>Again</button></p>
        : <p className="small muted">{sel === null ? "Tap one on the left first." : "Now tap its match on the right."}</p>}
    </div>
  );
}

// ["ayah", { key: "2:255", note }]: the ayah's exact text, translation and recitation, live from quran.com.
export function Ayah({ v }) {
  const [verse, setVerse] = useState(null);
  const [err, setErr] = useState(false);
  const [playing, setPlaying] = useState(false);
  const el = useRef(null);
  useEffect(() => {
    let alive = true;
    getJSON(`/verses/by_key/${v.key}?fields=text_uthmani&translations=20`)
      .then((d) => alive && setVerse(d.verse))
      .catch(() => alive && setErr(true));
    return () => { alive = false; el.current?.pause(); };
  }, [v.key]);
  async function play() {
    if (playing) { el.current?.pause(); setPlaying(false); return; }
    try {
      const url = await ayahAudio(v.key);
      stopRecitation();
      el.current.src = url;
      await el.current.play();
      setPlaying(true);
    } catch { setPlaying(false); }
  }
  return (
    <figure className="ia-box ia-ayah">
      <span className="ia-tag">📖 Qurʾan {v.key}</span>
      {verse ? <p className="arabic ia-ayah-ar" lang="ar" dir="rtl">{verse.text_uthmani}</p>
        : <p className="muted small">{err ? "Couldn’t load the ayah text (check your internet)." : "Loading the ayah…"}</p>}
      {verse?.translations?.[0] && <p className="small">“{cleanTranslation(verse.translations[0].text)}” <span className="muted">(Saheeh International)</span></p>}
      {v.note && <figcaption className="ia-note">👂 {v.note}</figcaption>}
      <button type="button" className="btn btn-ghost" onClick={play}>{playing ? "⏸ Pause" : "▶ Listen (Alafasy)"}</button>
      <audio ref={el} onEnded={() => setPlaying(false)} preload="none" />
    </figure>
  );
}

// ["diagram", { art, title, regions: [{ id, name, ar, text }] }]: tap a part of the picture.
export function Diagram({ v }) {
  const [sel, setSel] = useState(v.regions[0].id);
  const r = v.regions.find((x) => x.id === sel);
  return (
    <div className="ia-box ia-diagram">
      <span className="ia-tag">🔍 {v.title}</span>
      <div className="ia-steps-grid">
        <div className="ia-art"><Art kind={v.art} zone={sel} onZone={setSel} /></div>
        <div className="ia-step anim-up" key={sel}>
          <h3>{r.name} {r.ar && <span className="arabic" lang="ar">{r.ar}</span>}</h3>
          {r.letters && <p className="arabic ia-letters" lang="ar" dir="rtl">{r.letters}</p>}
          <p>{r.text}</p>
        </div>
      </div>
      <div className="ia-tabs wrap">
        {v.regions.map((x) => <button key={x.id} type="button" className={sel === x.id ? "on" : ""} onClick={() => setSel(x.id)}>{x.name}</button>)}
      </div>
    </div>
  );
}

