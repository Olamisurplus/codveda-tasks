import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** Demo site (component showcase). Library output lives in dist/. */
export default defineConfig({
  plugins: [react()],
  build: { outDir: "dist-demo" },
  server: {
    host: true,
    port: 5177,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4177,
    strictPort: true,
    allowedHosts: true,
  },
});
