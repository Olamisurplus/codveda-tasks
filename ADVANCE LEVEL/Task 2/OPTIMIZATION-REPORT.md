# Advanced Level · Task 2 — Performance Optimization Report

Optimisation pass on the **surplus Gd** gadget storefront that was audited in [`AUDIT.md`](AUDIT.md).
The optimised application lives in [`app/`](app) — it is a copy of `ADVANCE LEVEL/Task 1` with the
delivery work applied. **Task 1, the Basic and Intermediate levels, and the `baseline/` evidence are
untouched.** Nothing was published to npm and nothing was deployed.

| | |
| --- | --- |
| Baseline (original build) | `ADVANCE LEVEL/Task 1` → `dist-demo/` (unchanged) |
| Optimised build | `ADVANCE LEVEL/Task 2/app` → `app/dist-demo/` |
| Baseline evidence | [`baseline/`](baseline) — written in step 1, never overwritten |
| Optimised evidence | [`optimized/`](optimized) — Lighthouse digest, asset inventory, design-parity diff |

**Headline (Lighthouse 13.9.1, mobile emulation, 4 runs of the optimised build vs the single baseline
run captured in step 1):**

| Metric | Baseline | Optimised (median of 4) | Change |
| --- | --- | --- | --- |
| Performance | 99 | **100** | +1 (range 98–100) |
| Accessibility | 97 | **100** | +3, contrast failures gone |
| Best practices · SEO | 100 · 100 | 100 · 100 | — |
| First Contentful Paint | 756 ms | **613 ms** | −143 ms (−19 %) |
| Largest Contentful Paint | 1 478 ms | **757 ms** | −721 ms (−49 %) |
| Total Blocking Time | 114 ms | **58 ms** | −56 ms (−49 %) |
| Cumulative Layout Shift | 0 | 0 | unchanged |
| Speed Index | 924 ms | **613 ms** | −311 ms (−34 %) |
| Time to Interactive | 1 597 ms | **1 415 ms** | −182 ms (−11 %) |
| Total transfer | 81 848 B (80 KiB) | **73 347 B (71.6 KiB)** | −8 501 B (−10 %) |
| Requests | 5 | 5 | stylesheet request removed, product images deferred |
| Entry JS (gzip) | 67 423 B | **60 301 B** | −7 122 B (−11 %) |
| Deferred JS+CSS not in first load | 0 B | **~22 kB gzip** in 10 lazy chunks | off the critical path |

Desktop: **100 / 100 / 100 / 100** (was 100 / 97 / 100 / 100), FCP 166 ms → LCP **208 ms** (was 428 ms),
TBT 0, transfer 75 693 B (was 85 495 B), requests 8 (was 10).

---

> **Errata (post-review).** A reader reproduced "performance 61" locally; investigation showed the
> measurement was taken against a **Vite dev server** (a stale Task 1 server was holding port 5177), not
> against the build. The production build re-measured at 100 / 100 / 100 / 100 on the same machine, and
> nothing in this report changed. The runner now refuses to measure a dev server, the app moved to its
> own ports (dev 5178, preview 4178, Storybook 6008), and `npm run measure` performs the whole
> production measurement in one step. Full evidence: [`REGRESSION-INVESTIGATION.md`](REGRESSION-INVESTIGATION.md).

## 1. How these numbers were produced

The rules from step 1 are unchanged, so the before/after comparison is apples to apples:

* **Same artefact type** — a production `vite build`, never the dev server (`npm run dev` scored 65 in
  the audit; it serves unbundled ES modules and is not representative).
* **Same server** — [`scripts/serve-dist.mjs`](scripts/serve-dist.mjs): gzip for text resources,
  `Cache-Control: no-cache` for HTML, immutable for fingerprinted assets. Serving through
  `vite preview` would under-report because it neither compresses nor sets cache headers.
* **Same browser** — bundled Chromium 158 (`/tmp/chromium` + `LD_LIBRARY_PATH=/tmp/al2023/lib`), the
  same binary the baseline used, because the sandbox has no system Chrome.
