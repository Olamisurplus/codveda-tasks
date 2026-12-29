# surplus Gd UI

A React component library for **surplus Gd** — a premium gadget retailer covering phones and tablets, laptops, audio, smartwatches, gaming accessories and chargers/cables.

27 components · 161 Storybook stories · one design-token layer · WCAG 2.2 AA colour choices · ready to publish to npm (prepared, **not published**).

> This directory is the **optimised copy** produced by `ADVANCE LEVEL/Task 2` (performance task).
> It started as a copy of `ADVANCE LEVEL/Task 1` and differs only in delivery: code-split showcase
> sections, fingerprinted artwork, inlined critical CSS, a real caching policy and the two
> colour-contrast fixes. See [`../OPTIMIZATION-REPORT.md`](../OPTIMIZATION-REPORT.md) for the
> before/after evidence. The original, unoptimised app is untouched in Task 1.

Live showcase: `npm run dev` → http://localhost:5188 · Storybook: `npm run storybook` → http://localhost:6088

> **Motion layer (Task 3).** The components animate with GSAP + ScrollTrigger: hero entrance,
> scroll reveals, a scrubbed reading-progress bar, hero parallax, counting stats, hover and press
> feedback, add-to-cart flight, wishlist pop, dialogs, toasts and dropdowns. Everything except the
> progress indicator is skipped under `prefers-reduced-motion` (or `?motion=off`). Implementation and
> test evidence: [`../ANIMATION-REPORT.md`](../ANIMATION-REPORT.md).

> **Measuring performance?** Only a *production build* counts: `npm run measure` builds, serves on
> :4188 with the real cache policy and runs Lighthouse for you. The dev server (:5188) and
> `npm run preview` are not comparable with a build.

---

## Contents

