import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Vite configuration for the TaskFlow SPA.
 *
 * `allowedHosts: true` lets the dev/preview server answer requests coming
 * through a proxy hostname (useful for online sandboxes). Remove it if you
 * only ever open the app on localhost.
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
    sourcemap: false,
  },
});
