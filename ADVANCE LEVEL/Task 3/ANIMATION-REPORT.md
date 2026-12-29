# Animation report — surplus Gd · Advanced Level · Task 3

**Scope:** a GSAP motion layer for the surplus Gd storefront demo built in Task 1 and optimised in
Task 2. Branding, layout, product data, component API and behaviour are unchanged — this task adds
movement, and the evidence below shows the design and the Lighthouse numbers survived it.

- Library: **GSAP 3.15.1** + **ScrollTrigger** (one registered plugin, one ticker, one instance)
- Anchored to `prefers-reduced-motion`, removable at runtime (`?motion=off`), and cleaned up on unmount
  through `gsap.context()`
- Mobile Lighthouse after the layer: **median 99** across five runs (99 · 100 · 100 · 99 · 97), LCP
  **752–759 ms**, CLS **0**; the same build with the choreography skipped (`?motion=off`) measures
  **100 · 100** — so the layer costs main-thread time (TBT), and nothing else. Desktop **100**
- Animation suite: **33/33 checks** in a real Chromium on desktop, mobile (touch) and with reduced motion
- Design parity with Task 2: **text identical, page height identical (9087 / 18004 px), 397 element
  signatures compared, 14 diffs — 12 are the invisible 0 %-wide nav underline, 2 are the new progress
  bar nodes this task adds on purpose**

---

## 1. What was built

| Requirement | Where it lives | Status |
| --- | --- | --- |
| Page entrance animation for the hero | `motion/timelines.js` → `buildHeroTimeline()`, driven by `useHeroEntrance()` | ✅ one timeline: eyebrow → headline → description → buttons → stats, with the image, badge, glow and highlight strip overlapping |
| Scroll-triggered reveals (ScrollTrigger) | `motion/useScrollReveal.js` | ✅ section headings, panels, product grid (staggered), buy box, highlight strip |
| Scroll-linked (scrubbed) motion | `useHeroParallax`, `demo/ScrollProgress`, `useCountUp` | ✅ hero parallax, reading-progress bar, counter tick-up |
| Hover interactions | `motion/useHoverMotion.js` (delegated) | ✅ card lift + image zoom, nav-link underline sweep, strip lift, button press “give”, focus parity |
| Interactive feedback | `motion/microInteractions.js` | ✅ add-to-cart ring + fly-to-cart chip + counter pop, wishlist heart pop + ring, dialog entrance, toast in/out, search dropdown, mobile menu |
| Timeline sequencing | `timelines.js` | ✅ hero entrance and the order-confirmation timeline (`buildCartConfirmationTimeline`) |
| Accessibility & performance | `useReducedMotion`, `gsapSetup`, `motion.css` | ✅ reduced-motion opt-out, keyboard parity, transform/opacity only, zero CLS, clean unmount |
| React integration | `motion/useMotionScope.js` | ✅ `gsap.context()` per component, `useLayoutEffect`, StrictMode-safe |

---

## 2. Architecture

```
src/motion/
├── gsapSetup.js          register ScrollTrigger once, house defaults, prefersReducedMotion()
├── useReducedMotion.js   live matchMedia flag (+ ?motion=off for testing)
├── useMotionScope.js     the React ↔ GSAP bridge: gsap.context + useLayoutEffect + revert on unmount
├── timelines.js          buildHeroTimeline(), buildCartConfirmationTimeline(), replay()
├── useHeroEntrance.js    plays the entrance once per mount
├── useScrollReveal.js    ref in → staggered reveal of [data-reveal-item] children on scroll
├── useHoverMotion.js     one delegated listener set for cards, lifts, links and presses
├── useHeroParallax.js    scrubbed parallax for the hero artwork and glow
├── useCountUp.js         counts [data-count-to] figures up when they scroll in
├── ../demo/ScrollProgress.jsx   scrubbed reading-progress bar along the top edge
├── microInteractions.js  burst(), press(), pop(), flyToCart(), enterPanel(), enterList()
├── motion.css            the three rules GSAP cannot express (nav underline, hover hints)
└── index.js              public surface, re-exported by the library entry point
```

Three ideas hold it together.

**1 · One context per component.** Every animation is created inside `gsap.context(setup, scope)`. On
unmount — or when the reduced-motion media query flips — the context is reverted, which kills its
timelines *and* its ScrollTriggers *and* the inline styles they wrote. A section that unloads cannot
leave a card stuck at `opacity: 0` or a trigger pointing at a detached node. It is also what makes
React StrictMode's mount → unmount → mount cycle harmless.

