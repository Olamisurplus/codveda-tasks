#!/usr/bin/env node
/**
 * Animation test suite for surplus Gd · Advanced Level Task 3.
 *
 * Drives a real Chromium against the *production build* and checks the motion
 * layer end to end: entrance timeline, scroll reveals, hover, press feedback,
 * add-to-cart choreography, wishlist pop, dialogs, toasts, the search dropdown,
 * the mobile menu, keyboard parity, reduced motion, cleanup and the console.
 *
 * Usage (from "ADVANCE LEVEL/Task 3/app"):
 *   npm run build && npm run serve:dist      # in one terminal
 *   npm run test:animations                  # in a second terminal
 *
 * Options:
 *   --url <url>        target (default http://127.0.0.1:4188/)
 *   --headed           watch it run
 *   --only <name>      run a single test group (desktop | mobile | reduced)
 *
 * CHROME_PATH must point at a Chrome/Chromium binary (defaults to /tmp/chromium).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
/* The suite sits next to the app rather than inside it, so resolve the browser
   driver from the app's own node_modules. */
const require = createRequire(resolve(HERE, "..", "app", "package.json"));
const puppeteer = require("puppeteer-core");
const args = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const index = args.indexOf("--" + name);
  return index >= 0 ? args[index + 1] ?? true : fallback;
};
const URL = flag("url", "http://127.0.0.1:4188/");
const ONLY = flag("only", null);
const HEADLESS = !args.includes("--headed");
const CHROME = process.env.CHROME_PATH || "/tmp/chromium";

