import { useCallback, useEffect, useState } from "react";
import { api } from "../compete/api.js";
import "./academy.css";

// Admin: approve or reject requests to retake an Academy final exam.
export default function AdminRetakes() {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    api("/api/admin/retakes").then((d) => setList(d.requests)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function decide(id, approve) {
    try {
      await api("/api/admin/retakes/decide", { id, approve });
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  const pending = list?.filter((r) => r.status === "pending").length || 0;
  return (
    <section className="card">
      <h2 className="coming-title">🎓 Exam retake requests {pending > 0 && <span className="rt-status pending">{pending} waiting</span>}</h2>
      <p className="muted small">Approving unlocks the Academy exam so the person can take it again. Their old score is cleared.</p>
      {error && <div className="notice" role="alert">{error}</div>}
      {list && list.length === 0 && <p className="muted">No requests yet.</p>}
      {list && list.length > 0 && (
        <div className="table-wrap">
          <table className="table rt-table">
            <thead><tr><th>Name</th><th>Email</th><th>Course</th><th>Score</th><th>Reason</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.email}</td>
                  <td>{r.course_title}</td>
                  <td>{r.score}</td>
                  <td className="small">{r.reason || "—"}</td>
                  <td><span className={`rt-status ${r.status}`}>{r.status}</span></td>
                  <td>
                    {r.status === "pending" && (
                      <>
                        <button className="btn btn-primary btn-sm" onClick={() => decide(r.id, true)}>Approve</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => decide(r.id, false)}>Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
