import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds the React app into dist/, which Cloudflare serves (see wrangler.jsonc).
export default defineConfig({
  plugins: [react()],
  build: { outDir: "dist", emptyOutDir: true },
});
