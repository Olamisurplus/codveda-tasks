#!/usr/bin/env node
/**
 * Production-like static server for the surplus Gd demo build.
 *
 * Lighthouse numbers are meaningless against a dev server (unbundled modules,
 * no compression, no caching), so every baseline run is measured against a
 * production build served with:
 *   - gzip for text resources,
 *   - `Cache-Control: no-cache` for HTML (it is the only mutable response),
 *   - `Cache-Control: public, max-age=31536000, immutable` for fingerprinted
 *     bundles under /assets and for versioned artwork under /hero,
 *   - `Cache-Control: public, max-age=86400, stale-while-revalidate=604800`
 *     for anything else that is not fingerprinted.
 *
 * The same policy ships as deployment config in `app/public/_headers`
 * (Netlify / Cloudflare Pages) and `app/vercel.json`.
 *
 * Usage:
 *   node scripts/serve-dist.mjs "../Task 1/dist-demo" 4180
 *   node scripts/serve-dist.mjs "../Task 1/dist-demo" 4180 --no-gzip
 */
import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { createGzip } from "node:zlib";

const [, , dirArg = "../Task 1/dist-demo", portArg = "4180", ...flags] = process.argv;
const ROOT = resolve(process.cwd(), dirArg);
const PORT = Number(portArg);
const GZIP = !flags.includes("--no-gzip");
let warnedNoGzip = false;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".map": "application/json; charset=utf-8",
};
const COMPRESSIBLE = new Set([".html", ".js", ".mjs", ".css", ".svg", ".json", ".map"]);
const HASHED = /-[A-Za-z0-9_-]{8}\.(?:js|css|woff2?|svg|png|jpe?g|webp|avif)$/;

if (!existsSync(ROOT)) {
  console.error("No build at " + ROOT + ". Run `npm run build` inside Task 1 first.");
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const requested = decodeURIComponent((req.url || "/").split("?")[0]);
  let file = normalize(join(ROOT, requested === "/" ? "index.html" : requested));
  if (!file.startsWith(ROOT)) {
    res.writeHead(403).end("forbidden");
    return;
  }
  try {
    if (statSync(file).isDirectory()) file = join(file, "index.html");
  } catch {
    // fall through to the 404 below
  }

  let stat;
  try {
    stat = statSync(file);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("not found");
    return;
  }

  const ext = extname(file);
  const versioned = /^\/hero\//.test(requested);
  const cacheControl =
    ext === ".html"
      ? "no-cache"
      : HASHED.test(file) || versioned
        ? "public, max-age=31536000, immutable"
        : "public, max-age=86400, stale-while-revalidate=604800";
  const headers = {
    "Content-Type": TYPES[ext] || "application/octet-stream",
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
  };
  const acceptsGzip = String(req.headers["accept-encoding"] || "").includes("gzip");

  if (GZIP && COMPRESSIBLE.has(ext) && acceptsGzip) {
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
    res.writeHead(200, headers);
    createReadStream(file).pipe(createGzip({ level: 9 })).pipe(res);
    return;
  }

  /* Loud, once-per-run warning: an uncompressed 188 kB entry chunk costs ~4
     Lighthouse points (100 → 96). If this fires in a real deployment, the
     compression is missing in front of the app, not in the build. */
  if (GZIP && COMPRESSIBLE.has(ext) && !acceptsGzip && !warnedNoGzip) {
    warnedNoGzip = true;
    console.warn(
      "  ⚠ client does not accept gzip — serving " +
        file.replace(ROOT + "/", "") +
        " uncompressed (" +
        stat.size.toLocaleString("en-US") +
        " B). Production hosts (Netlify/Vercel/nginx) compress by default; a bare static file server does not."
    );
  }

  headers["Content-Length"] = stat.size;
  res.writeHead(200, headers);
  createReadStream(file).pipe(res);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("surplus Gd audit server → http://127.0.0.1:" + PORT);
  console.log("  root:  " + ROOT);
  console.log("  gzip:  " + (GZIP ? "on" : "off"));
  console.log("  cache: html no-cache · /assets + /hero immutable 1 y · other public 1 d");
});
