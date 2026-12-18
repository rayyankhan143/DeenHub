// Help desk (contact form -> admin inbox -> admin reply -> popup for the user)
// and admin account controls (freeze / unfreeze, set a new password).
import { PLAN_IDS } from "../src/plans.js";

export const DESK_TABLES = [
  `CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    guest_name TEXT NOT NULL,
    guest_email TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS ticket_replies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_id INTEGER NOT NULL,
    body TEXT NOT NULL,
    seen INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
];

const STATUSES = ["open", "high", "closed"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Sends the admin a copy by email, only if a Resend key is set in Cloudflare
// (Settings -> Variables and Secrets: RESEND_API_KEY and ADMIN_EMAIL).
async function emailCopy(env, t) {
  if (!env.RESEND_API_KEY || !env.ADMIN_EMAIL) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM || "DeenNest <onboarding@resend.dev>",
        to: [env.ADMIN_EMAIL],
        reply_to: t.guest_email,
        subject: `[DeenNest help] ${t.title}`,
        text: `From: ${t.guest_name} <${t.guest_email}>\nSent: ${t.at}\n\n${t.content}\n\nReply from the Admin page: Help desk.`,
      }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export function deskRoutes({ json, readJson, currentUser, hashPassword, randomHex }) {
  async function needAdmin(request, env) {
    const user = await currentUser(request, env);
    if (!user) return [null, json({ error: "Please log in." }, 401)];
    if (user.role !== "admin") return [null, json({ error: "Admins only." }, 403)];
    return [user, null];
  }

  // Anyone can write in, logged in or not.
  async function contact(request, env, ctx) {
    const user = await currentUser(request, env);
    const b = await readJson(request);
    const t = {
      guest_name: String(b?.guest_name ?? user?.name ?? "").trim(),
      guest_email: String(b?.guest_email ?? user?.email ?? "").trim().toLowerCase(),
      title: String(b?.ticket_title ?? "").trim(),
      content: String(b?.ticket_content ?? "").trim(),
      at: new Date().toISOString(),
    };
    if (!t.guest_name || t.guest_name.length > 100) return json({ error: "Please enter your name." }, 400);
    if (!EMAIL_RE.test(t.guest_email) || t.guest_email.length > 200) return json({ error: "Please enter a valid email address." }, 400);
    if (!t.title || t.title.length > 150) return json({ error: "Please add a short subject (up to 150 letters)." }, 400);
    if (!t.content || t.content.length > 5000) return json({ error: "Please write your message (up to 5000 letters)." }, 400);
    const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM tickets WHERE guest_email = ? AND created_at > datetime('now', '-1 day')")
      .bind(t.guest_email).first();
    if (recent.n >= 5) return json({ error: "You've sent a few messages today already. We'll get back to you soon, in shaa Allah." }, 429);

    const r = await env.DB.prepare("INSERT INTO tickets (user_id, guest_name, guest_email, title, content) VALUES (?, ?, ?, ?, ?)")
      .bind(user?.id ?? null, t.guest_name, t.guest_email, t.title, t.content).run();
    const mail = emailCopy(env, t);
    if (ctx?.waitUntil) ctx.waitUntil(mail);
    else await mail;
    return json({ ok: true, id: r.meta.last_row_id }, 201);
  }

  async function myTickets(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const [{ results: tickets }, { results: replies }] = await env.DB.batch([
      env.DB.prepare("SELECT id, title, content, status, created_at FROM tickets WHERE user_id = ? OR guest_email = ? ORDER BY id DESC LIMIT 50").bind(user.id, user.email),
      env.DB.prepare(
        `SELECT r.id, r.ticket_id, r.body, r.seen, r.created_at FROM ticket_replies r JOIN tickets t ON t.id = r.ticket_id
          WHERE t.user_id = ? OR t.guest_email = ? ORDER BY r.id`
      ).bind(user.id, user.email),
    ]);
    return json({ tickets: tickets.map((t) => ({ ...t, replies: replies.filter((r) => r.ticket_id === t.id) })) });
  }

  async function unseenReplies(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const { results } = await env.DB.prepare(
      `SELECT r.id, r.body, r.created_at, t.title, t.status FROM ticket_replies r JOIN tickets t ON t.id = r.ticket_id
        WHERE (t.user_id = ? OR t.guest_email = ?) AND r.seen = 0 ORDER BY r.id`
    ).bind(user.id, user.email).all();
    return json({ replies: results });
  }

  async function repliesSeen(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    await env.DB.prepare(
      "UPDATE ticket_replies SET seen = 1 WHERE ticket_id IN (SELECT id FROM tickets WHERE user_id = ? OR guest_email = ?)"
    ).bind(user.id, user.email).run();
    return json({ ok: true });
  }

  // ---------- admin: help desk ----------
  async function adminTickets(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const [{ results: tickets }, { results: replies }] = await env.DB.batch([
      env.DB.prepare("SELECT * FROM tickets ORDER BY CASE status WHEN 'high' THEN 0 WHEN 'open' THEN 1 ELSE 2 END, id DESC LIMIT 200"),
      env.DB.prepare("SELECT id, ticket_id, body, seen, created_at FROM ticket_replies ORDER BY id"),
    ]);
    return json({
      tickets: tickets.map((t) => ({ ...t, replies: replies.filter((r) => r.ticket_id === t.id) })),
      email_copies: !!(env.RESEND_API_KEY && env.ADMIN_EMAIL),
    });
  }

  async function adminStatus(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const b = await readJson(request);
    if (!STATUSES.includes(b?.status)) return json({ error: "Unknown status." }, 400);
    await env.DB.prepare("UPDATE tickets SET status = ? WHERE id = ?").bind(b.status, Number(b.id)).run();
    return json({ ok: true });
  }

  async function adminReply(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const b = await readJson(request);
    const body = String(b?.body ?? "").trim();
    if (!body || body.length > 5000) return json({ error: "Please write a reply (up to 5000 letters)." }, 400);
    const t = await env.DB.prepare("SELECT id, user_id FROM tickets WHERE id = ?").bind(Number(b.id)).first();
    if (!t) return json({ error: "That message doesn't exist." }, 404);
    await env.DB.prepare("INSERT INTO ticket_replies (ticket_id, body) VALUES (?, ?)").bind(t.id, body).run();
    if (b.status && STATUSES.includes(b.status)) await env.DB.prepare("UPDATE tickets SET status = ? WHERE id = ?").bind(b.status, t.id).run();
    return json({ ok: true, delivered: !!t.user_id });
  }

  // ---------- admin: accounts ----------
  // Flag an account when, within 7 days, it logged in from this many different
  // cities or connections. Phones change connection often, so the IP bar is high.
  const SHARED_PLACES = 4;
  const SHARED_IPS = 10;
  async function adminUsers(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      "SELECT id, name, email, role, xp, is_locked, created_at, last_login_at, plan, plus_until, trial_started_at FROM users ORDER BY id DESC LIMIT 500"
    ).all();
    // "Shared account?" flag: log ins from many different places in the last 7 days.
    let places = new Map();
    try {
      const p = await env.DB.prepare(
        `SELECT user_id, COUNT(DISTINCT place) AS places, COUNT(DISTINCT ip) AS ips, GROUP_CONCAT(DISTINCT place) AS list
           FROM login_places WHERE created_at > datetime('now', '-7 days') GROUP BY user_id`
      ).all();
      places = new Map(p.results.map((r) => [r.user_id, r]));
    } catch { /* table not made yet */ }
    const users = results.map((u) => {
      const p = places.get(u.id);
      return { ...u, places: p?.places || 0, ips: p?.ips || 0, place_list: p ? String(p.list || "").split(",").slice(0, 12) : [], shared_flag: !!p && (p.places >= SHARED_PLACES || p.ips >= SHARED_IPS) };
    });
    users.sort((a, b) => b.shared_flag - a.shared_flag);
    return json({ users, shared_rule: { places: SHARED_PLACES, ips: SHARED_IPS } });
  }

  async function adminLock(request, env) {
    const [admin, err] = await needAdmin(request, env);
    if (err) return err;
    const b = await readJson(request);
    const id = Number(b?.id);
    if (id === admin.id) return json({ error: "You can't freeze your own account." }, 400);
    const locked = b?.locked ? 1 : 0;
    await env.DB.prepare("UPDATE users SET is_locked = ? WHERE id = ?").bind(locked, id).run();
    if (locked) await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id).run(); // logs them out everywhere
    return json({ ok: true, locked: !!locked });
  }

  // Give an account a plan, free of charge (no payments yet; also for test accounts).
  async function adminPlan(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const b = await readJson(request);
    const plan = PLAN_IDS.includes(b?.plan) ? b.plan : null;
    if (!plan) return json({ error: "Pick Free, Plus, Family or Teacher." }, 400);
    await env.DB.prepare("UPDATE users SET plan = ? WHERE id = ?").bind(plan, Number(b?.id) || 0).run();
    return json({ ok: true, plan });
  }

  async function adminPassword(request, env) {
    const [, err] = await needAdmin(request, env);
    if (err) return err;
    const b = await readJson(request);
    const password = String(b?.password ?? "");
    if (password.length < 6 || password.length > 200) return json({ error: "The new password needs at least 6 characters." }, 400);
    const salt = randomHex(16);
    const hash = await hashPassword(password, salt);
    const r = await env.DB.prepare("UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?").bind(hash, salt, Number(b?.id)).run();
    if (!r.meta.changes) return json({ error: "That account doesn't exist." }, 404);
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(Number(b?.id)).run();
    return json({ ok: true });
  }

  return {
    "POST /api/contact": contact,
    "GET /api/me/tickets": myTickets,
    "GET /api/me/replies": unseenReplies,
    "POST /api/me/replies/seen": repliesSeen,
    "GET /api/admin/tickets": adminTickets,
    "POST /api/admin/tickets/status": adminStatus,
    "POST /api/admin/tickets/reply": adminReply,
    "GET /api/admin/users": adminUsers,
    "POST /api/admin/users/lock": adminLock,
    "POST /api/admin/users/plan": adminPlan,
    "POST /api/admin/users/password": adminPassword,
  };
}
