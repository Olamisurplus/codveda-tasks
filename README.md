# Codveda Frontend Internship — Tasks

My submission repository for the **Codveda Technologies Frontend Internship**.

Work is organised by internship level, then by task. Each task has its own
folder containing that task's complete project.

```
BASIC LEVEL/
├── Task 1/           # TaskFlow — responsive SaaS landing page
├── Task 2/           # TaskFlow — registration form + sign-in
└── Task 3/           # TaskFlow — basic DOM manipulation (counter)
INTERMEDIATE LEVEL/
├── Task 1/           # SkillBridge — online learning SPA (React + Vite + Router + Context)
├── Task 2/           # SkillBridge — Explore Developers (GitHub REST API)
└── Task 3/           # SkillBridge — Learning Dashboard (Bootstrap 5.3)
ADVANCE LEVEL/
├── Task 1/           # surplus Gd UI — gadget storefront component library (Vite + Storybook)
├── Task 2/           # performance optimisation of surplus Gd (audit + optimised app + report)
└── Task 3/           # advanced animations for surplus Gd (GSAP + ScrollTrigger motion layer)
```

## BASIC LEVEL

Both tasks share one TaskFlow design system and link to each other.

### Task 1 — Landing page

A modern, fully responsive SaaS landing page built with HTML5, CSS3 and vanilla
JavaScript (no frameworks), including a light/dark theme toggle.

- `BASIC LEVEL/Task 1/index.html`
- `BASIC LEVEL/Task 1/style.css`
- `BASIC LEVEL/Task 1/script.js`

### Task 2 — Interactive registration form + sign-in

An account creation form with real-time validation, password strength feedback,
show/hide password buttons and a success modal — plus a matching sign-in page
with a working demo account.

- `BASIC LEVEL/Task 2/index.html` — create account
- `BASIC LEVEL/Task 2/login.html` — sign in (`demo@taskflow.io` / `Taskflow123`)
- `BASIC LEVEL/Task 2/style.css` — shared styles
- `BASIC LEVEL/Task 2/script.js` — registration logic
- `BASIC LEVEL/Task 2/login.js` — sign-in logic

Task 1's **Get Started** buttons open `Task 2/login.html`.

### Task 3 — Simple Counter

A minimal counter app demonstrating DOM manipulation: increment, decrement
(never below zero, disabled at zero) and reset, with a subtle change animation
and a feedback message.

- `BASIC LEVEL/Task 3/index.html`
- `BASIC LEVEL/Task 3/style.css`
- `BASIC LEVEL/Task 3/script.js`

**Run it:** open either `index.html` in a browser, or use VS Code's *Live Server*
extension. Or serve the folder:

```bash
cd "BASIC LEVEL"
python3 -m http.server 8000
# Task 1 → http://localhost:8000/Task%201/index.html
# Task 2 → http://localhost:8000/Task%202/index.html
# Task 3 → http://localhost:8000/Task%203/index.html
```

## Tech

HTML5 · CSS3 (Flexbox & Grid, mobile-first media queries) · Vanilla JavaScript

## INTERMEDIATE LEVEL

### Task 1 — SkillBridge, a single page application (React)

A modern online-learning SPA built with **React 18, Vite, React Router DOM and
the Context API**. SkillBridge helps people discover skills and grow their
careers, with its own identity (Outfit + Inter Tight, poster-style centred hero
with fanned course cards) entirely separate from the TaskFlow designs in
`BASIC LEVEL/`.

- Routes: `/` Home, `/about` About, `/contact` Contact, plus a custom 404 —
  all via `NavLink`, so navigation never reloads the page and the active link is
  highlighted automatically
- Home: hero (“Build Skills. Unlock Your Potential.”) with **Get Started** and
  **Explore Courses**, three fanned course-preview cards, metrics, six
  categories, six course cards, why SkillBridge, learner stories and a CTA