1. [Quick start](#quick-start)
2. [Theming](#theming)
3. [Components](#components)
4. [Usage examples](#usage-examples)
5. [Accessibility](#accessibility)
6. [Scripts](#scripts)
7. [Project structure](#project-structure)
8. [Package build](#package-build)

---

## Quick start

```bash
npm install            # install dependencies (React 18/19 peer)
npm run dev            # showcase page on :5188
npm run storybook      # component docs on :6088
npm run measure        # build + serve + Lighthouse (3 mobile + desktop)
npm run test:animations # browser suite: 27 checks (desktop, mobile, reduced motion)
npm run build:lib      # library bundle in dist/
```

Consuming the library inside a project:

```bash
npm install surplus-gd-ui
```

```jsx
import "surplus-gd-ui/styles.css";           // tokens + component styles
import { ToastProvider, Navbar, CartSummary } from "surplus-gd-ui";
```

Only need the design language? Import the tokens on their own:

```js
import "surplus-gd-ui/tokens.css";
```

Fonts: the library expects **Manrope** (display), **Inter** (body) and **JetBrains Mono** (references) if you have them; the token stack falls back to system UI fonts, so nothing breaks without them.

## Theming

Everything visual is a CSS custom property declared in `src/styles/tokens.css`. Override on `:root` — or on any subtree — to re-skin without touching component code.

```css
:root {
  /* brand */
  --sg-primary: #172554;
  --sg-secondary: #2563eb;
  --sg-accent: #f59e0b;

  /* surfaces & type */
  --sg-bg: #f8fafc;
  --sg-white: #ffffff;
  --sg-text: #0f172a;
  --sg-muted: #64748b;
  --sg-success: #16a34a;
  --sg-danger: #dc2626;

  /* shape */
  --sg-radius-md: 14px;
  --sg-radius-lg: 20px;
  --sg-font-display: "Manrope", system-ui, sans-serif;
}
```

### Why some tokens look duplicated

Two supporting values exist so that filled buttons can carry white text at WCAG AA while the brand hues stay exact:

| Problem | Fix |
| --- | --- |
| `#16A34A` on white text ≈ 3.0:1 | filled success buttons use `--sg-success-strong` `#15803D` |
| `#DC2626` white text ≈ 4.0:1 | filled danger buttons use `--sg-danger-strong` `#B91C1C` |
| `--sg-muted` `#64748B` ≈ 4.4:1 on `#F8FAFC` | small muted copy uses `--sg-muted-strong` `#475569` |
| `--sg-line-strong` `#CBD5E1` is only 1.5:1 — fine as a divider, not as a control boundary (WCAG 1.4.11 needs 3:1) | inputs, selects, checkboxes, steppers, search and outline buttons use `--sg-border-control` `#8494A8` (3.1:1) |

Brand `--sg-success` / `--sg-danger` still appear as text, dots, borders and soft backgrounds, where they meet AA at their usage size.

## Components

### Navigation

| Component | Notes |
| --- | --- |
| `Navbar` | Promo strip, brand, search slot, links, actions. Mobile panel with `aria-expanded` / `aria-controls`, `Escape` closes, `activeHref` → `aria-current`. |
| `SearchBar` | `<form role="search">`; Enter submits natively. Suggestions render as a labelled list of buttons (no fragile combobox). Clear button only when there is a value. |
| `Breadcrumbs` | `<nav aria-label="Breadcrumb">`, last crumb is `aria-current="page"` and not a link. `maxItems` collapses the middle. |
| `Pagination` | `aria-current="page"`, Previous / Next disable at the ends, optional first/last, `label` for multiple paginators on one page. |

### Product

| Component | Notes |
| --- | --- |
| `ProductCard` | Composes price, rating, badge, stock, wishlist and add-to-cart. `layout="grid" \| "list"`. |
| `ProductImageGallery` | Thumbnails are buttons with `aria-pressed`, Arrow / Home / End navigation, counter, arrows disabled at the ends (not silent wrap). |
| `ProductPrice` | `<s>` for the old price with a hidden "Was", derived saving, `Intl.NumberFormat` currency + locale. |
| `DiscountBadge` | Pass `percent`, or `price` + `compareAtPrice` to derive it; announces "Sale: -15%". |
| `ProductRating` | Stars `aria-hidden`; one `role="img"` sentence. Half stars by clipped percentage fill. |
| `StockStatus` | In stock / low stock / out of stock / pre-order / backorder, always icon **and** word. |
| `AddToCartButton` | Idle → busy (`aria-busy`) → sold out; brief "Added to cart" confirmation mirrored into a live region. |
| `QuantitySelector` | Two labelled buttons + a real number input, clamped to `[min, max]`, value mirrored into a live region. |

### Shopping

| Component | Notes |
| --- | --- |
| `CartItem` | Thumbnail, variant, stepper, remove; line total labelled ("Line total $1,199"); out-of-stock guidance. |
| `CartSummary` | `<dl>` totals with conditional discount / delivery rows, free-delivery "Free", composed `CheckoutButton`, assurance list, `useId` for `aria-labelledby`. |
| `WishlistButton` | `aria-pressed` toggle, icon / labelled / ghost variants, product-specific names. |
| `CheckoutButton` | Total on the right and in the accessible name; `loading` prevents double submit. |
| `OrderStatusBadge` | Eight lifecycle states, each with a tone **and** an icon; unknown status falls back to "Processing". |

### Forms & feedback

| Component | Notes |
| --- | --- |
| `InputField` | `<label for>`, `aria-describedby` for hint or error, `aria-invalid`, optional reveal-password toggle with `aria-pressed`. |
| `SelectField` | Native `<select>` (keyboard, type-ahead, mobile picker); options accept `{ value, label, disabled }`. |
| `Checkbox` | Real `<input type="checkbox">`, Space toggles, supports `indeterminate`. |
| `FormButton` | `type="submit"` by default; eight variants; `loading` disables + `aria-busy`. |
| `Alert` | Inline message; `danger` → `role="alert"`, others → `role="status"`; optional dismiss and action. |
| `Toast` + `ToastProvider` | Permanent polite live region, queue with independent timers, `duration: 0` for sticky, `max` stack, `useToast()` API. |
| `Modal` | Portal, focus trap, `Escape`, focus restore, scroll lock, `aria-modal` + labelled heading, four sizes. |
| `Tooltip` | Hover **and** focus, `delay`, `Escape` dismiss, `aria-describedby` while open. |
| `LoadingSpinner` | Decorative ring, `role="status"` with an sr-only label, `overlay` mode, honours reduced motion. |
| `ProgressBar` | `role="progressbar"` with `aria-valuetext`, clamped values, indeterminate mode, five tones. |

Helpers exported alongside the components: `cx`, `formatPrice`, `formatNumber`, `formatCount`, `discountPercent`, `useToast`, `version`.

## Usage examples

### Product grid

```jsx
import { ProductCard } from "surplus-gd-ui";
import { PRODUCTS } from "./data/products";

export function Catalogue() {
  return (
    <div className="grid">
      {PRODUCTS.map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          imageAlt={product.images[0].alt}
          brand={product.brand}
          title={product.title}
          href={`/p/${product.slug}`}
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          rating={product.rating}
          reviewCount={product.reviewCount}
          badge={product.badge}
          stock={product.stock}
          stockQuantity={product.stockQuantity}
          onAddToCart={() => addToCart(product)}
          onToggleWishlist={() => toggleWishlist(product.id)}
        />
      ))}
    </div>
  );
}
```

### Search + pagination

```jsx
const [term, setTerm] = useState("");
const [page, setPage] = useState(1);

<SearchBar
  value={term}
  onChange={setTerm}
  suggestions={SUGGESTIONS}
  onSuggestionSelect={setTerm}
  onSubmit={() => setPage(1)}
  label="Search surplus Gd"
/>

<Pagination page={page} pageCount={12} onChange={setPage} showFirstLast />
```

### Cart

```jsx
<CartItem
  image="/products/headphones.svg"
  imageAlt="Pulse Studio ANC headphones, front view"
  brand="Pulse"
  title="Pulse Studio ANC"
  variant="Midnight Black"
  price={399}
  quantity={2}
  stock="low-stock"
  onQuantityChange={setQuantity}
  onRemove={removeLine}
/>

<CartSummary
  itemCount={3}
  subtotal={1997}
  discount={60}
  shipping={0}
  tax={145.28}
  note="Bundle saving applied: $60 off orders over $1,000."
  onCheckout={goToCheckout}
/>
```

### Toasts

```jsx
import { ToastProvider, useToast } from "surplus-gd-ui";

function AddButton() {
  const toast = useToast();
  return (
    <button onClick={() => toast.success("Added to cart", "Nova X9 Pro · 512GB")}>
      Add to cart
    </button>
  );
}

<ToastProvider position="bottom-right" duration={4500}>
  <App />
</ToastProvider>
```

### Modal

```jsx
const [open, setOpen] = useState(false);

<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Remove from cart?"
  description="Nova X9 Pro will be removed from your basket."
  size="sm"
  footer={
    <>
      <FormButton variant="ghost" onClick={() => setOpen(false)}>Cancel</FormButton>
      <FormButton variant="danger" onClick={remove}>Remove item</FormButton>
    </>
  }
>
  <p>This cannot be undone.</p>
</Modal>
```

### Form field with validation

```jsx
<InputField
  label="Email address"
  type="email"
  name="email"
  autoComplete="email"
  value={email}
  onChange={(event) => setEmail(event.target.value)}
  error={errors.email}
  hint="We send receipts and delivery updates here."
  required
/>
```

## Accessibility

- **Semantics first.** Headings, lists, `nav`, `form`, `fieldset`/`legend`, real `button` and `input` elements; ARIA only where HTML has no equivalent.
- **Keyboard.** Every interaction works without a pointer: modal focus trap, gallery thumbnail arrows, `Escape` to close modal / tooltip / navbar panel, Space to toggle checkboxes and wishlist.
- **Focus visible.** A two-layer ring `--sg-shadow-focus` on all focusable elements; nothing relies on `outline: none` alone.
- **Announcements.** One permanent polite live region in `ToastProvider`; `Alert` selects `status` vs `alert`; quantity steppers and add-to-cart mirror state changes into live regions.
- **Not colour-only.** Stock/order states pair icons or dots with words; the current page uses `aria-current`; links in body copy are underlined.
- **Motion.** Spinners, indeterminate bars and transitions are wrapped in `prefers-reduced-motion: no-preference`.
- **Contrast.** All text pairs meet WCAG AA (4.5:1 body, 3:1 large) in the shipped theme — see the token notes above.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Showcase page — Vite dev server on **5188** (never measure this) |
| `npm run preview` | Preview the built showcase on **4188** |
| `npm run measure` | Build, serve on **4188** with production headers, run 3× mobile + desktop Lighthouse into `../optimized/` |
| `npm run test:animations` | Drives a real browser through the animation suite (27 checks) |
| `npm run build` | Showcase production build → `dist-demo/` (entry CSS inlined, 10 lazy chunks) |
| `npm run serve:dist` | Serve `dist-demo/` with gzip + the production cache policy (`node scripts/serve-dist.mjs`) |
| `npm run build:lib` | Library build (ESM + CJS + CSS) → `dist/` |
| `npm run storybook` | Storybook dev server on **6088** |
| `npm run build-storybook` | Static Storybook → `storybook-static/` |
| `npm run prepublishOnly` | Runs `build:lib` before publishing (never used here — nothing is published) |

## Project structure

```
ADVANCE LEVEL/Task 1/
├── .storybook/
│   ├── main.js               # stories glob, essentials addon, react-vite
│   ├── preview.js            # backgrounds, controls, sidebar sort
│   └── storybook.css         # docs canvas typography
├── public/hero/              # versioned hero artwork (preloaded from index.html)
├── public/_headers           # deployment cache policy (Netlify / Cloudflare Pages)
├── src/assets/products/      # 9 inline SVG product illustrations, bundler-fingerprinted
├── src/demo/                 # DeferredSection (viewport-gated Suspense) + memoised ProductGrid
├── src/sections/             # lazily imported showcase sections
├── scripts/copy-tokens.mjs   # copies tokens.css into dist/
├── src/
│   ├── components/<Name>/
│   │   ├── <Name>.jsx        # component
│   │   ├── <Name>.css        # scoped styles for that component only
│   │   ├── <Name>.stories.jsx# default, variants, sizes, states, interactive
│   │   └── index.js          # default + named export
│   ├── data/products.js      # demo catalogue (8 products, cart seed, orders)
│   ├── lib/                  # cx, formatters, icons, ButtonBase, InputBase
│   ├── stories/              # Introduction.mdx, design-token reference
│   ├── styles/
│   │   ├── tokens.css        # the whole design language
│   │   ├── forms.css         # shared field base
│   │   └── demo.css          # showcase chrome only (not part of the library)
│   ├── App.jsx               # showcase page
│   ├── main.jsx              # showcase entry
│   └── index.js              # public API — 28 named exports
├── index.html
├── package.json
├── vite.config.js            # demo (5188) / preview (4188)
└── vite.lib.config.js        # library build (dist/)
```

## Package build

```bash
npm run build:lib
```

```
dist/
├── surplus-gd-ui.js        ESM
├── surplus-gd-ui.umd.cjs   CommonJS
├── surplus-gd-ui.css       all component styles
└── tokens.css              design tokens only
```

`package.json` declares `main` / `module` / `exports` / `files`, `sideEffects: ["**/*.css"]`, `files: ["dist", "README.md"]`, and React 18/19 as peer dependencies. The package is **not published** to npm — the repository is the deliverable.

## Notes

- Demo imagery is inline SVG imported from `src/assets/products/`, so the showcase and Storybook work offline, never call a CDN, and the files get fingerprinted URLs that can be cached as immutable. The hero uses a versioned copy in `public/hero/` so `index.html` can preload a stable URL.
- `ProductImage` is the single `<img>` renderer behind the product components: it emits `width`/`height`, `decoding="async"`, an optional `priority` (`fetchpriority="high"` + eager) and an optional `sources` array that wraps the image in `<picture>` for AVIF/WebP catalogues.
- `src/styles/demo.css` is showcase chrome (page grids, hero, sidebar) and is excluded from the library bundle.
- The showcase page is a documentation surface, not a router: it demonstrates every component in realistic gadget context.
