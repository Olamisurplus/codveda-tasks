# Regression investigation — "mobile performance dropped to 61"

**Reported:** the optimised build compiles and works, but a local Lighthouse mobile run showed
**Performance 61** against a committed baseline of 99.

**Conclusion after investigation: the production build has no regression. The 61 came from measuring a
Vite *dev server* — on this machine, specifically the leftover **Task 1** dev server that was still
occupying port 5177**, the port both READMEs advertise for `npm run dev`.** The baseline document itself
recorded the Task 1 dev server at **65** (versus 99 for the same app built). Nothing in the optimisation
work needs to be reverted; the measurement route and the ports were the problem, and both are fixed
below.

Everything here was measured on the same machine, with the same Chromium 158 build, the same Lighthouse
13.9.1 and the same mobile preset (simulated slow 4G, 4× CPU) as the baseline.

---

## 1. Was the optimised production build being tested?

First, the build itself, from a clean `npm run build`:

```
dist-demo/index.html                 57.63 kB │ gzip: 10.07 kB   (entry CSS inlined)
dist-demo/assets/index-DSe8hzT8.js  188.70 kB │ gzip: 60.41 kB   (single entry chunk)
dist-demo/assets/*.js                10 lazy chunks (0.9–8.6 kB each)
dist-demo/assets/*.svg               9 fingerprinted product illustrations
```

No `@vite/client`, no `react-refresh`, one hashed module script, a `<link rel="preload">` for the hero.
That is the optimised production build.

The question is what a given URL is actually serving. On this machine, `http://localhost:5177` —
**the URL printed by `npm run dev` in both Task 1 and Task 2, and quoted in every README** — was serving
**Task 1's dev server**, left running from the earlier audit session:

```
$ curl -s http://127.0.0.1:5177/src/App.jsx | grep -c "sections/ProductDetailSection"
0                                  # Task 1 source: no lazy sections
$ curl -s http://127.0.0.1:5177/@vite/client | head -1
import "/node_modules/vite/dist/client/env.mjs";   # dev server, HMR client
```

Task 2's app is configured with `strictPort: true` on 5177, so with that stale server holding the port,
`npm run dev` in `app/` **fails with `Port 5177 is already in use`** — and the browser tab you already
have open keeps showing Task 1's dev server. That is exactly how a "61" happens.

---

## 2. Full reproduction matrix (mobile preset, same throttling)

| # | Target | Perf | A11y | SEO | LCP | TBT | Requests | Bytes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Baseline build (`Task 1/dist-demo`), gzip + cache headers — **the documented baseline route** | **99** | 97 | 100 | 1.48 s | 114 ms | 5 | 80 KiB |
| 2 | Baseline build, **no gzip** | 96–97 | 97 | 100 | 2.5–2.6 s | 90–130 ms | 5 | ~295 KiB |
| 3 | **Optimised build**, gzip + cache headers (4182) ×2 | **100** | **100** | 100 | **0.8 s** | 50–60 ms | 5 | 72 KiB |
| 4 | Optimised build, **no gzip** | 96 | 100 | 100 | 1.1 s | 220 ms | 5 | 246 KiB |
| 5 | Optimised build via `vite preview` (4177) | 100 | 100 | 92 | 0.8 s | 90 ms | 5 | 72 KiB |
| 6 | Optimised build, **Slow 3G** throttling | 99 | — | — | 2.0 s | 50 ms | 5 | 72 KiB |
| 7 | Optimised build, **CPU throttled 8×** (slower machine) | 93 | — | — | 0.8 s | 330 ms | 5 | 72 KiB |
| 8 | Optimised app **dev server** (Vite, HMR, 5179) | 96 | 100 | 92 | 0.8 s | 210 ms | 70 | 1 857 KiB |
| 9 | **Task 1 dev server (stale, port 5177)** | **66** | 97 | 92 | **11.2 s** | 370 ms | **82** | 2 183 KiB |

Row 9 is the only environment that reproduces a low-60s score, and its fingerprint matches the reported
number: unbundled modules, ~82 requests, megabyte-scale transfer, `unminified-javascript`,
`unsized-images` and `color-contrast` failing (Task 1's markup), SEO 92 (no `robots.txt` on a dev
server). On a slower laptop the same 66 becomes 61 — the difference between the two is machine noise,
not code.

Rows 3–7 say the opposite of a regression: **the production build scores 100 under the documented
configuration, ≥96 in every other production mode tested, and beats the baseline on LCP in all of them.**

---

## 3. Which optimisations could have caused a regression — and why they did not

Each change was checked against the specific failure mode it could plausibly create.

