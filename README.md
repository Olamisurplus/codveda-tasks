# Codveda Frontend Internship — Tasks

My submission repository for the **Codveda Technologies Frontend Internship**.

Work is organised by internship level. Each level folder holds that level's
project files directly (no per-task subfolders).

```
BASIC LEVEL/
├── Task 1/           # TaskFlow — responsive SaaS landing page
├── Task 2/           # TaskFlow — registration form + sign-in
└── Task 3/           # TaskFlow — basic DOM manipulation (counter)
INTERMEDIATE LEVEL/
└── Task 1/           # TaskFlow SPA (React + Vite + React Router)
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

### Task 1 — Single Page Application (React)

A polished TaskFlow SPA built with **React 18, Vite, React Router DOM and the
Context API**.

- Routes: `/` Home, `/about`, `/contact`, plus a custom 404
- Client-side navigation with `NavLink` (active states, no page reloads)
- Shared profile state in Context, persisted to `localStorage`, demonstrated by
  editing your display name on the About page and seeing the navbar and Home
  update
- Validated contact form with inline errors and an in-page success message
- Mobile-first responsive design in the TaskFlow palette with page transitions
- Deployment ready: `public/_redirects` for Netlify, `vercel.json` for Vercel

```bash
cd "INTERMEDIATE LEVEL/Task 1"
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```
