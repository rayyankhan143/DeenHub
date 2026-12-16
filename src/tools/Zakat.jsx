// /zakat: a simple zakat calculator. Gold and silver prices are fetched live
// when possible (free, no key), and can always be typed in by hand.
import { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { BarsIcon, BoxIcon, CashIcon, ChartIcon, HandshakeIcon, ReceiptIcon } from "../components/Icons.jsx";
import { CountUp } from "../components/Motion.jsx";
import { useUserState } from "../state/userState.jsx";
import "./tools.css";

const KEY = "deenhub_zakat";
const OZ = 31.1035; // grams in a troy ounce
const NISAB_GOLD_G = 85;
const NISAB_SILVER_G = 595;
const TOLA = 11.664; // grams in a tola (used for gold in Pakistan and India)
// In tola, the nisab is the traditional 7.5 tola gold / 52.5 tola silver used in
// Pakistan and India (slightly more than 85 g / 595 g).
const NISAB_GOLD_TOLA = 7.5;
const NISAB_SILVER_TOLA = 52.5;
const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "PKR", "INR", "BDT", "SAR", "AED", "QAR", "KWD", "MYR", "IDR", "TRY", "EGP", "NGN", "ZAR"];

const ASSETS = [
  ["cash", "Cash at home and in bank accounts", CashIcon],
  ["gold_g", "Gold you own", BarsIcon, "metal"],
  ["silver_g", "Silver you own", BarsIcon, "metal"],
  ["invest", "Shares, funds and crypto (today's value)", ChartIcon],
  ["business", "Business stock and goods for sale", BoxIcon],
  ["owed", "Money people owe you (that you expect back)", HandshakeIcon],
];
const LESS = [["debts", "Debts and bills due now", ReceiptIcon]];

// A first guess at the visitor's currency from their browser's region.
const REGION_CCY = { GB: "GBP", US: "USD", PK: "PKR", IN: "INR", BD: "BDT", SA: "SAR", AE: "AED", CA: "CAD", AU: "AUD", MY: "MYR", ID: "IDR", TR: "TRY", EG: "EGP", NG: "NGN", ZA: "ZAR", QA: "QAR", KW: "KWD",
  DE: "EUR", FR: "EUR", NL: "EUR", BE: "EUR", IT: "EUR", ES: "EUR", IE: "EUR", AT: "EUR", FI: "EUR", PT: "EUR", GR: "EUR" };
