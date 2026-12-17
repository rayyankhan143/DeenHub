// Account safety: stops password guessing, "forgot password", and changing a password.
//
// Guessing: every failed login is written to `auth_attempts`. After 5 wrong
// passwords for one email in 15 minutes, that account pauses logins for 15 minutes.
// One internet address (IP) gets 30 wrong tries per 15 minutes across all accounts.
// Sign-ups and reset requests are limited the same way.
//
// Forgot password: a one-hour, one-use link. The link's secret is never stored,
// only its SHA-256 (like sessions). How the link reaches the person:
//   - If RESEND_API_KEY and MAIL_FROM are set as Cloudflare secrets (needs your own
//     domain verified in Resend), it is emailed to them automatically.
//   - Otherwise the request lands in the admin help desk as a High ticket, and the
//     admin presses "Reset link" in the accounts table and sends that link to them.

export const SAFETY_TABLES = [
  `CREATE TABLE IF NOT EXISTS auth_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    key TEXT NOT NULL,
    at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS auth_attempts_lookup ON auth_attempts (kind, key, at)`,
  `CREATE TABLE IF NOT EXISTS password_resets (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    used INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
];

const MIN = 60 * 1000;
export const LIMITS = {
  login_email: { max: 5, window: 15 * MIN },
  login_ip: { max: 30, window: 15 * MIN },
  signup_ip: { max: 20, window: 60 * MIN },
  forgot_email: { max: 3, window: 60 * MIN },
  forgot_ip: { max: 10, window: 60 * MIN },
};
const RESET_MINUTES = 60;

export const clientIp = (request) => request.headers.get("cf-connecting-ip") || "unknown";

// How many attempts of this kind happened inside its window.
export async function attempts(env, kind, key) {
  const { window } = LIMITS[kind];
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM auth_attempts WHERE kind = ? AND key = ? AND at > ?")
    .bind(kind, key, Date.now() - window).first();
  return row?.n || 0;
}

export const blocked = async (env, kind, key) => (await attempts(env, kind, key)) >= LIMITS[kind].max;

export async function record(env, kind, key) {
  await env.DB.prepare("INSERT INTO auth_attempts (kind, key, at) VALUES (?, ?, ?)").bind(kind, key, Date.now()).run();
  // Now and then, forget anything older than a day.
  if (Math.random() < 0.05) {
    await env.DB.prepare("DELETE FROM auth_attempts WHERE at < ?").bind(Date.now() - 1440 * MIN).run();
  }
}

export async function clearAttempts(env, kind, key) {
  await env.DB.prepare("DELETE FROM auth_attempts WHERE kind = ? AND key = ?").bind(kind, key).run();
}

export const TOO_MANY_LOGINS = "Too many wrong passwords for this account. For your safety, logging in is paused for 15 minutes. You can also reset your password.";
export const TOO_MANY_TRIES = "Too many tries from your connection. Please wait 15 minutes and try again.";

async function sendResetEmail(env, to, name, link) {
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: [to],
        subject: "Reset your DeenNest password",
        text:
          `Assalamu alaikum ${name},\n\nSomeone (hopefully you) asked to reset your DeenNest password.\n` +
          `Open this link within ${RESET_MINUTES} minutes to choose a new one:\n\n${link}\n\n` +
          `If you didn't ask for this, you can ignore this email. Your password stays the same.\n\nDeenNest`,
      }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export function safetyRoutes({ json, readJson, currentUser, hashPassword, randomHex, sha256, safeEqual, startSession, publicUser, readCookie, SESSION_COOKIE }) {
  const emailReady = (env) => !!(env.RESEND_API_KEY && env.MAIL_FROM);

  async function makeResetLink(env, origin, userId) {
    const token = randomHex(32);
    await env.DB.prepare("INSERT INTO password_resets (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
      .bind(await sha256(token), userId, Date.now() + RESET_MINUTES * MIN).run();
    return `${origin}/reset?token=${token}`;
  }

  async function setPassword(env, userId, password) {
    const salt = randomHex(16);
    const hash = await hashPassword(password, salt);
    await env.DB.prepare("UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?").bind(hash, salt, userId).run();
  }

  // Same answer whether or not the email has an account, so nobody can use this
  // to find out who uses DeenNest.
  async function forgot(request, env, ctx) {
    const b = await readJson(request);
    const email = String(b?.email ?? "").trim().toLowerCase();
    if (!email || email.length > 200 || !email.includes("@")) return json({ error: "Please enter the email you signed up with." }, 400);
    const ip = clientIp(request);
    if (await blocked(env, "forgot_ip", ip)) return json({ error: TOO_MANY_TRIES }, 429);
    await record(env, "forgot_ip", ip);
    const answer = json({ ok: true, by_email: emailReady(env) });
    if (await blocked(env, "forgot_email", email)) return answer;
    await record(env, "forgot_email", email);

    const user = await env.DB.prepare("SELECT id, name, email, is_locked FROM users WHERE email = ?").bind(email).first();
    if (!user || user.is_locked) return answer;

    if (emailReady(env)) {
      const link = await makeResetLink(env, new URL(request.url).origin, user.id);
      const mail = sendResetEmail(env, user.email, user.name, link);
      if (ctx?.waitUntil) ctx.waitUntil(mail);
      else await mail;
    } else {
      await env.DB.prepare("INSERT INTO tickets (user_id, guest_name, guest_email, title, content, status) VALUES (?, ?, ?, ?, ?, 'high')")
        .bind(user.id, user.name, user.email, "Password reset request",
          `${user.name} forgot their password.\n\nGo to Accounts on the admin page, find ${user.email}, press "Reset link", ` +
          `and send them that link (email or message). It works for ${RESET_MINUTES} minutes, once.`).run();
    }
    return answer;
  }

  // Checks a reset link (GET ?token=) or uses it to set a new password (POST).
  async function findReset(env, token) {
    if (!/^[0-9a-f]{64}$/.test(token || "")) return null;
    return env.DB.prepare(
      `SELECT r.token_hash, r.user_id, u.email, u.name FROM password_resets r JOIN users u ON u.id = r.user_id
        WHERE r.token_hash = ? AND r.used = 0 AND r.expires_at > ? AND COALESCE(u.is_locked, 0) = 0`
    ).bind(await sha256(token), Date.now()).first();
  }

  async function checkReset(request, env) {
    const r = await findReset(env, new URL(request.url).searchParams.get("token"));
    return r ? json({ ok: true, name: r.name }) : json({ error: "This reset link has expired or was already used. Please ask for a new one." }, 400);
  }

  async function reset(request, env) {
    const b = await readJson(request);
    const password = String(b?.password ?? "");
    if (password.length < 8 || password.length > 200) return json({ error: "Your new password needs at least 8 characters." }, 400);
    const r = await findReset(env, String(b?.token ?? ""));
    if (!r) return json({ error: "This reset link has expired or was already used. Please ask for a new one." }, 400);
    await env.DB.prepare("UPDATE password_resets SET used = 1 WHERE user_id = ?").bind(r.user_id).run(); // every older link dies too
    await setPassword(env, r.user_id, password);
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(r.user_id).run(); // logs out every other device
    await clearAttempts(env, "login_email", r.email);
    const cookie = await startSession(env, r.user_id, request);
    const user = await env.DB.prepare("SELECT id, name, email, role, created_at, xp FROM users WHERE id = ?").bind(r.user_id).first();
    return json({ user: publicUser(user) }, 200, { "set-cookie": cookie });
  }

  // Logged in: change your own password. Other devices are logged out.
  async function change(request, env) {
    const me = await currentUser(request, env);
    if (!me) return json({ error: "Please log in." }, 401);
    const b = await readJson(request);
    const current = String(b?.current ?? "");
    const password = String(b?.password ?? "");
    if (password.length < 8 || password.length > 200) return json({ error: "Your new password needs at least 8 characters." }, 400);
    if (await blocked(env, "login_email", me.email)) return json({ error: TOO_MANY_LOGINS }, 429);
    const row = await env.DB.prepare("SELECT password_hash, password_salt FROM users WHERE id = ?").bind(me.id).first();
    if (!safeEqual(await hashPassword(current.slice(0, 200), row.password_salt), row.password_hash)) {
      await record(env, "login_email", me.email);
      return json({ error: "Your current password isn't right." }, 400);
    }
    await setPassword(env, me.id, password);
    const keep = await sha256(readCookie(request, SESSION_COOKIE));
    const out = await env.DB.prepare("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?").bind(me.id, keep).run();
    return json({ ok: true, logged_out: out.meta.changes || 0 });
  }

  // Logged in: log out of every other phone or computer.
  async function logoutOthers(request, env) {
    const me = await currentUser(request, env);
    if (!me) return json({ error: "Please log in." }, 401);
    const keep = await sha256(readCookie(request, SESSION_COOKIE));
    const out = await env.DB.prepare("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?").bind(me.id, keep).run();
    return json({ ok: true, logged_out: out.meta.changes || 0 });
  }

  // Admin: make a one-hour reset link for someone, to send them yourself.
  async function adminResetLink(request, env) {
    const admin = await currentUser(request, env);
    if (!admin) return json({ error: "Please log in." }, 401);
    if (admin.role !== "admin") return json({ error: "Admins only." }, 403);
    const b = await readJson(request);
    const user = await env.DB.prepare("SELECT id, email FROM users WHERE id = ?").bind(Number(b?.id)).first();
    if (!user) return json({ error: "That account doesn't exist." }, 404);
    const link = await makeResetLink(env, new URL(request.url).origin, user.id);
    await clearAttempts(env, "login_email", user.email);
    return json({ link, minutes: RESET_MINUTES });
  }

  return {
    "POST /api/password/forgot": forgot,
    "GET /api/password/reset": checkReset,
    "POST /api/password/reset": reset,
    "POST /api/password/change": change,
    "POST /api/logout-others": logoutOthers,
    "POST /api/admin/users/reset-link": adminResetLink,
  };
}