* **Same Lighthouse** — 13.9.1 via `npx lighthouse@13`, default mobile preset (simulated slow 4G,
  4× CPU) and `--preset=desktop`, categories performance/accessibility/best-practices/SEO.
* **Four mobile runs** of the final build, one desktop run.

```bash
# terminal 1 — the optimised build on the production-like server
cd "ADVANCE LEVEL/Task 2/app" && npm ci && npm run build
cd "ADVANCE LEVEL/Task 2" && node scripts/serve-dist.mjs app/dist-demo 4182

# terminal 2 — four mobile runs + one desktop run, written to optimized/ (baseline/ untouched)
cd "ADVANCE LEVEL/Task 2"
export CHROME_PATH=/tmp/chromium LD_LIBRARY_PATH=/tmp/al2023/lib
for i in 1 2 3 4; do
  node scripts/lighthouse-baseline.mjs http://127.0.0.1:4182/ --label final2-mobile-$i --only mobile --out optimized
done
node scripts/lighthouse-baseline.mjs http://127.0.0.1:4182/ --label final2-desktop --only desktop --out optimized
```

Raw reports land in `optimized/lighthouse/` (git-ignored); the committed digest is
[`optimized/lighthouse-summary.json`](optimized/lighthouse-summary.json).

**Variance is real.** Four identical mobile runs of the same build returned 100 / 98 / 100 / 100 and
TBT 44 / 168 / 50 / 66 ms. The report therefore quotes **medians** and shows every run, exactly as the
baseline document does. A single improved run would not be evidence of anything.

---

## 2. Original baseline results (from `baseline/`, step 1)

Production build, mobile emulation:

| Score | Value |
| --- | --- |
| Performance / Accessibility / Best practices / SEO | 99 / 97 / 100 / 100 |
| FCP · LCP · TBT · CLS · SI · TTI | 0.76 s · 1.48 s · 114 ms · 0 · 0.92 s · 1.60 s |
| Max potential FID · main-thread work | 166 ms · 1.10 s |
| Transfer · requests | 80 KiB · 5 |
| Heaviest responses | JS 67 759 B, CSS 11 632 B, HTML 958 B |

Desktop: 100 / 97 / 100 / 100, FCP 0.21 s, LCP 0.43 s, TBT 0, 83 KiB, 10 requests.

Failing audits in the baseline production build (the list this pass had to attack):

| Audit | Detail |
| --- | --- |
| `color-contrast` | `.demo-swatch__chip` — white on `#16A34A` = 3.29 : 1 at 15 px bold |
| `unsized-images` | 9 nodes, 0 of 6 `<img>` had width/height |
| `cache-insight` | product SVGs served with `max-age=3600` |
| `render-blocking-insight` | 11 632 B stylesheet, ~150 ms of blocking time |
| `lcp-discovery-insight` | LCP = `div.demo-hero__media > img.demo-hero__image`, `requestDiscoverable=false`, `priorityHinted=false` |
| `network-dependency-tree-insight` | HTML → JS → everything, one 219 kB chunk |
| `max-potential-fid` | 166 ms |
| `total-blocking-time` | 114 ms (scored 0.97) |

Payload composition at baseline: one 219 661 B JS chunk (67 423 B gzip) holding react-dom **and** all
27 components **and** the whole showcase; one 74 143 B stylesheet (11 345 B gzip) blocking first paint;
nine product SVGs in `public/` with no size attributes, no `decoding`, no `fetchpriority`.

---

## 3. Optimisation A — Images

**What was wrong.** Six shipped `<img>` tags: none carried `width`/`height`, none carried `decoding`,
the hero carried no priority hint and lived behind a client-rendered React tree (so the preload scanner
never saw it), and every product illustration was fetched from `public/` with a 1-hour TTL.

**What changed.**

1. **New `ProductImage` component** (`app/src/components/ProductImage/`) — the single `<img>` renderer
   used by `ProductCard`, `ProductImageGallery` and `CartItem`. It always forwards `width`/`height`,
   defaults `decoding="async"`, maps `priority` to `loading="eager"` + `fetchpriority="high"`, and
   renders a `<picture>` with `<source type="image/webp">`-style entries **only when a caller passes
   `sources`** (so a catalogue with photography can ship AVIF/WebP without size attributes drifting).
   With no `sources` the DOM is the previous bare `<img>` — no wrapper, no layout change.
