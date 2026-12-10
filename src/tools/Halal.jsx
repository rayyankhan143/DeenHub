// /halal: check E-numbers and ingredient lists against our list (halalData.js).
// Everything runs on the device: no server, no cost.
import { useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { BY_CODE, ENUMBERS, WORDS } from "./halalData.js";
import "./tools.css";

const LABEL = { h: "Halal", d: "Doubtful", x: "Haram" };
const ORDER = { x: 0, d: 1, h: 2 };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Names of E-numbers that are also found in plain ingredient lists (e.g. "pectin").
const NAMES = ENUMBERS.map((e) => [e.name.split(" (")[0].split(" / ")[0].toLowerCase(), e]).filter(([n]) => n.length >= 5);
const PHRASES = [
  ...WORDS.map(([w, status, why]) => ({ w, item: { label: w[0].toUpperCase() + w.slice(1), status, why } })),
  ...NAMES.map(([w, e]) => ({ w, item: { label: e.name, code: e.code, status: e.status, why: e.why } })),
].sort((a, b) => b.w.length - a.w.length);

export function checkText(text) {
  const raw = String(text || "").trim();
  if (!raw) return [];
  const lower = raw.toLowerCase();
  const taken = [];
  const free = (a, b) => !taken.some(([x, y]) => a < y && b > x);
  const out = new Map();
  const add = (key, item) => { if (!out.has(key)) out.set(key, item); };

  // A bare number like "471" means E471.
  if (/^\d{3,4}[a-f]?$/i.test(raw)) {
    const e = BY_CODE["e" + lower] || BY_CODE["e" + lower.replace(/[a-f]$/, "")];
    add(lower, e ? { label: e.name, code: e.code, status: e.status, why: e.why } : { label: "E" + raw, status: "?", why: "Not in our list. Ask the maker or check a halal authority." });
    return [...out.values()];
  }

  for (const m of lower.matchAll(/(?<![a-z0-9])e\s?-?\s?(\d{3,4})\s?([a-f])?(?![0-9])/g)) {
    const code = "e" + m[1] + (m[2] || "");
    const e = BY_CODE[code] || BY_CODE["e" + m[1]];
    taken.push([m.index, m.index + m[0].length]);
    add(e ? e.code : code, e ? { label: e.name, code: e.code, status: e.status, why: e.why } : { label: code.toUpperCase(), code: code.toUpperCase(), status: "?", why: "Not in our list. Ask the maker or check a halal authority." });
  }
  for (const { w, item } of PHRASES) {
    const re = new RegExp(`(?<![a-z])${esc(w)}(?![a-z])`, "g");
    for (const m of lower.matchAll(re)) {
      const a = m.index, b = a + m[0].length;
      if (!free(a, b)) continue;
      taken.push([a, b]);
      add(item.code || w, item);
    }
  }
  return [...out.values()].sort((a, b) => (ORDER[a.status] ?? 1.5) - (ORDER[b.status] ?? 1.5));
}

function Verdict({ items }) {
  if (!items.length) return null;
  const has = (s) => items.some((i) => i.status === s);
  const n = (s) => items.filter((i) => i.status === s).length;
  const chips = (
    <span className="hl-tally">
      {n("x") > 0 && <span className="hl-badge x">{n("x")} haram</span>}
      {n("d") + n("?") > 0 && <span className="hl-badge d">{n("d") + n("?")} doubtful</span>}
      {n("h") > 0 && <span className="hl-badge h">{n("h")} halal</span>}
    </span>
  );
  const key = items.map((i) => i.status).join("");
  if (has("x")) return <div key={key} className="hl-verdict-wrap x"><p className="hl-verdict x">⛔ Contains something haram. Avoid it.</p>{chips}</div>;
  if (has("d") || has("?")) return <div key={key} className="hl-verdict-wrap d"><p className="hl-verdict d">⚠️ Some ingredients are doubtful. Look for a trusted halal logo, or ask the maker where they come from.</p>{chips}</div>;
  return <div key={key} className="hl-verdict-wrap h"><p className="hl-verdict h">✓ Nothing doubtful found in what you entered.</p>{chips}</div>;
}


function Item({ it, i = 0 }) {
  const s = it.status === "?" ? "q" : it.status;
  return (
    <li className={"hl-item anim-up " + s} style={{ "--d": `${i * 50}ms` }}>
      <span className={"hl-badge " + s}>{LABEL[it.status] || "Unknown"}</span>
      <div>
        <b>{it.code ? `${it.code} · ` : ""}{it.label}</b>
        <p className="small muted">{it.why}</p>
      </div>
    </li>
  );
}

export default function Halal() {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const items = useMemo(() => checkText(text), [text]);
  const list = useMemo(() => {
    const k = q.trim().toLowerCase().replace(/^e\s?/, "");
    return ENUMBERS.filter((e) => (filter === "all" || e.status === filter) && (!k || e.code.toLowerCase().includes(k) || e.name.toLowerCase().includes(k)));
  }, [filter, q]);
  const count = (s) => ENUMBERS.filter((e) => e.status === s).length;

  return (
    <>
      <PageHero kicker="Halal check" title="Ingredient checker" arabic="حلال">
        Type an E-number, or paste the whole ingredients list from a packet. We'll flag anything haram or doubtful.
      </PageHero>

      <div className="hl-wrap">
        <section className="card hl-check">
          <label htmlFor="hl-in" className="rm-h">What's in it?</label>
          <textarea id="hl-in" rows={4} value={text} onChange={(e) => setText(e.target.value)}
            placeholder="e.g. E471   or   Sugar, glucose syrup, gelatine, citric acid, E120, natural flavouring" />
          <div className="hl-try small muted">
            Try: {["E471", "E120", "Sugar, gelatine, E330, colour (E160a)", "Flour, palm oil, emulsifier (soy lecithin), salt"].map((t) => (
              <button key={t} type="button" className="chip-btn" onClick={() => setText(t)}>{t.length > 22 ? t.slice(0, 22) + "…" : t}</button>
            ))}
          </div>
          <Verdict items={items} />
          {items.length > 0 && <ul className="hl-list">{items.map((it, i) => <Item key={(it.code || it.label) + i} it={it} i={i} />)}</ul>}
          {text.trim() && !items.length && <p className="small muted">We didn't spot any E-numbers or ingredients we know about. Ingredients like sugar, flour, salt and vegetable oil are fine.</p>}
        </section>

        <aside className="card hl-info">
          <h2 className="rm-h">How to read this</h2>
          <ul className="small">
            <li><b className="hl-c h">Halal</b>: from plants, minerals or microbes, or made synthetically.</li>
            <li><b className="hl-c d">Doubtful</b>: it can come from animals (sometimes pigs) or scholars differ. The packet alone can't tell you, so look for a halal logo or ask the maker.</li>
            <li><b className="hl-c x">Haram</b>: pork and pig products, alcoholic drinks and blood.</li>
          </ul>
          <p className="small muted">This is a helper, not a fatwa. The same E-number can be halal from one maker and not from another, and recipes change. A trusted halal certificate is always the surest sign.</p>
        </aside>
      </div>

      <section className="card hl-browse">
        <div className="hl-browse-head">
          <h2 className="rm-h">All E-numbers ({ENUMBERS.length})</h2>
          <input type="search" placeholder="Search E-number or name" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search E-numbers" />
        </div>
        <div className="hl-filters" role="tablist">
          {[["all", `All`], ["h", `Halal (${count("h")})`], ["d", `Doubtful (${count("d")})`]].map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={filter === k} className={"chip-btn" + (filter === k ? " on" : "")} onClick={() => setFilter(k)}>{l}</button>
          ))}
        </div>
        <ul className="hl-table">
          {list.map((e) => (
            <li key={e.code}>
              <details className={"hl-row " + e.status}>
                <summary><b>{e.code}</b><span>{e.name}</span><span className={"hl-badge " + e.status}>{LABEL[e.status]}</span></summary>
                <p className="small muted">{e.why}</p>
              </details>
            </li>
          ))}
          {!list.length && <li className="muted small">Nothing matches.</li>}
        </ul>
        <p className="small muted">No E-number is haram in every case, so none is marked haram here. Tap a row to see why.</p>
      </section>
    </>
  );
}
