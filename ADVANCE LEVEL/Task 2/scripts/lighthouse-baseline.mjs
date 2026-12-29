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
 *   node scripts/lighthouse-baseline.mjs http://127.0.0.1:4182/ --label optimized-1 --only mobile --out optimized
 *
 * `--out <dir>` writes the digest somewhere other than `baseline/`, which is how
 * the optimization pass keeps its before/after evidence side by side without
 * ever overwriting the original baseline.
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
  const args = { url: null, label: "production", only: null, out: null };
  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--label") args.label = argv[++i];
    else if (arg === "--only") args.only = argv[++i];
    else if (arg === "--out") args.out = argv[++i];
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
