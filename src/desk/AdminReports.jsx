import { useEffect, useState } from "react";
import { api } from "../compete/api.js";

const fmt = (ts) => new Date(ts.replace(" ", "T") + "Z").toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// Admin list of "Report a problem" reports: open ones first, a button to mark each fixed.
export default function AdminReports() {
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState(null);
  const [filter, setFilter] = useState("open");
  const [big, setBig] = useState(null);
  useEffect(() => { api("/api/admin/reports").then(setData).catch((e) => setMsg(e.message)); }, []);

  async function setStatus(r, status) {
    setData((d) => ({ reports: d.reports.map((x) => (x.id === r.id ? { ...x, status } : x)) }));
    await api("/api/admin/reports/status", { id: r.id, status }).catch((e) => setMsg(e.message));
  }

  const all = data?.reports || [];
  const list = all.filter((r) => filter === "all" || r.status === "open");
  const openCount = all.filter((r) => r.status === "open").length;

  return (
    <section className="card" aria-labelledby="rep-title">
      <div className="section-head admin-comp-head">
        <div>
          <h2 id="rep-title">🐞 Problem reports {openCount > 0 && <span className="count-pill">{openCount}</span>}</h2>
          <p className="muted">Sent from the Report button on every page, with the page and device.</p>
        </div>
        <select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Show">
          <option value="open">Not fixed yet</option>
          <option value="all">All reports</option>
        </select>
      </div>
      {msg && <div className="notice" role="status">{msg}</div>}
      {data && list.length === 0 && <p className="muted">No problems to fix. 🎉</p>}
      <div className="desk-list">
        {list.map((r) => (
          <article key={r.id} className={"ticket admin-ticket rp-item " + (r.status === "fixed" ? "s-closed" : "s-open")}>
            <div className="ticket-top">
              <div>
                <strong><a href={r.page} target="_blank" rel="noreferrer" className="accent">{r.page}</a></strong>
                <p className="muted small">{r.name || "Deleted account"}{r.email && <> · <a href={`mailto:${r.email}`} className="accent">{r.email}</a></>} · {fmt(r.created_at)}</p>
              </div>
              {r.status === "fixed"
                ? <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus(r, "open")}>✓ Fixed · reopen</button>
                : <button type="button" className="btn btn-primary btn-sm" onClick={() => setStatus(r, "fixed")}>Mark fixed</button>}
            </div>
            <p className="ticket-body">{r.body}</p>
            {r.screenshot && (
              <button type="button" className="rp-thumb" onClick={() => setBig(r.screenshot)} aria-label="Open screenshot">
                <img src={r.screenshot} alt="Screenshot from the report" />
              </button>
            )}
            <p className="muted small rp-device">📱 {r.device}</p>
          </article>
        ))}
      </div>
      {big && (
        <div className="rp-wrap" onClick={() => setBig(null)} role="dialog" aria-label="Screenshot">
          <img src={big} alt="Screenshot" className="rp-big" />
        </div>
      )}
    </section>
  );
}
