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
