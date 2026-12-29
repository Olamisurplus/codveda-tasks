import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Library build — React and GSAP stay external so the consuming app keeps one
 * copy of each (GSAP is a peer dependency: a second copy would give you two
 * separate tickers and two ScrollTrigger instances), and all component CSS is
 * emitted as a single stylesheet.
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
      external: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "gsap",
        "gsap/ScrollTrigger",
        "gsap/dist/ScrollTrigger",
      ],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "jsxRuntime",
          gsap: "gsap",
          "gsap/ScrollTrigger": "ScrollTrigger",
        },
      },
    },
  },
});
