import { useState } from "react";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";

// Contact / support form. Saves straight into the admin's Help desk inbox.
export default function ContactForm({ onSent }) {
  const { user } = useAuth() || {};
  const [f, setF] = useState({ guest_name: user?.name || "", guest_email: user?.email || "", ticket_title: "", ticket_content: "" });
  const [state, setState] = useState({ busy: false, ok: false, error: "" });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, ok: false, error: "" });
    try {
      await api("/api/contact", { ...f, submission_timestamp: new Date().toISOString() });
      setState({ busy: false, ok: true, error: "" });
      setF((x) => ({ ...x, ticket_title: "", ticket_content: "" }));
      onSent?.();
    } catch (err) {
      setState({ busy: false, ok: false, error: err.message });
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="contact-row">
        <label className="field"><span>Your name</span><input value={f.guest_name} onChange={set("guest_name")} required maxLength={100} /></label>
        <label className="field"><span>Email</span><input type="email" value={f.guest_email} onChange={set("guest_email")} required maxLength={200} /></label>
      </div>
      <label className="field"><span>Subject</span><input value={f.ticket_title} onChange={set("ticket_title")} required maxLength={150} /></label>
      <label className="field"><span>Message</span><textarea rows={5} value={f.ticket_content} onChange={set("ticket_content")} required maxLength={5000} /></label>
      {state.error && <div className="notice" role="alert">{state.error}</div>}
      {state.ok && <div className="notice ok" role="status">JazakAllahu khayran! Your message was sent. {user ? "You'll see our reply right here in the app." : "We'll reply by email, in shaa Allah."}</div>}
      <button type="submit" className="btn btn-primary" disabled={state.busy}>{state.busy ? "Sending…" : "Send message"}</button>
    </form>
  );
}
