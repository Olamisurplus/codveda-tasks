# Advanced Level · Task 2 — Performance Optimization

Performance work on the **surplus Gd** gadget storefront built in `ADVANCE LEVEL/Task 1`.

**Status: complete — audit (step 1) and optimisation pass (step 2).** No file in Task 1 has been
changed: the optimised application is a copy in [`app/`](app), the baseline evidence in
[`baseline/`](baseline) was never overwritten, and every before/after number is in
[`OPTIMIZATION-REPORT.md`](OPTIMIZATION-REPORT.md).

| | |
| --- | --- |
| Baseline, mobile | performance 99 · accessibility 97 · pipes 100/100 — LCP 1.48 s, TBT 114 ms, 80 KiB |
| Optimised, mobile (median of 4 runs) | **100 · 100 · 100 · 100** — LCP **757 ms**, TBT **58 ms**, 73 347 B |
| Optimised, desktop | **100 · 100 · 100 · 100** — LCP 208 ms (was 428 ms), 8 requests (was 10) |

| Document | What it covers |
| --- | --- |
| [`AUDIT.md`](AUDIT.md) | The full performance audit: project structure, bottlenecks (all seven requested areas), recommended optimisations with expected impact, and how to run Lighthouse. |
| [`baseline/lighthouse-summary.json`](baseline/lighthouse-summary.json) | Committed digest of every Lighthouse run (scores, Core Web Vitals, requests, failing audits). |
| [`baseline/measurements.json`](baseline/measurements.json) | Committed static inventory (payload sizes, gzip sizes, image weights, lazy-loading and sizing attributes, dependency surface). |
| [`baseline/README.md`](baseline/README.md) | How the numbers were produced, the exact commands, and the caveats. |
| [`OPTIMIZATION-REPORT.md`](OPTIMIZATION-REPORT.md) | The step-2 deliverable: what was changed, why, before/after Lighthouse tables, files touched, remaining issues. |
| [`REGRESSION-INVESTIGATION.md`](REGRESSION-INVESTIGATION.md) | Investigation of the reported "performance dropped to 61": reproduction matrix, root cause (a dev server on the dev port), and the guard that prevents it. |
| [`app/`](app) | The optimised storefront (copy of Task 1 + the delivery work). Same components, same design. |
| [`optimized/`](optimized) | Optimised-build evidence: Lighthouse digest (4 mobile + 1 desktop), asset inventory, design-parity diff, image-format probe. |
| `scripts/` | Tooling: production-like static server, Lighthouse runner, asset inventory, design-parity check, image-format probe. |

---

## The app being measured

surplus Gd UI is a React 18 + Vite component library with a single-page showcase that mounts all
27 components at once. The audited artefact is the **production build of the showcase**
(`npm run build` → `dist-demo/`), not the dev server — the audit measured both, and the dev server
scores 65 versus 99–100 for the production build, which is why the baseline uses the build.

Production build being audited (current `main`):

| Asset | Raw | gzip | Notes |
| --- | --- | --- | --- |
| `dist-demo/assets/index-*.js` | 219,661 B (214.5 KiB) | 67,423 B (65.8 KiB) | Single chunk, no code splitting |
| `dist-demo/assets/index-*.css` | 74,143 B (72.4 KiB) | 11,345 B (11.1 KiB) | One render-blocking stylesheet |
| `public/products/*.svg` (9 files) | 9,904 B total | — | 914–1,494 B each |
| `index.html` | 1,204 B | 958 B | Empty `<div id="root">` — all markup is client-rendered |

Baseline Lighthouse (mobile emulation, simulated slow 4G, 4× CPU): **performance 99 · accessibility
97 · best practices 100 · SEO 100**, FCP 0.76 s, LCP 1.48 s, TBT 114 ms, CLS 0. Desktop: 100 / 97 /
100 / 100, LCP 0.43 s. Full tables and the dev-server comparison are in [`AUDIT.md`](AUDIT.md).

---

## Run the project locally

The storefront itself lives in Task 1 and is untouched. To run the **optimised** version, use
[`app/`](app) — it has the same scripts:

```bash
cd "ADVANCE LEVEL/Task 2/app"
npm ci
npm run dev        # optimised showcase, dev server → http://localhost:5178
npm run build      # production build → app/dist-demo/
npm run preview    # serve the build          → http://localhost:4178
npm run storybook  # component docs           → http://localhost:6008
npm run measure    # build + serve on :4182 + Lighthouse (3× mobile, desktop) → optimized/
```

Serve `app/dist-demo` with `scripts/serve-dist.mjs` (not `vite preview`) whenever you are measuring.

### Only the production build is comparable with the baseline

| Target | Measured mobile score | Comparable? |
| --- | --- | --- |
| `serve-dist.mjs app/dist-demo` (:4182, gzip + cache headers) | **100** | ✅ this is the baseline route |
| same build, no gzip | 96 | close, but note the compression |
| `npm run preview` (:4178) | 100 perf, SEO 92 (no `robots.txt`) | ⚠ SEO not comparable |
| `npm run dev` (:5178, Vite dev server) | 96 now / **65 for Task 1's dev server** | ❌ unbundled, not comparable |
| a stale Task 1 dev server on :5177 | **66** | ❌ this is what a "61" looks like |

`scripts/lighthouse-baseline.mjs` now **refuses** to run against a dev server unless you pass
`--allow-dev-server`, and prints the target it detected (`entry /assets/index-<hash>.js · HTML … B (gzip)`).
Details and the full reproduction matrix:
[`REGRESSION-INVESTIGATION.md`](REGRESSION-INVESTIGATION.md).