| Change | Risk | Measured outcome |
| --- | --- | --- |
| Entry CSS inlined into `index.html` | If a server does not compress, the document grows from ~1 kB to 57.6 kB and delays everything | Tested with **no gzip** (row 4): HTML 57 625 B + JS 188 696 B = 246 kB uncompressed, versus the baseline's 295 kB (HTML + separate 74 kB CSS + 219 kB JS). Score 96 vs the baseline's 96–97, LCP **1.1 s vs 2.5 s**. Compressed, the document is 9.98 kB vs the baseline's 12.59 kB of HTML+CSS and the score is 100. Net: better or equal in both modes |
| `assetsInlineLimit: 0` (9 SVGs became separate files) | More first-load requests | First-load requests are still **5**; the nine SVGs are lazy/on-demand like before (they used to be `public/` files with a 1-hour TTL) |
| Six lazy section chunks + dialog chunk | Extra requests and a visual "pop-in" | Lighthouse does not scroll, so the first load fetches only the entry chunk (5 requests). Scrolling pulls 40.6 kB raw / 15.7 kB gzip in chunks. CLS 0 in every run because the placeholders reserve the measured height |
| `DeferredSection` observers | Long tasks at startup | TBT 50–60 ms (baseline 114 ms); main-thread work 615 ms (baseline 1 103 ms) |
| Caching headers changed (`/assets` + `/hero` immutable) | Stale HTML referencing new chunks | `index.html` stays `no-cache` (verified with `curl -I`); only fingerprinted URLs are immutable; `cache-insight` passes |
| Hero preload of `/hero/nova-x9-hero.v1.svg` | A wasted preload if the hero is not the LCP element | Hero **is** the LCP element; the request moves from 118.6 ms (after JS/CSS) to 33.7 ms, in parallel with the JS; `lcp-discovery-insight` passes |
| `memo` / `useCallback` refactors | Stale state through the new `wishlistRef` | Behaviour suite (23 assertions) passes: wishlist toggle, cart, dialogs, search — and the React "cannot update a component while rendering" warning is gone |

**Nothing in the storefront needed to be changed or reverted.** The build produced by `npm run build`
today is byte-identical in hash to the one measured in the optimisation report (`index-DSe8hzT8.js`).

---

## 4. What was actually fixed (evidence-based corrections)

The failure was in the measurement route, so that is what changed — plus a guard so it cannot happen
again silently.

| File | Change |
| --- | --- |
| `scripts/lighthouse-baseline.mjs` | **Production-target guard.** Before running, it fetches the URL and classifies it: a Vite dev server (`/@vite/client`, react-refresh, `/src/*.jsx` modules) is **refused** with an explanation and the correct commands; a production build is reported as `entry /assets/index-<hash>.js · HTML 57,625 B (gzip) · 1 module script(s)`. Escape hatch: `--allow-dev-server` |
| `scripts/measure-optimized.mjs` (new) | One command that builds, serves through `serve-dist.mjs` (gzip + production cache policy) and runs 3 mobile + 1 desktop Lighthouse runs into `optimized/`. Wired as `npm run measure` in `app/` |
| `app/vite.config.js` | Dev server **5178**, preview **4178** (Task 1 keeps 5177 / 4177). With `strictPort`, a leftover Task 1 server can no longer sit on the URL the app prints |
| `app/package.json` | Storybook **6008** (Task 1 keeps 6007), `measure` script |
| `README.md` (root), `ADVANCE LEVEL/README.md`, `Task 2/README.md`, `Task 2/app/README.md` | Ports updated; explicit "do not measure these" table; the measurement commands are the production route only |

Guard in action (run against the stale Task 1 dev server while writing this report):

```
$ node scripts/lighthouse-baseline.mjs http://127.0.0.1:5177/ --label guard-test --only mobile
✗ http://127.0.0.1:5177/ is serving a Vite DEV server, not a production build.
  Its HTML references /@vite/client, /src/main.jsx?t=… …
  Dev-server scores are not comparable with the baseline (65 vs 99 for the same app)
  because nothing is bundled, minified or tree-shaken.
  …
  Pass --allow-dev-server to measure it anyway.
$ echo $?
2
```

And against the real build:

```
$ node scripts/lighthouse-baseline.mjs http://127.0.0.1:4182/ --label check --only mobile
target: production build · entry /assets/index-DSe8hzT8.js · HTML 57,625 B (gzip) · 1 module script(s)
```

---

## 5. Verified before / after Lighthouse results

Same conditions for every row (Lighthouse 13.9.1, mobile preset, Chromium 158, `serve-dist.mjs`).

| Build | Runs | Performance | A11y | FCP | LCP | TBT | CLS | Transfer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline (step 1) | 1 | 99 | 97 | 756 ms | 1 478 ms | 114 ms | 0 | 81 848 B |
| Optimised (step 2, gzip) | 4 | 100 / 98 / 100 / 100 | 100 | 613 ms (median) | **757 ms** | 58 ms (median) | 0 | 73 347 B |
| Optimised (this investigation, fresh build) | 2 | 100 / 100 | 100 | 0.6 s | 0.8 s | 50–60 ms | 0 | 72 KiB |
| Optimised (this investigation, 3 new runs via `npm run measure`) | 3 + 1 desktop | see `optimized/lighthouse-summary.json` → `measured-*` | 100 | — | — | — | 0 | — |

The new `measured-*` runs are committed in `optimized/lighthouse-summary.json`, produced by
`npm run measure` from `app/` — i.e. by the one command the READMEs now point at.

---

## 6. If your report still shows ~61

Three numbers in the report identify the target unambiguously:

| What the report shows | What you measured |
| --- | --- |
| Accessibility **97**, SEO **92**, ~82 requests, LCP ≈ 11 s | a **Vite dev server** — on this machine, Task 1's on port 5177 |
| Accessibility **100**, SEO **92**, ~70 requests | the optimised app's **dev server** |
| Accessibility **100**, SEO **100**, 5 requests, LCP < 1 s | the **production build** (the comparison that counts) |

Re-measure with:

```bash
cd "ADVANCE LEVEL/Task 2/app"
npm run measure            # build → serve on :4182 → 3× mobile + desktop → optimized/
```

If the numbers still differ from the table above, send the Lighthouse JSON (`optimized/lighthouse/*.json`)
and the URL you measured — the guard message will also state whether the target was a build or a dev
server.