- About: introduction, mission and vision, why the platform exists, benefits and
  a live list of your saved courses
- Contact: contact details plus a validated name/email/message form that shows an
  in-page receipt, with no reload
- **Context API shared state:** saving a course updates the header counter and
  the About list instantly (removing it on About updates the counter); the
  learner display name drives the header greeting and contact receipt; the theme
  is shared across routes. All persist to `localStorage`
- **Dark and light mode** — toggle in the navigation, respects OS preference,
  applied before first paint so there is no flash
- Responsive mobile → desktop, subtle hovers, page transitions and a
  `prefers-reduced-motion` fallback
- Deployment ready: `public/_redirects` for Netlify, `vercel.json` for Vercel
  (the app itself has **not** been deployed)
- Verified in a headless DOM: 64 assertions passing, 0 console errors

```bash
cd "INTERMEDIATE LEVEL/Task 1"
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Full documentation: `INTERMEDIATE LEVEL/Task 1/README.md`.

### Task 2 — SkillBridge: Explore Developers (REST API integration)

A React app that searches GitHub and shows **real developer profiles** — the
first intermediate task that talks to a live API.

- Heading “Discover Developers Around the World” with a prominent search field,
  a **Search** button and a **Clear** button
- Calls `GET https://api.github.com/search/users?q=<term>&per_page=8`, then
  `GET https://api.github.com/users/<login>` for each result, so every card
  shows the avatar, username, name, bio, location, public repositories,
  followers, following and a link to the GitHub profile — all live data, nothing
  hardcoded
- Debounced search (500 ms) so typing does not hit the API per keystroke;
  **Enter** searches immediately; **Clear** empties both the field and the
  results
- Full state coverage: suggestion chips and an empty state before searching,
  skeleton cards while loading, results count, “no developers found”, an error
  panel with **Try again**, and an explicit **rate-limit** message that reads
  GitHub's reset header
- **Stale-response protection:** an `AbortController` cancels the previous
  request and a request id drops any late response, so an old search can never
  overwrite a newer one
- Responsive 1 / 2 / 3 / 4 column card grid, SkillBridge navy-blue-lavender
  palette, subtle hover lift, accessible focus states and reduced-motion support
- Verified with 50 headless-DOM assertions (debounce, Enter, clear, loading,
  error, rate limit, retry, stale responses) and against the real GitHub API;
  `npm run build` succeeds. Not deployed

```bash
cd "INTERMEDIATE LEVEL/Task 2"
npm install
npm run dev      # http://localhost:5174
npm run build    # production build in dist/
```

**Reviewing it from Task 1:** Task 1's Home page has an **Explore Developers**
directory band, presented as a SkillBridge feature (mentors and graduates, live
profiles) with a mock preview and an **Explore developers** button; the footer
links to it too. It resolves to
`http://localhost:5174` when Task 1 runs on `:5173`, or to `VITE_TASK2_URL` if
that environment variable is set. Run both projects to click through:

```bash
# terminal 1
cd "INTERMEDIATE LEVEL/Task 1" && npm run dev    # :5173
# terminal 2
cd "INTERMEDIATE LEVEL/Task 2" && npm run dev    # :5174
```

Full documentation: `INTERMEDIATE LEVEL/Task 2/README.md`.

### Task 3 — SkillBridge: Learning Dashboard (CSS frameworks)

A dashboard built with **React 18, Vite, Bootstrap 5.3 and Bootstrap Icons**,
customised to the SkillBridge brand.

- Sticky Bootstrap navbar with brand, Dashboard / Explore Courses / My Learning /
  Categories links, an avatar dropdown and a working mobile collapse
- “Welcome back, Adeola! 😊” banner — the learner name is read from the dataset, so
  the greeting, nav pill and avatar all stay in sync — plus weekly-goal progress
  and two actions
- Four statistic cards (enrolled, completed, learning hours, streak) labelled as
  demo data
