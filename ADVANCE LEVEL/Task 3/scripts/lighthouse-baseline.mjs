#!/usr/bin/env node
/**
 * Lighthouse baseline runner for the surplus Gd audit (Task 2, step 1).
 *
 * Runs Lighthouse against a URL twice (mobile emulation + desktop preset),
 * writes the raw reports to `baseline/lighthouse/<label>-<preset>.json` and
 * a compact, committable digest to `baseline/lighthouse-summary.json`.
 *
 * No project dependencies are required: the script shells out to
 * `npx --yes lighthouse@13`, so it works from a clean checkout.
 *
 * Usage:
 *   node scripts/lighthouse-baseline.mjs http://127.0.0.1:4180/ --label production
 *   node scripts/lighthouse-baseline.mjs http://127.0.0.1:5177/ --label dev-server
 *   node scripts/lighthouse-baseline.mjs http://127.0.0.1:4180/ --only mobile
 *   node scripts/lighthouse-baseline.mjs http://127.0.0.1:4188/ --label optimized-1 --only mobile --out optimized
 *
 * `--out <dir>` writes the digest somewhere other than `baseline/`, which is how
 * the optimization pass keeps its before/after evidence side by side without
 * ever overwriting the original baseline.
 *
 * GUARD: before measuring, the script fetches the URL and refuses to run against
 * a Vite dev server (unbundled `/@vite/client` + `/src/*.jsx` modules), because a
 * dev-server score is not comparable with a production one — the documented
 * baseline is 65 on the dev server versus 99 on the build. Pass
 * `--allow-dev-server` if you really do want that measurement.
 *
 * Environment:
 *   CHROME_PATH        Chrome/Chromium binary (skips Lighthouse auto-discovery)
 *   LIGHTHOUSE_FLAGS   extra --chrome-flags, default:
 *                      "--headless --no-sandbox --disable-dev-shm-usage"
 *
 * The sandbox used for this audit had no system Chrome, so the runs were made
 * with a bundled Chromium 158 (see baseline/README.md for the exact command).
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(HERE, "..", process.env.LH_OUT || "baseline");
const RAW_DIR = join(OUT_DIR, "lighthouse");
const SUMMARY = join(OUT_DIR, "lighthouse-summary.json");

const METRIC_IDS = [
  "first-contentful-paint",
  "largest-contentful-paint",
  "total-blocking-time",
  "cumulative-layout-shift",
  "speed-index",
  "interactive",
  "max-potential-fid",
  "server-response-time",
  "total-byte-weight",
  "mainthread-work-breakdown",
  "unused-javascript",
  "unused-css-rules",
];

const OPPORTUNITY_IDS = [
  "render-blocking-insight",
  "lcp-discovery-insight",
  "cache-insight",
  "network-dependency-tree-insight",
  "unsized-images",
  "unused-javascript",
  "mainthread-work-breakdown",
];

function parseArgs(argv) {
  const args = { url: null, label: "production", only: null, out: null, allowDevServer: false };
  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--label") args.label = argv[++i];
    else if (arg === "--only") args.only = argv[++i];
    else if (arg === "--out") args.out = argv[++i];
    else if (arg === "--allow-dev-server") args.allowDevServer = true;
    else if (!args.url) args.url = arg;
  }
  return args;
}

function runLighthouse(url, preset, label) {
  const outPath = join(process.env.LH_OUT ? join(resolve(HERE, "..", process.env.LH_OUT), "lighthouse") : RAW_DIR, label + "-" + preset + ".json");
  mkdirSync(dirname(outPath), { recursive: true });
  const chromeFlags = process.env.LIGHTHOUSE_FLAGS || "--headless --no-sandbox --disable-dev-shm-usage";
  const cli = [
    "--yes",
    "lighthouse@13",
    url,
    "--output=json",
    "--output-path=" + outPath,
    "--chrome-flags=" + chromeFlags,
    "--only-categories=performance,accessibility,best-practices,seo",
    "--quiet",
  ];
  if (preset === "desktop") cli.push("--preset=desktop");

  console.log("\n▶ Lighthouse · " + preset + " · " + url);
  const result = spawnSync("npx", cli, { stdio: "inherit", env: process.env });
  if (result.status !== 0 || !existsSync(outPath)) {
    console.error("Lighthouse failed for " + preset + " (exit " + result.status + ")");
    process.exit(1);
  }
  return outPath;
}

function digest(path, preset, url) {
  const report = JSON.parse(readFileSync(path, "utf8"));
  const audits = report.audits;
  const value = (id) => {
    const audit = audits[id];
    if (!audit) return null;
    return {
      score: audit.score,
      display: audit.displayValue || null,
      value: typeof audit.numericValue === "number" ? Math.round(audit.numericValue * 100) / 100 : null,
    };
  };
  const requests = audits["network-requests"] && audits["network-requests"].details
    ? audits["network-requests"].details.items
    : [];

  return {
    preset,
    url,
    fetchedAt: report.fetchTime,
    lighthouseVersion: report.lighthouseVersion,
    formFactor: report.configSettings.formFactor,
    throttling: report.configSettings.throttlingMethod,
    scores: Object.fromEntries(
      Object.entries(report.categories)
        .filter(([, category]) => category.score !== null)
        .map(([key, category]) => [key, Math.round(category.score * 100)])
    ),
    metrics: Object.fromEntries(METRIC_IDS.map((id) => [id, value(id)])),
    opportunities: Object.fromEntries(OPPORTUNITY_IDS.map((id) => [id, value(id)])),
    requests: {
      count: requests.length,
      byType: requests.reduce((acc, item) => {
        acc[item.resourceType] = (acc[item.resourceType] || 0) + 1;
        return acc;
      }, {}),
      heaviest: requests
        .slice()
        .sort((a, b) => (b.transferSize || 0) - (a.transferSize || 0))
        .slice(0, 5)
        .map((item) => ({ url: new URL(item.url).pathname, transferSize: item.transferSize })),
    },
    failingAudits: Object.entries(audits)
      .filter(([, audit]) => audit.score !== null && audit.score < 1 && audit.scoreDisplayMode !== "informative")
      .map(([id, audit]) => ({ id, title: audit.title, score: audit.score })),
  };
}

const args = parseArgs(process.argv);
if (!args.url) {
  console.error(
    "Usage: node scripts/lighthouse-baseline.mjs <url> [--label production] [--only mobile|desktop] [--out baseline|optimized]"
  );
  process.exit(1);
}
if (args.out) process.env.LH_OUT = args.out;

/**
 * Look at what is actually being served before spending a minute on Lighthouse.
 * A Vite dev server ships `/@vite/client`, react-refresh and dozens of raw
 * `.jsx` modules; a production build ships one hashed entry script.
 */
