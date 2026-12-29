#!/usr/bin/env node
/**
 * Static inventory for the surplus Gd performance audit (Task 2, step 1).
 *
 * Reads the Task 1 project without modifying it and reports the things a
 * Lighthouse run alone will not spell out: payload composition, image weights,
 * lazy-loading / sizing attributes, dynamic imports and dependency surface.
 *
 * Usage:
 *   node scripts/measure-assets.mjs                       # ../Task 1
 *   node scripts/measure-assets.mjs --task1 "../Task 1"   # explicit path
 *   node scripts/measure-assets.mjs --project app --out optimized/measurements.json
 *
 * Writes baseline/measurements.json by default (never point this at the
 * baseline when measuring the optimized build — pass `--out`).
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const HERE = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const index = args.indexOf("--" + name);
  return index >= 0 ? args[index + 1] : fallback;
};
const TASK1 = resolve(HERE, "..", flag("project", flag("task1", "../Task 1")));
const OUT = resolve(HERE, "..", flag("out", "baseline/measurements.json"));

const IGNORE = new Set(["node_modules", "dist", "dist-demo", "storybook-static", ".git", ".vite"]);
const gzipSize = (buffer) => gzipSync(buffer, { level: 9 }).length;
const kb = (bytes) => Math.round((bytes / 1024) * 10) / 10;

function walk(dir, base = dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, base, files);
    else files.push(relative(base, full));
  }
  return files;
}

function sizeOf(path) {
  const buffer = readFileSync(path);
  return { bytes: buffer.length, gzip: gzipSize(buffer) };
}

if (!existsSync(TASK1)) {
  console.error("Task 1 not found at " + TASK1);
  process.exit(1);
}

/* ---------- source inventory ---------- */
const files = walk(TASK1);
const byExtension = {};
const byFolder = {};
let sourceBytes = 0;
let sourceLines = 0;

for (const rel of files) {
  const full = join(TASK1, rel);
  const stat = statSync(full);
  const ext = extname(rel) || "(none)";
  const bucket = byExtension[ext] || (byExtension[ext] = { files: 0, bytes: 0, lines: 0 });
  bucket.files += 1;
  bucket.bytes += stat.size;
  const folder = rel.includes("/") ? rel.split("/")[0] : "(root)";
  const folderBucket = byFolder[folder] || (byFolder[folder] = { files: 0, bytes: 0 });
  folderBucket.files += 1;
  folderBucket.bytes += stat.size;

  if ([".jsx", ".js", ".css", ".mdx", ".mjs"].includes(ext)) {
    const text = readFileSync(full, "utf8");
    const lines = text.split("\n").length;
    bucket.lines += lines;
    sourceLines += lines;
    sourceBytes += stat.size;
  }
}

/* ---------- package metadata ---------- */
const pkg = JSON.parse(readFileSync(join(TASK1, "package.json"), "utf8"));

/* ---------- build outputs (if present) ---------- */
function buildOutput(dir) {
  const abs = join(TASK1, dir);
  if (!existsSync(abs)) return null;
  const out = {};
  for (const entry of readdirSync(abs, { withFileTypes: true })) {
    const full = join(abs, entry.name);
    if (entry.isDirectory()) {
      out[entry.name + "/"] = { files: readdirSync(full).length };
      continue;
    }
    if (![".js", ".cjs", ".css", ".html"].includes(extname(entry.name))) continue;
    const { bytes, gzip } = sizeOf(full);
    out[entry.name] = { bytes, gzip };
  }
  return out;
}

const demoBuild = buildOutput("dist-demo");
const assetsBuild = demoBuild && demoBuild["assets/"]
  ? Object.fromEntries(
      readdirSync(join(TASK1, "dist-demo", "assets"))
        .filter((name) => [".js", ".css"].includes(extname(name)))
        .map((name) => {
          const { bytes, gzip } = sizeOf(join(TASK1, "dist-demo", "assets", name));
          return [name, { bytes, gzip }];
        })
    )
  : null;
const libBuild = buildOutput("dist");

/* ---------- images ---------- */
const imageDir = existsSync(join(TASK1, "src", "assets", "products"))
  ? join(TASK1, "src", "assets", "products")
  : join(TASK1, "public", "products");
const imagePrefix = imageDir.includes("src/assets") ? "src/assets/products/" : "public/products/";
// Delivery metrics only look at shipped source (src/), never the Storybook config.
const shippedSource = files
  .filter(
    (rel) =>
      (rel.endsWith(".jsx") || rel.endsWith(".js")) &&
      rel.split("/")[0] === "src" &&
      !rel.includes(".stories.") &&
      !rel.startsWith("src/stories/")
  )
  .map((rel) => readFileSync(join(TASK1, rel), "utf8"))
  .join("\n");

