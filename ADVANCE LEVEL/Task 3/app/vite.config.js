import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Inline the entry stylesheet into the built HTML.
 *
 * The demo has one entry CSS file (~9 kB gzip). As a separate request it is
 * render-blocking: the browser has to open a second connection before it can
 * paint anything. Inlined, the first paint waits for the HTML only. Section CSS
 * still ships as separate chunks with the lazily imported sections.
 */
function inlineEntryCss() {
  return {
    name: "inline-entry-css",
    apply: "build",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const bundle = ctx.bundle ?? {};
        return html.replace(
          /<link[^>]+rel="stylesheet"[^>]*>/g,
          (tag) => {
            const href = tag.match(/href="\/?([^"]+\.css)"/)?.[1];
            const asset = href ? bundle[href] : undefined;
            if (!asset || typeof asset.source !== "string") return tag;
            delete bundle[href];
            return `<style>${asset.source}</style>`;
          }
        );
      },
    },
  };
}

/** Demo site (component showcase). Library output lives in dist/. */
export default defineConfig({
  plugins: [react(), inlineEntryCss()],
  build: {
    outDir: "dist-demo",
    /* Keep every asset a real file instead of a base64 data URI. The nine
       product illustrations are ~1 kB each; inlined they add ~14 kB to the entry
       chunk (base64 inflation) and cannot be cached or fetched lazily. As files
       they get fingerprinted names, immutable caching and per-chunk loading. */
    assetsInlineLimit: 0,
  },
  /* Separate ports from Task 1 (5177 / 4177 / 6007) and Task 2
     (5178 / 4178 / 6008) on purpose: with `strictPort` the app's dev server
     fails loudly if the port is taken, and a leftover server from an earlier
     task can never be mistaken for this one while measuring. */
  server: {
    host: true,
    port: 5188,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4188,
    strictPort: true,
    allowedHosts: true,
  },
});
