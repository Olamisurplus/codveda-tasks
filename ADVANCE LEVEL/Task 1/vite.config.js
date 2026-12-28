import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** Demo application (the DevNest UI showcase page). */
export default defineConfig({
  plugins: [react()],
  build: {
    // The demo site is built separately from the library bundle so the two do
    // not overwrite each other (library output lives in dist/).
    outDir: "dist-demo",
  },
  server: {
    host: true,
    port: 5176,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4176,
    strictPort: true,
    allowedHosts: true,
  },
});
