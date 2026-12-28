# surplus Gd — performance audit (baseline)

**Task 2 · step 1 · nothing optimised yet**

Audit of the surplus Gd storefront component library and showcase built in `ADVANCE LEVEL/Task 1`
(`surplus-gd-ui@0.1.0`, React 18.3.1 + Vite 6.4.6). The goal of this document is to record the
**original** performance, name the real bottlenecks with evidence, and agree what to change before
anything is touched.

- **Audited artefact:** production build (`npm run build` → `dist-demo/`), served with gzip and a
  production cache policy.
- **Build under test:** current `main` (Task 1 as merged), 27 components, single-page showcase.
- **Tooling:** Lighthouse 13.9.1 (mobile emulation + desktop preset), a DOM/CDP probe, and a static
  inventory script. All tooling lives in `scripts/` and writes to `baseline/`.
- **Task 1 status:** read-only. The audit builds and serves a copy under `/tmp`, so no file in
  `ADVANCE LEVEL/Task 1/`, `BASIC LEVEL/` or `INTERMEDIATE LEVEL/` was modified.

---

## 1. Method

| Step | What was done |
| --- | --- |
| Build | `npm run build` (demo, `dist-demo/`) and `npm run build:lib` (`dist/`) from a clean copy of Task 1 |
| Serve | `scripts/serve-dist.mjs` — gzip, `Cache-Control: no-cache` for HTML, `immutable` for hashed assets, 1 h for un-hashed `/public` files |
| Measure | `npx lighthouse@13` (mobile + desktop), `scripts/lighthouse-baseline.mjs`, `scripts/measure-assets.mjs`, and a CDP probe for runtime DOM facts |
| Compare | The same URL patterns again against `vite dev` to show why production builds must be measured |

