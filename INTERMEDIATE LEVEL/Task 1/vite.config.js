import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * SkillBridge — Vite configuration.
 *
 * `allowedHosts: true` lets the dev/preview server answer requests that arrive
 * through a proxy hostname (online sandboxes, tunnels). Remove it if you only
 * open the app on localhost.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    outDir: "dist",
  },
});
