// DeenNest service worker: makes the installed app open fast and work offline.
// - App files: saved all at once on install (the list is filled in by vite.config.js
//   at build time), then served from the phone.
// - Pages: try the internet first (3.5 s), fall back to the saved app.
// - Quran text, hadith and prayer times: saved as you read (or with "Save for
//   offline" on the Quran page), so they open offline.
// - /api/... (accounts, XP) is never saved.
const BUILD = "__BUILD__";
const PRECACHE = [] /* __PRECACHE__ */;
const SHELL = `deenhub-shell-${BUILD}`;
const DATA = "deenhub-data-v1"; // kept across updates

// Files in /assets/ have their contents in their name, so one already saved by
// an older version is the same file: reuse it instead of downloading it again
// (saves mobile data on every update).
async function copyOrFetch(cache, u) {
  try {
    if (u.startsWith("/assets/")) {
      const old = await caches.match(u);
      if (old) return cache.put(u, old);
    }
    await cache.add(new Request(u, { cache: "reload" }));
  } catch { /* ignore */ }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL)
      .then((c) => Promise.all(PRECACHE.map((u) => copyOrFetch(c, u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== DATA).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const timeout = (ms) => new Promise((_, no) => setTimeout(() => no(new Error("slow")), ms));

function save(cacheName, key, res) {
  if (res && (res.ok || res.type === "opaque") && res.status !== 206) {
    const copy = res.clone();
    caches.open(cacheName).then((c) => c.put(key, copy)).catch(() => {});
  }
  return res;
}

// Use the saved copy straight away and refresh it in the background.
function staleWhileRevalidate(req) {
  return caches.open(DATA).then((c) =>
    c.match(req, { ignoreVary: true }).then((hit) => {
      const fresh = fetch(req).then((res) => save(DATA, req, res));
      if (hit) { fresh.catch(() => {}); return hit; }
      return fresh;
    })
  );
}

// Try the internet; if it fails, use the last saved copy.
function networkFirst(req) {
  return fetch(req).then((res) => save(DATA, req, res)).catch(() => caches.match(req, { ignoreVary: true }).then((hit) => hit || Promise.reject(new Error("offline"))));
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  if (same && url.pathname.startsWith("/api/")) return;

  if (req.mode === "navigate") {
    event.respondWith(
      Promise.race([fetch(req), timeout(3500)])
        .then((res) => { if (res.ok) save(SHELL, "/", res); return res; })
        .catch(() => caches.match("/").then((hit) => hit || fetch(req)))
    );
    return;
  }

  // App files and fonts: saved copy first.
  if ((same && (url.pathname.startsWith("/assets/") || /^\/(icon|apple-touch-icon|manifest)/.test(url.pathname))) ||
      url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => save(SHELL, req, res))));
    return;
  }

  // Quran text (quran.com) and hadith books: they never change, keep them.
  if (url.hostname === "api.quran.com" ||
      (url.hostname === "cdn.jsdelivr.net" && url.pathname.includes("hadith-api")) ||
      (url.hostname === "raw.githubusercontent.com" && url.pathname.includes("hadith-api"))) {
    event.respondWith(staleWhileRevalidate(req));
    return;
  }

  // Prayer times: fresh when online, last saved when offline.
  if (url.hostname === "api.aladhan.com") {
    event.respondWith(networkFirst(req));
  }
});

// ---------- Prayer notifications (Web Push) ----------
// The server sends an empty push at each prayer time; we ask it which prayer.
const PRAYER_NAMES = { fajr: "Fajr", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" };

self.addEventListener("push", (event) => {
  event.waitUntil(
    fetch("/api/push/due", { credentials: "include", cache: "no-store" })
      .then((r) => r.json())
      .catch(() => ({}))
      .then(({ due }) => {
        if (due?.prayer === "cheat") {
          return self.registration.showNotification("⚠️ Competition alert", {
            body: "Someone left full screen or switched away during a competition. Tap to see who.",
            icon: "/icon-192.png",
            badge: "/icon-192.png",
            tag: "cheat-alert",
            renotify: true,
            data: { url: "/admin#competitions" },
          });
        }
        const name = due && PRAYER_NAMES[due.prayer];
        const title = due?.prayer === "test" ? "DeenNest notifications are on ✓" : name ? `It's time for ${name} 🕌` : "It's prayer time 🕌";
        const body = due?.prayer === "test"
          ? "You'll get a reminder like this at each prayer time, in shaa Allah."
          : name
            ? `${name} started at ${new Date(due.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}. Tap to log your prayer.`
            : "Tap to see today's prayer times.";
        return self.registration.showNotification(title, {
          body,
          icon: "/icon-192.png",
          badge: "/icon-192.png",
          tag: due ? `prayer-${due.prayer}-${due.at}` : "prayer",
          renotify: true,
          data: { url: "/home" },
        });
      })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "/home";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) if ("focus" in c) { c.navigate?.(url); return c.focus(); }
      return self.clients.openWindow(url);
    })
  );
});
