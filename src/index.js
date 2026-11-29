// DeenHub Worker: serves the site from public/ and a tiny API for saving names.
// The database is Cloudflare D1, connected in wrangler.jsonc as "DB".

const SETUP = `CREATE TABLE IF NOT EXISTS names (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
)`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/names") {
      // Makes sure the table exists (does nothing if it already does).
      await env.DB.prepare(SETUP).run();

      if (request.method === "POST") {
        let body;
        try {
          body = await request.json();
        } catch {
          return json({ error: "Send JSON like {\"name\": \"Aisha\"}" }, 400);
        }
        const name = String(body?.name ?? "").trim();
        if (!name || name.length > 100) {
          return json({ error: "Please enter a name (up to 100 letters)." }, 400);
        }
        await env.DB.prepare("INSERT INTO names (name) VALUES (?)").bind(name).run();
        const { total } = await env.DB.prepare("SELECT COUNT(*) AS total FROM names").first();
        return json({ ok: true, name, total }, 201);
      }

      if (request.method === "GET") {
        // Only the count is public, so nobody can read other people's names.
        const { total } = await env.DB.prepare("SELECT COUNT(*) AS total FROM names").first();
        return json({ total });
      }

      return json({ error: "Method not allowed" }, 405);
    }

    // Everything else is a normal page or file from public/.
    return env.ASSETS.fetch(request);
  },
};
