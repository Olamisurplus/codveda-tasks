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
├── Task 2/           # not built yet
└── Task 3/           # not built yet
ADVANCE LEVEL/        # (coming next)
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

Task 2 and Task 3 of the Intermediate Level have not been built yet.
