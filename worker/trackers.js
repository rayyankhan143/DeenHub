// Personal trackers saved to the account (so they survive a lost phone):
// "qada" (missed prayers) and "fasts" (missed fasts + fidya). Each is one JSON
// blob per user, the same shape the page keeps in localStorage.
//
//   GET  /api/trackers?kind=qada     -> { data, updated_at } (data null if never saved)
//   POST /api/trackers {kind, data}  -> saves it

export const TRACKER_TABLES = [
  `CREATE TABLE IF NOT EXISTS user_trackers (
    user_id INTEGER NOT NULL,
    kind TEXT NOT NULL,
    data TEXT NOT NULL,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, kind)
  )`,
];

const KINDS = new Set(["qada", "fasts", "intro"]); // intro = first-run welcome (done + goals)
const MAX_BYTES = 20000;

export function trackerRoutes({ json, readJson, currentUser }) {
  return {
    "GET /api/trackers": async (request, env) => {
      const user = await currentUser(request, env);
      if (!user) return json({ error: "Please log in." }, 401);
      const kind = new URL(request.url).searchParams.get("kind") || "";
      if (!KINDS.has(kind)) return json({ error: "Unknown tracker." }, 400);
      const r = await env.DB.prepare("SELECT data, updated_at FROM user_trackers WHERE user_id = ? AND kind = ?").bind(user.id, kind).first();
      let data = null;
      try { data = r ? JSON.parse(r.data) : null; } catch { data = null; }
      return json({ data, updated_at: r?.updated_at || null });
    },
    "POST /api/trackers": async (request, env) => {
      const user = await currentUser(request, env);
      if (!user) return json({ error: "Please log in." }, 401);
      const b = (await readJson(request)) || {};
      const kind = String(b.kind || "");
      if (!KINDS.has(kind)) return json({ error: "Unknown tracker." }, 400);
      if (!b.data || typeof b.data !== "object" || Array.isArray(b.data)) return json({ error: "Nothing to save." }, 400);
      const text = JSON.stringify(b.data);
      if (text.length > MAX_BYTES) return json({ error: "That's too much to save." }, 413);
      await env.DB.prepare(
        "INSERT INTO user_trackers (user_id, kind, data, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(user_id, kind) DO UPDATE SET data = excluded.data, updated_at = CURRENT_TIMESTAMP"
      ).bind(user.id, kind, text).run();
      return json({ ok: true });
    },
  };
}
