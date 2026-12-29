#!/usr/bin/env node
/**
 * One command that measures the optimised build the same way the baseline was
 * measured — so the number can never come from a dev server by accident.
 *
 * It builds the app, serves `app/dist-demo` through `scripts/serve-dist.mjs`
 * (gzip + the production cache policy), runs Lighthouse mobile N times plus one
 * desktop run, writes everything to `optimized/` and prints a table.
 *
 * Usage (from ADVANCE LEVEL/Task 2/app):
 *   npm run measure                 # build + 3 mobile runs + desktop
 *   npm run measure -- --mobile 5   # more mobile runs
 *   npm run measure -- --no-build   # reuse the existing dist-demo
 *   npm run measure -- --port 4190  # different port
 *
 * Environment: CHROME_PATH (and LD_LIBRARY_PATH when Chrome ships its own libs),
 * passed through to Lighthouse exactly as in the baseline runs.
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TASK2 = resolve(HERE, "..");
const APP = resolve(TASK2, "app");
const DIST = resolve(APP, "dist-demo");

const args = process.argv.slice(2);
const flagValue = (name, fallback) => {
  const index = args.indexOf("--" + name);
  return index >= 0 ? args[index + 1] : fallback;
};
const MOBILE_RUNS = Number(flagValue("mobile", "3"));
const PORT = Number(flagValue("port", "4182"));
const BUILD = !args.includes("--no-build");
const URL = `http://127.0.0.1:${PORT}/`;

function run(command, commandArgs, options = {}) {
  return spawnSync(command, commandArgs, {
    cwd: options.cwd ?? TASK2,
    stdio: "inherit",
    env: process.env,
  });
}

if (BUILD) {
  console.log("\u25b6 building the optimised app (vite build → app/dist-demo)");
  const build = run("npm", ["run", "build"], { cwd: APP });
  if (build.status !== 0) {
    console.error("build failed — nothing measured");
    process.exit(1);
  }
}
if (!existsSync(DIST)) {
  console.error("No build at " + DIST + ". Run `npm run build` in app/ first.");
  process.exit(1);
}

console.log("\u25b6 serving " + DIST + " on " + URL + " (gzip + production cache headers)");
const server = spawn(process.execPath, [resolve(TASK2, "scripts", "serve-dist.mjs"), DIST, String(PORT)], {
  stdio: ["ignore", "pipe", "pipe"],
});
server.stdout.on("data", (chunk) => process.stdout.write("  " + chunk));
server.stderr.on("data", (chunk) => process.stderr.write("  " + chunk));

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
await sleep(700);

const lighthouse = (label, preset) =>
  run(process.execPath, [
    resolve(TASK2, "scripts", "lighthouse-baseline.mjs"),
    URL,
    "--label",
    label,
    "--only",
    preset,
    "--out",
    "optimized",
  ]);

let failed = false;
try {
  for (let i = 1; i <= MOBILE_RUNS; i += 1) {
    if (lighthouse(`measured-mobile-${i}`, "mobile").status !== 0) failed = true;
  }
  if (lighthouse("measured-desktop", "desktop").status !== 0) failed = true;
} finally {
  server.kill("SIGTERM");
}

if (failed) {
  console.error("\nsome Lighthouse runs failed — see the output above");
  process.exit(1);
}
console.log(
  "\nDone. Digest: optimized/lighthouse-summary.json — compare against baseline/lighthouse-summary.json."
);