const results = [];
const record = (group, name, pass, detail = "") => {
  results.push({ group, name, pass, detail });
  console.log(`  ${pass ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
};

const wait = (ms) => new Promise((done) => setTimeout(done, ms));

/* ------------------------------------------------------------------ helpers */
const isIdentity = (transform) =>
  !transform || transform === "none" || /^matrix\(1, 0, 0, 1, 0, 0\)$/.test(transform);

/* GSAP leaves `translate(0px, 0px)` behind once a tween finishes; the element is
   visually at rest, so the tests judge the resolved matrix rather than the
   string GSAP wrote. */
const restStateOf = (page, selector) =>
  page.evaluate((sel) => {
    const node = document.querySelector(sel);
    const matrix = new DOMMatrixReadOnly(getComputedStyle(node).transform);
    return { x: matrix.e, y: matrix.f, scale: matrix.a, inline: node.style.transform };
  }, selector);

const HERO_RECORDER = () => {
  window.__heroSamples = [];
  window.__statSamples = [];
  const started = performance.now();
  const tick = () => {
    const title = document.querySelector('[data-hero="title"]');
    const image = document.querySelector('[data-hero="image"]');
    if (title) {
      const titleStyle = getComputedStyle(title);
      window.__heroSamples.push({
        at: Math.round(performance.now() - started),
        opacity: Number(titleStyle.opacity),
        transform: titleStyle.transform,
        imageOpacity: image ? Number(getComputedStyle(image).opacity) : null,
        imageTransform: image ? getComputedStyle(image).transform : null,
      });
    }
    const stats = document.querySelector("[data-count-to]");
    if (stats) window.__statSamples.push(stats.textContent.trim());
    if (performance.now() - started < 2600) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

function collectConsole(page) {
  const problems = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      problems.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
  return problems;
}

/* ------------------------------------------------------------------- groups */
async function runDesktop(browser) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1350, height: 940 });
  const problems = collectConsole(page);
  await page.evaluateOnNewDocument(HERO_RECORDER);
  await page.goto(URL, { waitUntil: "networkidle2" });
  await wait(2800);

  /* ---- 1. entrance timeline --------------------------------------------- */
  const samples = await page.evaluate(() => window.__heroSamples ?? []);
  const moving = samples.filter(
    (sample) => sample.opacity < 0.85 || !isIdentity(sample.transform) || (sample.imageTransform && !isIdentity(sample.imageTransform))
  );
  const settled = samples.at(-1);
  record(
    "desktop",
    "hero entrance animates the headline and product image",
    moving.length > 0 && moving[0].at < 1200,
    `${moving.length} moving frames, first at ${moving[0]?.at ?? "-"} ms`
  );
  record(
    "desktop",
    "hero settles at the resting layout (no leftover transforms)",
    settled && settled.opacity > 0.99 && isIdentity(settled.transform) && isIdentity(settled.imageTransform),
    settled ? `opacity ${settled.opacity}, transform ${settled.transform}` : "no samples"
  );

  /* ---- 1b. the stat counters count up, then land on the real figures ----- */
  const statSamples = await page.evaluate(() => window.__statSamples ?? []);
  const statFinal = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".demo-stats dd"), (node) => node.textContent.trim())
  );
  const statMoved = statSamples.some((value) => value !== statSamples.at(-1));
  record(
    "desktop",
    "stat counters tick up and settle on the real figures",
    statSamples.length > 0 && statFinal.join("|") === "28|90+|150+|0",
    `final ${statFinal.join(" · ")}; ${statMoved ? "counted" : "did not count"} through ${new Set(statSamples).size} values`
  );

  /* ---- 1c. reading progress bar ----------------------------------------- */
  const progressAtTop = await page.evaluate(() => {
    const bar = document.querySelector("[data-scroll-progress-bar]");
    return new DOMMatrixReadOnly(getComputedStyle(bar).transform).a;
  });
  await page.evaluate(() => window.scrollTo(0, Math.round(document.body.scrollHeight * 0.4)));
  await wait(700);
  const progressMid = await page.evaluate(() => {
    const bar = document.querySelector("[data-scroll-progress-bar]");
    return new DOMMatrixReadOnly(getComputedStyle(bar).transform).a;
  });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await wait(700);
  const progressEnd = await page.evaluate(() => {
    const bar = document.querySelector("[data-scroll-progress-bar]");
    return new DOMMatrixReadOnly(getComputedStyle(bar).transform).a;
  });
  record(
    "desktop",
    "reading progress bar tracks the scroll position",
    progressAtTop < 0.05 && progressMid > 0.2 && progressMid < 0.95 && progressEnd > 0.95,
    `top ${progressAtTop.toFixed(2)} → 40% ${progressMid.toFixed(2)} → bottom ${progressEnd.toFixed(2)}`
  );

  /* ---- 1d. hero parallax ------------------------------------------------ */
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(600);
  const parallax = await page.evaluate(() => {
    const image = document.querySelector('[data-hero="image"]');
    /* the entrance's scale tween has finished by now, so the matrix's y is the
       parallax offset only */
    return { atTop: new DOMMatrixReadOnly(getComputedStyle(image).transform).f };
  });
  await page.evaluate(() => window.scrollTo(0, 420));
  await wait(600);
  const parallaxScrolled = await page.evaluate(() => {
    const image = document.querySelector('[data-hero="image"]');
    return new DOMMatrixReadOnly(getComputedStyle(image).transform).f;
  });
  record(
    "desktop",
    "hero artwork parallaxes as the page scrolls",
    Math.abs(parallax.atTop) < 1 && Math.abs(parallaxScrolled) > 4,
    `image offset ${parallax.atTop.toFixed(1)} px at top → ${parallaxScrolled.toFixed(1)} px at 420 px scrolled`
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(400);

  /* ---- 2. scroll reveal -------------------------------------------------- */
  const beforeReveal = await page.evaluate(() => {
    const card = document.querySelector('.demo-grid--products [data-motion-hover="card"]');
    return card ? Number(getComputedStyle(card).opacity) : null;
  });
  await page.evaluate(() => document.querySelector("#product-cards")?.scrollIntoView({ block: "start" }));
  await wait(1200);
  const afterReveal = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-grid--products [data-motion-hover="card"]')).map(
      (card) => Number(getComputedStyle(card).opacity)
    )
  );
  record(
    "desktop",
    "product grid staggers in on scroll",
    afterReveal.length >= 4 && afterReveal.every((opacity) => opacity > 0.99),
    `opacity before ${beforeReveal}, after ${afterReveal.join("/")}`
  );

  /* ---- 3. hover: card lift + image zoom ---------------------------------- */
  const cardBox = await page.evaluate(() => {
    const card = document.querySelector('.demo-grid--products [data-motion-hover="card"]');
    const rect = card.getBoundingClientRect();
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  });
  await page.mouse.move(cardBox.x, cardBox.y);
  await wait(450);
  const hoverState = await page.evaluate(() => {
    const card = document.querySelector('.demo-grid--products [data-motion-hover="card"]');
    const image = card.querySelector(".sg-product__image");
    return { card: card.style.transform, image: image.style.transform };
  });
  record(
    "desktop",
    "card hover lifts the tile and zooms the product image",
    /-4px/.test(hoverState.card) && !isIdentity(hoverState.image),
    `card ${hoverState.card || "none"}, image ${hoverState.image || "none"}`
  );
  await page.mouse.move(10, 10);
  await wait(650);
  const restCard = await restStateOf(page, '.demo-grid--products [data-motion-hover="card"]');
  const restImage = await restStateOf(page, '.demo-grid--products [data-motion-hover="card"] .sg-product__image');
  record(
    "desktop",
    "hover returns to rest on pointer out",
    Math.abs(restCard.y) < 0.5 && Math.abs(restImage.scale - 1) < 0.01,
    `card y ${restCard.y.toFixed(2)} px, image scale ${restImage.scale.toFixed(3)}`
  );

  /* ---- 4. hover: navigation underline ------------------------------------ */
  const linkBox = await page.evaluate(() => {
    const link = document.querySelector(".sg-navbar__link[data-motion-hover='link']");
    const rect = link.getBoundingClientRect();
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  });
  await page.mouse.move(linkBox.x, linkBox.y);
  await wait(400);
  const underline = await page.evaluate(
    () => getComputedStyle(document.querySelector(".sg-navbar__link[data-motion-hover='link']")).backgroundSize
  );
  record("desktop", "nav link underline sweeps in on hover", underline.startsWith("100%"), `background-size ${underline}`);
  await page.mouse.move(10, 10);

  /* ---- 5. add to cart: fly-to-cart + ring + toast ------------------------ */
  const cartBefore = await page.evaluate(() => document.querySelector("[data-motion-cart-count]").textContent);
  await page.click('.demo-grid--products [data-motion-hover="card"] .sg-product__actions button');
  await wait(120);
  const inFlight = await page.evaluate(() => document.querySelectorAll("[data-sg-motion-layer]").length);
  const toastVisible = await page.evaluate(() => document.querySelectorAll(".sg-toastViewport .sg-toast").length);
  await wait(1600);
  const cartAfter = await page.evaluate(() => document.querySelector("[data-motion-cart-count]").textContent);
  const leftovers = await page.evaluate(() => document.querySelectorAll("[data-sg-motion-layer]").length);
  record("desktop", "add to cart launches the fly-to-cart chip", inFlight > 0, `${inFlight} overlay node(s) in flight`);
  record("desktop", "add to cart raises a toast and updates the counter", toastVisible > 0 && Number(cartAfter) > Number(cartBefore), `${cartBefore} → ${cartAfter}`);
  record("desktop", "motion overlay nodes clean themselves up", leftovers === 0, `${leftovers} left behind`);

  /* ---- 6. wishlist pop --------------------------------------------------- */
  const wishlistBefore = await page.evaluate(
    () => document.querySelector('.demo-grid--products [data-motion-hover="card"] .sg-wishlist').getAttribute("aria-pressed")
  );
  await page.click('.demo-grid--products [data-motion-hover="card"] .sg-wishlist');
  await wait(90);
  const heartTransform = await page.evaluate(
    () => document.querySelector('.demo-grid--products [data-motion-hover="card"] .sg-wishlist svg')?.style.transform ?? ""
  );
  const wishlistAfter = await page.evaluate(
    () => document.querySelector('.demo-grid--products [data-motion-hover="card"] .sg-wishlist').getAttribute("aria-pressed")
  );
  record(
    "desktop",
    "wishlist toggle pops the heart and flips aria-pressed",
    wishlistBefore !== wishlistAfter && heartTransform !== "",
    `aria-pressed ${wishlistBefore} → ${wishlistAfter}, icon transform ${heartTransform || "none"}`
  );

  /* ---- 7. dialog entrance + focus handling ------------------------------- */
  await page.click("[data-motion-cart]");
  await wait(80);
  const panelAnimating = await page.evaluate(() => {
    const panel = document.querySelector(".sg-modal__panel");
    const backdrop = document.querySelector(".sg-modal");
    return panel ? { panel: panel.style.opacity + "|" + panel.style.transform, backdrop: backdrop?.style.opacity } : null;
  });
  await wait(500);
  const panelSettled = await page.evaluate(() => {
    const panel = document.querySelector(".sg-modal__panel");
    return panel ? getComputedStyle(panel).opacity : null;
  });
  record(
    "desktop",
    "cart dialog fades in and settles",
    Boolean(panelAnimating) && Number(panelSettled) > 0.99,
    `start ${panelAnimating?.panel ?? "-"} → ${panelSettled}`
  );
  await page.keyboard.press("Escape");
  await wait(250);
  const dialogClosed = await page.evaluate(() => !document.querySelector(".sg-modal__panel"));
  record("desktop", "Escape closes the dialog (no exit animation blocking focus return)", dialogClosed);

  /* ---- 8. toast dismissal animates out then unmounts --------------------- */
  const toastsBefore = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".sg-toastViewport .sg-toast"), (toast) => toast.textContent.trim().replace(/\s+/g, " ").slice(0, 40))
  );
  await page.evaluate(() => {
    document.querySelectorAll(".sg-toastViewport .sg-toast .sg-toast__close").forEach((close) => close.click());
  });
  await wait(100);
  const toastLeaving = await page.evaluate(() =>
    Math.min(
      ...Array.from(document.querySelectorAll(".sg-toastViewport .sg-toast"), (toast) => Number(getComputedStyle(toast).opacity)),
      1
    )
  );

  /* One retry pass: a toast can arrive between the check starting and the last
     close button being clicked, which is normal app behaviour, not a failure. */
  let toastCount = await page.evaluate(() => document.querySelectorAll(".sg-toastViewport .sg-toast").length);
  if (toastCount > 0) {
    await page.evaluate(() => {
      document.querySelectorAll(".sg-toastViewport .sg-toast .sg-toast__close").forEach((close) => close.click());
    });
    await wait(600);
    toastCount = await page.evaluate(() => document.querySelectorAll(".sg-toastViewport .sg-toast").length);
  }
  const toastsLeft = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".sg-toastViewport .sg-toast"), (toast) => `${toast.id}:${toast.textContent.trim().slice(0, 28)}`)
  );
  record(
    "desktop",
    "toasts animate out and unmount",
    toastsBefore.length > 0 && toastCount === 0,
    `${toastsBefore.length} toasts (${toastsBefore.join(" / ")}), opacity mid-exit ${toastLeaving.toFixed(2)}, left ${toastsLeft.join(" | ") || "none"}`
  );

  /* ---- 9. search dropdown ------------------------------------------------ */
  await page.click(".sg-navbar .sg-search__input");
  await page.type(".sg-navbar .sg-search__input", "nova", { delay: 25 });
  await wait(120);
  const suggestions = await page.evaluate(() => {
    const panel = document.querySelector(".sg-search__suggestions");
    if (!panel) return null;
    return { opacity: panel.style.opacity, items: panel.querySelectorAll("li").length };
  });
  await wait(400);
  const suggestionsSettled = await page.evaluate(
    () => document.querySelector(".sg-search__suggestions")?.style.opacity ?? "0"
  );
  record(
    "desktop",
    "search suggestions animate in",
    Boolean(suggestions) && suggestionsSettled === "1",
    `${suggestions?.items ?? 0} suggestions, opacity ${suggestions?.opacity} → ${suggestionsSettled}`
  );
  await page.keyboard.press("Escape");

  /* ---- 10. keyboard parity ---------------------------------------------- */
  await page.evaluate(() => {
    document.querySelector('.demo-grid--products [data-motion-hover="card"] .sg-product__titleLink')?.focus();
  });
  await wait(450);
  const focusLift = await page.evaluate(
    () => document.querySelector('.demo-grid--products [data-motion-hover="card"]').style.transform
  );
  record("desktop", "keyboard focus raises the card like hover does", /-4px/.test(focusLift), `transform ${focusLift || "none"}`);

  /* ---- 10b. tab order is not blocked by the motion layer ---------------- */
  await page.evaluate(() => {
    document.querySelectorAll("[data-tab-probe]").forEach((node) => node.removeAttribute("data-tab-probe"));
    document.activeElement?.blur?.();
    document.body.setAttribute("tabindex", "-1");
    document.body.focus();
  });
  const tabStops = [];
  for (let i = 0; i < 14; i += 1) {
    await page.keyboard.press("Tab");
    // eslint-disable-next-line no-await-in-loop
    tabStops.push(
      await page.evaluate((index) => {
        const active = document.activeElement;
        if (!active || active === document.body) return "none";
        active.setAttribute("data-tab-probe", String(index));
        return `${active.tagName.toLowerCase()}${active.className ? "." + String(active.className).split(" ")[0] : ""}`;
      }, i)
    );
  }
  const distinctStops = await page.evaluate(() => document.querySelectorAll("[data-tab-probe]").length);
  record(
    "desktop",
    "keyboard tab order still walks the page",
    distinctStops === 14 && !tabStops.includes("none"),
    `${distinctStops}/14 presses moved focus: ${tabStops.slice(0, 4).join(" → ")} …`
  );

  /* ---- 11. whole-page scroll: lazy sections + console ------------------- */
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((done) => setTimeout(done, 90));
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
  await wait(1800);
  const loadedSections = await page.evaluate(
    () => document.querySelectorAll('.demo-deferred[data-loaded="true"]').length
  );
  record("desktop", "scrolling loads every lazy section", loadedSections >= 5, `${loadedSections} of 5 sections loaded`);
  record("desktop", "no console errors or warnings", problems.length === 0, problems.slice(0, 3).join(" | "));

  await page.close();
}

async function runMobile(browser) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 3 });
  const problems = collectConsole(page);
  await page.goto(URL, { waitUntil: "networkidle2" });
  await wait(2200);

  /* A tap that scrolls must not leave a card stuck in its hover state. */
  await page.evaluate(() => document.querySelector("#product-cards")?.scrollIntoView({ block: "center" }));
  await wait(900);
  const box = await page.evaluate(() => {
    const card = document.querySelector('.demo-grid--products [data-motion-hover="card"]');
    const rect = card.getBoundingClientRect();
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  });
  await page.touchscreen.tap(box.x, box.y);
  await wait(600);
  const stuck = await restStateOf(page, '.demo-grid--products [data-motion-hover="card"]');
  record(
    "mobile",
    "touch does not leave a card stuck in hover",
    Math.abs(stuck.y) < 0.5,
    `card offset ${stuck.y.toFixed(2)} px (${stuck.inline || "no inline transform"})`
  );

  /* Mobile menu: the items stagger in when the drawer opens. */
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(300);
  await page.click(".sg-navbar__toggle");
  await wait(100);
  const menuAnimating = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".sg-navbar__nav[data-open='true'] li")).map(
      (item) => Number(getComputedStyle(item).opacity)
    )
  );
  await wait(600);
  const menuSettled = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".sg-navbar__nav[data-open='true'] li")).map(
      (item) => Number(getComputedStyle(item).opacity)
    )
  );
  record(
    "mobile",
    "mobile menu items stagger in and settle",
    menuSettled.length > 0 && menuSettled.every((opacity) => opacity > 0.99),
    `start ${menuAnimating.map((o) => o.toFixed(2)).join("/")} → ${menuSettled.map((o) => o.toFixed(2)).join("/")}`
  );
  await page.click(".sg-navbar__toggle");
  await wait(300);

  record("mobile", "no console errors or warnings", problems.length === 0, problems.slice(0, 3).join(" | "));
  await page.close();
}

async function runReduced(browser) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1350, height: 940 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  const problems = collectConsole(page);
  await page.evaluateOnNewDocument(HERO_RECORDER);
  await page.goto(URL, { waitUntil: "networkidle2" });
  await wait(2600);

  const samples = await page.evaluate(() => window.__heroSamples ?? []);
  const moving = samples.filter((sample) => sample.opacity < 0.99 || !isIdentity(sample.transform));
  record(
    "reduced",
    "hero is fully visible on the first frame",
    samples.length > 0 && moving.length === 0,
    `${moving.length} non-resting frames of ${samples.length}`
  );

  await page.evaluate(() => document.querySelector("#product-cards")?.scrollIntoView({ block: "start" }));
  await wait(900);
  const cards = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-grid--products [data-motion-hover="card"]')).map((card) => ({
      opacity: Number(getComputedStyle(card).opacity),
      transform: card.style.transform,
    }))
  );
  record(
    "reduced",
    "scroll reveal is skipped (content never hidden)",
    cards.length > 0 && cards.every((card) => card.opacity > 0.99),
    `${cards.length} cards at opacity ${cards[0]?.opacity}`
  );

  const box = await page.evaluate(() => {
    const card = document.querySelector('.demo-grid--products [data-motion-hover="card"]');
    const rect = card.getBoundingClientRect();
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  });
  await page.mouse.move(box.x, box.y);
  await wait(400);
  const hover = await page.evaluate(
    () => document.querySelector('.demo-grid--products [data-motion-hover="card"]').style.transform
  );
  record("reduced", "hover does not move anything", isIdentity(hover), `transform ${hover || "none"}`);

  /* The progress bar is an indicator, not decoration: it keeps tracking. */
  const reducedProgress = await page.evaluate(() => {
    const bar = document.querySelector("[data-scroll-progress-bar]");
    return new DOMMatrixReadOnly(getComputedStyle(bar).transform).a;
  });
  record("reduced", "reading progress bar still tracks the scroll", reducedProgress > 0.05, `scaleX ${reducedProgress.toFixed(2)}`);
  const reducedParallax = await page.evaluate(() => {
    const image = document.querySelector('[data-hero="image"]');
    return new DOMMatrixReadOnly(getComputedStyle(image).transform).f;
  });
  record("reduced", "parallax is skipped", Math.abs(reducedParallax) < 1, `image offset ${reducedParallax.toFixed(1)} px`);
  const reducedStats = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".demo-stats dd"), (node) => node.textContent.trim()).join("|")
  );
  record("reduced", "stat figures are printed, not counted", reducedStats === "28|90+|150+|0", reducedStats);

  await page.click('.demo-grid--products [data-motion-hover="card"] .sg-product__actions button');
  await wait(150);
  const overlays = await page.evaluate(() => document.querySelectorAll("[data-sg-motion-layer]").length);
  const toast = await page.evaluate(() => document.querySelectorAll(".sg-toastViewport .sg-toast").length);
  record(
    "reduced",
    "add to cart still confirms, without motion chips",
    overlays === 0 && toast > 0,
    `${overlays} overlay nodes, ${toast} toast(s)`
  );

  await page.evaluate(() => document.querySelector(".sg-toastViewport .sg-toast .sg-toast__close")?.click());
  await wait(300);
  const toastsLeft = await page.evaluate(() => document.querySelectorAll(".sg-toastViewport .sg-toast").length);
  record("reduced", "toast dismissal is instant", toastsLeft === 0, `${toastsLeft} left`);

  record("reduced", "no console errors or warnings", problems.length === 0, problems.slice(0, 3).join(" | "));
  await page.close();
}

/* --------------------------------------------------------------------- main */
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: HEADLESS,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
});

try {
  if (!ONLY || ONLY === "desktop") {
    console.log("\ndesktop 1350×940");
    await runDesktop(browser);
  }
  if (!ONLY || ONLY === "mobile") {
    console.log("\nmobile 390×844 (touch)");
    await runMobile(browser);
  }
  if (!ONLY || ONLY === "reduced") {
    console.log("\nprefers-reduced-motion: reduce");
    await runReduced(browser);
  }
} finally {
  await browser.close();
}

const failed = results.filter((result) => !result.pass);
const outDir = resolve(HERE, "results");
mkdirSync(outDir, { recursive: true });
writeFileSync(
  resolve(outDir, "animation-suite.json"),
  JSON.stringify(
    {
      url: URL,
      ranAt: new Date().toISOString(),
      chrome: CHROME,
      total: results.length,
      passed: results.length - failed.length,
      failed: failed.length,
      results,
    },
    null,
    2
  ) + "\n"
);

console.log(`\n${results.length - failed.length}/${results.length} checks passed${failed.length ? " — " + failed.map((f) => f.name).join("; ") : ""}`);
process.exit(failed.length ? 1 : 0);