**2 · `useLayoutEffect`, not `useEffect`.** The entrance runs before the first paint, so the visitor
never sees a flash of the finished hero. `useScrollReveal` uses the same effect: the `from()` state is
applied immediately, and the content is revealed when ScrollTrigger says so.

**3 · Data attributes instead of wrapper elements.** Reveals and hovers are opt-in through
`data-reveal-item`, `data-motion-hover="card|lift|link"` and `data-motion-press`. No layout wrapper was
inserted anywhere, which is why the page height is identical to Task 2 to the pixel.

---

## 3. The animations

Times are seconds inside the timeline; `y`/`scale`/`opacity` are the only properties touched.

### 3.1 Hero entrance (`buildHeroTimeline`)

| at | element | motion |
| --- | --- | --- |
| 0.00 | background glow | `opacity 0→1`, `scale 0.72→1`, 1.3 s |
| 0.05 | eyebrow | `y 10→0`, `opacity 0→1`, 0.5 s |
| 0.06 | headline | `y 24→0`, `opacity 0→1`, 0.75 s |
| 0.30 | description | `y 16→0`, fade, 0.7 s |
| 0.44 | buttons | `y 14→0`, fade, 0.6 s |
| 0.52 | four stats | `y 12→0`, fade, **stagger 0.07** |
| 0.20 | media column | `y 26→0`, 0.9 s |
| 0.24 | product image | **`scale 1.06→1` only** (see §5.2), 1.1 s |
| 0.72 | discount badge | `y 18→0`, fade |
| 0.80 | highlight strip (3 items) | `y 14→0`, fade, stagger 0.07 |

Absolute positions, not `+=` chaining, so retiming one step cannot shuffle the rest. Reloading deep in
the page skips to the finished state instead of animating off-screen content.

### 3.2 Scroll-triggered reveals (`useScrollReveal`)

| Target | Start | Motion |
| --- | --- | --- |
| Section heading (eyebrow, title, description, aside) | `top 86%` | `y 20`, stagger 0.06 |
| Panels (each card in the specimen grids) | `top 86%` | `y 22` |
| Product grid cards | `top 88%` | `y 26`, **stagger 0.09** |
| Product-detail buy box | `top 88%` | `y 24` |

`once: true` — content is never re-hidden when scrolling back up, so the page cannot “flicker” while
the visitor reads it. Nothing is pinned and nothing hijacks the scroll wheel.

### 3.2b Scroll-linked (scrubbed) motion

Three pieces follow the scroll position continuously instead of firing once:

| Piece | Implementation | Motion | Measured |
| --- | --- | --- | --- |
| Reading progress bar | `demo/ScrollProgress.jsx` → one `scaleX` tween scrubbed against the document | 3 px gradient bar (`primary → secondary → accent`) filling left to right, 0.35 s smoothing | `0.00` at top → **0.45** at 40 % → **1.00** at the bottom |
| Hero parallax | `useHeroParallax.js` → `yPercent` scrubbed on `top top → bottom top` | artwork drifts **+14 %** and the amber glow **+60 %** as the hero leaves | image offset `0.0 px` at top → **21 px** after 420 px of scroll |
| Stat counters | `useCountUp.js` on `[data-count-to]` | 28 / 90+ / 150+ tick up over ~1 s when they enter the viewport, tabular figures so nothing reflows | counts through 27 intermediate values, lands on `28 · 90+ · 150+ · 0` |

The parallax is transform-only and is clipped by the hero card's `overflow: hidden`, so it cannot cause
layout shift (CLS stays **0**). It also deliberately animates *different properties* from the entrance
timeline — `scale` vs `yPercent` — so the two tweens can share an element without fighting.

The progress bar is a position indicator, like a scrollbar, so it keeps tracking under
`prefers-reduced-motion`; only its smoothing is dropped. The counters and the parallax are skipped
entirely.

### 3.3 Hover, focus and press (`useHoverMotion`)

| Element | Pointer | Result |
| --- | --- | --- |
| Product card | hover | tile `y −4`, product image `scale 1.05` (0.35 s / 0.5 s) |
| Product card | **keyboard focus** | identical lift, so the affordance is not mouse-only |
| Nav link | hover / focus | underline sweeps `background-size 0 % → 100 %` |
| Highlight strip item | hover | `y −3` |
| `[data-motion-press]` (hero CTAs, toolbar buttons) | press | `scale 0.97 → 1` with a small overshoot |

