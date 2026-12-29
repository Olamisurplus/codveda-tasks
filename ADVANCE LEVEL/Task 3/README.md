# Advanced Level · Task 3 — Advanced animations (GSAP)

A production-quality motion layer for the **surplus Gd** storefront (the component library built in
Task 1 and optimised in Task 2), implemented with **GSAP 3.15** and **ScrollTrigger** and wired into
React through a small, reusable motion module.

Branding, layout, product data, component APIs and behaviour are unchanged: this task adds movement,
respects `prefers-reduced-motion`, and keeps the Lighthouse score Task 2 earned.

| | Result |
| --- | --- |
| Mobile Lighthouse (Lighthouse 13, ×5, production build) | **median 99** (99 · 100 · 100 · 99 · 97) · **100 a11y · 100 best-practices · 100 SEO** — LCP 0.75 s, CLS 0; the same build with motion skipped scores **100 · 100** |
| Desktop Lighthouse | **100 · 100 · 100 · 100** |
| Animation suite (`npm run test:animations`) | **33/33** — desktop, mobile touch, reduced motion |
| Design parity with Task 2 | text and page height identical, 397 signatures compared, 14 diffs (12 = an invisible hover underline, 2 = the new progress bar) |

Full write-up: [`ANIMATION-REPORT.md`](ANIMATION-REPORT.md).

---

## Quick start

```bash
cd app
npm ci
npm run dev                          # showcase            → http://localhost:5188
npm run build && npm run serve:dist  # production build    → http://localhost:4188
npm run test:animations              # browser suite (needs CHROME_PATH)
npm run measure                      # Lighthouse → ../optimized/
npm run storybook                    # component docs      → http://localhost:6088
npm run build:lib                    # library build (gsap + react external)
```

Ports are deliberately distinct from Task 1 (5177 / 4177 / 6007) and Task 2 (5178 / 4178 / 6008), so a
leftover dev server can never be mistaken for this app while measuring.

Two ways to see the reduced-motion design without touching your OS settings:

- `http://localhost:4188/?motion=off` — same code path as `prefers-reduced-motion: reduce`
- or enable “Reduce motion” in your OS accessibility settings and reload

---

## What animates

**Entrance (one timeline).** Eyebrow → headline → description → buttons → stats, with the product image
scaling into place, the discount badge and the highlight strip overlapping the copy so the sequence
reads as a single movement.

**On scroll (ScrollTrigger).** Section headings reveal as a staggered group, every specimen panel fades
up, the product grid staggers card by card, and the product-detail buy box arrives with its heading.
Reveals run once — nothing is re-hidden when you scroll back.

**Scroll-linked (scrubbed).** A 3 px gradient reading-progress bar fills along the top edge, the hero
artwork and its glow drift at different speeds as the hero leaves the viewport, and the hero's four
figures (28 components · 90+ tokens · 150+ stories · 0 runtime deps) count up as they come into view.

**On hover / focus.** Product cards lift 4 px while the artwork zooms to 1.05; nav links sweep an
underline; the highlight strip lifts; buttons give a small press “give”. All of it is delegated from
one listener set on the page root, and keyboard focus gets exactly the same lift as the mouse.

**On interaction.** Adding to cart fires a green ring and flies the product's own artwork into the cart
counter, which pops when it lands; wishlist hearts pop; dialogs fade their backdrop and lift their
panel; toasts slide in and animate out before unmounting; the search dropdown drops in; the mobile menu
staggers its items.

---

## Structure

```
Task 3/
├── ANIMATION-REPORT.md          # the deliverable: animations, libraries, implementation, testing
├── README.md                    # this file
├── app/                         # the app (copy of Task 2 + src/motion/)
│   └── src/motion/              # gsapSetup, hooks, timelines, micro-interactions, motion.css
├── tests/
│   ├── animation-suite.mjs      # 33 browser checks (desktop / mobile / reduced motion)
│   ├── capture-shots.mjs        # regenerates screenshots/
│   ├── design-parity.mjs        # computed-style diff against Task 2
│   └── results/                 # last suite run (evidence)
├── scripts/                     # serve-dist, lighthouse-baseline, measure-optimized (port 4188)
├── optimized/                   # Lighthouse runs + audits + parity JSON
└── screenshots/                 # entrance, hover, fly-to-cart, toast, dialog, mobile menu
```

## Implementation notes

- Every animation is created inside `gsap.context()` scoped to its component, so unmounting a section
  kills its tweens **and** its ScrollTriggers and reverts the inline styles they wrote. StrictMode's
  double mount is safe because of it.
- Reveals are opt-in through data attributes (`data-reveal-item`, `data-motion-hover`,
  `data-motion-press`) — no wrapper elements were added, which is why the page height matches Task 2 to
  the pixel.
- Only `transform` and `opacity` are animated (plus one `background-size` for the nav underline), so CLS
  stays at **0**.
- `useReducedMotion()` is live: flipping the OS setting re-runs the effects and reverts everything.
- The hero image is animated with transform only — fading the largest contentful element in would delay
  LCP (measured: 0.8 s → 1.3 s).

## Not done on purpose

The package is **not published to npm** and the app is **not deployed**. Nothing outside
`ADVANCE LEVEL/Task 3/` was modified.
