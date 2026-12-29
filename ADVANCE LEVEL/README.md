# Advance Level

Tasks from the advanced stage of the Codveda internship.

## Task 1 — surplus Gd UI

A reusable React component library for **surplus Gd**, a premium gadget and
electronics retailer (phones, laptops, audio, smartwatches, gaming gear,
chargers and accessories). 27 components, one token layer, Storybook
documentation and a full storefront showcase. Built with React 18, Vite, plain
CSS custom properties and Storybook 8; prepared for npm but **not published**.

```bash
cd "Task 1"
npm install
npm run dev            # showcase      → http://localhost:5177
npm run storybook      # documentation → http://localhost:6007
npm run build:lib      # library       → dist/
```

- **Components** — Navigation (`Navbar`, `SearchBar`, `Breadcrumbs`,
  `Pagination`), Product (`ProductCard`, `ProductImageGallery`, `ProductPrice`,
  `DiscountBadge`, `ProductRating`, `StockStatus`, `AddToCartButton`,
  `QuantitySelector`), Shopping (`CartItem`, `CartSummary`, `WishlistButton`,
  `CheckoutButton`, `OrderStatusBadge`) and Forms & feedback (`InputField`,
  `SelectField`, `Checkbox`, `FormButton`, `Alert`, `Toast` + `ToastProvider`,
  `Modal`, `Tooltip`, `LoadingSpinner`, `ProgressBar`).
- **Design tokens** — primary `#172554`, secondary `#2563EB`, accent `#F59E0B`,
  background `#F8FAFC`, text `#0F172A`, muted `#64748B`, success `#16A34A`,
  danger `#DC2626`, plus type, spacing, radius, shadow and motion scales.
- **Storybook** — Introduction, Design tokens and autodocs for every component:
  161 stories across default, variants, sizes, disabled and interactive states.
- **Accessibility** — semantic HTML, labelled forms, focus trap and focus
  restore in modals, keyboard paths for gallery/pagination/nav, live regions for
  toasts and cart feedback, descriptive alt text, and 61 contrast pairs at WCAG AA.
- **Verified** — 395 jsdom assertions plus a 61-check CSS/contrast/class audit,
  with demo, library and Storybook builds all green.

Full documentation: [`Task 1/README.md`](Task%201/README.md).

## Task 2 — Performance optimization

A two-step performance task on the Task 1 storefront, kept entirely inside
`Task 2/` so Task 1 stays a clean reference.

1. **Audit** (`Task 2/AUDIT.md`) — production build measured with Lighthouse 13
   (mobile + desktop), a static asset inventory, and seven bottleneck areas with
   P0–P3 recommendations.
2. **Optimisation** (`Task 2/app/`, `Task 2/OPTIMIZATION-REPORT.md`) — the audit's
   fixes applied to a copy of the app, then re-measured under identical
   conditions (same server, browser, throttling, four mobile runs).

```bash
cd "Task 2/app"
npm ci
npm run dev          # optimised showcase  → http://localhost:5178
npm run build        # production build     → dist-demo/
npm run serve:dist   # serve it as prod      → http://localhost:4182
npm run measure      # build + serve + Lighthouse (3× mobile, desktop) → ../optimized/
```

Ports differ from Task 1 on purpose (5178 / 4178 / 6008 vs 5177 / 4177 / 6007), so a leftover Task 1
dev server can never be mistaken for this one. Only the production build is comparable with the
baseline; see [`Task 2/REGRESSION-INVESTIGATION.md`](Task%202/REGRESSION-INVESTIGATION.md).

| | Baseline | Optimised (median of 4) |
| --- | --- | --- |
| Mobile performance / accessibility | 99 / 97 | **100 / 100** |
| LCP · TBT · transfer | 1.48 s · 114 ms · 80 KiB | **0.76 s · 58 ms · 71.6 KiB** |
| Desktop performance / accessibility | 100 / 97 | **100 / 100** |

What changed, in the five areas the task asked for: intrinsic image dimensions,
`decoding`, hero `preload`/`fetchpriority`, lazy loading and a measured SVG-vs-WebP
decision; lazy code-split sections with a viewport-gated `DeferredSection` plus
`memo`/`useCallback`; CSS split along the same lines and the entry stylesheet inlined;
a shared caching policy (`public/_headers`, `vercel.json`, audit server); and both
colour-contrast failures fixed without removing content. A computed-style diff across
395 element signatures confirms the visual design is unchanged apart from those two
colour fixes.

Full evidence: [`Task 2/OPTIMIZATION-REPORT.md`](Task%202/OPTIMIZATION-REPORT.md).

## Task 3 — Advanced animations (GSAP)

A motion layer for the same storefront, kept inside `Task 3/` so Tasks 1 and 2 stay
clean references. **GSAP 3.15** with **ScrollTrigger**, orchestrated through a small
React layer (`gsap.context` per component, `useLayoutEffect`, revert on unmount).

```bash
cd "Task 3/app"
npm ci
npm run dev              # showcase            → http://localhost:5188
npm run build && npm run serve:dist   # production build on :4188
npm run test:animations  # 27 browser checks (desktop, mobile, reduced motion)
npm run measure          # build + 3× mobile + desktop Lighthouse → ../optimized/
npm run storybook        # component docs      → http://localhost:6088
```

- **Entrance** — one hero timeline: eyebrow → headline → description → buttons → stats,
  with the image, badge, glow and highlight strip overlapping so it reads as one movement.
- **Scroll** — ScrollTrigger reveals for section headings, panels, staggered product
  grids and the buy box; `once: true`, no pinning, no scroll-jacking.
- **Scroll-linked** — a gradient reading-progress bar, scrubbed hero parallax, and the
  hero stats counting up as they come into view.
- **Hover / focus / press** — card lift with image zoom, nav underline sweep, press
  feedback — one delegated listener set for the whole page, and keyboard focus gets the
  same treatment as the mouse.
- **Feedback** — add-to-cart ring plus the product artwork flying into the cart counter,
  wishlist heart pop, dialog and toast entrances, search dropdown, mobile menu stagger.
- **Accessibility** — every animation is skipped under `prefers-reduced-motion`
  (or `?motion=off`); state changes are still announced by `aria-pressed` and live regions.

| | Task 2 (no motion) | Task 3 (motion layer) |
| --- | --- | --- |
| Mobile performance · a11y (Lighthouse 13, ×5) | 100 · 100 | **median 99 · 100** (LCP 0.75 s, CLS 0; 100 with motion skipped) |
| Desktop performance · a11y | 100 · 100 | **100 · 100** |
| Entry JS (gzip) | 60.4 kB | 109.8 kB (GSAP 46.4 kB of it) |
| Design parity vs Task 2 | — | text and heights identical, 397 signatures, 14 diffs (hover underline + the new progress bar) |

Ports: Task 3 uses **5188 / 4188 / 6088** so it can never collide with Task 1 (5177) or
Task 2 (5178). Full write-up:
[`Task 3/ANIMATION-REPORT.md`](Task%203/ANIMATION-REPORT.md).
