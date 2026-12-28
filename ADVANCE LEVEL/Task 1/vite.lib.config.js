import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Library build — everything a consumer needs, React left external so the host
 * app keeps a single copy of it.
 */
export default defineConfig({
  plugins: [react()],
  // A library ships only what consumers import — no static demo assets.
  publicDir: false,
  build: {
    lib: {
      entry: "src/index.js",
      name: "DevNestUI",
      formats: ["es", "umd"],
      fileName: (format) => (format === "es" ? "devnest-ui.js" : "devnest-ui.umd.cjs"),
      cssFileName: "devnest-ui",
    },
    cssCodeSplit: false,
    sourcemap: true,
    rollupOptions: {
      external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "jsxRuntime",
        },
      },
    },
  },
});