Environment: Debian 12, x86-64, no system Chrome. Chromium **158.0.8127.0** (bundled, `@sparticuz/chromium`)
was used with Lighthouse 13.9.1 — see [§8](#8-can-lighthouse-be-run-on-this-project). Mobile runs use
Lighthouse's default Moto-G-class emulation (412 × 823, DPR 1.75) with simulated slow 4G
(1.6 Mbps, 150 ms RTT) and 4× CPU throttling. Desktop runs use the 1350 × 940 preset with cable
throttling.

Run-to-run variance was characterised with four consecutive mobile runs: performance score 98–100,
LCP 1.43–1.50 s, TBT 0–162 ms. Treat single-number differences of a few points as noise; the
comparison that matters is like-for-like before/after with the same command.

---

## 2. Current project structure

```
ADVANCE LEVEL/Task 1/                     # audited project (not modified)
├── index.html                            # 1.2 kB shell, empty <div id="root">
├── package.json                          # surplus-gd-ui@0.1.0 · 0 runtime deps · 7 devDeps
├── vite.config.js                        # demo: dev 5177 · preview 4177 · outDir dist-demo
├── vite.lib.config.js                    # library build: dist/
├── .storybook/                           # Storybook 8.6.20 config (docs site, 5.4 MB static)
├── public/products/                      # 9 inline SVG illustrations, 914–1,494 B each
├── scripts/copy-tokens.mjs
└── src/
    ├── components/<Name>/                # 27 components × (jsx · css · stories · barrel) + ToastProvider = 110 files
    ├── lib/                              # cx, formatters, icons, ButtonBase, InputBase (6 files)
    ├── styles/                           # tokens.css · forms.css · demo.css (3 files)
    ├── stories/                          # Introduction.mdx, design-token page (3 files)
    ├── data/products.js                  # demo catalogue, cart seed, orders
    ├── App.jsx                           # 1,374-line showcase, mounts every component
    ├── main.jsx                          # StrictMode + createRoot
    └── index.js                          # public API (28 named exports)
```

| Inventory | Value |
| --- | --- |
| Tracked source files | 148 (excluding `node_modules`, `dist*`, `storybook-static`) |
| Source lines (js/jsx/css/mdx/mjs) | 11,332 — jsx 6,290 · css 4,375 · js 320 · mdx 149 |
| Source size | 328.8 kB |
| Runtime dependencies | **0** (`react` / `react-dom` are peers + devDeps) |
| Dev dependencies | 7 (Storybook 8.6.20, `@vitejs/plugin-react`, Vite 6, React 18) |
| Deployment / cache config | **none** (no `_headers`, `vercel.json`, `netlify.toml`, `nginx.conf`) |

### Build output

| Artefact | Raw | gzip |
| --- | --- | --- |
| Demo JS (single chunk) | 219,661 B | 67,423 B |
| Demo CSS (single file) | 74,143 B | 11,345 B |
| `dist-demo/index.html` | 1,204 B | 698 B |
| 9 product SVGs | 9,904 B total | — |
| Library JS (`dist/surplus-gd-ui.js`) | 58,154 B | 13,270 B |
| Library CSS (`dist/surplus-gd-ui.css`) | 52,477 B | 8,399 B |
| `dist/tokens.css` | 5,045 B | 1,812 B |
| Storybook static site (docs, not shipped) | 5.4 MB | — |

### Where the 219 kB of JS goes (prod-equivalent minified build)

| Module | Size | Share |
| --- | --- | --- |
| `react-dom` (production) | 127.4 kB | 58 % |
| `src/App.jsx` (showcase) | 36.7 kB | 17 % |
| all 27 components combined | 31.7 kB | 15 % |
| `src/lib/icons.jsx` | 3.4 kB | 1.5 % |
| `src/data/products.js` | 3.1 kB | 1.4 % |
| `react` + `scheduler` | 10.3 kB | 5 % |

---

## 3. Baseline Lighthouse results

### Production build (the number to beat)

| Metric | Mobile (slow 4G, 4× CPU) | Desktop (cable) |
| --- | --- | --- |
| **Performance** | **99** | **100** |
| Accessibility | 97 | 97 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| First Contentful Paint | 0.76 s | 0.21 s |
| Largest Contentful Paint | 1.48 s | 0.43 s |
| Total Blocking Time | 114 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 0.92 s | 0.26 s |
| Time to Interactive | 1.60 s | 0.43 s |
| Max Potential FID | 166 ms | 41 ms |
| Total transfer | 80 KiB · 5 requests | 83 KiB · 10 requests |
| DOM elements | 1,762 | 1,762 |

### Dev server (`npm run dev`) — for contrast, never for reporting

| Metric | Value |
| --- | --- |
| Performance / Best practices / SEO | **65** / 100 / 92 |
| FCP · LCP · TBT · SI · TTI | 0.61 s · **11.2 s** · 360 ms · 3.8 s · 14.1 s |
| Requests · transfer | **82 requests** · 2,155 KiB |
| Unused JavaScript | est. 495 KiB |

The dev server ships 79 separate ES modules including `@vite/client`, `@react-refresh` and a
932 kB dependency chunk. Any optimisation claim must be measured against a production build.

### Failing Lighthouse audits (production, mobile)

| Audit | Score | Evidence |
| --- | --- | --- |
| `render-blocking-insight` | 0 | `index-*.css`, 11.6 kB transfer, est. 150 ms of blocked render |
| `lcp-discovery-insight` | 0 | LCP element = hero `<img class="demo-hero__image">`; `requestDiscoverable=false`, `priorityHinted=false` |
| `network-dependency-tree-insight` | 0 | Critical chain HTML → CSS → JS → hero SVG |
| `unsized-images` | 0.5 | 9 image nodes without explicit `width`/`height` |
| `cache-insight` | 0.5 | `/products/*.svg` served with a 1 h lifetime (un-hashed public assets) |
| `color-contrast` | 0 | `.demo-swatch__chip`: white on `#16A34A` = **3.29:1** at 15 px bold (needs 4.5:1) |
| `max-potential-fid`, `total-blocking-time` | 0.9–1 | 166 ms / 114 ms on the slow-4G profile |

Everything else passes: no third-party requests, no fonts, no legacy JavaScript, no unused CSS
flagged above threshold, no layout shift, console clean.

---

## 4. Bottlenecks, by the seven requested areas

Severity: **H**igh (user-visible, fix first) · **M**edium (architectural, fix next) · **L**ow
(housekeeping / future-proofing).

### 4.1 Large or unoptimised images — severity **L** (but see delivery)

There are **no large images**. The catalogue uses nine hand-written SVG illustrations, 914–1,494 B
each (9,904 B for all of them), all on a 400 × 400 `viewBox`; the whole page transfers 80 KiB of
which two images are 1.5 kB. There are no raster photos, no icon fonts and no webfonts.

What is unoptimised is *image delivery*, not image weight:

- **No intrinsic dimensions.** 0 of 6 `<img>` elements declare `width`/`height`; layout is held by
  CSS `aspect-ratio`. Lighthouse's `unsized-images` flags 9 nodes (0.5). Today CLS is 0 because the
  CSS boxes are stable, but any CSS failure or template change turns this into layout shift.
- **No `decoding="async"` and no `fetchpriority`.** Zero occurrences in the codebase.
- **No `srcset`/`sizes`.** Irrelevant for vector art, but the component API has no way to express it,
  so swapping in product photography later would immediately regress the page.
- **Assets live in `public/`** and are copied verbatim: un-hashed filenames, no build-time
  optimisation (SVGO/minification), and a cache policy that has to be hand-managed (see 4.6).
- Gallery thumbnails use `image.thumb || image.src` — there is no thumbnail-sized asset, so full-size
  artwork is used for 40 px previews (harmless for SVG, a real cost for photos).

### 4.2 Missing image lazy loading — severity **L**, with one **M** correction

Measured on the rendered page (mobile viewport): 13 `<img>` elements — 12 `loading="lazy"`, 1 eager.

- Source-level: 4 of 6 `<img>` tags set `loading="lazy"` (`ProductCard`, `CartItem`, gallery stage,
  gallery thumbnails); the other two are the hero image and the quick-view modal image, which
  correctly inherit eager loading (hero) or are only mounted when opened (modal).
- **Hero image is eager but not prioritised:** it is the LCP element and is discovered only after
  67 kB of JS executes (`requestDiscoverable=false`, `priorityHinted=false`).
- **Gallery stage is always lazy** (`ProductImageGallery.jsx:68`), including when the gallery is the
  above-the-fold product image on a product page. The component has no way to opt out.

### 4.3 Oversized JavaScript and CSS — severity **M**

- **One JS chunk, no splitting.** 219,661 B raw / 67,423 B gzip covering the entire showcase. There
  are **0** dynamic `import()` calls and **0** `React.lazy` boundaries, so a visitor on the home page
  downloads the cart, checkout, modal, gallery and token-reference code before first paint. 58 % of
  that chunk is React DOM — unavoidable — but 33 % is showcase and component code that could be
  deferred per section.
- **One CSS file, render-blocking.** 74,143 B raw / 11,345 B gzip, ~600 rules in a single stylesheet.
  It is the only render-blocking resource (est. 150 ms on slow 4G). Of 380 class selectors, 50 (13 %)
  are not used by the page at all even though this page mounts every component — a leaner page would
  ship far less.
- **Library bundle is all-or-nothing.** `dist/surplus-gd-ui.js` = 58 kB for 27 components with no
  per-component entry points, so a consumer using `ProductCard` still ships the Modal, Toolbar-style
  gallery, ProgressBar and Toast code.
- **Storybook is heavy but separate.** The static docs site is 5.4 MB with an 887 kB main manager
  chunk; it must never be deployed as part of the storefront.

Verdict: the showcase is *within budget* (80 KiB total transfer, performance 99–100), but the
architecture wastes bytes for every visitor and gives consumers no way to tree-shake.

### 4.4 Unnecessary dependencies or scripts — severity **L**

- **Runtime dependencies: none.** Only `react`/`react-dom` as peers plus devDeps, which is correct
  and prevents duplicate React in consuming apps.
- All 7 devDependencies are used by the build, Storybook or the library output; nothing to remove.
  Storybook is the heavy one (145 MB of `node_modules`) but is dev-only.
- Scripts are lean: `dev`, `build`, `build:lib`, `preview`, `storybook`, `build-storybook`,
  `prepublishOnly`. Two nits: `preview` assumes a prior `build` (no `prebuild` hook), and
  `build:storybook` output must stay out of deployment (`storybook-static/` is already git-ignored).
- No stray console logging, no unused packages, no duplicate CSS imports (tokens are emitted once).

### 4.5 Render-blocking resources — severity **H**

| Resource | Blocking? | Notes |
| --- | --- | --- |
| `index-*.css` (11.1 KiB gzip) | **Yes** — `<link rel="stylesheet">` in `<head>` | Only blocking resource; est. 150 ms |
| `index-*.js` (65.8 KiB gzip) | No (deferred) | `<script type="module" crossorigin>` |
| Fonts | None | Zero font requests — system stack only |
| Hero SVG (LCP) | Not discoverable | Rendered by React after JS executes; no preload, no `fetchpriority` |
| Critical CSS | Missing | The empty `#root` means nothing can paint before JS |

The first paint depends on: HTML (958 B) → blocking CSS → module JS → React render → hero SVG. That
chain is why `network-dependency-tree-insight` and `lcp-discovery-insight` both score 0 even though
the numbers are good on a fast local host.

### 4.6 Missing browser caching strategies — severity **H** (deployment-side)

- **No cache configuration exists anywhere in the repo.** There is no `_headers`, `vercel.json`,
  `netlify.toml`, `nginx.conf` or service worker.
- Vite gives JS/CSS content hashes (`index-CugIkq8L.js`), which is exactly what a
  `Cache-Control: public, max-age=31536000, immutable` policy needs — but nothing sets it, so
  whatever host serves the build decides the policy.
- **`public/products/*.svg` are un-hashed**, so they cannot safely be cached forever. Lighthouse's
  `cache-insight` (0.5) flags them: 771 B and 728 B with a 1 h lifetime (est. 1 KiB of repeat-visit
  waste).
- HTML must stay `no-cache` (or short-lived with revalidation); today it has no policy at all.
- No compression is configured either: the build relies entirely on the host to gzip/Brotli
  (`vite preview` serves raw 214 kB JS).

### 4.7 Loading speed and interactivity risks — severity **M**

- **Everything mounts at once.** The showcase renders all 27 components in one pass: **1,762 DOM
  elements**, 92 buttons, 43 headings, 13 images. That is fine for a demo (CLS 0, TBT 114 ms) but it
  is the shape of a page that gets slow as it grows.
- **State lives at the root.** `App.jsx` holds 13 `useState` values (cart, wishlist, search, page,
  gallery index, modals, checkout, form, errors…). Every cart click or keystroke re-renders the whole
  1,762-element tree; nothing is memoised: **0 `React.memo`** in the library and only 6
  `useMemo`/`useCallback` sites across 3 files.
- **No list virtualisation.** Order history (11 rows) and the catalogue grid are small today;
  thousands of rows would need windowing.
- **Client-only rendering.** `dist-demo/index.html` contains an empty `#root`, so first paint is
  gated on 67 kB of JS parsing and execution. Fine on a fast machine, risky on low-end phones — and
  it means the storefront has no HTML content for crawlers or no-JS users.
- **Main-thread diagnostics are noisy in this environment.** Trace-based metrics disagreed between
  runs (`mainthread-work-breakdown` 6.0 s in one programmatic run vs 1.1 s via the CLI; TBT 0–162 ms).
  Trust LCP/TBT/CLS from repeated runs, not a single trace breakdown.

### Additional finding (accessibility, caught by the same run)

`color-contrast` = 0 → accessibility 97. `.demo-swatch__chip` renders hex labels in white on
`#16A34A` (3.29:1 at 15 px bold). It is demo chrome, not a library component — the library's own
filled success buttons use `--sg-success-strong` `#15803D` — but it is the only thing standing
between the page and an accessibility score of 100.

---

## 5. Recommended optimisations

Ordered so that measurement correctness and real bugs come first, then the wins that move bytes and
Core Web Vitals. **None of these is applied yet** — this list is the plan for the next step.

### P0 — correctness and genuine bugs (small effort)

| # | Change | Why / expected impact |
| --- | --- | --- |
| 1 | Fix `.demo-swatch__chip` contrast: white text on `#15803D` (4.6:1) or dark text on the amber chip | Accessibility 97 → 100; ~1 line of CSS |
| 2 | Add intrinsic `width`/`height` (or an explicit `aspect-ratio`) to every `<img>`; expose `width`/`height` props on `ProductCard`, `CartItem`, `ProductImageGallery` | Clears `unsized-images`; makes CLS robust against CSS changes |
| 3 | Ship a cache policy with the build (`_headers` for Netlify/Cloudflare Pages, `vercel.json`, or `nginx` snippet) | Hashed assets `immutable`, HTML `no-cache`, `/public` 30 days; clears `cache-insight` |
| 4 | Move product SVGs to `src/assets` imports (hashed names) **or** version them by path | Enables 1-year caching on every image |
| 5 | Always measure the production build in the workflow (documented already) | Prevents the dev-server 65-vs-99 mistake |

### P1 — the wins that move the metrics (medium effort)

| # | Change | Why / expected impact |
| --- | --- | --- |
| 6 | Preload the hero product image and give it `fetchpriority="high"` (or render it in `index.html` so it is discoverable) | Fixes `lcp-discovery-insight`; LCP is currently 1.48 s with a 0.76 s FCP — the gap is the JS→image chain |
| 7 | Split the stylesheet: inline the ~3 kB critical shell (tokens + header + hero) and load the rest non-blocking (`media="print"` swap or `rel="preload"` + `onload`) | Est. 150 ms of blocked render removed → FCP/LCP improvement on slow links |
| 8 | Introduce code splitting per showcase section (`React.lazy` + `Suspense`) and/or per-component library entry points (`exports` map with `./components/ProductCard`) | 219 kB → estimated 60–90 kB for the first section; consumers ship only what they import |
| 9 | Prerender the shell (static HTML for hero, nav and first product grid) or add a lightweight SSR/prerender step | FCP/LCP stop depending on 67 kB of JS; also fixes no-JS and crawler gaps |

### P2 — architecture and interactivity (medium/large effort)

| # | Change | Why |
| --- | --- | --- |
| 10 | Split `App.jsx` state into contexts/stores and `React.memo` the product, cart and order lists | Stops full-page re-renders on every cart click (1,762 elements) |
| 11 | Add a `loading`/`priority` prop to `ProductImageGallery` so the stage can be eager + `fetchpriority="high"` on product pages; add `decoding="async"` everywhere | Removes lazy loading from the LCP candidate in PDPs |
| 12 | Trim CSS: per-component stylesheet exports, and drop demo-only rules from any storefront build | 13 % of class selectors unused even on the all-components page |
| 13 | `content-visibility: auto` (+ `contain-intrinsic-size`) on below-the-fold demo sections; window the order list if it grows | Cuts rendering work for long pages |
| 14 | Serve Brotli at the edge; keep gzip in the repo script as the conservative baseline | CSS 11.1 → ~9 kB, JS 65.8 → ~55 kB |
| 15 | Inline/SVG-sprite reuse for the small icon set | Icons are repeated DOM nodes today (1,762 elements) |

### P3 — guardrails (small effort, do last)

| # | Change | Why |
| --- | --- | --- |
| 16 | Add Lighthouse CI with the budget in §7 | Stops regressions; produces the before/after table automatically |
| 17 | Keep `storybook-static/` out of any deployment artefact | 5.4 MB of docs beside a 80 KiB page |
| 18 | Add a `prebuild` guard or document `build → preview` ordering | Avoids measuring a stale build |

### What is already healthy — do not spend time here

Zero runtime dependencies · no third-party scripts · no webfonts or external requests · hashed
asset filenames · tiny, vector product art · `type="module"` (non-blocking) JS · CLS 0 · no legacy
JavaScript transpilation · correct image lazy loading for cards and cart · accessibility 97 with a
single, known contrast failure.

---

## 6. What "success" looks like

Targets for the optimisation step, measured with the same script against the same server:

| Metric | Baseline (mobile) | Target |
| --- | --- | --- |
| Performance score | 99 | ≥ 99 (hold) with a smaller critical path |
| Accessibility | 97 | 100 |
| LCP | 1.48 s | ≤ 1.2 s |
| FCP | 0.76 s | ≤ 0.6 s |
| TBT | 114 ms | ≤ 100 ms |
| CLS | 0 | 0 |
| Transfer for first view | 80 KiB | ≤ 55 KiB |
| Initial JS (gzip) | 65.8 KiB | ≤ 45 KiB |
| Render-blocking CSS | 11.4 KiB | ≤ 4 KiB |
| Requests before first paint | 3 (HTML, CSS, JS) | ≤ 3, with the hero image preloaded |

The score is already high, so the honest headline of this task is **bytes and critical path**, not
points: fewer requests before first paint, smaller initial JS, no render-blocking stylesheet, and a
discoverable LCP image.

---

## 7. Proposed performance budget

For Lighthouse CI (`.lighthouserc.json`), asserted on every run against a production build:

| Assertion | Warn | Error |
| --- | --- | --- |
| `categories:performance` (mobile) | 0.95 | 0.90 |
| `categories:accessibility` | 1.0 | 0.98 |
| `largest-contentful-paint` | 1500 ms | 2500 ms |
| `first-contentful-paint` | 800 ms | 1800 ms |
| `total-blocking-time` | 150 ms | 300 ms |
| `cumulative-layout-shift` | 0.05 | 0.1 |
| `total-byte-weight` | 120 000 B | 170 000 B |
| `render-blocking-insight` | informative | error |

---

## 8. Can Lighthouse be run on this project?

**Yes — and it was.** Two things had to be solved, both environment-specific:

1. **No system Chrome.** `which chrome/chromium` → nothing, and the pre-existing `/tmp/chromium`
   binary failed with `error while loading shared libraries: libnspr4.so`.
2. **Fix that worked:** the Chromium binary shipped by `@sparticuz/chromium@158`
   (Chromium 158.0.8127.0, headless shell) plus its bundled AL2023 libraries
   (`libnss3`, `libnspr4`, `libexpat` …) extracted to `/tmp/al2023/lib`, used via
   `LD_LIBRARY_PATH`. Lighthouse 13.9.1 then ran normally through `npx`:

```bash
node scripts/serve-dist.mjs "../Task 1/dist-demo" 4180 &
CHROME_PATH=/tmp/chromium LD_LIBRARY_PATH=/tmp/al2023/lib \
  npx --yes lighthouse@13 http://127.0.0.1:4180/ \
  --output=json --output-path=./baseline/lighthouse/local-mobile.json \
  --chrome-flags="--headless --no-sandbox --disable-dev-shm-usage"
```

**On a normal machine nothing special is needed:** install Chrome, then use the DevTools
Lighthouse panel or `npx lighthouse <url> --view`. The wrapper in `scripts/lighthouse-baseline.mjs`
runs mobile + desktop and refreshes `baseline/lighthouse-summary.json`; `CHROME_PATH` is honoured
when Chrome is not auto-discovered. Lighthouse CI (`@lhci/cli`) works the same way for automation.

**Caveats of the sandbox runs** (they do not change the conclusions, but they are why the report
quotes ranges):

- Chromium runs headless-shell in single-process mode; trace-based diagnostics
  (`mainthread-work-breakdown`) were noticeably noisier than in a normal Chrome install.
- Lighthouse's *simulated* throttling was used (default), not DevTools' applied throttling, so
  absolute timings are model-based; relative results before/after remain valid.
- Localhost RTT is ~0.1 ms, so `server-response-time`, cache behaviour and network request counts
  are what should be compared, not absolute load times on a real 4G phone.

---

## 9. Appendix — production request waterfall (mobile)

| # | Resource | Type | Transfer | Size |
| --- | --- | --- | --- | --- |
| 1 | `/` | Document | 958 B | 1,204 B |
| 2 | `/assets/index-*.css` | Stylesheet (blocking) | 11,632 B | 74,143 B |
| 3 | `/assets/index-*.js` | Script (deferred) | 67,759 B | 219,661 B |
| 4 | `/products/phone-front.svg` | Image (hero / LCP) | 771 B | 1,494 B |
| 5 | `/products/laptop.svg` | Image (lazy, in viewport) | 728 B | 1,108 B |

Desktop adds five more lazy product images (7 images total, 83 KiB) because more cards are above the
fold. Totals: **80 KiB / 5 requests** on mobile, **83 KiB / 10 requests** on desktop — of which
79.5 kB is the JS + CSS pair.

## 10. Files produced by this audit

| Path | Contents |
| --- | --- |
| `baseline/lighthouse-summary.json` | Committed digest of the three runs (scores, metrics, requests, failing audits) |
| `baseline/measurements.json` | Committed static inventory (payloads, images, delivery attributes, dependencies) |
| `baseline/lighthouse/*.json` | Raw Lighthouse reports (git-ignored; regenerate with the script) |
| `scripts/serve-dist.mjs` | Production-like static server (gzip + cache headers) |
| `scripts/lighthouse-baseline.mjs` | Runs mobile + desktop Lighthouse and refreshes the digest |
| `scripts/measure-assets.mjs` | Static inventory writer |
