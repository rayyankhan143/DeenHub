import { useEffect, useState } from "react";
import ContactForm from "./ContactForm.jsx";
import { api } from "../compete/api.js";
import "./desk.css";
import { BRAND } from "../brand.js";

const LABEL = { open: "Open", high: "High priority", closed: "Closed" };

// In-app help: send a message and see the admin's replies.
export default function Help() {
  const [tickets, setTickets] = useState(null);
  const load = () => api("/api/me/tickets").then((d) => setTickets(d.tickets)).catch(() => setTickets([]));
  useEffect(() => { load(); }, []);
  return (
    <section className="desk">
      <header className="anim-up">
        <span className="badge">💬 Help</span>
        <h1>Contact {BRAND}</h1>
        <p className="muted">Questions, ideas or a problem? Send a message and the team will reply here.</p>
      </header>
      <div className="card anim-up" style={{ "--d": "60ms" }}><ContactForm onSent={load} /></div>
      {tickets && tickets.length > 0 && (
        <div className="desk-list">
          <h2>Your messages</h2>
          {tickets.map((t) => (
            <article key={t.id} className="card ticket">
              <div className="ticket-top"><strong>{t.title}</strong><span className={"status-chip " + t.status}>{LABEL[t.status]}</span></div>
              <p className="ticket-body">{t.content}</p>
              {t.replies.map((r) => (
                <div key={r.id} className="reply"><span className="reply-who">{BRAND} team</span><p>{r.body}</p></div>
              ))}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