- **Continue learning** cards with artwork, instructor, percentage, Bootstrap
  progress bars and Continue buttons; plus an enrolled `list-group`
- **Explore courses** with working search (title, instructor, summary), category
  chips with counts, a level filter, a live result count and an empty state
- **Categories**: six track cards that filter the catalogue and scroll to it
- Course modal with outcomes and progress — Escape/backdrop/close, focus
  restoration and scroll lock
- **Light and dark theme** with a navbar toggle — Bootstrap's `data-bs-theme`
  colour modes plus brand-token overrides, remembered in `localStorage`, OS
  preference on first visit, no flash before paint
- Responsive grid from phone to desktop; skip link, labelled controls,
  `aria-pressed` / `aria-valuenow` / `aria-current` states and visible focus rings
- Bootstrap is used for the grid and components; `index.css` only maps brand
  tokens onto Bootstrap CSS variables (navy `#101B35`, blue `#3563E9`, lavender
  `#EEF0FF`, `#F7F8FC` surface, Inter typography)
- Verified with 110 headless-DOM assertions (86 dashboard + 24 theming) and a
  clean class audit; `npm run build` succeeds. Sample data only — not deployed

```bash
cd "INTERMEDIATE LEVEL/Task 3"
npm install
npm run dev      # http://localhost:5175
npm run build    # production build in dist/
```

Full documentation: `INTERMEDIATE LEVEL/Task 3/README.md`.

## ADVANCE LEVEL

### Task 1 — surplus Gd UI, a reusable component library for a premium gadget store

A component library for **surplus Gd**, a premium electronics retailer (phones,
laptops, audio, smartwatches, gaming and accessories). Built with **React 18,
Vite, plain CSS custom properties and Storybook 8**, with a showcase page that
puts every component in a real storefront context.

- **27 components**, all prop-driven and composable — Navigation: `Navbar`,
  `SearchBar`, `Breadcrumbs`, `Pagination`; Product: `ProductCard`,
  `ProductImageGallery`, `ProductPrice`, `DiscountBadge`, `ProductRating`,
  `StockStatus`, `AddToCartButton`, `QuantitySelector`; Shopping: `CartItem`,
  `CartSummary`, `WishlistButton`, `CheckoutButton`, `OrderStatusBadge`; Forms &
  feedback: `InputField`, `SelectField`, `Checkbox`, `FormButton`, `Alert`,
  `Toast` (+ `ToastProvider` / `useToast`), `Modal`, `Tooltip`, `LoadingSpinner`,
  `ProgressBar`
- **Exact brand palette** in one token file (`src/styles/tokens.css`): primary
  `#172554`, secondary `#2563EB`, accent `#F59E0B`, background `#F8FAFC`, white
  `#FFFFFF`, text `#0F172A`, muted `#64748B`, success `#16A34A`, danger
  `#DC2626` — plus type scale (Manrope / Inter / JetBrains Mono), spacing, radii,
  shadows, motion and z-index. 100+ custom properties, a scoped
  `data-sg-theme="midnight"` example, and no component hard-codes a colour
- **Showcase page** on `:5177` — brand intro, scroll-spy sidebar, and sections for
  navigation, product cards, product detail, cart and checkout, forms, feedback
  and the token reference; live cart and wishlist state, a validating address
  form and five working modals, all with realistic gadget products and prices
- **Storybook** on `:6007` — Introduction, a Design tokens reference, then every
  component with autodocs (description + generated prop table) and **161 stories**
  covering default appearance, variants, sizes, disabled states, edge cases and
  interactive behaviour
