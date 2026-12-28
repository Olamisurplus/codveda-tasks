# SkillBridge — Intermediate Task 1

A modern online-learning single page application built for the **Codveda
Technologies Frontend Internship — Intermediate Level, Task 1**.

SkillBridge helps people discover new skills, explore learning opportunities and
grow their careers. This project turns that idea into a fully functional React
SPA: real routing, real shared state, a validated form and a responsive,
custom-designed interface.

> **Deployed?** No. The app has not been published anywhere. The deployment
> configs are included so it can be deployed in one step (see *Deployment*).

---

## Stack

| Concern | Choice |
| --- | --- |
| UI library | React 18 |
| Build tool | Vite 6 |
| Routing | React Router DOM 6 (`BrowserRouter`, `Routes`, `NavLink`) |
| Shared state | React Context API (+ `localStorage` persistence) |
| Language | JavaScript (JSX) |
| Styling | Hand-written CSS3 — one stylesheet, token-driven |
| Icons | Hand-written inline SVG components (no icon dependency) |

Only three runtime dependencies: `react`, `react-dom`, `react-router-dom`.

---

## Run it locally

```bash
cd "INTERMEDIATE LEVEL/Task 1"
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # production build → dist/
npm run preview    # serve the production build → http://localhost:4173
```

---

## Routes

| Path | Page | What it contains |
| --- | --- | --- |
| `/` | Home | Hero (“Build Skills. Unlock Your Potential.”), featured categories, popular courses, Why SkillBridge + stats, closing CTA |
| `/about` | About | Introduction, mission & vision, why SkillBridge exists, learner benefits, saved-course summary |
| `/contact` | Contact | Contact details, name/email/message form with validation, in-page success message |
| `*` | NotFound | Custom 404 — “This lesson isn't on the curriculum” |

Navigation uses `NavLink`, so moving between pages never triggers a browser
reload, the active link is highlighted automatically, and the navbar stays
visible on every route. `public/_redirects` (Netlify) and `vercel.json` (Vercel)
make a direct refresh on `/about` or `/contact` work in production too.

A `ScrollToTop` component resets the scroll position on route change, and each
page is keyed by pathname so a short fade/rise transition plays on navigation.

---

## Shared state (Context API)

`src/context/UserContext.jsx` holds the state that must survive navigation:

- **Display name** — default `"Amara"`. The navbar greets `Hi, {name}` and the
  hero + contact success message reuse it.
- **Saved courses** — an array of course IDs. Any course card has a save button
  that writes to Context; the navbar badge and the About page card both read the
  same state, so a click on Home is instantly visible on About.

Both values are persisted to `localStorage`
(`skillbridge:learner-name`, `skillbridge:saved-courses`) inside `try/catch`
helpers, so the state survives a refresh as well as a route change. The context
value is memoised and `useUser()` throws a clear error if used outside the
provider.

---

## Project structure

```
Task 1/
├── index.html                  # Vite entry, fonts, favicon, meta
├── package.json
├── vite.config.js              # dev server, host/port, build output
├── vercel.json                 # SPA rewrite for Vercel
├── public/
│   └── _redirects              # SPA fallback for Netlify
└── src/
    ├── main.jsx                # createRoot → BrowserRouter → UserProvider → App
    ├── App.jsx                 # shell, skip link, routes, transitions, footer
    ├── index.css               # design tokens + all styles (17 sections)
    ├── context/
    │   └── UserContext.jsx     # shared name + saved courses
    ├── data/
    │   └── courses.js          # categories, courses, stats
    ├── components/             # reusable pieces
    │   ├── Navbar.jsx          # sticky nav, mobile drawer, saved badge
    │   ├── Footer.jsx
    │   ├── Logo.jsx            # bridge-arch mark, light/flat variants
    │   ├── CourseCard.jsx      # colour-block thumb, rating, price, save toggle
    │   ├── CategoryCard.jsx
    │   ├── SectionHeading.jsx
    │   ├── ScrollToTop.jsx
    │   └── Icons.jsx           # inline SVG icon set
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```

---

## Design system

SkillBridge has its own identity — deliberately nothing like the TaskFlow
projects in `BASIC LEVEL/` (which stay dark and green-free of this palette).

| Token | Value | Use |
| --- | --- | --- |
| `--navy` | `#101B35` | Headlines, navbar, dark panels |
| `--blue` | `#3563E9` | Primary actions, accents, active links |
| `--lavender` | `#EEF0FF` | Soft section tints, icon tiles |
| `--white` | `#FFFFFF` | Cards, surfaces |
| `--bg` | `#F7F8FC` | Page background |

Type is **Plus Jakarta Sans** for headings and **Inter** for body copy. Spacing,
radii and shadows all come from CSS custom properties.

Responsiveness: breakpoints at 480 / 640 / 900 / 1200 px. The navbar collapses
to a hamburger drawer (closes on route change, on `Escape` and when the viewport
grows back to desktop), and every grid degrades to a single column on phones.
All motion is wrapped in a `prefers-reduced-motion` block that disables it.

---

## Contact form behaviour

Frontend-only, no backend and no fake submission network call.

- **Validation:** name ≥ 2 characters, valid email pattern, message ≥ 10
  characters. Errors appear on blur and are re-checked live as you type; the
  first invalid field is focused on submit.
- **Success:** submitting a valid form calls `preventDefault()`, shows a
  `role="status"` success message (“Thanks {name} — your message is on its
  way...”), and clears the form — with no page reload.
- The name field is prefilled from the Context display name.

---

## Verification

Checked in a headless DOM (jsdom) run against the real component tree:
**39 assertions passing, 0 console errors.**

Covered: exact hero headline, both CTAs, 6 categories, 6 course cards, stats,
footer; save-a-course → navbar badge → navigation → About saved state; client
side route changes with correct active link and no reload; About sections;
contact prefill, three validation messages, `preventDefault`, success and form
reset; 404 route; no React warnings/errors.

`npm run build` also completes with no errors or warnings
(≈ 197 kB JS / 22.7 kB CSS before gzip).

---

## Deployment

Configs are already in place, but **the site has not been deployed**:

- **Netlify** — `public/_redirects` contains `/* /index.html 200`.
  Build command `npm run build`, publish directory `dist`.
- **Vercel** — `vercel.json` rewrites every path to `/index.html`;
  framework preset *Vite*.
- **GitHub Pages / other** — needs an equivalent SPA fallback to `index.html`.

To deploy on Netlify: drag the `dist/` folder onto the Netlify dashboard, or run
`npx netlify deploy --prod --dir dist` and select the project.