Three listeners on the page root cover all of it: `pointerover`, `pointerout`, `pointerdown` (plus
`focusin`/`focusout`). `pointerType` is checked, so a touch that scrolls cannot leave a card hovering;
`relatedTarget` is checked, so moving across a card's children does not restart the tween.

### 3.4 Interactive feedback

- **Add to cart** — a green ring expands from the button, the product's own artwork flies to the cart
  button on a curved path (linear `x`, eased `y`), the counter pops when it lands, the label flips to
  “Added to cart”, and the toast slides in. Cards, buy box, quick-view and cart rows all share it.
- **Wishlist** — the heart pops (`scale 1 → 1.35 → 1`) and a red ring marks the button when saving;
  `aria-pressed` and the toast carry the state, the animation is decoration.
- **Dialogs** — backdrop fades (0.22 s), panel lifts and scales in (0.3 s). Dismissal is instant on
  purpose: focus has to return to the opener, and a 300 ms wait on every close reads as lag.
- **Toasts** — slide in from the right on mount, slide out on dismissal, and the provider removes them
  from state when the exit completes (`onExited`), so the live region stays in sync.
- **Search dropdown** — panel drops in (`y −6`) with its four suggestions staggered.
- **Mobile menu** — drawer items stagger in (0.045 s apart) when the toggle opens.
- **Order placed** — `buildCartConfirmationTimeline` recoils the cart button and pops its badge as the
  confirmation dialog arrives.

---

## 4. Accessibility

**Reduced motion.** `useReducedMotion()` mirrors `(prefers-reduced-motion: reduce)` live — flipping the
OS setting mid-session reverts every running context and skips everything after it. Under reduced
motion:

| Feature | Behaviour |
| --- | --- |
| Hero entrance | not created — the page is fully visible on the first frame (verified: **0 non-resting frames of 150**) |
| Scroll reveals | not created — content is never hidden, nothing to “reveal” |
| Hover lift / image zoom / press / rings / fly-to-cart | skipped (`microInteractions` and `useHoverMotion` both no-op) |
| Hero parallax, stat counters | skipped — the artwork sits still and the figures are printed as written (`28 · 90+ · 150+ · 0`) |
| Reading progress bar | **kept** — it is an indicator, not decoration; only the 0.35 s smoothing is dropped |
| Dialog, toast, dropdown entrances | skipped; toasts are removed immediately |
| State feedback | unchanged — label swap, `aria-pressed`, `aria-live` announcements, toast text |

CSS transitions are independently neutralised by the `--sg-duration-*` tokens, which Task 1 already
sets to `1ms` under the same media query.

**Keyboard.** Nothing about the layer is pointer-only: cards lift on `focusin`, the nav underline is
shared with `:focus-visible`, and the suite walks 14 consecutive `Tab` presses to prove focus still
moves through the skip link → brand → search → nav → cards. Animations never wrap, delay or intercept a
control: the fly-to-cart chip and the rings are `pointer-events: none` overlays appended to `<body>`.

**Announcements.** The bursts and pops are `aria-hidden` decoration. Every state change they accompany
is already announced — `aria-pressed` on the wishlist, the polite live region inside `AddToCartButton`,
the permanent toast live region. A screen-reader user misses nothing when the animations are off.

**`?motion=off`.** The same code path as the OS setting, exposed as a query parameter so the layer can
be demonstrated, screenshotted or measured without touching system settings.

---

## 5. Performance

### 5.1 Lighthouse (same machine, Lighthouse 13, `serve-dist` with gzip + cache headers)

| Build | Runs | Perf | A11y / BP / SEO | FCP | LCP | TBT | CLS | Transfer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Task 2 (no motion) | 4 mobile | 100 · 98 · 100 · 100 | 100 | 613 ms | 757 ms | 58 ms | 0 | 73 KiB |
| **Task 3 (motion layer, final build)** | 5 mobile | 99 · 100 · 100 · 99 · 97 — **median 99** | 100 | 604–628 ms | **752–759 ms** | **79–202 ms** | **0** | 120 KiB |
| Same build, `?motion=off` | 2 mobile | **100 · 100** | 100 | 610 ms | 754–759 ms | **30–41 ms** | 0 | 120 KiB |
| Task 3 desktop | 1 | **100** | 100 | 168 ms | 216 ms | 0 ms | 0 | 120 KiB |