function guessCurrency(cc) {
  const fromLoc = REGION_CCY[String(cc || "").toUpperCase()];
  if (fromLoc) return fromLoc;
  try { if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Karachi") return "PKR"; } catch { /* ignore */ }
  try { return REGION_CCY[new Intl.Locale(navigator.language).maximize().region] || "USD"; } catch { return "USD"; }
}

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
  const { state } = useUserState();
  const [v, setV] = useState(() => {
    const currency = guessCurrency(state.settings.prayer_location?.cc);
    return { currency, basis: "silver", unit: currency === "PKR" || currency === "INR" ? "tola" : "g", ...load() };
  });
  const tola = v.unit === "tola";
  const per = tola ? TOLA : 1; // grams in the chosen unit
  const goldNisabG = tola ? NISAB_GOLD_TOLA * TOLA : NISAB_GOLD_G;
  const silverNisabG = tola ? NISAB_SILVER_TOLA * TOLA : NISAB_SILVER_G;
  const [priceMsg, setPriceMsg] = useState("");
  const [live, setLive] = useState(null); // { at } once today's prices have loaded
  const set = (k, val) => setV((o) => { const n = { ...o, [k]: val }; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* ignore */ } return n; });
  const num = (k) => Math.max(0, Number(v[k]) || 0);

  useEffect(() => {
    let alive = true;
    setPriceMsg("Getting today's gold and silver prices…");
    livePrices(v.currency)
      .then((p) => {
        if (!alive) return;
        set("gold_price", p.gold); set("silver_price", p.silver);
        const at = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
        setLive({ at });
        setPriceMsg(`Live prices, updated ${at}. You can change them.`);
      })
      .catch(() => { if (alive) { setLive(null); setPriceMsg(`Couldn't get live prices. Please type today's price per ${v.unit === "tola" ? "tola" : "gram"}.`); } });
    return () => { alive = false; };
  }, [v.currency]); // eslint-disable-line react-hooks/exhaustive-deps

  const r = useMemo(() => {
    const gp = num("gold_price"), sp = num("silver_price");
    const total = num("cash") + num("gold_g") * per * gp + num("silver_g") * per * sp + num("invest") + num("business") + num("owed");
    const net = Math.max(0, total - num("debts"));
    const nisab = v.basis === "gold" ? goldNisabG * gp : silverNisabG * sp;
    return { total, net, nisab, due: nisab > 0 && net >= nisab ? net * 0.025 : 0, ready: nisab > 0 };
  }, [v]); // eslint-disable-line react-hooks/exhaustive-deps

  const money = (n) => {
    if (v.currency === "PKR") return "Rs " + Math.round(n).toLocaleString("en-PK");
    try { return new Intl.NumberFormat(undefined, { style: "currency", currency: v.currency, maximumFractionDigits: 2 }).format(n); }
    catch { return `${n.toFixed(2)} ${v.currency}`; }
  };

  // Prices are kept per gram; in tola mode they are shown and typed per tola.
  const shown = (k) => (v[k] === undefined || v[k] === "" ? "" : tola ? +(Number(v[k]) * TOLA).toFixed(2) : v[k]);
  const setPrice = (k, val) => set(k, val === "" ? "" : tola ? Number(val) / TOLA : val);

  // Switching grams/tola converts the amounts already typed in.
  const changeUnit = (unit) => setV((o) => {
    const f = unit === "tola" ? 1 / TOLA : TOLA;
    const conv = (x) => (x === undefined || x === "" ? x : +(Number(x) * f).toFixed(3));
    const n = { ...o, unit, gold_g: conv(o.gold_g), silver_g: conv(o.silver_g) };
    try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* ignore */ }
    return n;
  });

  const field = ([k, label, icon, unit]) => (
    <label key={k} className="zk-field">
      <span className={"zk-icon" + (k === "gold_g" ? " gold" : k === "silver_g" ? " silver" : "")} aria-hidden="true">{(() => { const I = icon; return <I width={20} height={20} />; })()}</span>
      <span className="zk-label">{label}</span>
      <span className="zk-input">
        <input type="number" inputMode="decimal" min="0" step="any" placeholder="0" value={v[k] ?? ""} onChange={(e) => set(k, e.target.value)} />
        <small>{unit === "metal" ? (tola ? "tola" : "g") : unit || v.currency}</small>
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
            <label className="small">Weigh gold and silver in
              <select value={v.unit || "g"} onChange={(e) => changeUnit(e.target.value)}>
                <option value="g">Grams</option>
                <option value="tola">Tola (11.664 g)</option>
              </select>
            </label>
            <label className="small">Nisab based on
              <select value={v.basis} onChange={(e) => set("basis", e.target.value)}>
                <option value="silver">Silver (595 g · 52.5 tola)</option>
                <option value="gold">Gold (85 g · 7.5 tola)</option>
              </select>
            </label>
          </div>
          <div className="zk-row">
            <label className="small">Gold price per {tola ? "tola" : "gram"}<input type="number" min="0" step="any" value={shown("gold_price")} onChange={(e) => setPrice("gold_price", e.target.value)} /></label>
            <label className="small">Silver price per {tola ? "tola" : "gram"}<input type="number" min="0" step="any" value={shown("silver_price")} onChange={(e) => setPrice("silver_price", e.target.value)} /></label>
          </div>
          {priceMsg && <p className="small muted zk-note">{priceMsg}</p>}
          <p className="small muted zk-note">Many scholars suggest the silver nisab today, as it means more people give and more reaches the poor.</p>
          <h2 className="zk-h">What you own</h2>
          {ASSETS.map(field)}
          <h2 className="zk-h">Take away</h2>
          {LESS.map(field)}
        </section>

        <aside className="zk-side">
          <section className="card zk-nisab" aria-live="polite">
            <div className="zk-nisab-head">
              <h2 className="rm-h">Today's nisab</h2>
              <span className={"zk-live" + (live ? " on" : "")}>{live ? `● Live · ${live.at}` : "Typed by hand"}</span>
            </div>
            <div className="zk-nisab-grid">
              <button type="button" className={"zk-nisab-opt" + (v.basis === "silver" ? " on" : "")} onClick={() => set("basis", "silver")}>
                <small><BarsIcon width={14} height={14} className="zk-mini silver" /> Silver · {tola ? "52.5 tola" : "595 g"}</small><b>{num("silver_price") ? money(silverNisabG * num("silver_price")) : "Add price"}</b>
              </button>
              <button type="button" className={"zk-nisab-opt" + (v.basis === "gold" ? " on" : "")} onClick={() => set("basis", "gold")}>
                <small><BarsIcon width={14} height={14} className="zk-mini gold" /> Gold · {tola ? "7.5 tola" : "85 g"}</small><b>{num("gold_price") ? money(goldNisabG * num("gold_price")) : "Add price"}</b>
              </button>
            </div>
            <p className="small muted">If your savings stay above the nisab for a lunar year, zakat is due. Tap one to use it. Prices from gold-api.com.</p>
          </section>
          <section className={"zk-result" + (r.due > 0 ? " due" : "")} aria-live="polite">
            <p className="rd-fast-label">Zakat to pay</p>
            <p className="zk-big"><CountUp value={r.due} format={money} duration={600} /></p>
            {r.ready && (
              <div className="zk-meter" aria-label={`${Math.round((r.net / r.nisab) * 100)}% of the nisab`}>
                <div className="zk-meter-bar"><span style={{ width: `${Math.min(100, (r.net / r.nisab) * 100)}%` }} /><i style={{ left: `${Math.min(100, 100 / Math.max(1, r.net / r.nisab))}%` }} title="Nisab" /></div>
                <div className="zk-meter-legend"><span>{r.net >= r.nisab ? "Above the nisab" : `${Math.round((r.net / r.nisab) * 100)}% of the nisab`}</span><span>Nisab {money(r.nisab)}</span></div>
              </div>
            )}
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
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { const keep = { currency: v.currency, basis: v.basis, unit: v.unit, gold_price: v.gold_price, silver_price: v.silver_price }; try { localStorage.setItem(KEY, JSON.stringify(keep)); } catch { /* ignore */ } setV(keep); }}>Clear my numbers</button>
          </section>
        </aside>
      </div>
    </>
  );
}
