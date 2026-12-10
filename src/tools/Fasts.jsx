// /fasts: missed Ramadan fasts to make up, and fidya for days that can never
// be fasted. Saved to the account (table user_trackers, kind "fasts"), with a
// copy on the device in localStorage "deenhub_fasts".
import { useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { CountUp, Ring, pop } from "../components/Motion.jsx";
import { syncLabel, useSyncedTracker } from "../state/synced.js";
import "./tools.css";

const KEY = "deenhub_fasts";
const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "PKR", "INR", "BDT", "SAR", "AED", "QAR", "KWD", "MYR", "IDR", "TRY", "EGP", "NGN", "ZAR"];

const EMPTY = { owed: 0, made: 0, fidya_days: 0, paid_days: 0, price: "", currency: "USD" };
const hasData = (d) => d.owed > 0 || d.made > 0 || d.fidya_days > 0 || d.paid_days > 0 || !!d.price;

export default function Fasts() {
  const [d, setD, sync] = useSyncedTracker("fasts", KEY, EMPTY, hasData);
  const [add, setAdd] = useState("");
  const save = (patch) => setD((o) => ({ ...o, ...(typeof patch === "function" ? patch(o) : patch) }));

  const money = (n) => {
    try { return new Intl.NumberFormat(undefined, { style: "currency", currency: d.currency, maximumFractionDigits: 2 }).format(n); }
    catch { return `${n.toFixed(2)} ${d.currency}`; }
  };
  const price = Math.max(0, Number(d.price) || 0);
  const unpaid = Math.max(0, d.fidya_days - d.paid_days);
  const addOwed = (e) => { e.preventDefault(); const n = Math.max(0, Math.round(+add || 0)); if (n) { save((o) => ({ owed: o.owed + n })); setAdd(""); } };

  return (
    <>
      <PageHero kicker="Missed fasts" title="Fasts & fidya" arabic="القضاء والفدية">
        Keep count of the Ramadan fasts you need to make up, and work out the fidya for days you can never fast.
      </PageHero>

      <div className="qd-wrap">
        <section className="card qd-main">
          <h2 className="rm-h">Fasts to make up (qada)</h2>
          <p className="small muted">For days you missed because of illness, travel, a period, pregnancy or breastfeeding, and you are able to fast later.</p>
          <div className="tl-dash">
            <Ring value={d.made} max={d.owed + d.made} size={132} stroke={10} className="tl-dash-ring" label={`${d.made} of ${d.owed + d.made} fasts made up`}>
              <b><CountUp value={d.made} /></b><small>of {d.owed + d.made} fasted</small>
            </Ring>
            <div className="qd-sum">
              <div><span className="muted small">Still to fast</span><b><CountUp value={d.owed} /></b></div>
              <div><span className="muted small">Made up so far</span><b><CountUp value={d.made} /></b></div>
            </div>
          </div>
          <div className="fs-actions">
            <button type="button" className="btn btn-primary" disabled={!d.owed} onClick={(e) => { pop(e, d.owed === 1 ? "All made up ✓" : "May Allah accept it"); save((o) => ({ owed: o.owed - 1, made: o.made + 1 })); }}>✓ I fasted one today</button>
            <button type="button" className="btn btn-ghost btn-sm" disabled={!d.owed} onClick={() => save((o) => ({ owed: Math.max(0, o.owed - 1) }))}>Remove one (typo)</button>
          </div>
          <form className="fs-add" onSubmit={addOwed}>
            <label className="small">Add missed days
              <input type="number" min="1" inputMode="numeric" placeholder="e.g. 7" value={add} onChange={(e) => setAdd(e.target.value)} />
            </label>
            <button type="submit" className="btn btn-ghost btn-sm" disabled={!(+add > 0)}>Add</button>
          </form>
          <p className="small muted">Try to make them up before next Ramadan. The Maliki, Shafi'i and Hanbali schools say that delaying without a valid reason past the next Ramadan also needs one fidya per day; the Hanafi school says making them up is enough.</p>
        </section>

        <aside className="qd-side">
          <section className="card fs-fidya">
            <h2 className="rm-h">Fidya</h2>
            <p className="small muted">Only for someone who can't fast now and isn't expected to be able to later, such as old age or a long-term illness. Instead of each fast, you feed one poor person (Quran 2:184).</p>
            <div className="zk-row">
              <label className="small">Days of fidya
                <input type="number" min="0" inputMode="numeric" value={d.fidya_days || ""} placeholder="0" onChange={(e) => save({ fidya_days: Math.max(0, Math.round(+e.target.value || 0)) })} />
              </label>
              <label className="small">Currency
                <select value={d.currency} onChange={(e) => save({ currency: e.target.value })}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select>
              </label>
            </div>
            <label className="small fs-price">Cost of feeding one person for a day
              <input type="number" min="0" step="any" inputMode="decimal" placeholder="Your local amount" value={d.price} onChange={(e) => save({ price: e.target.value })} />
            </label>
            <p className="small muted">Your country's scholars, mosque or a Muslim charity announce this amount each Ramadan. Use theirs.</p>
            <div className="zk-result fs-total">
              <p className="rd-fast-label">Fidya to give</p>
              {price ? <p className="zk-big"><CountUp value={unpaid * price} format={money} /></p> : <p className="zk-verdict">Add the daily amount to see the total.</p>}
              <div className="zk-lines">
                <span>Days<b>{d.fidya_days}</b></span>
                <span>Already paid<b>{d.paid_days} days</b></span>
              </div>
              {unpaid > 0 && <button type="button" className="btn btn-gold btn-sm" onClick={() => save((o) => ({ paid_days: o.fidya_days }))}>Mark as paid</button>}
              {d.fidya_days > 0 && !unpaid && <p className="zk-verdict">✓ All paid. May Allah accept it.</p>}
            </div>
          </section>

          <section className="card qd-tips">
            <h2 className="rm-h">Good to know</h2>
            <ul className="small">
              <li>Breaking a Ramadan fast on purpose is far more serious. Scholars say it needs repentance and making up the day, and for some acts a kaffarah (60 days in a row, or feeding 60 poor people). Please ask a scholar.</li>
              <li>Fidya goes to poor Muslims, as food or its value. One payment can cover many days.</li>
            </ul>
            <p className="small muted">{syncLabel(sync)} This is a helper, not a fatwa.</p>
          </section>
        </aside>
      </div>
    </>
  );
}