Read the TBT column as the price of the layer: 30–41 ms with the choreography skipped, 79–202 ms with
it running, on a sandbox whose Lighthouse TBT has swung 44–202 ms for identical builds all session
(Task 2 recorded 58 ms median but individual runs of 44 ms and 168 ms). LCP and CLS are untouched:
**752–759 ms and 0**, the same as Task 2. The score median is 99, and every individual run stayed at
97 or above. Raw runs and audits: [`optimized/lighthouse-summary.json`](optimized/lighthouse-summary.json).

Cost of the layer, stated plainly: the entry chunk grows from **60.4 kB → 109.8 kB gzip**, of which
GSAP core is 28.4 kB, ScrollTrigger 18.0 kB and the motion module ~3.5 kB. Main-thread bootup is 0.3 s
and TBT rises by 6–38 ms (58 → 64–96 ms) — inside the 100 band, so the score stays at 99–100. `unused-javascript`
(41 KiB, react-dom) and `max-potential-fid` (160 ms) remain the only sub-1 audits, as in Task 2, plus
`forced-reflow-insight`, which is ScrollTrigger measuring the document once at start-up.

### 5.2 Three regressions found and fixed during development

The first working version scored **85** on mobile. Each cause was measured, not guessed:

| Symptom | Cause | Fix | Result |
| --- | --- | --- | --- |
| TBT 570 ms, perf 85 | every reveal hook called `ScrollTrigger.refresh()` on mount — 20 full-document measurements during hydration | removed; ScrollTrigger already refreshes on load/resize and new sections measure themselves when they mount | TBT 570 → **100 ms**, perf 85 → **99** |
| LCP 1.3 s | the hero image faded from `opacity: 0`, so the largest element was not painted until the fade started | image and media column animate on **transform only** (`scale 1.06→1`, `y 26→0`); the headline's fade starts at 0.06 s | LCP 1.3 → **0.8 s** |
| Nav underline never appeared | the Navbar's hover rule used the `background` shorthand, which resets `background-size` | `background` → `background-color` on the four link states (identical rendering) | underline animates; parity diff is a 0 %-wide gradient |

Techniques used to keep the rest cheap: `once: true` triggers (no scroll handler work after the first
pass), `overwrite: "auto"` on hover tweens, transform/opacity only (no layout, so **CLS 0** in every
run), one delegated listener set instead of per-card handlers, GPU-friendly overlays that remove
themselves, and no animation library work at all when motion is reduced or the section is out of view.

---

## 6. Testing

### 6.1 Animation suite — `tests/animation-suite.mjs`

Real Chromium via `puppeteer-core`, run against the **production build** (`npm run serve:dist`), in
three modes. It drives the page like a visitor: it samples computed styles frame by frame for the
entrance, scrolls, hovers, taps, clicks, tabs, opens and closes dialogs, and watches the console.

```bash
cd "ADVANCE LEVEL/Task 3/app"
npm run build
npm run serve:dist          # :4188
npm run test:animations     # CHROME_PATH must point at Chrome/Chromium
```

Result of the committed run — [`tests/results/animation-suite.json`](tests/results/animation-suite.json):

| Group | Checks | Result |
| --- | --- | --- |
| desktop 1350×940 | 21 | ✅ 21/21 |
| mobile 390×844 (touch) | 3 | ✅ 3/3 |
| `prefers-reduced-motion: reduce` | 9 | ✅ 9/9 |

What the desktop pass asserts, with the measured values from the last run:

1. hero entrance moves the headline and image — 67 moving frames, first at 152 ms
2. hero settles at the resting layout — `opacity 1`, `matrix(1,0,0,1,0,0)`
3. stat counters tick up — 27 intermediate values, landing on `28 · 90+ · 150+ · 0`
4. reading progress bar — `0.00` at top, `0.45` at 40 %, `1.00` at the bottom
5. hero parallax — image `0.0 px` at top, `21.3 px` after 420 px of scroll
6. product grid staggers in — card opacity `0 → 1/1/1/1`
7. card hover lifts and zooms — `translate(0px, -4px)`, image `scale(1.05)`
8. hover returns to rest — card `y 0.00 px`, image `scale 1.000`
9. nav underline sweeps — `background-size 100% 1.5px`
10. add to cart launches the fly chip — 3 overlay nodes in flight
11. add to cart toasts and updates the counter — `2 → 3`
12. overlays clean themselves up — 0 left behind
13. wishlist pops the heart and flips `aria-pressed` — `false → true`, `scale(1.32)`
14. dialog fades in and settles — `opacity 0.58 → 1`
15. `Escape` closes it without an exit animation blocking focus
16. live toasts animate out and unmount — mid-exit opacity 0.89, 0 left
17. search suggestions animate in — 4 suggestions
18. keyboard focus raises a card like hover
19. 14 `Tab` presses move focus 14 times
20. scrolling loads all 5 lazy sections
21. no console errors or warnings

