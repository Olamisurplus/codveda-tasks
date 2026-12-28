# Baseline evidence — how these numbers were captured

Everything in this folder is reproducible with the scripts in `../scripts`. The raw Lighthouse
reports are **git-ignored** (≈1 MB each); the committed files are the digests:

| File | Contents |
| --- | --- |
| `lighthouse-summary.json` | One entry per run: label, preset, Lighthouse version, category scores, Core Web Vitals, request counts, heaviest requests, failing audits |
| `measurements.json` | Static inventory of Task 1: source counts, LOC, payload sizes (raw + gzip), image weights, `<img>` delivery attributes, dependency surface, deployment configs |
| `lighthouse/production-mobile.json` | Raw report — production build, mobile emulation |
| `lighthouse/production-desktop.json` | Raw report — production build, desktop preset |
| `lighthouse/dev-server-mobile.json` | Raw report — `vite dev`, mobile (shown only to justify measuring the build) |

## Environment

| Item | Value |
| --- | --- |
| OS | Debian GNU/Linux 12 (bookworm), x86-64 |
| Node | 22.22.3 |
| Lighthouse | 13.9.1 (via `npx --yes lighthouse@13`) |
| Browser | Chromium 158.0.8127.0 (headless shell, bundled by `@sparticuz/chromium`) |
| System Chrome | none — see below |
| Throttling | Lighthouse simulated throttling (mobile: slow 4G, 4× CPU; desktop preset) |
| Server | `scripts/serve-dist.mjs` (gzip; HTML `no-cache`; hashed assets `immutable`; `/public` 1 h) |

### The no-system-Chrome workaround

The sandbox has no Chrome/Chromium installed, and the first Chromium binary that was tried failed:

```
/tmp/chromium: error while loading shared libraries: libnspr4.so: cannot open shared object file
```

Fix: take the headless-shell Chromium that `@sparticuz/chromium@158` ships as brotli tarballs, and
extract its AL2023 library bundle next to it:

```bash
cd /tmp/lh && npm i @sparticuz/chromium@158        # bin/chromium.br, bin/al2023.tar.br
node -e 'import("@sparticuz/chromium").then(async (m) => console.log(await m.default.executablePath()))'
node -e 'import("/tmp/lh/node_modules/@sparticuz/chromium/build/lambdafs.js").then(({inflate}) =>
  inflate("/tmp/lh/node_modules/@sparticuz/chromium/bin/al2023.tar.br"))'   # → /tmp/al2023/lib
LD_LIBRARY_PATH=/tmp/al2023/lib /tmp/chromium --version                     # Chromium 158.0.8127.0
```

On any machine with Chrome installed, skip all of that — plain `npx lighthouse <url>` works.

## Exact commands used

```bash
# 1. Build Task 1 (a copy under /tmp — Task 1 itself is never written to)
cp -a "ADVANCE LEVEL/Task 1" /tmp/t1-audit && cd /tmp/t1-audit && npm run build

# 2. Serve it the way a static host would
cd "ADVANCE LEVEL/Task 2"
node scripts/serve-dist.mjs /tmp/t1-audit/dist-demo 4180

# 3. Measure
export CHROME_PATH=/tmp/chromium LD_LIBRARY_PATH=/tmp/al2023/lib   # sandbox only
node scripts/lighthouse-baseline.mjs http://127.0.0.1:4180/ --label production
node scripts/lighthouse-baseline.mjs http://127.0.0.1:5178/ --label dev-server --only mobile
node scripts/measure-assets.mjs
```

`--label` decides the digest entry and the raw file name, so re-running a label replaces that run
instead of duplicating it.

## Run-to-run variance

Four consecutive production-mobile runs produced:

| Run | Performance | LCP | TBT | CLS |
| --- | --- | --- | --- | --- |
| 1 | 100 | 1.43 s | 0 ms | 0 |
| 2 | 99 | 1.48 s | 114 ms | 0 |
| 3 | 100 | 1.43 s | 54 ms | 0 |
| 4 | 98 | 1.43 s | 162 ms | 0 |

Quote the committed run (run 2) or a median; don't compare single runs that differ by one or two
points. Always compare before/after on the same machine, same server, same preset.

## Known limitations

- Timings come from Lighthouse's **simulated** throttling while the page is served from localhost
  (~0.1 ms RTT). Absolute values will differ from a real 4G phone; relative deltas are what matter.
- Headless-shell Chromium in single-process mode makes trace diagnostics noisier
  (`mainthread-work-breakdown` varied 1.1 s ↔ 6.0 s between tooling paths). Prefer LCP/TBT/CLS.
- `vite preview` (port 4177) does **not** gzip or set cache headers; numbers measured there look
  worse than production. Use `serve-dist.mjs` for the canonical baseline.