const images = existsSync(imageDir)
  ? readdirSync(imageDir)
      .filter((name) => /\.(svg|png|jpe?g|webp|avif|gif)$/i.test(name))
      .map((name) => {
        const full = join(imageDir, name);
        const { bytes, gzip } = sizeOf(full);
        const text = readFileSync(full, "utf8");
        const viewBox = /viewBox="([^"]+)"/.exec(text);
        const width = /<svg[^>]*\swidth="([^"]+)"/.exec(text);
        const height = /<svg[^>]*\sheight="([^"]+)"/.exec(text);
        return {
          file: imagePrefix + name,
          bytes,
          gzip,
          format: extname(name).slice(1),
          intrinsic: viewBox ? "viewBox " + viewBox[1] : width && height ? width[1] + "×" + height[1] : null,
          referencedBy: (shippedSource.match(new RegExp(name.replace(".", "\\."), "g")) || []).length,
        };
      })
      .sort((a, b) => b.bytes - a.bytes)
  : [];

/* ---------- delivery attributes across components/demo ---------- */
const count = (pattern) => (shippedSource.match(pattern) || []).length;

// JSX tags can span several lines, so scan from each `<img` to its closing `/>`
// instead of trying to match the whole tag with one regex.
const imgTagSnippets = [];
for (let index = shippedSource.indexOf("<img"); index !== -1; index = shippedSource.indexOf("<img", index + 4)) {
  const end = shippedSource.indexOf("/>", index);
  imgTagSnippets.push(shippedSource.slice(index, end === -1 ? index + 400 : end + 2));
}
const imgTags = imgTagSnippets;

const delivery = {
  imgTagsInSource: imgTags.length,
  withLoadingLazy: imgTags.filter((tag) => /loading="lazy"/.test(tag)).length,
  withLoadingEager: imgTags.filter((tag) => /loading="eager"/.test(tag)).length,
  withWidthHeight: imgTags.filter((tag) => /width=/.test(tag) && /height=/.test(tag)).length,
  withDecodingAsync: count(/decoding="async"/g),
  withFetchPriority: count(/fetchpriority/g),
  withSrcSet: count(/srcset=/g),
  dynamicImports: count(/[^.{]\s*import\(/g),
  reactLazy: count(/React\.lazy|lazy\(/g),
  useMemoOrCallback: count(/useMemo\(|useCallback\(/g),
  reactMemo: count(/React\.memo\(\s*\w|\bmemo\(/g),
  intersectionObservers: count(/IntersectionObserver/g),
};

/* ---------- caching / deployment surface ---------- */
const deployConfigs = ["_headers", "vercel.json", "netlify.toml", "nginx.conf", ".htaccess", "staticwebapp.config.json"]
  .flatMap((name) => [name, join("public", name)])
  .filter((name) => existsSync(join(TASK1, name)));

const measurements = {
  project: TASK1,
  generatedAt: new Date().toISOString(),
  source: {
    files: files.length,
    sourceBytes,
    sourceLines,
    byExtension: Object.fromEntries(Object.entries(byExtension).map(([ext, value]) => [ext, value])),
    byFolder,
  },
  package: {
    name: pkg.name,
    version: pkg.version,
    dependencies: pkg.dependencies || {},
    peerDependencies: pkg.peerDependencies || {},
    devDependencies: pkg.devDependencies || {},
    scripts: pkg.scripts || {},
  },
  builds: { demo: assetsBuild, demoIndex: demoBuild && demoBuild["index.html"], library: libBuild },
  images: { count: images.length, totalBytes: images.reduce((sum, image) => sum + image.bytes, 0), files: images },
  delivery,
  deployment: { configsFound: deployConfigs },
};

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(measurements, null, 2) + "\n");

/* ---------- console summary ---------- */
const line = (label, value) => console.log(String(label).padEnd(34) + value);
console.log("\nsurplus Gd · static inventory (" + relative(process.cwd(), TASK1) + ")");
console.log("-".repeat(60));
line("source files", files.length);
line("source lines (js/jsx/css/mdx)", sourceLines);
line("source bytes", kb(sourceBytes) + " kB");
if (assetsBuild) {
  for (const [name, sizes] of Object.entries(assetsBuild)) {
    line("build " + name, kb(sizes.bytes) + " kB raw · " + kb(sizes.gzip) + " kB gzip");
  }
}
line("images", images.length + " files · " + kb(images.reduce((s, i) => s + i.bytes, 0)) + " kB raw");
line("<img> in source", delivery.imgTagsInSource);
line("  loading=lazy / eager", delivery.withLoadingLazy + " / " + delivery.withLoadingEager);
line("  width+height", delivery.withWidthHeight);
line("  decoding=async / srcset", delivery.withDecodingAsync + " / " + delivery.withSrcSet);
line("dynamic imports / React.lazy", delivery.dynamicImports + " / " + delivery.reactLazy);
line("useMemo+useCallback / memo", delivery.useMemoOrCallback + " / " + delivery.reactMemo);
line("runtime dependencies", Object.keys(measurements.package.dependencies).length);
line("dev dependencies", Object.keys(measurements.package.devDependencies).length);
line("deployment configs", deployConfigs.length ? deployConfigs.join(", ") : "none");
console.log("\nWrote " + OUT);