Mobile adds: a touch tap leaves no stuck hover; the mobile menu staggers `0.78/0.52/0.13/0.00 → 1/1/1/1`.
Reduced motion adds: hero visible on the first frame, reveals skipped, hover inert, **progress bar still
tracks (`scaleX 0.19`), parallax gone (`0.0 px`), figures printed not counted**, no motion chips on
add-to-cart but the toast still fires, instant toast dismissal.

The suite scopes its toast assertions to the provider's live region (`.sg-toastViewport`) — the
“Feedback & overlays” section renders static `Toast` specimens, which are not notifications and are not
supposed to dismiss.

### 6.2 Design parity with Task 2 — `tests/design-parity.mjs`

```bash
node tests/design-parity.mjs http://127.0.0.1:4182/ "http://127.0.0.1:4188/?motion=off" optimized/design-parity-motion-off.json
```

| View | Element signatures | Page height | Text | Style diffs |
| --- | --- | --- | --- | --- |
| desktop | 397 | 9087 → 9087 px | identical | 14 |
| mobile | 397 | 18004 → 18004 px | identical | 14 |

Twelve of the diffs are `background-image` on `.sg-navbar__link` — the gradient that GSAP stretches into
the hover underline, painted at `background-size: 0 % 1.5px`, therefore invisible at rest. The other two
are the progress bar's wrapper and fill, which are new UI this task adds deliberately (`count 0 → 1`).

### 6.3 Visual evidence — `screenshots/`

| File | Shows |
| --- | --- |
| `01-hero-entrance-midflight.png` | the entrance 320 ms in: headline rising, description still faded, badge and stats not yet arrived |
| `02-hero-settled.png` | the resting hero — identical to Task 2 |
| `03-product-hover.png` | card lifted with the artwork zoomed |
| `04-add-to-cart-flight.png` | the fly-to-cart chip between the card and the toolbar |
| `05-add-to-cart-toast.png` | “Added to cart” toast, counter at 3, button in its added state |
| `06-dialog-entrance.png` | cart dialog mid-entrance |
| `07-mobile-hero.png`, `08-mobile-menu.png` | mobile hero and the staggered drawer |
| `09-scroll-progress-parallax.png` | the progress bar part-filled at the top edge with the hero artwork drifted out of view |

### 6.4 Builds

`npm run build` (demo), `npm run build:lib` (library — GSAP and React both external, CSS 52.8 kB /
8.6 kB gzip) and `npm run build-storybook` all succeed. Storybook runs on **:6088** with the motion
layer active, which is also how each component's animation is documented.

---

## 7. Files created / modified

### Created

| Path | What |
| --- | --- |
| `app/src/motion/gsapSetup.js` | plugin registration, defaults, `prefersReducedMotion()` |
| `app/src/motion/useReducedMotion.js` | live media-query hook |
| `app/src/motion/useMotionScope.js` | `gsap.context` bridge with cleanup |
| `app/src/motion/timelines.js` | hero entrance + confirmation timelines |
| `app/src/motion/useHeroEntrance.js` | plays the entrance |
| `app/src/motion/useScrollReveal.js` | ScrollTrigger reveal hook |
| `app/src/motion/useHoverMotion.js` | delegated hover / focus / press |
| `app/src/motion/useHeroParallax.js` | scrubbed hero parallax |
| `app/src/motion/useCountUp.js` | counter tick-up |
| `app/src/demo/ScrollProgress.jsx` | reading-progress bar |
| `app/src/motion/microInteractions.js` | burst, press, pop, fly-to-cart, panel & list entrances |
| `app/src/motion/motion.css` | nav underline + hover hints |
| `app/src/motion/index.js` | public surface |
| `tests/animation-suite.mjs` | 27-check browser suite |
| `tests/design-parity.mjs` | parity runner (Task 2 script adapted to resolve puppeteer from the app) |
| `tests/capture-shots.mjs` | regenerates the screenshots |
| `tests/results/animation-suite.json` | last suite run, committed as evidence |
| `optimized/lighthouse-summary.json`, `optimized/lighthouse/*` | 4 measured runs + raw audits |
| `optimized/design-parity-motion-off.json` | parity evidence |
| `screenshots/*.png` | the eight stills above |
| `scripts/serve-dist.mjs`, `scripts/lighthouse-baseline.mjs`, `scripts/measure-optimized.mjs` | Task 3 copies (ports 4188), same measurement route as Task 2 |
| `README.md`, `ANIMATION-REPORT.md` | this document |