2. **Explicit intrinsic sizes.** Every product image object in `app/src/data/products.js` now carries
   `width`/`height` (400 × 400, the artwork's viewBox), and the demo passes them through. The result,
   asserted in the DOM test: **7 of 7 rendered images have width + height**, 0 unsized.
3. **Hero made discoverable and priority-hinted.** `app/index.html` declares
   `<link rel="preload" as="image" href="/hero/nova-x9-hero.v1.svg" type="image/svg+xml" fetchpriority="high">`,
   and the hero `<img>` itself carries `loading="eager"`, `decoding="sync"`, `fetchpriority="high"`,
   `width`/`height`. The Lighthouse network log now shows the hero SVG arriving directly after the
   document (`276 ms` earlier than before, see §7), and `lcp-discovery-insight` passes.
4. **Lazy loading below the fold.** Cards, cart lines and gallery thumbnails stay `lazy` (6 of 7 images);
   only the hero is eager. `decoding="async"` everywhere except the hero.
5. **Artwork moved into the bundler.** `public/products/*.svg` → `app/src/assets/products/*.svg`,
   imported so Vite emits **fingerprinted** files (`phone-front-*.svg`), with `assetsInlineLimit: 0` so
   they are real files rather than base64 data URIs inside the JS chunk (inlining them was measured to
   add ~14 kB to the entry chunk). Fingerprinted artwork is served `immutable` (§4).
6. **Modern formats — measured, not assumed.** `scripts/probe-image-formats.mjs` rasterises the artwork
   to WebP/AVIF/PNG at 400 px and 800 px. Every raster encoding is **1.6×–11× larger** than the SVG it
   would replace (e.g. `phone-front.svg` 1 494 B vs WebP 3 388 B at 400 px, 7 186 B at 800 px). The
   storefront therefore **keeps SVG** — the correct "where appropriate" call for vector line art — and
   ships the `<picture>`/`sources` capability for photographic catalogues. Full table:
   [`optimized/image-format-probe.txt`](optimized/image-format-probe.txt).

**Why this matters for the metrics.** `unsized-images` goes from fail to pass, and CLS stays at 0 with
images that previously had no reserved box. The hero preload is the single biggest LCP contributor (§7).

---

## 4. Optimisation B — JavaScript

**What was wrong.** One 219 661 B chunk: react-dom, all 27 library components, the entire 1 300-line
showcase and all demo data. `App.jsx` held ~20 `useState` hooks and re-rendered the whole page on every
keystroke; there were **0 dynamic imports, 0 `React.lazy`, 0 `React.memo`**. Every component was pulled
in through the `src/index.js` barrel, whose CSS side effects made tree-shaking impossible.

**What changed.**

1. **Six real split points** (`React.lazy` + `Suspense`) in `app/src/App.jsx`: the five showcase sections
   below the first viewport (`product-detail`, `cart-checkout`, `forms`, `feedback`, `tokens`) and the
   dialog stack (`Modals`, mounted only while a dialog is open).
2. **`DeferredSection`** (`app/src/demo/DeferredSection.jsx`): each deferred section keeps its
   `<section id>` shell in the document — so the sidebar, skip links and the scroll-spy keep working
   before any of its JavaScript exists — and mounts its component when it comes within 1 200 px of the
   viewport. A skeleton placeholder reserves the exact height the section had in the baseline build
   (`--demo-deferred-height`, measured per section and per breakpoint), so the swap does not move
   anything on screen.
3. **Deep imports instead of the barrel.** `App.jsx` and every section now import components from their
   module (`./components/Navbar/Navbar.jsx`) rather than `./index.js`. The barrel re-exports all 27
   components and imports `tokens.css`/`forms.css`, which pinned the whole library into the entry chunk.
   Removing it is what actually let the chunks above stay out of the first load.
4. **Fewer unnecessary re-renders.**
   * `ProductCard` is `memo`ised; the new `app/src/demo/ProductGrid.jsx` binds its `useCallback`
     handlers once per tile, so the cards' props stay referentially stable and typing in the search box
     no longer re-renders the catalogue (asserted in the DOM test: the grid's DOM nodes survive a
     keystroke untouched).
   * All app-level handlers (`addToCart`, `removeFromCart`, `toggleWishlist`, `handleCheckout`,
     `submitForm`, `submitSearch`, `selectSuggestion`, `openQuickView`) are `useCallback`-wrapped.
   * `toggleWishlist` reads the current wishlist from a ref, so it stays stable **and** its toast stays
     out of the state updater — React was previously asked to update `ToastProvider` during `Showcase`'s
     render, which produced a real warning (now gone).
   * Sections receive explicit primitive props and are `memo`ised, so a cart change only re-renders the
     sections that consume cart state.
5. **Deliberately not memoised:** the hero, navbar, sidebar and every component that receives children
   or freshly-built objects. Memoising those would only add comparison cost.

**Result.** The entry chunk drops from 219 661 B to 188 696 B raw (67 423 → 60 301 B gzip) and the
remaining **40 613 B raw / 15 695 B gzip of section + dialog JavaScript** plus **17 378 B / 6 034 B of
their CSS** now load only when the user actually scrolls to them or opens a dialog.

---

## 5. Optimisation C — CSS

**What was wrong.** One 74 143 B (11 345 B gzip) stylesheet, render-blocking, containing the styles of all
27 components plus demo chrome for every section — including sections the visitor may never reach.

**What changed.**

1. **CSS split follows the JavaScript split.** Vite emits a stylesheet per async chunk, so the cart,
   forms, feedback, tokens and dialog CSS (17 378 B raw / 6 034 B gzip across 8 files) travels with the
   section that needs it instead of blocking first paint.
2. **The entry stylesheet is inlined into the HTML** (`inlineEntryCss` plugin in
   `app/vite.config.js`). At 9.98 kB gzip it is small enough to inline, which removes a blocking
   round trip entirely: `render-blocking-insight` now **passes** (it estimated 150 ms of savings in the
   baseline), and the document is the only render-blocking resource.
3. **Cascade order preserved.** `app/src/main.jsx` imports `tokens.css` and `forms.css` first, in the
   same order the library entry point used to establish, so component CSS still wins where it should.
   This was caught by the design-parity check (a `QuantitySelector` label was picking up the wrong
   `font-size` until the order was restored).
4. **Two CSS correctness fixes surfaced by adding real image dimensions:** `height: auto` on
   `.demo-hero__image`, `.sg-product__image`, `.sg-cart-item` media and `.demo-quickView__image`, so the
   new `width`/`height` attributes supply an aspect ratio without overriding the CSS box.
5. **Not done, measured instead:** the demo's own section chrome still lives in `demo.css`
   (`~7.3 kB raw` of rules are section-specific). Splitting it further would save <2 kB gzip and risks
   visual regressions for little gain; the component CSS split already delivers the meaningful part.

Net effect: first-load CSS **11 345 B gzip → 9 977 B gzip (HTML is now the only request)**, and the
other 6 kB of CSS is deferred. Visual design is unchanged — see §9.

---

## 6. Optimisation D — Caching

**What was wrong.** No deployment configuration existed (`_headers`, `vercel.json`, `netlify.toml`,
`nginx.conf`, `.htaccess` — none), and the audit server served product SVG from `public/` with
`max-age=3600`, which is the `cache-insight` failure: 1 KiB of asset re-downloaded every hour.

**What changed.**

1. **A real policy, in three places that agree:**
   * `app/public/_headers` (Netlify / Cloudflare Pages) and `app/vercel.json` (Vercel) for deployment;
   * [`scripts/serve-dist.mjs`](scripts/serve-dist.mjs) for local measurements, so the numbers reflect
     the deployed policy.
2. **The policy:**

   | Path | Header | Why |
   | --- | --- | --- |
   | `/assets/*` (fingerprinted JS/CSS/SVG) | `public, max-age=31536000, immutable` | the URL changes whenever the bytes do |
   | `/hero/*` (`nova-x9-hero.v1.svg`) | `public, max-age=31536000, immutable` | versioned filename, stable URL for the preload |
   | `/index.html`, `/` | `no-cache` | the only mutable response; must revalidate |
   | anything else | `public, max-age=86400, stale-while-revalidate=604800` | safe default for later additions |
   | all responses | `X-Content-Type-Options: nosniff`, `Referrer-Policy` | cheap hardening |

3. **Product images are no longer "public but mutable".** They are bundler-managed, fingerprinted files,
   so they inherit immutable caching instead of the hourly revalidation the audit flagged.
4. Verified with `curl -I`: `/` → `no-cache`, `/assets/index-*.js` → `immutable`,
   `/hero/nova-x9-hero.v1.svg` → `immutable`.
5. `cache-insight` now **passes** (was "Est savings of 1 KiB" mobile / 4 KiB desktop). HTML remains
   no-cache on purpose: everything else in the app is content-addressed.

---

## 7. Optimisation E — Accessibility

**What was wrong.** Accessibility scored 97, failing exactly one audit: `color-contrast` — 15 px bold
white text on `#16A34A` at **3.29 : 1** in the design-token swatches.

**What changed.**

1. **The swatch chip ink is now derived from the background** (`pickInk` in
   `app/src/sections/TokensSection.jsx`): the palette's designed ink is kept when it clears 4.5 : 1, and
   otherwise white/near-black is chosen by measured contrast ratio. `--sg-success` therefore renders as
   `#0F172A` on green (5.6 : 1) instead of failing white; every other swatch is pixel-identical to the
   baseline. The panel text explains the rule, and the underlying tokens (`--sg-success`,
   `--sg-success-strong`) are unchanged, so nothing else in the design system moves.
2. **A second contrast failure that only appeared on desktop** — `.demo-frameAction` ("Sign in") inside
   the dark navbar demo used `--sg-secondary-hover` (`#1d4ed8`) on `#172554` (~1.8 : 1). It now uses
   `--sg-accent` in that context (~6.7 : 1). This is why desktop sat at 97 while mobile reached 100 in
   the first optimised run.
3. **Nothing was removed to buy a score.** Keyboard paths, `aria-*` attributes, focus traps, the skip
   link, live regions and the `aria-labelledby` wiring are all intact; the deferred sections keep their
   `<section id>` shell so `#anchors` and the scroll-spy never break. The DOM suite exercises the cart
   dialog (open → focus → close), wishlist toggling and the search field after the refactor.

**Result:** accessibility **100** on mobile (4/4 runs) and desktop, with `color-contrast` passing.

---

## 8. Files changed

Everything below is inside `ADVANCE LEVEL/Task 2/`. Task 1 has **no** diff against `main`
(`git diff --stat main -- "ADVANCE LEVEL/Task 1"` is empty).

**New — the optimised application**

```
app/                                  copy of Task 1 + the optimisations below
  index.html                          hero preload, priority hint
  vite.config.js                      inlineEntryCss plugin, assetsInlineLimit: 0
  public/_headers                     deployment cache policy (Netlify/CF Pages)
  public/hero/nova-x9-hero.v1.svg     versioned hero artwork for the preload
  vercel.json                         same policy for Vercel
  src/main.jsx                        tokens.css + forms.css imported first (cascade order)
  src/App.jsx                         lazy sections, memoised handlers, hero attributes, deep imports
  src/assets/products/*.svg           artwork moved out of public/ (9 files, fingerprinted)
  src/assets/products/index.js        image imports, ARTWORK_SIZE, HERO_IMAGE
  src/components/ProductImage/        new <img> renderer (+ ProductImage.css)
  src/components/ProductCard/         uses ProductImage, memoised, height:auto
  src/components/CartItem/            image dimensions + decoding
  src/components/ProductImageGallery/ dimensions, decoding, priority prop
  src/components/DeferredSection.jsx  (in src/demo/) viewport-gated Suspense wrapper
  src/demo/ProductGrid.jsx            memoised grid + stable per-tile callbacks
  src/sections/                       SectionKit + ProductDetail/Cart/Forms/Feedback/Tokens/Modals
  src/data/products.js                bundler image imports + 400×400 metadata
  src/styles/demo.css                 deferred placeholder + skeleton, contrast fixes, height:auto
  src/index.js                        exports ProductImage
  src/stories/Introduction.mdx        asset/structure references updated
  src/components/DiscountBadge/*.stories.jsx  artwork import instead of /products/ path
  scripts/split-sections.py           the codemod that extracted src/sections/* (kept for review)
```

**New — evidence and tooling (Task 2 level)**

```
optimized/lighthouse-summary.json   4 mobile + 1 desktop runs of the final build
optimized/measurements.json         asset inventory of the optimised app
optimized/design-parity.json        element-by-element before/after style diff
optimized/image-format-probe.txt    WebP/AVIF/PNG vs SVG byte measurements
scripts/check-design-parity.mjs     the parity harness
scripts/probe-image-formats.mjs     the image-format experiment
```

**Modified — existing Task 2 tooling**

```
scripts/serve-dist.mjs              new cache policy + nosniff, documented
scripts/lighthouse-baseline.mjs     --out <dir> so optimised runs never touch baseline/
scripts/measure-assets.mjs          --project / --out, understands src/assets and public/_headers
.gitignore                          ignores optimized/lighthouse/ and app build outputs
```

---

## 9. Before / after Lighthouse

### Mobile emulation — 4 runs of the optimised build

| Run | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | SI | TTI | Max FID | Transfer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline (step 1) | 99 | 97 | 100 | 100 | 756 ms | 1 478 ms | 114 ms | 0 | 924 ms | 1 597 ms | 166 ms | 81 848 B |
| final2-mobile-1 | 100 | 100 | 100 | 100 | 614 ms | 756 ms | 44 ms | 0 | 614 ms | 1 400 ms | 126 ms | 73 347 B |
| final2-mobile-2 | 98 | 100 | 100 | 100 | 656 ms | 757 ms | 168 ms | 0 | 687 ms | 1 494 ms | 137 ms | 73 347 B |
| final2-mobile-3 | 100 | 100 | 100 | 100 | 605 ms | 754 ms | 50 ms | 0 | 605 ms | 1 407 ms | 103 ms | 73 347 B |
| final2-mobile-4 | 100 | 100 | 100 | 100 | 612 ms | 768 ms | 66 ms | 0 | 612 ms | 1 423 ms | 102 ms | 73 347 B |
| **Median** | **100** | **100** | **100** | **100** | **613 ms** | **757 ms** | **58 ms** | **0** | **613 ms** | **1 415 ms** | **115 ms** | **73 347 B** |

Main-thread work: 1 103 ms → 615 ms median; desktop 264 ms → 188 ms.

### Desktop

| | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | SI | TTI | Transfer | Requests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline | 100 | 97 | 100 | 100 | 209 ms | 428 ms | 0 | 0 | 256 ms | 431 ms | 85 495 B | 10 |
| Optimised | 100 | **100** | 100 | 100 | **166 ms** | **208 ms** | 0 | 0 | **228 ms** | **208 ms** | **75 693 B** | **8** |

### Audit-level before/after

| Audit | Baseline | Optimised |
| --- | --- | --- |
| `color-contrast` | fail (3.29 : 1) | **pass** |
| `unsized-images` | fail (9 nodes) | **pass** |
| `cache-insight` | fail (1 KiB) | **pass** |
| `render-blocking-insight` | fail (150 ms) | **pass** |
| `lcp-discovery-insight` | fail | **pass** |
| `unused-javascript` | pass | fail — "Est savings of 20 KiB" (react-dom runtime) |
| `network-dependency-tree-insight` | fail | fail — single-origin HTML → JS chain |
| `max-potential-fid` | 166 ms | 102–137 ms (still flagged, above the 100 ms good bar) |
| `total-blocking-time` | 114 ms | 44–168 ms (flagged in 2 of 4 runs) |

### Payload

| | Baseline | Optimised |
| --- | --- | --- |
| Entry JS | 219 661 B / 67 423 B gzip | **188 696 B / 60 301 B gzip** |
| Entry CSS | 74 143 B / 11 345 B gzip, separate request | **inlined in HTML** (57 625 B / 9 977 B gzip document) |
| First-load bytes (LH total) | 81 848 B | **73 347 B** |
| Deferred JS | — | 40 613 B / 15 695 B gzip, 10 chunks |
| Deferred CSS | — | 17 378 B / 6 034 B gzip, 8 chunks |
| Product artwork | 9 SVGs in `public/`, `max-age=3600` | 9 fingerprinted SVGs, `immutable`, lazy-loaded |

---

## 10. Why the numbers moved (and what did not)

* **LCP 1 478 ms → 757 ms (−49 %).** Two compounding causes. (1) The stylesheet no longer blocks paint —
  CSS is inlined, so the browser paints as soon as HTML + React mount instead of waiting for a second
  connection. (2) The hero image is now in the markup as a `preload` and as a `fetchpriority="high"` `<img>`,
  so it is discovered by the preload scanner and downloaded in parallel with the JS instead of after the
  React render. In the network waterfall the hero is requested at **33.7 ms** (finished 40.3 ms,
  alongside the 38.3 ms JS request); the baseline requested the same artwork at **118.6 ms**, only after
  the JS/CSS pair, and finished at 123.1 ms. `lcp-discovery-insight` flipping to pass is the direct
  evidence.
* **FCP 756 ms → 613 ms (−19 %).** Same root cause — the blocking stylesheet round trip is gone, and the
  document itself is smaller in transfer terms than document + stylesheet were (9 977 B vs 12 590 B).
* **TBT 114 ms → 58 ms median (−49 %), main-thread work 1 103 → 619 ms.** The first load now executes
  roughly 22 kB gzip less JavaScript: the cart, forms, feedback, tokens and dialog code plus their CSS
  are not parsed, compiled or hydrated until the user scrolls or opens a dialog. TBT still varies
  (44–168 ms) because it is dominated by react-dom hydration, which is unchanged.
* **TTI 1 597 ms → 1 415 ms (−11 %)** and **SI 924 → 613 ms (−34 %)** follow the same reductions.
* **CLS stayed 0.** It was already 0 and had to stay 0 — which is why the deferred sections reserve the
  measured height of their baseline content, and why every image now declares its intrinsic size.
* **Accessibility 97 → 100.** Two measured contrast failures fixed by changing foreground ink, not by
  removing content or lowering text size.
* **Total transfer −10 %, requests flat at 5.** One stylesheet request disappeared, three product images
  moved off the initial load, and the entry chunk lost 31 kB raw; the HTML absorbed the CSS.
* **Desktop LCP 428 → 208 ms.** Same mechanics, minus throttling. Desktop FCP is now limited by the
  document itself, which is why it cannot fall much further without server-side rendering.

---

## 11. Verification beyond Lighthouse

Lighthouse scores alone would not prove the storefront still *works*. Two independent checks:

**Design parity** — [`scripts/check-design-parity.mjs`](scripts/check-design-parity.mjs) renders the
baseline build and the optimised build at 1350 × 940 and 412 × 823, scrolls both fully (so lazy sections
mount), then compares every element by class/id signature on 32 computed properties plus its border box.
Result ([`optimized/design-parity.json`](optimized/design-parity.json)): of **395 distinct element
signatures** (each compared on 32 computed properties plus its border box, at two viewports), the only
differences — 21 desktop, 20 mobile — are the intended ones —

* `span.demo-swatch__chip` #8 (Success): ink `#fff → #0F172A` (the contrast fix);
* `span.demo-frameAction` #2 (dark navbar): `#1d4ed8 → #F59E0B` (the desktop contrast fix);
* the design-token panel is 18 px taller because its explanatory sentence gained a clause;
* five new `div.demo-deferred` wrappers exist (the lazy section shells);
* page height 9 069 → 9 087 px desktop, 17 950 → 18 004 px mobile (the note above).

No unexpected colour, typography, spacing or box-size differences anywhere in the page.

**Behaviour** — a jsdom suite drives the real `App` after the refactor (23 assertions, all passing):
hero has `width/height/eager/decoding=sync/fetchpriority=high`; **all 7 rendered images are sized** and
decoded asynchronously; below-the-fold sections start *unmounted* with a skeleton while their `<section
id>` shells exist; add-to-cart increments the navbar badge; a search keystroke leaves the product grid's
DOM nodes untouched (memoisation working); wishlist toggling, deferred-section mounting, lazy dialog
mounting, dialog closing and the contrast helper all behave; **no React warnings** — including the
previously real "cannot update a component while rendering a different component" warning, which the
`toggleWishlist` refactor removed.

---

## 12. Remaining issues and honest limits

1. **`unused-javascript` now reports 20 KiB.** It passed before only because the single bundle contained
   every section and all of it was executed; React's own runtime (event system, Suspense, legacy paths)
   was then counted as used. Splitting moved genuinely-unused app code out, and what remains is the
   react-dom share. Reducing it further means changing the framework (Preact/compat alias, or RSC/SSR),
   which is out of scope for a component-library demo.
2. **No server-side rendering.** The document is still an empty `<div id="root">`; FCP/LCP are gated by
   the JS bundle parsing. Static prerendering of the above-the-fold markup would remove the last ~600 ms
   of mobile FCP, but it would require a prerender step (and change how the demo is built), so it is
   proposed rather than done.
3. **TBT still varies (44–168 ms) and `max-potential-fid` still fails** at 102–137 ms in this sandboxed
   Chromium. Both track hydration of react-dom, which this pass does not replace; two of four runs still
   trip the 200 ms TBT threshold.
4. **`network-dependency-tree-insight` still fails** — chain depth HTML → entry JS → chunks on a single
   origin. There is nothing to preconnect to, and the only remaining lever is fewer/smaller scripts (see 1).
5. **Deferred sections can flash their skeleton** on a very fast diagonal scroll or a deep link to
   `#tokens`: content is fetched ~1 200 px ahead of the viewport, which is enough for normal scrolling but
   not instant jumps. A `<link rel="prefetch">` on anchor hover would close that gap.
6. **WebP/AVIF are supported but not shipped** — measured to be larger than the SVG artwork (§3). If the
   catalogue gains photography, `ProductImage`'s `sources` prop is the switch, and `_headers` already
   allows long-lived caching for the fingerprinted output.
7. **Demo-only CSS split was stopped at the component boundary.** ~7.3 kB raw of `demo.css` is still
   section-specific; extracting it would save under 2 kB gzip and risks visual regressions (the parity
   harness exists precisely to catch those), so it was left documented rather than rushed.
8. **The dev server is unchanged** (65 performance score). It is a developer tool, not a delivery target,
   and the audit already documented why it must not be measured.
9. **Scores are single-machine, sandboxed numbers.** Absolute milliseconds will not reproduce on other
   hardware; the deltas and the audit-level pass/fail changes are the transferable results.

---

## 13. Reproducing everything

```bash
cd "ADVANCE LEVEL/Task 2/app"
npm ci
npm run measure                    # ← one command: build, serve on :4182, 3× mobile + desktop
                                   #   (equivalent manual route below)
npm run build                      # → dist-demo/  (HTML with inlined CSS + 10 lazy chunks)

cd ..
node scripts/serve-dist.mjs app/dist-demo 4182 &
export CHROME_PATH=/path/to/chrome     # sandbox: /tmp/chromium with LD_LIBRARY_PATH=/tmp/al2023/lib

# Lighthouse (mobile ×4 + desktop), written to optimized/, never to baseline/
node scripts/lighthouse-baseline.mjs http://127.0.0.1:4182/ --label run-1 --only mobile --out optimized
node scripts/lighthouse-baseline.mjs http://127.0.0.1:4182/ --label run-d --only desktop --out optimized

# static inventory of the optimised build
node scripts/measure-assets.mjs --project app --out optimized/measurements.json

# design parity against the untouched baseline build
node scripts/serve-dist.mjs "../Task 1/dist-demo" 4181 &
node scripts/check-design-parity.mjs http://127.0.0.1:4181/ http://127.0.0.1:4182/ optimized/design-parity.json
```

The Storybook (`npm run storybook`) and the library build (`npm run build:lib`) still work from `app/`;
neither was part of the performance target. **Nothing was published to npm and nothing was deployed.**
