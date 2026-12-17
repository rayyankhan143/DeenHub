// "Report a problem": a small button on every app page. Each report saves the
// page, the device/browser, the account and an optional small screenshot.
// Admins see them on /admin and mark them fixed.

export const REPORT_TABLES = [
  `CREATE TABLE IF NOT EXISTS bug_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    page TEXT NOT NULL,
    device TEXT NOT NULL,
    body TEXT NOT NULL,
    screenshot TEXT,
    status TEXT NOT NULL DEFAULT 'open',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
];

const MAX_SHOT = 600_000; // a compressed JPEG data URL, roughly 450 KB

export function reportRoutes({ json, readJson, currentUser }) {
  async function send(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    const b = await readJson(request);
    const body = String(b?.body ?? "").trim();
    const page = String(b?.page ?? "").slice(0, 500);
    const device = String(b?.device ?? "").slice(0, 1000);
    let shot = b?.screenshot ? String(b.screenshot) : null;
    if (!body || body.length > 3000) return json({ error: "Please say what went wrong (up to 3000 letters)." }, 400);
    if (shot && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(shot) || shot.length > MAX_SHOT)) {
      return json({ error: "That screenshot is too big. Try a smaller picture." }, 400);
    }
    const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM bug_reports WHERE user_id = ? AND created_at > datetime('now', '-1 day')")
      .bind(user.id).first();
    if (recent.n >= 10) return json({ error: "Thanks, you've sent lots of reports today already. We're on it." }, 429);
    await env.DB.prepare("INSERT INTO bug_reports (user_id, page, device, body, screenshot) VALUES (?, ?, ?, ?, ?)")
      .bind(user.id, page || "/", device, body, shot).run();
    return json({ ok: true });
  }

  async function needAdmin(request, env) {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in." }, 401);
    if (user.role !== "admin") return json({ error: "Admins only." }, 403);
    return null;
  }

  async function list(request, env) {
    const err = await needAdmin(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      `SELECT r.id, r.page, r.device, r.body, r.screenshot, r.status, r.created_at, u.id AS user_id, u.name, u.email
         FROM bug_reports r LEFT JOIN users u ON u.id = r.user_id
        ORDER BY CASE r.status WHEN 'open' THEN 0 ELSE 1 END, r.id DESC LIMIT 200`
    ).all();
    return json({ reports: results });
  }

  async function setStatus(request, env) {
    const err = await needAdmin(request, env);
    if (err) return err;
    const b = await readJson(request);
    if (!["open", "fixed"].includes(b?.status)) return json({ error: "Unknown status." }, 400);
    await env.DB.prepare("UPDATE bug_reports SET status = ? WHERE id = ?").bind(b.status, Number(b.id)).run();
    return json({ ok: true });
  }

  return {
    "POST /api/reports": send,
    "GET /api/admin/reports": list,
    "POST /api/admin/reports/status": setStatus,
  };
}
