// Old address -> new address. Keeps the page path and anything after "?",
// so shared links like /quran/2 still land on the same page.
const NEW_HOST = "deennest.rayyanuzairkhan.workers.dev";

// Phones that installed the app from the old address still run its offline
// helper (service worker). When it checks for updates it gets this one, which
// clears the old offline copy, removes itself and reloads the page, so the
// next load hits the redirect below instead of the stale cached app.
const RETIRE_SW = `
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
})()));
`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/sw.js") {
      return new Response(RETIRE_SW, {
        headers: { "content-type": "text/javascript", "cache-control": "no-store" },
      });
    }
    url.hostname = NEW_HOST;
    url.port = "";
    return Response.redirect(url.toString(), 301);
  },
};
