import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));

export default defineConfig({
  // GitHub Pages serves the app under /flowchart-gdpr/; Docker builds with BASE_PATH=/.
  base: process.env.BASE_PATH ?? "/flowchart-gdpr/",
  plugins: [react()],
  // Shown in the navigation panel title.
  define: { __APP_VERSION__: JSON.stringify(version) },
});