async function classifyTarget(url) {
  try {
    const response = await fetch(url, { redirect: "follow" });
    const html = await response.text();
    const moduleScripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((match) => match[1]);
    const looksLikeDev =
      /\/@vite\/client|@react-refresh|__vite__/.test(html) ||
      moduleScripts.some((src) => src.startsWith("/src/") || src.startsWith("/@"));
    const entry = moduleScripts.find((src) => /\/assets\/.+-[A-Za-z0-9_-]{8}\.js$/.test(src));
    return {
      status: response.status,
      htmlBytes: Buffer.byteLength(html),
      compressed: (response.headers.get("content-encoding") || "identity"),
      looksLikeDev,
      entry,
      moduleScripts,
    };
  } catch (error) {
    return { error: error.message };
  }
}

const target = await classifyTarget(args.url);
if (target.error) {
  console.error("Cannot reach " + args.url + " — " + target.error);
  process.exit(1);
}
if (target.status >= 400) {
  console.error(args.url + " answered HTTP " + target.status + ". Is the server running and pointing at a build?");
  process.exit(1);
}
if (target.looksLikeDev) {
  console.error("\n✗ " + args.url + " is serving a Vite DEV server, not a production build.");
  console.error("  Its HTML references " + (target.moduleScripts.slice(0, 3).join(", ") || "/@vite/client or /src/*.jsx") + " …");
  console.error("  Dev-server scores are not comparable with the baseline (65 vs 99 for the same app)");
  console.error("  because nothing is bundled, minified or tree-shaken.");
  console.error("\n  Measure a production build instead:");
  console.error('    cd "ADVANCE LEVEL/Task 3/app" && npm run build');
  console.error('    cd "ADVANCE LEVEL/Task 3" && node scripts/serve-dist.mjs app/dist-demo 4188');
  console.error("    node scripts/lighthouse-baseline.mjs http://127.0.0.1:4188/ --label check --only mobile");
  console.error("\n  Pass --allow-dev-server to measure it anyway.\n");
  if (!args.allowDevServer) process.exit(2);
} else {
  console.log(
    "target: production build · entry " +
      (target.entry || "(no hashed /assets entry found)") +
      " · HTML " +
      target.htmlBytes.toLocaleString("en-US") +
      " B (" +
      target.compressed +
      ") · " +
      target.moduleScripts.length +
      " module script(s)"
  );
  if (!target.entry) console.log("  ⚠ no hashed /assets/*.js entry script — is this really the built app?");
}

const OUT_DIR_FINAL = resolve(HERE, "..", process.env.LH_OUT || "baseline");
const RAW_DIR_FINAL = join(OUT_DIR_FINAL, "lighthouse");
const SUMMARY_FINAL = join(OUT_DIR_FINAL, "lighthouse-summary.json");
mkdirSync(RAW_DIR_FINAL, { recursive: true });
const presets = args.only ? [args.only] : ["mobile", "desktop"];

const summary = existsSync(SUMMARY_FINAL) ? JSON.parse(readFileSync(SUMMARY_FINAL, "utf8")) : { runs: [] };
summary.runs = summary.runs.filter((run) => !(run.label === args.label && presets.includes(run.preset)));

for (const preset of presets) {
  const raw = runLighthouse(args.url, preset, args.label);
  const run = { label: args.label, ...digest(raw, preset, args.url) };
  summary.runs.push(run);
  const scores = Object.entries(run.scores).map(([key, score]) => key + " " + score).join(" · ");
  const lcp = run.metrics["largest-contentful-paint"];
  const tbt = run.metrics["total-blocking-time"];
  console.log("  " + preset + ": " + scores);
  console.log("  LCP " + (lcp && lcp.display) + " · TBT " + (tbt && tbt.display));
}

summary.generatedAt = new Date().toISOString();
summary.note =
  "Raw Lighthouse reports live in <out>/lighthouse/ (git-ignored). This digest is the committed evidence.";
writeFileSync(SUMMARY_FINAL, JSON.stringify(summary, null, 2) + "\n");
console.log("\nWrote " + SUMMARY_FINAL);