- **Accessibility**: semantic HTML first with ARIA only where HTML falls short;
  modal focus trap + scroll lock + focus restore; `Escape` closes modal, tooltip
  and mobile nav; gallery thumbnails respond to Arrow / Home / End;
  `aria-current`, `aria-pressed`, `aria-invalid`, `aria-busy` and permanent
  `aria-live` regions for toasts and cart feedback; descriptive image alt text
  throughout; `prefers-reduced-motion` honoured. **61 measured contrast pairs
  pass WCAG AA**, including `--sg-border-control #8494A8` (3.1:1) for form
  boundaries per WCAG 1.4.11, and `-strong` success/danger tints for filled
  buttons so white text never sits on a 3:1 brand hue
- **npm-ready but not published**: package name `surplus-gd-ui`, `main` / `module`
  / `exports` (JS, `styles.css`, `tokens.css`), `files`, `sideEffects`, React 18/19
  peer deps and a `prepublishOnly` guard. `npm run build:lib` produces
  `dist/surplus-gd-ui.js` (58 kB), `dist/surplus-gd-ui.umd.cjs` (38 kB),
  `dist/surplus-gd-ui.css` (52 kB) and `dist/tokens.css`. Nothing is uploaded to
  any registry
- Verified with a **395-assertion jsdom suite** (every story renders; props,
  labels, focus trap, Escape handling, focus restore, keyboard gallery, clamping,
  live-region announcements) plus a **61-check CSS/contrast/class audit**; demo,
  library and Storybook builds all succeed with no console errors. Not deployed

```bash
cd "ADVANCE LEVEL/Task 1"
npm install
npm run dev            # showcase      → http://localhost:5177
npm run storybook      # documentation → http://localhost:6007
npm run build:lib      # distributable → dist/
```

Full documentation: `ADVANCE LEVEL/Task 1/README.md`.

### Task 2 — Performance optimisation of surplus Gd

A two-step performance task on the Task 1 storefront. **Step 1** audited the production
build (Lighthouse, asset inventory, seven bottleneck areas). **Step 2** applied the fixes to a
copy of the app in `ADVANCE LEVEL/Task 2/app/` — Task 1 is untouched — and re-measured under
identical conditions.

- **Images**: intrinsic `width`/`height` on every shipped image, `decoding="async"`,
  `fetchpriority="high"` + `<link rel="preload">` for the LCP hero, lazy loading below the fold,
  bundler-fingerprinted artwork, and a measured decision to keep SVG over WebP (rasterising the
  vector art is 1.6×–11× larger)
- **JavaScript**: five showcase sections and the dialog stack split into lazy chunks behind a
  viewport-gated `DeferredSection`, deep imports instead of the barrel, `React.memo` +
  `useCallback` only where they pay off
- **CSS**: CSS follows the code split, the entry stylesheet is inlined into the HTML (no
  render-blocking request), cascade order preserved
- **Caching**: `public/_headers` + `vercel.json` + the local audit server share one policy —
  immutable for fingerprinted output, `no-cache` for HTML only
- **Accessibility**: both colour-contrast failures fixed with contrast-derived ink, no content
  removed

Mobile Lighthouse, median of 4 runs: **100 / 100 / 100 / 100**, LCP **1.48 s → 0.76 s**,
TBT **114 ms → 58 ms**, transfer **81 848 B → 73 347 B**. Desktop: **100 / 100 / 100 / 100**,
LCP 428 ms → 208 ms. Design verified unchanged by an element-by-element computed-style diff
(395 signatures, only the two intended colour changes).

```bash
cd "ADVANCE LEVEL/Task 2/app"
npm ci && npm run measure   # build → serve on :4182 → 3× mobile + desktop Lighthouse
```

Only a production build is comparable with the baseline: the dev server (`:5178`) and `vite preview`
(`:4178`) are not. `scripts/lighthouse-baseline.mjs` refuses to measure a dev server, and
`Task 2/REGRESSION-INVESTIGATION.md` documents the reproduction matrix behind that guard.

Full evidence: `ADVANCE LEVEL/Task 2/OPTIMIZATION-REPORT.md` and
`ADVANCE LEVEL/Task 2/optimized/`. Not published, not deployed.
