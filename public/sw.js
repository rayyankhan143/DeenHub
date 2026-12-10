// DeenHub service worker: lets the app open offline and load fast.
// Pages: try the network first, fall back to the saved copy.
// Built files (JS, CSS, icons, fonts): use the saved copy, fetch if missing.
// Quran text from api.quran.com: network first, saved copy when offline (so
// any surah opened once, or saved with "Save the Quran for offline", reads
// without internet). /api/... is never cached.
const CACHE = "deenhub-v2";
const QURAN_CACHE = "deenhub-quran-v1";
const SHELL = ["/", "/manifest.webmanifest", "/icon.svg", "/icon-192.png"];

self.addEventListener("install", (event) => {
  // Save the page and the app's own built files straight away, so the very
  // first offline open already works.
  event.waitUntil(
    caches.open(CACHE)
      .then(async (c) => {
        await c.addAll(SHELL);
        const html = await (await c.match("/"))?.text();
        const files = [...new Set((html || "").match(/\/assets\/[^"']+/g) || [])];
        await c.addAll(files).catch(() => {});
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== QURAN_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.startsWith("/api/")) return;

  if (url.hostname === "api.quran.com" && url.pathname.startsWith("/api/v4/") && !url.pathname.includes("/recitations/")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(QURAN_CACHE).then((c) => c.put(req.url, copy));
          }
          return res;
        })
        .catch(() => caches.open(QURAN_CACHE).then((c) => c.match(req.url, { ignoreVary: true })).then((hit) => hit || Promise.reject(new Error("offline"))))
    );
    return;
  }

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put("/", copy));
          }
          return res;
        })
        .catch(() => caches.match("/"))
    );
    return;
  }

  const cacheable =
    (url.origin === location.origin && (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/icon"))) ||
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com";
  if (!cacheable) return;

  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok || res.type === "opaque") {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
    )
  );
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
        const title = due?.prayer === "test" ? "DeenHub notifications are on ✓" : name ? `It's time for ${name} 🕌` : "It's prayer time 🕌";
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
