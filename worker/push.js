// Prayer notifications that arrive even when the app is closed (Web Push).
// The app uploads the next 30 days of prayer times for the prayers a user
// picked. A cron trigger runs every minute, finds times that are due and sends
// an empty push to each of that user's devices. The service worker then asks
// /api/push/due which prayer it was and shows the notification.
// The VAPID key pair is made on first use and kept in the database, so no
// secret has to be set up by hand.

export const PUSH_TABLES = [
  `CREATE TABLE IF NOT EXISTS app_secrets (name TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS push_subs (
    endpoint TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS push_times (
    user_id INTEGER NOT NULL,
    prayer TEXT NOT NULL,
    at INTEGER NOT NULL,
    sent INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, at)
  )`,
  `CREATE INDEX IF NOT EXISTS push_times_due ON push_times (sent, at)`,
];

const PRAYER_KEYS = new Set(["fajr", "dhuhr", "asr", "maghrib", "isha", "test"]);
const MAX_PUSHES_PER_RUN = 40; // free plan allows 50 outside requests per run
const SUBJECT = "https://github.com/rayyankhan143/DeenHub";

const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64urlText = (s) => b64url(new TextEncoder().encode(s));

export async function vapidKeys(env) {
  const row = await env.DB.prepare("SELECT value FROM app_secrets WHERE name = 'vapid'").first();
  if (row) return JSON.parse(row.value);
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const keys = {
    publicKey: b64url(await crypto.subtle.exportKey("raw", pair.publicKey)),
    privateJwk: await crypto.subtle.exportKey("jwk", pair.privateKey),
  };
  await env.DB.prepare("INSERT OR IGNORE INTO app_secrets (name, value) VALUES ('vapid', ?)").bind(JSON.stringify(keys)).run();
  const saved = await env.DB.prepare("SELECT value FROM app_secrets WHERE name = 'vapid'").first();
  return JSON.parse(saved.value); // whoever saved first wins
}

async function vapidHeader(endpoint, keys, cache) {
  const aud = new URL(endpoint).origin;
  if (cache[aud]) return cache[aud];
  const header = b64urlText(JSON.stringify({ typ: "JWT", alg: "ES256" }));
  const payload = b64urlText(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SUBJECT }));
  const key = await crypto.subtle.importKey("jwk", keys.privateJwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(`${header}.${payload}`));
  return (cache[aud] = `vapid t=${header}.${payload}.${b64url(sig)}, k=${keys.publicKey}`);
}

// Sends an empty push. Returns false if the device has unsubscribed for good.
export async function sendPush(env, endpoint, keys, cache) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { TTL: "900", Urgency: "high", Authorization: await vapidHeader(endpoint, keys, cache), "Content-Length": "0" },
    });
    if (res.status === 404 || res.status === 410) {
      await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(endpoint).run();
      return false;
    }
    return res.ok;
  } catch {
    return false;
  }
}

function cleanTimes(list) {
  const now = Date.now();
  const out = [];
  for (const t of Array.isArray(list) ? list.slice(0, 200) : []) {
    const at = Math.round(Number(t?.at));
    if (PRAYER_KEYS.has(t?.p) && t.p !== "test" && at > now && at < now + 40 * 86400000) out.push({ p: t.p, at });
  }
  return out;
}

async function replaceTimes(env, userId, times) {
  const now = Date.now();
  const stmts = [env.DB.prepare("DELETE FROM push_times WHERE user_id = ? AND (at > ? OR at < ?)").bind(userId, now, now - 2 * 86400000)];
  for (const t of times) stmts.push(env.DB.prepare("INSERT OR REPLACE INTO push_times (user_id, prayer, at, sent) VALUES (?, ?, ?, 0)").bind(userId, t.p, t.at));
  await env.DB.batch(stmts);
}