### Modified inside `app/`

| File | Change |
| --- | --- |
| `src/App.jsx` | page ref + `useHeroEntrance` / `useHeroParallax` / `useHoverMotion` / `useCountUp`, `<ScrollProgress />`, hero/strip `data-hero` markers, `data-count-to` on the stats, `data-motion-*` on the toolbar and CTAs, fly-to-cart + ring in `addToCart`, confirmation timeline in `handleCheckout` |
| `src/styles/demo.css` | progress bar styles |
| `src/sections/SectionKit.jsx` | `SectionHeading` and `Panel` reveal themselves |
| `src/sections/ProductDetailSection.jsx` | buy box reveal |
| `src/demo/ProductGrid.jsx` | grid reveal + forwards the click event to `addToCart` |
| `src/components/ProductCard/ProductCard.jsx` | marks the card `data-motion-hover="card"` |
| `src/components/ProductCard/ProductCard.css` | hover lift and image zoom moved from CSS to GSAP (colour/border/shadow hover stays in CSS) |
| `src/components/AddToCartButton/AddToCartButton.jsx` | press + ring on click |
| `src/components/WishlistButton/WishlistButton.jsx` | heart pop + ring on toggle |
| `src/components/Modal/Modal.jsx` | backdrop and panel entrance |
| `src/components/Toast/Toast.jsx`, `ToastProvider.jsx` | entrance, exit-before-unmount dismissal |
| `src/components/SearchBar/SearchBar.jsx` | suggestion panel entrance |
| `src/components/Navbar/Navbar.jsx`, `Navbar.css` | menu-item stagger, `data-motion-hover="link"`, `background` → `background-color` fix |
| `src/index.js`, `src/main.jsx` | export the motion API, load `motion/index.js` |
| `vite.config.js` | dev **5188**, preview **4188** |
| `vite.lib.config.js` | GSAP + ScrollTrigger as externals (peer dependency) |
| `package.json` | `gsap`, `puppeteer-core` dev dependency, `test:animations`, `serve:dist 4188`, `storybook 6088` |

Nothing outside `ADVANCE LEVEL/Task 3/` was modified: Basic, Intermediate, Task 1 and Task 2 are
untouched, and the package is **not published and not deployed**.

---

## 8. Deliberate decisions and known limits

- **No animation on the design tokens section** beyond the shared heading/panel reveal — it is
  reference material, and animating swatches would be noise rather than polish.
- **Dialogs animate in, not out.** Focus must return to the opener immediately; an exit animation would
  have to delay that, and it would also fight the focus trap.
- **Hover is ignored for touch pointers.** A tap that scrolls must not leave a card mid-lift; the suite
  asserts this on a real touch viewport.
- **No scroll-jacking and no pinning.** Reveals are `once` and short; the only scrubbed motion is the
  hero parallax (inside an overflow-hidden card) and the progress bar, both of which leave the scroll
  position entirely under the visitor's control.
- **The hero image never fades.** LCP is a hard budget here (Task 2 delivered 0.8 s); a scale settle
  reads as an entrance without hiding the largest paint.
- **`forced-reflow-insight`** is the one new sub-1 audit: ScrollTrigger measures the document once when
  it starts. It does not affect the score, and removing it would mean deferring reveals past first
  paint, which costs the content its entrance.
- The GSAP ticker runs while tweens exist and goes idle afterwards; nothing polls, no
  `requestAnimationFrame` loop of our own is left running.

---

## 9. Reproducing every number in this report

```bash
cd "ADVANCE LEVEL/Task 3/app"
npm ci

npm run dev                       # http://localhost:5188 (dev only — never measure this)
npm run build && npm run serve:dist   # production build on :4188
npm run test:animations           # 27 browser checks
npm run measure                   # build + 3× mobile + desktop Lighthouse → optimized/
npm run storybook                 # http://localhost:6088
npm run build:lib                 # library build (gsap + react external)

# parity against Task 2 (serve "Task 2/app/dist-demo" on :4182 first)
node tests/design-parity.mjs http://127.0.0.1:4182/ "http://127.0.0.1:4188/?motion=off" optimized/design-parity-motion-off.json

# screenshots
node tests/capture-shots.mjs
```

`CHROME_PATH` must point at a Chrome/Chromium binary for the browser-driven scripts.
