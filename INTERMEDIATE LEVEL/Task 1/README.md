# SkillBridge — Intermediate Task 1

A career-first online-learning single page application, built for the **Codveda
Technologies Frontend Internship — Intermediate Level, Task 1**.

SkillBridge helps people find the skill that changes their work: short,
mentor-led courses in design, code, data, product, marketing and career. This is
a fully functional React SPA — real routing, real shared state, a validated form
and a responsive, custom-built interface.

> **Deployed?** No. Nothing is published. Deployment configs are included so it
> can be published in one step (see *Deployment*).

---

## Stack

| Concern | Choice |
| --- | --- |
| UI library | React 18 |
| Build tool | Vite 6 |
| Routing | React Router DOM 6 (`BrowserRouter`, `Routes`, `NavLink`) |
| Shared state | React Context API + `localStorage` |
| Language | JavaScript (JSX) |
| Styling | One hand-written CSS file, token-driven |
| Icons | Inline SVG components written by hand — no icon dependency |

Three runtime dependencies only: `react`, `react-dom`, `react-router-dom`.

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
| `/` | Home | Hero, the four-stage route card, stats band, six category tracks, six course cards, three reasons, testimonials, closing CTA |
| `/about` | About | Introduction, mission & vision, why the platform exists, benefits, who it is for, the “your shelf” saved-courses panel |
| `/contact` | Contact | Contact details, quick answers, validated form with an in-page receipt |
| `*` | NotFound | Custom 404 — “That page took a different bridge.” |

Every link is a React Router link or `NavLink`: navigation never reloads the
browser, the current page is underlined in the masthead, and the notice strip,
masthead and footer stay mounted across routes. A `ScrollToTop` component resets
the scroll position on route change, and the route wrapper is keyed by pathname
so each page plays a short entrance transition.

`public/_redirects` (Netlify) and `vercel.json` (Vercel) rewrite unknown paths to
`index.html`, so a refresh on `/about` or `/contact` works in production too.

---

## Shared state — React Context API

`src/context/LearnerContext.jsx` exports `LearnerProvider` and `useLearner()`,
and holds two pieces of state that stay available on every route:

1. **Saved courses.** Each course card has a save button (`aria-pressed`) that
   toggles an ID in Context. The masthead badge, the hero's bookmark line and the
   About page's “Your shelf” panel all read the same array — save on Home and the
   About page already knows about it. You can also remove a course from About and
   watch the masthead badge update.
2. **Learner display name.** Defaults to `"Amara"`. The masthead greets
   `Hi, {name}`, the About copy addresses the learner by name and the contact
   receipt uses the first name.

Both are mirrored to `localStorage` (`skillbridge:learner-name`,
`skillbridge:saved-courses`) through `try/catch` helpers, so they survive a
refresh as well as a navigation. The context value is memoised, and `useLearner()`
throws a clear error if a component is rendered outside the provider.

---

## Design language

Deliberately different from the TaskFlow projects in `BASIC LEVEL/`.

| Token | Value | Role |
| --- | --- | --- |
| `--navy` | `#101B35` | Ink, masthead type, dark panels |
| `--blue` | `#3563E9` | The single accent: links, actions, numerals |
| `--lavender` | `#EEF0FF` | Icon tiles, soft washes |
| `--white` | `#FFFFFF` | Cards and tinted bands |
| `--paper` | `#F7F8FC` | Page background |

- **Fraunces** (serif, optical sizing) for headlines and numerals, **Inter** for
  interface and body copy — an editorial pairing rather than a generic SaaS look.
- Hairline rules, numbered section eyebrows (`01 — Featured categories`) and a
  strict left-aligned grid carry the layout; colour is used sparingly.
- Course cards lead with colour-block artwork and a level pill; the first card is
  a wide feature spanning two columns from the medium breakpoint up.
- Responsive at 560 / 960 / 1200 px: the masthead collapses to a burger panel
  (closes on route change and on `Escape`), grids reflow to a single column, and
  the contact aside stops being sticky.
- All motion is disabled under `prefers-reduced-motion: reduce`.

---

## Contact form

Front-end only — no backend, no network request, no fake account.

- **Validation:** name (required, ≥ 2 characters), email (required, shape check),
  message (required, ≥ 10 characters). Errors appear on blur, are re-checked live
  once a field is touched, set `aria-invalid`/`aria-describedby`, and submit
  focuses the first invalid field.
- **Success:** a valid submit calls `preventDefault()`, swaps the form for a
  `role="status"` receipt (“Thanks Amara — message received.”) and offers
  “Send another message”, which restores an empty form. No reload at any point.
- The name field is prefilled from Context.

---

## Project structure

```
Task 1/
├── index.html                  # Vite entry: title, meta, fonts, favicon
├── package.json
├── vite.config.js              # dev server, host/port, build output
├── vercel.json                 # SPA rewrite (Vercel)
├── public/_redirects           # SPA fallback (Netlify)
└── src/
    ├── main.jsx                # createRoot → BrowserRouter → LearnerProvider → App
    ├── App.jsx                 # shell, skip link, route table, transitions
    ├── index.css               # tokens + all styles (19 sections)
    ├── context/LearnerContext.jsx
    ├── data/catalog.js         # categories, courses, stats, copy
    ├── components/
    │   ├── Navbar.jsx          # notice strip, sticky masthead, drawer, badges
    │   ├── Footer.jsx
    │   ├── Logo.jsx            # bridge mark, solid + light tones
    │   ├── CourseCard.jsx      # colour-block art, meta, price, save toggle
    │   ├── CategoryCard.jsx
    │   ├── SectionHead.jsx     # numbered editorial heading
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

Checked in a headless DOM (jsdom) against the real component tree — **64
assertions passing, 0 console errors**:

- Home: exact headline, both CTAs, 6 category tracks, 6 course cards, feature card
  spanning, 3 reasons, 4 stats, 2 testimonials, CTA, active NavLink
- Context: save → masthead badge and hero line update; navigate to About → shelf
  lists the courses; remove on About → badge decrements
- Navigation: `/` → `/about` → `/contact` with no reload, correct active link,
  previous page unmounted; direct mounts of `/about` and `/contact` also verified
- Contact: prefill, three validation messages, `aria-invalid`, focus management,
  live error clearing, `preventDefault`, receipt, restore form
- 404 route, and no React console errors anywhere

`npm run build` completes with no errors (≈ 205 kB JS / 27 kB CSS before gzip).

---

## Deployment

Configs are in place, but **the app has not been deployed**:

- **Netlify** — `public/_redirects` → `/* /index.html 200`. Build `npm run build`,
  publish `dist`.
- **Vercel** — `vercel.json` rewrites all paths to `/index.html`; preset *Vite*.
- **Other hosts** — need the same SPA fallback to `index.html`.

Quick publish: `npx netlify deploy --prod --dir dist` (or drag `dist/` into the
Netlify dashboard).
