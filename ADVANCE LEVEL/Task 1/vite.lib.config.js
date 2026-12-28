import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Library build — React stays external so the consuming app keeps one copy,
 * and all component CSS is emitted as a single stylesheet.
 */
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    lib: {
      entry: "src/index.js",
      name: "SurplusGdUI",
      formats: ["es", "umd"],
      fileName: (format) => (format === "es" ? "surplus-gd-ui.js" : "surplus-gd-ui.umd.cjs"),
      cssFileName: "surplus-gd-ui",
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
