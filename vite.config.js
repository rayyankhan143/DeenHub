import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// After each build, writes the list of app files into dist/sw.js so the
// installed app can save them all at once and open with no internet.
// The list changes every build, so phones also notice there's an update.
function precacheIntoServiceWorker() {
  let files = [];
  return {
    name: "deenhub-precache",
    apply: "build",
    generateBundle(_, bundle) {
      files = Object.keys(bundle).filter((f) => /\.(js|css|woff2?)$/.test(f)).map((f) => "/" + f);
    },
    closeBundle() {
      const sw = "dist/sw.js";
      if (!existsSync(sw)) return;
      const list = ["/", "/manifest.webmanifest", "/favicon.ico", "/favicon-32.png", "/logo-mark.png", "/icon-192.png", "/apple-touch-icon.png", ...files];
      const build = createHash("sha256").update(list.join(",")).digest("hex").slice(0, 10);
      const text = readFileSync(sw, "utf8")
        .replace('"__BUILD__"', JSON.stringify(build))
        .replace("[] /* __PRECACHE__ */", JSON.stringify(list));
      writeFileSync(sw, text);
    },
  };
}

// Builds the React app into dist/, which Cloudflare serves (see wrangler.jsonc).
export default defineConfig({
  plugins: [react(), precacheIntoServiceWorker()],
  build: { outDir: "dist", emptyOutDir: true },
});
