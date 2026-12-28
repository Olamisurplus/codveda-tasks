# Advanced Level · Task 2 — Performance Optimization

Performance work on the **surplus Gd** gadget storefront built in `ADVANCE LEVEL/Task 1`.

**Status: step 1 of the task — baseline audit only. Nothing has been optimised yet, and no file in
Task 1 has been changed.** This folder currently holds the audit, the reproducible measurement
tooling and the baseline numbers that later optimisations will be compared against.

| Document | What it covers |
| --- | --- |
| [`AUDIT.md`](AUDIT.md) | The full performance audit: project structure, bottlenecks (all seven requested areas), recommended optimisations with expected impact, and how to run Lighthouse. |
| [`baseline/lighthouse-summary.json`](baseline/lighthouse-summary.json) | Committed digest of every Lighthouse run (scores, Core Web Vitals, requests, failing audits). |
| [`baseline/measurements.json`](baseline/measurements.json) | Committed static inventory (payload sizes, gzip sizes, image weights, lazy-loading and sizing attributes, dependency surface). |
| [`baseline/README.md`](baseline/README.md) | How the numbers were produced, the exact commands, and the caveats. |
| `scripts/` | Zero-dependency tooling to reproduce the baseline: a production-like static server, a Lighthouse runner and a static inventory script. |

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

The storefront itself lives in Task 1 and is untouched:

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
node scripts/serve-dist.mjs "../Task 1/dist-demo" 4180
# → http://127.0.0.1:4180  (gzip, HTML no-cache, hashed assets immutable, /public files 1 h)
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
node scripts/measure-assets.mjs                 # reads ../Task 1, writes baseline/measurements.json
node scripts/measure-assets.mjs --task1 "../Task 1"
```

---

## Ground rules for this task

- Task 1 is treated as **read-only reference material**; the audit reads it and builds copies under
  `/tmp`, so nothing in `ADVANCE LEVEL/Task 1/`, `BASIC LEVEL/` or `INTERMEDIATE LEVEL/` changes.
- Branding, palette and component APIs stay as they are — this is a performance task, not a redesign.
- Every number quoted in the report is reproducible with the commands above; raw Lighthouse JSON is
  git-ignored, the digests are committed.

## Next steps (not started)

1. Freeze this baseline (done) and record the numbers in the PR description.
2. Apply the P0/P1 items from the audit to a working copy under `ADVANCE LEVEL/Task 2/`.
3. Re-run `lighthouse-baseline.mjs` and `measure-assets.mjs`, diff against `baseline/`, and document
   the before/after delta.