The original Task 1 project:

```bash
cd "ADVANCE LEVEL/Task 1"
npm install

npm run dev        # showcase, dev server      → http://localhost:5177
npm run build      # production build          → dist-demo/
npm run preview    # serve the production build → http://localhost:4177
npm run storybook  # component docs            → http://localhost:6007
```

Use `preview` (or the audit server below) for any performance measurement — `dev` serves unbundled
ES modules and is not representative.

### Production-like serving

`vite preview` does not compress or set long-lived cache headers, so it under-reports real-world
performance. The audit serves the build with gzip plus the cache policy a static host should use:

```bash
cd "ADVANCE LEVEL/Task 2"
node scripts/serve-dist.mjs "../Task 1/dist-demo" 4180    # baseline build
node scripts/serve-dist.mjs app/dist-demo 4182            # optimised build
# → gzip, HTML no-cache, fingerprinted assets + /hero immutable 1 y, other public files 1 day
```

Options: `--no-gzip` to see the uncompressed delta.

---

## How to obtain the baseline Lighthouse scores

Three equivalent routes. All of them must point at a **production build**.

### 1. Chrome DevTools (easiest, no install)

1. `npm run build && npm run preview` in Task 1, then open `http://localhost:4177`.
2. DevTools → **Lighthouse** panel → Mode *Navigation*, Device *Mobile* → **Analyze page load**.
3. Repeat with Device *Desktop*. Save each report as JSON/HTML — those are the "before" artefacts.
4. For a like-for-like comparison with this audit, run against the audit server on port 4180
   instead of 4177 (same gzip + cache headers as production).

### 2. Lighthouse CLI (what this audit used)

```bash
cd "ADVANCE LEVEL/Task 2"
node scripts/serve-dist.mjs "../Task 1/dist-demo" 4180        # terminal 1

npx --yes lighthouse@13 http://127.0.0.1:4180/ \
  --output=json --output-path=./baseline/lighthouse/local-mobile.json \
  --chrome-flags="--headless --no-sandbox"

npx --yes lighthouse@13 http://127.0.0.1:4180/ --preset=desktop \
  --output=json --output-path=./baseline/lighthouse/local-desktop.json \
  --chrome-flags="--headless --no-sandbox"
```

Or use the wrapper, which runs both presets and refreshes the committed digest:

```bash
node scripts/lighthouse-baseline.mjs http://127.0.0.1:4180/ --label production
node scripts/lighthouse-baseline.mjs http://127.0.0.1:5177/ --label dev-server --only mobile
```

`CHROME_PATH=/path/to/chrome` is honoured when Chrome is not auto-discovered.

### 3. Lighthouse CI (for guardrails once optimisation starts)

```bash
npm i -g @lhci/cli
lhci autorun --collect.url=http://127.0.0.1:4180/ --collect.numberOfRuns=3 \
  --assert.assertions.categories:performance=0.95
```

A performance budget proposal (to be wired in when the optimisation step starts) is in
[`AUDIT.md`](AUDIT.md#7-proposed-performance-budget).

### Refreshing the static inventory

```bash
cd "ADVANCE LEVEL/Task 2"
node scripts/measure-assets.mjs                                        # ../Task 1 → baseline/measurements.json
node scripts/measure-assets.mjs --project app --out optimized/measurements.json
```

### Optimised runs and design parity

```bash
# Lighthouse for the optimised build — --out keeps baseline/ pristine
node scripts/lighthouse-baseline.mjs http://127.0.0.1:4182/ --label run-1 --only mobile --out optimized
node scripts/lighthouse-baseline.mjs http://127.0.0.1:4182/ --label run-d --only desktop --out optimized

# element-by-element style diff between the two builds (needs puppeteer-core + a Chrome binary)
node scripts/check-design-parity.mjs http://127.0.0.1:4180/ http://127.0.0.1:4182/ optimized/design-parity.json

# is WebP/AVIF worth it for this artwork? (needs sharp)
node scripts/probe-image-formats.mjs
```

---

## Ground rules for this task

- Task 1 is treated as **read-only reference material**: the optimisation pass copied it to
  `app/` and changed only that copy, so nothing in `ADVANCE LEVEL/Task 1/`, `BASIC LEVEL/` or
  `INTERMEDIATE LEVEL/` changes.
- Branding, palette and component APIs stay as they are — this is a performance task, not a redesign.
- Every number quoted in the report is reproducible with the commands above; raw Lighthouse JSON is
  git-ignored, the digests are committed.

## What happened in step 2 (summary)

Applied to `app/` only, in the five areas the task asked for:

1. **Images** — `width`/`height` on every shipped image, `decoding`, `fetchpriority="high"` + a
   `<link rel="preload">` for the hero, lazy loading below the fold, bundler-fingerprinted artwork, and a
   measured (not assumed) decision to keep SVG instead of WebP.
2. **JavaScript** — five showcase sections and the dialog stack split into lazy chunks, a viewport-gated
   `DeferredSection` wrapper, deep imports instead of the barrel, `memo` + `useCallback` where it pays.
3. **CSS** — CSS follows the code split, the entry stylesheet is inlined into the HTML, cascade order
   preserved.
4. **Caching** — `public/_headers` + `vercel.json` + the audit server all describe the same policy:
   immutable for fingerprinted output, `no-cache` for HTML only.
5. **Accessibility** — both colour-contrast failures fixed with contrast-derived ink, no content removed.

Full detail, tables and caveats: [`OPTIMIZATION-REPORT.md`](OPTIMIZATION-REPORT.md).
