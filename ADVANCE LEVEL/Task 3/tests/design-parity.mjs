/**
 * Design-parity check: render the baseline build and the optimized build, walk
 * every element and compare text content plus the computed styles that define
 * the visual design. Used to prove that the optimization pass changed delivery,
 * not appearance.
 *
 *   node tests/design-parity.mjs <baselineUrl> <animatedUrl> [outFile]
 *
 * Task 3 uses it to prove that the animation layer changed motion, not design:
 * point the second argument at `?motion=off` to compare the resting layout, or
 * at the animated page to see which differences the choreography introduces.
 */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/* puppeteer-core lives in the app's node_modules; resolve it from there so this
   script can sit outside the app package. */
const require = createRequire(resolve(dirname(fileURLToPath(import.meta.url)), "..", "app", "package.json"));
const puppeteer = require("puppeteer-core");

const [baselineUrl, optimizedUrl, outFile = "/tmp/lh/results/parity.json"] = process.argv.slice(2);

const PROPS = [
  "display", "position", "flex-direction", "align-items", "justify-content", "gap",
  "grid-template-columns", "width", "height", "min-height", "margin-top", "margin-bottom",
  "padding-top", "padding-left", "color", "background-color", "background-image",
  "font-family", "font-size", "font-weight", "line-height", "letter-spacing",
  "text-transform", "border-radius", "border-top-width", "border-top-color",
  "box-shadow", "opacity", "text-decoration-line", "object-fit", "overflow",
];

const KEY = `(el) => {
  const cls = [...el.classList].filter((c) => !c.startsWith("is-")).sort();
  return el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (cls.length ? "." + cls.join(".") : "");
}`;

async function snapshot(page, url, width, height) {
  await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: width < 600 });
  await page.goto(url, { waitUntil: "networkidle0" });
  // Scroll the whole page so lazily-mounted sections exist in both builds.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 900));
  });
  await page.evaluate(() => {
    // Kill animations/transitions so rotating spinners do not make the
    // bounding boxes differ between two otherwise identical pages.
    const style = document.createElement("style");
    style.textContent = "*{animation:none !important;transition:none !important}";
    document.head.append(style);
  });
  return page.evaluate(
    (props, keyFnSrc) => {
      const keyFn = eval(keyFnSrc);
      const out = { nodes: {}, height: document.documentElement.scrollHeight, text: document.body.innerText };
      for (const el of document.querySelectorAll("body *")) {
        const key = keyFn(el);
        const rect = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const style = {};
        for (const p of props) style[p] = cs.getPropertyValue(p);
        style["box"] = `${Math.round(rect.width)}x${Math.round(rect.height)}`;
        (out.nodes[key] ??= []).push(style);
      }
      return out;
    },
    PROPS,
    KEY
  );
}

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/tmp/chromium",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
const report = {};

for (const [name, width, height] of [["desktop", 1350, 940], ["mobile", 412, 823]]) {
  const before = await snapshot(page, baselineUrl, width, height);
  const after = await snapshot(page, optimizedUrl, width, height);

  const diffs = [];
  const keys = new Set([...Object.keys(before.nodes), ...Object.keys(after.nodes)]);
  for (const key of keys) {
    const a = before.nodes[key] ?? [];
    const b = after.nodes[key] ?? [];
    if (a.length !== b.length) {
      diffs.push({ key, kind: "count", before: a.length, after: b.length });
      continue;
    }
    a.forEach((style, i) => {
      for (const p of PROPS.concat("box")) {
        if (style[p] !== b[i][p]) {
          diffs.push({ key, index: i, prop: p, before: style[p], after: b[i][p] });
        }
      }
    });
  }
  report[name] = {
    comparedSignatures: keys.size,
    beforeHeight: before.height,
    afterHeight: after.height,
    textEqual: before.text === after.text,
    diffCount: diffs.length,
    diffs: diffs.slice(0, 60),
  };
  console.log(
    `${name}: height ${before.height} → ${after.height} · text identical: ${before.text === after.text} · style diffs: ${diffs.length}`
  );
}

writeFileSync(outFile, JSON.stringify(report, null, 2));
await browser.close();
