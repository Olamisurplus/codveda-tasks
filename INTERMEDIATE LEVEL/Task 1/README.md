# SkillBridge — Intermediate Task 1

A modern online-learning single page application for the **Codveda Technologies
Frontend Internship — Intermediate Level, Task 1**.

SkillBridge helps people discover skills, explore learning opportunities and grow
their careers. This is a working React application — real routing, real shared
state, a validated form, and a responsive interface built from scratch.

> **Deployment status: not deployed.** The SPA redirect configs are included so
> it can be published in one step (see *Deployment*). Nothing is live.

---

## Stack

| Concern | Choice |
| --- | --- |
| UI library | React 18 |
| Build tool | Vite 6 |
| Routing | React Router DOM 6 (`BrowserRouter`, `Routes`, `NavLink`) |
| Shared state | React Context API, mirrored to `localStorage` |
| Language | JavaScript (JSX) |
| Styling | One hand-written stylesheet, custom properties |
| Icons | Inline SVG components, written by hand — no icon package |

Runtime dependencies: `react`, `react-dom`, `react-router-dom`. That is all.

---

## Run it

```bash
cd "INTERMEDIATE LEVEL/Task 1"
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build → dist/
npm run preview    # serve the build → http://localhost:4173
```

---

## Routes

| Path | Page | Contents |
| --- | --- | --- |
| `/` | Home | Hero with the product preview card, partner strip, six category tiles, six course cards, why-choose reasons, stats, testimonials, call to action |
| `/about` | About | Introduction, mission and vision panels, why the platform exists, benefits, saved-course shelf |
| `/contact` | Contact | Contact card, quick answers, validated form with an in-page receipt |
| `*` | NotFound | Custom 404 — “This page is not on the syllabus.” |

All navigation goes through React Router, so pages change without a browser
reload while the header and footer stay mounted. The active route is marked in
the navigation, `ScrollToTop` resets scroll position, and the route wrapper is
keyed by pathname so each page plays a short entrance transition.

Deep links work: `public/_redirects` (Netlify) and `vercel.json` (Vercel) rewrite
unknown paths to `index.html`, so refreshing `/about` or `/contact` is safe in
production too.

---

## Shared state (Context API)

`src/context/PlatformContext.jsx` exposes `PlatformProvider` and `usePlatform()`.

Two slices live in Context and are available on every route:

1. **Saved courses.** Each course card has a save button (`aria-pressed`) that
   toggles the course ID. The header counter, the hero proof line and the About
   page shelf all read the same array — save on Home and the About page already
   knows; remove on About and the header counter drops immediately.
2. **Learner display name.** Defaults to `"Amara"`. The header greets
   `Hi, {name}`, the Home copy addresses the learner, the About shelf headline
   uses the first name, and the contact receipt signs off with it.

Both slices are written to `localStorage` (`skillbridge:learner`,
`skillbridge:saved`) through guarded helpers, so state survives a refresh as well
as a route change. The context value is memoised and `usePlatform()` throws a
clear error outside the provider.

---

## Design

The palette is fixed by the brief; the layout is not.

| Token | Value | Role |
| --- | --- | --- |
| `--navy` | `#101B35` | Hero stage, footer, dark panels |
| `--blue` | `#3563E9` | Primary action, accents, progress |
| `--lavender` | `#EEF0FF` | Soft bands, icon tiles |
| `--white` | `#FFFFFF` | Cards, catalogue band |
| `--paper` | `#F7F8FC` | Page background |

- **Space Grotesk** for display type, **DM Sans** for body copy.
- A dark navy hero with a radial glow holds a working “continue learning”
  preview card (progress bar, next task, mentor row) plus two floating status
  chips — the platform is shown, not just described.
- Category tiles use a 4-column bento at desktop, where the first two tiles span
  two columns each.
- Course cards lead with gradient artwork, a level pill and a preview affordance
  on hover; price, rating and facts are scannable in one pass.
- Responsive at 560 / 720 / 920 / 1180 px. The header collapses to a panel that
  closes on route change and on `Escape`; grids step down to one column.
- Every transition is disabled under `prefers-reduced-motion: reduce`.

---

## Contact form

Front-end only: no backend, no network request, no fake sign-up.

- **Validation:** name (required, ≥ 2 characters), email (required, must look
  like an address), message (required, ≥ 10 characters). Errors appear on blur
  and are re-checked live once a field is touched; inputs get `aria-invalid` and
  `aria-describedby`; submitting focuses the first invalid field.
- **Success:** a valid submit calls `preventDefault()` and swaps the form for a
  `role="status"` receipt (“Thanks Amara — message sent.”), with a
  “Send another message” button that restores an empty form. No reload anywhere.
- The name field is prefilled from Context.

---

## Project structure

```
Task 1/
├── index.html                  # Vite entry: meta, fonts, favicon
├── package.json
├── vite.config.js              # dev server, host/port, build output
├── vercel.json                 # SPA rewrite for Vercel
├── public/_redirects           # SPA fallback for Netlify
└── src/
    ├── main.jsx                # createRoot → BrowserRouter → PlatformProvider → App
    ├── App.jsx                 # shell, skip link, route table, transitions
    ├── index.css               # tokens + all styles (19 sections)
    ├── context/PlatformContext.jsx
    ├── data/content.js         # categories, courses, stats, copy
    ├── components/
    │   ├── SiteHeader.jsx      # sticky header, drawer, saved counter, greeting
    │   ├── SiteFooter.jsx
    │   ├── Brand.jsx           # bridge mark, dark + light tones
    │   ├── CourseCard.jsx      # artwork, meta, price, save toggle
    │   ├── CategoryTile.jsx
    │   ├── SectionIntro.jsx
    │   ├── ScrollToTop.jsx
    │   └── Icons.jsx           # inline SVG icon set
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```

---

## Verification

A headless DOM (jsdom) run against the real component tree passes **64
assertions with 0 console errors**:

- Home: exact headline, both CTAs, 6 category tiles (2 spanning), 6 course cards,
  partner strip, 3 reasons, 4 stats, 2 testimonials, banner, active nav link
- Context: save → header counter + hero line; navigate → About shelf lists the
  same courses; remove on About → counter decrements
- Routing: `/` → `/about` → `/contact` with no reload and correct active states;
  `/about` and `/contact` also verified by direct mount
- Contact: prefill, three validation messages, `aria-invalid`, focus management,
  live error clearing, `preventDefault`, receipt, restore
- 404 page, and no React console errors

`npm run build` completes cleanly: ≈ 206 kB JS / 29.5 kB CSS before gzip
(66 kB / 6.4 kB compressed).

---

## Deployment

Config included, **not deployed**:

- **Netlify** — `public/_redirects` contains `/* /index.html 200`. Build
  `npm run build`, publish `dist`.
- **Vercel** — `vercel.json` rewrites every path to `/index.html`; Vite preset.
- **Anything else** — add an equivalent SPA fallback to `index.html`.

Publish when ready:

```bash
npm run build
npx netlify deploy --prod --dir dist
```
