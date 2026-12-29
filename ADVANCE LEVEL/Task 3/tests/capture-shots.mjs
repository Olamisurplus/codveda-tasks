#!/usr/bin/env node
/**
 * Captures the stills used in ANIMATION-REPORT.md.
 *
 *   node tests/capture-shots.mjs [url] [outDir]
 *
 * Needs the production build being served (npm run serve:dist) and CHROME_PATH.
 */
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire(resolve(HERE, "..", "app", "package.json"));
const puppeteer = require("puppeteer-core");

const URL = process.argv[2] || "http://127.0.0.1:4188/";
const OUT = process.argv[3] || resolve(HERE, "..", "screenshots");
mkdirSync(OUT, { recursive: true });

const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/tmp/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
});

try {
  const desktop = await browser.newPage();
  await desktop.setViewport({ width: 1350, height: 940 });

  /* Entrance mid-flight: the copy is still rising, the image is still settling. */
  await desktop.goto(URL, { waitUntil: "domcontentloaded" });
  await wait(320);
  await desktop.screenshot({ path: resolve(OUT, "01-hero-entrance-midflight.png") });
  await wait(1600);
  await desktop.screenshot({ path: resolve(OUT, "02-hero-settled.png") });

  /* Scroll-linked layer: reading progress at the top edge, hero artwork drifted. */
  await desktop.evaluate(() => window.scrollTo(0, 520));
  await wait(700);
  await desktop.screenshot({ path: resolve(OUT, "09-scroll-progress-parallax.png") });
  await desktop.evaluate(() => window.scrollTo(0, 0));
  await wait(600);

  /* Hover on a product card. */
  await desktop.evaluate(() => document.querySelector("#product-cards")?.scrollIntoView({ block: "start" }));
  await wait(1200);
  const card = await desktop.evaluate(() => {
    const rect = document.querySelector('.demo-grid--products [data-motion-hover="card"]').getBoundingClientRect();
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height * 0.4 };
  });
  await desktop.mouse.move(card.x, card.y);
  await wait(500);
  await desktop.screenshot({ path: resolve(OUT, "03-product-hover.png") });

  /* Add to cart: catch the chip in flight and the confirmation toast. */
  await desktop.click('.demo-grid--products [data-motion-hover="card"] .sg-product__actions button');
  await wait(260);
  await desktop.screenshot({ path: resolve(OUT, "04-add-to-cart-flight.png") });
  await wait(700);
  await desktop.screenshot({ path: resolve(OUT, "05-add-to-cart-toast.png") });

  /* Cart dialog entrance. */
  await desktop.click("[data-motion-cart]");
  await wait(180);
  await desktop.screenshot({ path: resolve(OUT, "06-dialog-entrance.png") });
  await desktop.keyboard.press("Escape");
  await wait(300);

  /* Mobile menu. */
  const mobile = await browser.newPage();
  await mobile.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await mobile.goto(URL, { waitUntil: "networkidle2" });
  await wait(1800);
  await mobile.screenshot({ path: resolve(OUT, "07-mobile-hero.png") });
  await mobile.click(".sg-navbar__toggle");
  await wait(220);
  await mobile.screenshot({ path: resolve(OUT, "08-mobile-menu.png") });

  console.log("screenshots written to " + OUT);
} finally {
  await browser.close();
}