export function pushRoutes({ json, readJson, currentUser }) {
  const needUser = (fn) => async (request, env) => {
    const user = await currentUser(request, env);
    if (!user) return json({ error: "Please log in first." }, 401);
    return fn(request, env, user);
  };
  return {
    "GET /api/push/key": async (request, env) => json({ key: (await vapidKeys(env)).publicKey }),

    "POST /api/push/subscribe": needUser(async (request, env, user) => {
      const body = await readJson(request);
      const endpoint = String(body?.endpoint || "");
      if (!/^https:\/\//.test(endpoint) || endpoint.length > 1000) return json({ error: "Bad subscription" }, 400);
      await env.DB.prepare("INSERT OR REPLACE INTO push_subs (endpoint, user_id) VALUES (?, ?)").bind(endpoint, user.id).run();
      const times = cleanTimes(body.times);
      await replaceTimes(env, user.id, times);
      return json({ ok: true, scheduled: times.length });
    }),

    "POST /api/push/times": needUser(async (request, env, user) => {
      const body = await readJson(request);
      const times = cleanTimes(body?.times);
      await replaceTimes(env, user.id, times);
      return json({ ok: true, scheduled: times.length });
    }),

    "POST /api/push/unsubscribe": needUser(async (request, env, user) => {
      const body = await readJson(request);
      await env.DB.prepare("DELETE FROM push_subs WHERE endpoint = ? AND user_id = ?").bind(String(body?.endpoint || ""), user.id).run();
      const left = await env.DB.prepare("SELECT COUNT(*) AS n FROM push_subs WHERE user_id = ?").bind(user.id).first();
      if (!left.n) await env.DB.prepare("DELETE FROM push_times WHERE user_id = ?").bind(user.id).run();
      return json({ ok: true });
    }),

    // A test notification right now, to every device of this user.
    "POST /api/push/test": needUser(async (request, env, user) => {
      const subs = await env.DB.prepare("SELECT endpoint FROM push_subs WHERE user_id = ? LIMIT 10").bind(user.id).all();
      if (!subs.results.length) return json({ error: "Notifications aren't on for this account yet." }, 400);
      await env.DB.prepare("INSERT OR REPLACE INTO push_times (user_id, prayer, at, sent) VALUES (?, 'test', ?, 1)").bind(user.id, Date.now()).run();
      const keys = await vapidKeys(env);
      const cache = {};
      let sent = 0;
      for (const s of subs.results) if (await sendPush(env, s.endpoint, keys, cache)) sent++;
      return json({ ok: sent > 0, sent });
    }),

    // The service worker asks which prayer the last push was about.
    "GET /api/push/due": needUser(async (request, env, user) => {
      const row = await env.DB.prepare("SELECT prayer, at FROM push_times WHERE user_id = ? AND sent = 1 AND at > ? ORDER BY at DESC LIMIT 1")
        .bind(user.id, Date.now() - 30 * 60000).first();
      return json({ due: row || null });
    }),
  };
}

// Runs every minute from the cron trigger.
export async function runPushCron(env) {
  const now = Date.now();
  const due = await env.DB.prepare("SELECT user_id, at FROM push_times WHERE sent = 0 AND at <= ? AND at > ? ORDER BY at LIMIT 200")
    .bind(now, now - 10 * 60000).all();
  if (!due.results.length) {
    if (new Date(now).getUTCMinutes() === 7) await env.DB.prepare("DELETE FROM push_times WHERE at < ?").bind(now - 2 * 86400000).run();
    return;
  }
  const keys = await vapidKeys(env);
  const cache = {};
  let pushes = 0;
  for (const row of due.results) {
    const subs = await env.DB.prepare("SELECT endpoint FROM push_subs WHERE user_id = ? LIMIT 5").bind(row.user_id).all();
    if (pushes + subs.results.length > MAX_PUSHES_PER_RUN) break; // the rest go next minute
    // Claim the row first: only the run that flips sent 0 -> 1 sends it, so two
    // cron runs at the same minute (or the old Worker's copy) never send twice.
    const claim = await env.DB.prepare("UPDATE push_times SET sent = 1 WHERE user_id = ? AND at = ? AND sent = 0").bind(row.user_id, row.at).run();
    if (!claim.meta?.changes) continue;
    for (const s of subs.results) { await sendPush(env, s.endpoint, keys, cache); pushes++; }
  }
}

// Competition anti-cheat: wakes every admin's devices with a push. The service
// worker then asks /api/push/due, sees "cheat" and shows a warning.
// At most one alert per admin each minute, so a burst of flags isn't a flood.
export async function alertAdmins(env) {
  const now = Date.now();
  const { results: admins } = await env.DB.prepare("SELECT id FROM users WHERE role = 'admin'").all();
  let keys = null;
  const cache = {};
  for (const a of admins.slice(0, 5)) {
    const recent = await env.DB.prepare("SELECT 1 FROM push_times WHERE user_id = ? AND prayer = 'cheat' AND at > ?").bind(a.id, now - 60000).first();
    if (recent) continue;
    const subs = await env.DB.prepare("SELECT endpoint FROM push_subs WHERE user_id = ? LIMIT 5").bind(a.id).all();
    if (!subs.results.length) continue;
    await env.DB.prepare("INSERT OR REPLACE INTO push_times (user_id, prayer, at, sent) VALUES (?, 'cheat', ?, 1)").bind(a.id, now).run();
    keys = keys || (await vapidKeys(env));
    for (const s of subs.results) await sendPush(env, s.endpoint, keys, cache);
  }
}
