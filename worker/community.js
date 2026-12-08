import { unlocksOf } from "../src/state/levels.js";
// Community: leaderboard, friends, public profiles, 1-on-1 chats and groups.
// Messages are checked against a short list of severe words; a blocked message
// is not sent and costs 50 XP. Everyday words ("love", "hell", "damn") are fine.

export const COMMUNITY_TABLES = [
  `CREATE TABLE IF NOT EXISTS friendships (
    user_id INTEGER NOT NULL,
    friend_id INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, friend_id)
  )`,
  `CREATE TABLE IF NOT EXISTS conversations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    name TEXT NOT NULL DEFAULT '',
    dm_key TEXT UNIQUE,
    created_by INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS conversation_members (
    conversation_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    last_read_id INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (conversation_id, user_id)
  )`,
  `CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    conversation_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    body TEXT NOT NULL DEFAULT '',
    image TEXT,
    edited INTEGER NOT NULL DEFAULT 0,
    deleted INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE INDEX IF NOT EXISTS messages_conv ON messages (conversation_id, id)`,
];

// Severe words only. Matched as whole words, after removing common disguises.
const BLOCKED = ["fuck", "fucking", "fucker", "motherfucker", "cunt", "nigger", "nigga", "faggot", "fag", "retard", "whore", "slut", "bitch", "bastard", "dick", "cock", "pussy", "kike", "spic", "chink", "paki", "rape", "rapist"];
const LEET = { 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", "@": "a", $: "s", "!": "i" };
export function hasProfanity(text) {
  const norm = String(text).toLowerCase().replace(/[013457@$!]/g, (c) => LEET[c] || c);
  const words = norm.split(/[^a-z]+/).filter(Boolean);
  return words.some((w) => BLOCKED.includes(w) || BLOCKED.includes(w.replace(/(.)\1+/g, "$1")));
}

export const deenId = (id) => "DH-" + String(id).padStart(5, "0");
const MAX_IMAGE = 300000; // about 220 KB picture as a data URL

export function communityRoutes({ json, readJson, currentUser }) {
  const auth = async (request, env) => {
    const u = await currentUser(request, env);
    return u ? [u, null] : [null, json({ error: "Please log in." }, 401)];
  };
  const q = (request, k) => new URL(request.url).searchParams.get(k);

  async function areFriends(env, a, b) {
    const r = await env.DB.prepare("SELECT 1 FROM friendships WHERE status = 'accepted' AND ((user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?))").bind(a, b, b, a).first();
    return !!r;
  }
  async function member(env, conv, user) {
    return env.DB.prepare("SELECT c.* FROM conversations c JOIN conversation_members m ON m.conversation_id = c.id WHERE c.id = ? AND m.user_id = ?").bind(conv, user).first();
  }

  // ---------- leaderboard, search, profiles ----------
  async function leaderboard(request, env) {
    const [, err] = await auth(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare("SELECT id, name, xp FROM users WHERE COALESCE(is_locked, 0) = 0 ORDER BY xp DESC, id ASC LIMIT 50").all();
    return json({ top: results.map((u, i) => ({ rank: i + 1, id: u.id, name: u.name, xp: u.xp, deen_id: deenId(u.id) })) });
  }

  async function search(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const term = String(q(request, "q") || "").trim();
    if (term.length < 2) return json({ users: [] });
    const m = /^dh-?(\d+)$/i.exec(term);
    const { results } = m
      ? await env.DB.prepare("SELECT id, name, xp FROM users WHERE id = ? AND id != ?").bind(Number(m[1]), me.id).all()
      : await env.DB.prepare("SELECT id, name, xp FROM users WHERE name LIKE ? AND id != ? AND COALESCE(is_locked,0) = 0 ORDER BY xp DESC LIMIT 20").bind(`%${term}%`, me.id).all();
    return json({ users: results.map((u) => ({ ...u, deen_id: deenId(u.id) })) });
  }

  async function profile(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const id = Number(q(request, "id"));
    const u = await env.DB.prepare("SELECT id, name, xp, created_at FROM users WHERE id = ?").bind(id).first();
    if (!u) return json({ error: "That profile doesn't exist." }, 404);
    const [rank, certs, wins, played, friends] = await env.DB.batch([
      env.DB.prepare("SELECT COUNT(*) + 1 AS n FROM users WHERE xp > ?").bind(u.xp),
      env.DB.prepare("SELECT title, detail, rank, issued_at FROM certificates WHERE user_id = ? ORDER BY id DESC LIMIT 20").bind(id),
      env.DB.prepare("SELECT COUNT(*) AS n FROM competition_results WHERE user_id = ? AND rank <= 3").bind(id),
      env.DB.prepare("SELECT COUNT(*) AS n FROM competition_attempts WHERE user_id = ?").bind(id),
      env.DB.prepare("SELECT COUNT(*) AS n FROM friendships WHERE status = 'accepted' AND (user_id = ? OR friend_id = ?)").bind(id, id),
    ]);
    const rel = await env.DB.prepare("SELECT user_id, status FROM friendships WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)").bind(me.id, id, id, me.id).first();
    return json({
      profile: {
        id: u.id, name: u.name, xp: u.xp, joined: u.created_at, deen_id: deenId(u.id),
        rank: rank.results[0].n, wins: wins.results[0].n, competitions: played.results[0].n, friends: friends.results[0].n,
        certificates: certs.results,
        relation: id === me.id ? "me" : !rel ? "none" : rel.status === "accepted" ? "friends" : rel.user_id === me.id ? "sent" : "received",
      },
    });
  }

  // ---------- friends ----------
  async function friends(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      `SELECT f.user_id, f.friend_id, f.status, u.id, u.name, u.xp FROM friendships f
         JOIN users u ON u.id = CASE WHEN f.user_id = ? THEN f.friend_id ELSE f.user_id END
        WHERE f.user_id = ? OR f.friend_id = ? ORDER BY u.name`
    ).bind(me.id, me.id, me.id).all();
    const shape = (r) => ({ id: r.id, name: r.name, xp: r.xp, deen_id: deenId(r.id) });
    return json({
      me: { deen_id: deenId(me.id) },
      friends: results.filter((r) => r.status === "accepted").map(shape),
      incoming: results.filter((r) => r.status === "pending" && r.friend_id === me.id).map(shape),
      outgoing: results.filter((r) => r.status === "pending" && r.user_id === me.id).map(shape),
    });
  }

  async function request_(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const id = Number((await readJson(request))?.user_id);
    if (!id || id === me.id) return json({ error: "Pick someone else." }, 400);
    const exists = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(id).first();
    if (!exists) return json({ error: "That person doesn't exist." }, 404);
    const theirs = await env.DB.prepare("SELECT status FROM friendships WHERE user_id = ? AND friend_id = ?").bind(id, me.id).first();
    if (theirs) {
      await env.DB.prepare("UPDATE friendships SET status = 'accepted' WHERE user_id = ? AND friend_id = ?").bind(id, me.id).run();
      return json({ status: "friends" });
    }
    await env.DB.prepare("INSERT OR IGNORE INTO friendships (user_id, friend_id) VALUES (?, ?)").bind(me.id, id).run();
    return json({ status: "sent" });
  }

  async function respond(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const b = await readJson(request);
    const id = Number(b?.user_id);
    if (b?.accept) await env.DB.prepare("UPDATE friendships SET status = 'accepted' WHERE user_id = ? AND friend_id = ?").bind(id, me.id).run();
    else await env.DB.prepare("DELETE FROM friendships WHERE user_id = ? AND friend_id = ?").bind(id, me.id).run();
    return json({ ok: true });
  }

  async function remove(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const id = Number((await readJson(request))?.user_id);
    await env.DB.prepare("DELETE FROM friendships WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)").bind(me.id, id, id, me.id).run();
    return json({ ok: true });
  }

  // ---------- chat ----------
  async function conversations(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const { results } = await env.DB.prepare(
      `SELECT c.id, c.kind, c.name, m.last_read_id,
              (SELECT u.name FROM conversation_members m2 JOIN users u ON u.id = m2.user_id WHERE m2.conversation_id = c.id AND m2.user_id != ? LIMIT 1) AS other_name,
              (SELECT m2.user_id FROM conversation_members m2 WHERE m2.conversation_id = c.id AND m2.user_id != ? LIMIT 1) AS other_id,
              (SELECT COUNT(*) FROM conversation_members m3 WHERE m3.conversation_id = c.id) AS members,
              (SELECT MAX(id) FROM messages x WHERE x.conversation_id = c.id) AS last_id,
              (SELECT CASE WHEN deleted THEN 'Message deleted' WHEN body = '' THEN '📷 Photo' ELSE body END FROM messages x WHERE x.conversation_id = c.id ORDER BY id DESC LIMIT 1) AS last_body,
              (SELECT COUNT(*) FROM messages x WHERE x.conversation_id = c.id AND x.id > m.last_read_id AND x.user_id != ?) AS unread
         FROM conversations c JOIN conversation_members m ON m.conversation_id = c.id AND m.user_id = ?
        ORDER BY COALESCE(last_id, 0) DESC, c.id DESC`
    ).bind(me.id, me.id, me.id, me.id).all();
    return json({
      conversations: results.map((c) => ({ ...c, title: c.kind === "dm" ? c.other_name || "Chat" : c.name, last_body: c.last_body ? String(c.last_body).slice(0, 80) : "" })),
    });
  }

  async function openDm(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const id = Number((await readJson(request))?.user_id);
    if (!(await areFriends(env, me.id, id))) return json({ error: "You can only message friends." }, 403);
    const key = [me.id, id].sort((a, b) => a - b).join("-");
    let c = await env.DB.prepare("SELECT id FROM conversations WHERE dm_key = ?").bind(key).first();
    if (!c) {
      const r = await env.DB.prepare("INSERT INTO conversations (kind, dm_key, created_by) VALUES ('dm', ?, ?)").bind(key, me.id).run();
      c = { id: r.meta.last_row_id };
      await env.DB.batch([
        env.DB.prepare("INSERT OR IGNORE INTO conversation_members (conversation_id, user_id) VALUES (?, ?)").bind(c.id, me.id),
        env.DB.prepare("INSERT OR IGNORE INTO conversation_members (conversation_id, user_id) VALUES (?, ?)").bind(c.id, id),
      ]);
    } else {
      await env.DB.prepare("INSERT OR IGNORE INTO conversation_members (conversation_id, user_id) VALUES (?, ?)").bind(c.id, me.id).run();
    }
    return json({ id: c.id });
  }

  async function newGroup(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const b = await readJson(request);
    const name = String(b?.name ?? "").trim();
    const ids = [...new Set((Array.isArray(b?.member_ids) ? b.member_ids : []).map(Number))].filter((x) => x && x !== me.id).slice(0, 50);
    if (!name || name.length > 60) return json({ error: "Give the group a name (up to 60 letters)." }, 400);
    if (hasProfanity(name)) return json({ error: "Please choose a different group name." }, 400);
    for (const id of ids) if (!(await areFriends(env, me.id, id))) return json({ error: "You can only add friends to a group." }, 403);
    const r = await env.DB.prepare("INSERT INTO conversations (kind, name, created_by) VALUES ('group', ?, ?)").bind(name, me.id).run();
    const conv = r.meta.last_row_id;
    await env.DB.batch([me.id, ...ids].map((u) => env.DB.prepare("INSERT OR IGNORE INTO conversation_members (conversation_id, user_id) VALUES (?, ?)").bind(conv, u)));
    return json({ id: conv });
  }

  async function addMembers(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const b = await readJson(request);
    const c = await member(env, Number(b?.conversation_id), me.id);
    if (!c || c.kind !== "group") return json({ error: "Group not found." }, 404);
    const ids = (Array.isArray(b?.member_ids) ? b.member_ids : []).map(Number).filter(Boolean).slice(0, 50);
    for (const id of ids) if (!(await areFriends(env, me.id, id))) return json({ error: "You can only add friends." }, 403);
    if (ids.length) await env.DB.batch(ids.map((u) => env.DB.prepare("INSERT OR IGNORE INTO conversation_members (conversation_id, user_id) VALUES (?, ?)").bind(c.id, u)));
    return json({ ok: true });
  }

  async function messages(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const conv = Number(q(request, "conversation"));
    const after = Number(q(request, "after") || 0);
    const c = await member(env, conv, me.id);
    if (!c) return json({ error: "Chat not found." }, 404);
    const [{ results: msgs }, { results: members }] = await env.DB.batch([
      after
        ? env.DB.prepare("SELECT m.*, u.name FROM messages m JOIN users u ON u.id = m.user_id WHERE m.conversation_id = ? AND m.id > ? ORDER BY m.id LIMIT 200").bind(conv, after)
        : env.DB.prepare("SELECT * FROM (SELECT m.*, u.name FROM messages m JOIN users u ON u.id = m.user_id WHERE m.conversation_id = ? ORDER BY m.id DESC LIMIT 200) ORDER BY id").bind(conv),
      env.DB.prepare("SELECT u.id, u.name, u.xp, cm.last_read_id FROM conversation_members cm JOIN users u ON u.id = cm.user_id WHERE cm.conversation_id = ? ORDER BY u.name").bind(conv),
    ]);
    const maxId = msgs.length ? msgs[msgs.length - 1].id : 0;
    if (maxId) await env.DB.prepare("UPDATE conversation_members SET last_read_id = MAX(last_read_id, ?) WHERE conversation_id = ? AND user_id = ?").bind(maxId, conv, me.id).run();
    // Edits and deletions of older messages: send the latest version of the last 200.
    const { results: changed } = after
      ? await env.DB.prepare("SELECT id, body, edited, deleted FROM messages WHERE conversation_id = ? AND id <= ? AND (edited = 1 OR deleted = 1) ORDER BY id DESC LIMIT 200").bind(conv, after).all()
      : { results: [] };
    const other = members.filter((m) => m.id !== me.id);
    return json({
      conversation: { id: c.id, kind: c.kind, title: c.kind === "dm" ? other[0]?.name || "Chat" : c.name, created_by: c.created_by },
      members: members.map((m) => ({ id: m.id, name: m.name, xp: m.xp, deen_id: deenId(m.id) })),
      // The newest message everyone else has read (for "Seen").
      seen_up_to: other.length ? Math.min(...other.map((m) => m.last_read_id)) : 0,
      messages: msgs.map((m) => ({ id: m.id, user_id: m.user_id, name: m.name, body: m.deleted ? "" : m.body, image: m.deleted ? null : m.image, edited: !!m.edited, deleted: !!m.deleted, created_at: m.created_at })),
      changed: changed.map((m) => ({ id: m.id, body: m.deleted ? "" : m.body, edited: !!m.edited, deleted: !!m.deleted })),
    });
  }

  async function send(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const b = await readJson(request);
    const conv = Number(b?.conversation_id);
    let body = String(b?.body ?? "").trim();
    let image = b?.image ? String(b.image) : null;
    if (!(await member(env, conv, me.id))) return json({ error: "Chat not found." }, 404);
    // Exclusive animated emojis (:dh-name:) are a competition prize: only holders can send them.
    if (/:dh-[a-z]+:/.test(body)) {
      const perk = await env.DB.prepare("SELECT 1 FROM user_perks WHERE user_id = ? AND kind = 'chat_emoji' AND expires_at > ?").bind(me.id, new Date().toISOString()).first();
      if (!perk) body = body.replace(/:dh-[a-z]+:/g, "").trim();
    }
    // Level emojis: :lv-*: unlock at 1,200 XP, :lg-*: at 50,000 XP.
    if (/:(lv|lg)-[a-z]+:/.test(body)) {
      const sets = unlocksOf(me.xp || 0).emojiSets;
      body = body.replace(/:(lv|lg)-[a-z]+:/g, (m, set) => (sets.includes(set) ? m : "")).trim();
    }
    if (!body && !image) return json({ error: "Write a message first." }, 400);
    if (body.length > 2000) return json({ error: "That message is too long (2000 letters max)." }, 400);
    if (image && !(/^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(image) && image.length <= MAX_IMAGE) && !/^https:\/\/[^\s"'<>]{4,500}$/.test(image)) {
      return json({ error: "That picture is too big or not supported. Try a smaller image (under about 200 KB) or a https link." }, 400);
    }
    if (hasProfanity(body)) {
      await env.DB.prepare("UPDATE users SET xp = MAX(0, xp - 50) WHERE id = ?").bind(me.id).run();
      return json({ error: "That message has language that isn't allowed on DeenHub, so it wasn't sent. 50 XP was taken off.", code: "profanity" }, 400);
    }
    const r = await env.DB.prepare("INSERT INTO messages (conversation_id, user_id, body, image) VALUES (?, ?, ?, ?)").bind(conv, me.id, body, image).run();
    await env.DB.prepare("UPDATE conversation_members SET last_read_id = ? WHERE conversation_id = ? AND user_id = ?").bind(r.meta.last_row_id, conv, me.id).run();
    return json({ id: r.meta.last_row_id }, 201);
  }

  async function edit(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const b = await readJson(request);
    const body = String(b?.body ?? "").trim();
    if (!body || body.length > 2000) return json({ error: "Write something (2000 letters max)." }, 400);
    if (hasProfanity(body)) {
      await env.DB.prepare("UPDATE users SET xp = MAX(0, xp - 50) WHERE id = ?").bind(me.id).run();
      return json({ error: "That language isn't allowed on DeenHub. 50 XP was taken off.", code: "profanity" }, 400);
    }
    const r = await env.DB.prepare("UPDATE messages SET body = ?, edited = 1 WHERE id = ? AND user_id = ? AND deleted = 0").bind(body, Number(b?.id), me.id).run();
    return r.meta.changes ? json({ ok: true }) : json({ error: "You can only edit your own messages." }, 403);
  }

  async function del(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const id = Number((await readJson(request))?.id);
    const r = await env.DB.prepare("UPDATE messages SET deleted = 1, body = '', image = NULL WHERE id = ? AND user_id = ?").bind(id, me.id).run();
    return r.meta.changes ? json({ ok: true }) : json({ error: "You can only delete your own messages." }, 403);
  }

  async function leave(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const conv = Number((await readJson(request))?.conversation_id);
    await env.DB.prepare("DELETE FROM conversation_members WHERE conversation_id = ? AND user_id = ?").bind(conv, me.id).run();
    return json({ ok: true });
  }

  async function report(request, env) {
    const [me, err] = await auth(request, env);
    if (err) return err;
    const b = await readJson(request);
    const id = Number(b?.user_id);
    const target = await env.DB.prepare("SELECT id, name, email FROM users WHERE id = ?").bind(id).first();
    if (!target) return json({ error: "That person doesn't exist." }, 404);
    const reason = String(b?.reason ?? "").trim().slice(0, 2000) || "(no reason given)";
    await env.DB.prepare("INSERT INTO tickets (user_id, guest_name, guest_email, title, content, status) VALUES (?, ?, ?, ?, ?, 'high')")
      .bind(me.id, me.name, me.email, `Report: ${target.name} (${deenId(target.id)})`, `Reported user: ${target.name} <${target.email}>\nConversation: ${Number(b?.conversation_id) || "-"}\n\n${reason}`)
      .run();
    return json({ ok: true });
  }

  return {
    "GET /api/community/leaderboard": leaderboard,
    "GET /api/community/search": search,
    "GET /api/community/profile": profile,
    "GET /api/community/friends": friends,
    "POST /api/community/friends/request": request_,
    "POST /api/community/friends/respond": respond,
    "POST /api/community/friends/remove": remove,
    "GET /api/chat/conversations": conversations,
    "POST /api/chat/dm": openDm,
    "POST /api/chat/group": newGroup,
    "POST /api/chat/group/add": addMembers,
    "GET /api/chat/messages": messages,
    "POST /api/chat/send": send,
    "POST /api/chat/edit": edit,
    "POST /api/chat/delete": del,
    "POST /api/chat/leave": leave,
    "POST /api/chat/report": report,
  };
}
