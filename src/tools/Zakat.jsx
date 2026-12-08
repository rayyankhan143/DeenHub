// /zakat: a simple zakat calculator. Gold and silver prices are fetched live
// when possible (free, no key), and can always be typed in by hand.
import { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import "./tools.css";

const KEY = "deenhub_zakat";
const OZ = 31.1035; // grams in a troy ounce
const NISAB_GOLD_G = 85;
const NISAB_SILVER_G = 595;
const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "PKR", "INR", "BDT", "SAR", "AED", "QAR", "KWD", "MYR", "IDR", "TRY", "EGP", "NGN", "ZAR"];

const ASSETS = [
  ["cash", "Cash at home and in bank accounts", "💵"],
  ["gold_g", "Gold you own (grams)", "🥇", "g"],
  ["silver_g", "Silver you own (grams)", "🥈", "g"],
  ["invest", "Shares, funds and crypto (today's value)", "📈"],
  ["business", "Business stock and goods for sale", "📦"],
  ["owed", "Money people owe you (that you expect back)", "🤝"],
];
const LESS = [["debts", "Debts and bills due now", "🧾"]];

function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }

async function livePrices(currency) {
  const [g, s, fx] = await Promise.all([
    fetch("https://api.gold-api.com/price/XAU").then((r) => r.json()),
    fetch("https://api.gold-api.com/price/XAG").then((r) => r.json()),
    currency === "USD" ? Promise.resolve({ rates: { USD: 1 } }) : fetch("https://open.er-api.com/v6/latest/USD").then((r) => r.json()),
  ]);
  const rate = fx?.rates?.[currency];
  if (!g?.price || !s?.price || !rate) throw new Error("no prices");
  return { gold: +((g.price / OZ) * rate).toFixed(2), silver: +((s.price / OZ) * rate).toFixed(3) };
}

export default function Zakat() {
  const [v, setV] = useState(() => ({ currency: "USD", basis: "silver", ...load() }));
  const [priceMsg, setPriceMsg] = useState("");
  const set = (k, val) => setV((o) => { const n = { ...o, [k]: val }; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* ignore */ } return n; });
  const num = (k) => Math.max(0, Number(v[k]) || 0);

  useEffect(() => {
    let alive = true;
    setPriceMsg("Getting today's gold and silver prices…");
    livePrices(v.currency)
      .then((p) => { if (!alive) return; set("gold_price", p.gold); set("silver_price", p.silver); setPriceMsg(`Live prices updated ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}. You can change them.`); })
      .catch(() => alive && setPriceMsg("Couldn't get live prices. Please type today's price per gram."));
    return () => { alive = false; };
  }, [v.currency]); // eslint-disable-line react-hooks/exhaustive-deps

  const r = useMemo(() => {
    const gp = num("gold_price"), sp = num("silver_price");
    const total = num("cash") + num("gold_g") * gp + num("silver_g") * sp + num("invest") + num("business") + num("owed");
    const net = Math.max(0, total - num("debts"));
    const nisab = v.basis === "gold" ? NISAB_GOLD_G * gp : NISAB_SILVER_G * sp;
    return { total, net, nisab, due: nisab > 0 && net >= nisab ? net * 0.025 : 0, ready: nisab > 0 };
  }, [v]); // eslint-disable-line react-hooks/exhaustive-deps

  const money = (n) => {
    try { return new Intl.NumberFormat(undefined, { style: "currency", currency: v.currency, maximumFractionDigits: 2 }).format(n); }
    catch { return `${n.toFixed(2)} ${v.currency}`; }
  };

  const field = ([k, label, icon, unit]) => (
    <label key={k} className="zk-field">
      <span className="zk-icon" aria-hidden="true">{icon}</span>
      <span className="zk-label">{label}</span>
      <span className="zk-input">
        <input type="number" inputMode="decimal" min="0" step="any" placeholder="0" value={v[k] ?? ""} onChange={(e) => set(k, e.target.value)} />
        <small>{unit || v.currency}</small>
      </span>
    </label>
  );

  return (
    <>
      <PageHero kicker="Calculator" title="Zakat" arabic="الزكاة">
        Add up what you own, take away what you owe now, and if it reaches the nisab and you've held it for one lunar year, zakat is 2.5%.
      </PageHero>

      <div className="zk-wrap">
        <section className="card zk-form">
          <div className="zk-row">
            <label className="small">Currency
              <select value={v.currency} onChange={(e) => set("currency", e.target.value)}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            <label className="small">Nisab based on
              <select value={v.basis} onChange={(e) => set("basis", e.target.value)}>
                <option value="silver">Silver (595 g)</option>
                <option value="gold">Gold (85 g)</option>
              </select>
            </label>
          </div>
          <div className="zk-row">
            <label className="small">Gold price per gram<input type="number" min="0" step="any" value={v.gold_price ?? ""} onChange={(e) => set("gold_price", e.target.value)} /></label>
            <label className="small">Silver price per gram<input type="number" min="0" step="any" value={v.silver_price ?? ""} onChange={(e) => set("silver_price", e.target.value)} /></label>
          </div>
          {priceMsg && <p className="small muted zk-note">{priceMsg}</p>}
          <p className="small muted zk-note">Many scholars suggest the silver nisab today, as it means more people give and more reaches the poor.</p>
          <h2 className="zk-h">What you own</h2>
          {ASSETS.map(field)}
          <h2 className="zk-h">Take away</h2>
          {LESS.map(field)}
        </section>

        <aside className="zk-side">
          <section className={"zk-result" + (r.due > 0 ? " due" : "")} aria-live="polite">
            <p className="rd-fast-label">Zakat to pay</p>
            <p className="zk-big">{money(r.due)}</p>
            <div className="zk-lines">
              <span>Total assets<b>{money(r.total)}</b></span>
              <span>After debts<b>{money(r.net)}</b></span>
              <span>Nisab ({v.basis})<b>{r.ready ? money(r.nisab) : "Add price"}</b></span>
            </div>
            <p className="zk-verdict">{!r.ready ? "Add the gold or silver price to check the nisab." : r.net >= r.nisab ? "✓ Your wealth is above the nisab." : "Your wealth is below the nisab, so no zakat is due on it."}</p>
          </section>
          <section className="card zk-tips">
            <h2 className="rm-h">Good to know</h2>
            <ul className="small">
              <li>Zakat is due once your wealth has stayed above the nisab for one Islamic (lunar) year.</li>
              <li>Your home, car, furniture and clothes for personal use are not counted.</li>
              <li>Scholars differ on gold jewellery worn regularly. If unsure, including it is the safer choice.</li>
              <li>This is a helper, not a fatwa. For business, pensions or complex cases, ask a trusted scholar.</li>
            </ul>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { const keep = { currency: v.currency, basis: v.basis, gold_price: v.gold_price, silver_price: v.silver_price }; try { localStorage.setItem(KEY, JSON.stringify(keep)); } catch { /* ignore */ } setV(keep); }}>Clear my numbers</button>
          </section>
        </aside>
      </div>
    </>
  );
}
