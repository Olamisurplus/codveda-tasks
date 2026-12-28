# TaskFlow SPA — Intermediate Level, Task 1

A polished single-page application for **TaskFlow**, a productivity platform for
students, freelancers and professionals.

Built with **React 18 + Vite + React Router DOM + Context API**.
Codveda Frontend Internship · Intermediate Level.

---

## Run it

```bash
cd "Task 1"
npm install
npm run dev        # → http://localhost:5173
```

Production build:

```bash
npm run build      # outputs to dist/
npm run preview    # serves the built app on http://localhost:4173
```

---

## Structure

```
Task 1/
├── index.html               # Vite entry HTML
├── package.json
├── vite.config.js
├── vercel.json              # SPA rewrite for Vercel
├── public/
│   └── _redirects           # SPA fallback for Netlify
└── src/
    ├── main.jsx             # React root + BrowserRouter + UserProvider
    ├── App.jsx              # routes, layout shell, page transitions
    ├── index.css            # design tokens + all component styles
    ├── context/
    │   └── UserContext.jsx  # shared profile state (+ localStorage)
    ├── components/
    │   ├── Navbar.jsx       # sticky nav, NavLink active states, mobile menu
    │   ├── Footer.jsx
    │   ├── Logo.jsx
    │   ├── FeatureCard.jsx
    │   ├── SectionHeading.jsx
    │   ├── DashboardPreview.jsx
    │   └── ScrollToTop.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```

---

## Pages

### Home
Hero with the headline **"Take Control of Your Time. Own Your Productivity."**,
supporting copy that greets the user by name, *Get Started* (→ Contact) and
*Learn More* (→ About) buttons, a decorative dashboard preview (stat tiles, task
list, progress ring, weekly chart), four feature cards, a statistics band and a
call-to-action panel.

### About
Mission statement, a "Since launch" metric card, three audience cards
(students, freelancers, small teams), a benefits checklist, and a **live
shared-state demo**: type a display name, save it, and watch the navbar and Home
page update.

### Contact
Validated form (name, email, message) with inline errors, focus/blur validation,
`preventDefault()` submission, and a success confirmation without a reload. The
name field is pre-filled from Context. Includes contact details and social links.

### 404
Custom Not Found page with recovery links, matched by a `path="*"` route.

---

## Routing

- `BrowserRouter` + `Routes` / `Route`
- Navigation uses `NavLink`, so the current page gets an `.is-active` style and
  `aria-current`
- Every navigation is client-side — **no full page reloads**
- `ScrollToTop` resets scroll on route change
- Page transitions: the routed content is keyed by `location.pathname`, so a
  short fade/slide replays on each change (disabled under `prefers-reduced-motion`)
- Deep links work on refresh in dev and preview. For production, `public/_redirects`
  (Netlify) and `vercel.json` (Vercel) rewrite all paths to `index.html`.

---

## State management

`src/context/UserContext.jsx` exposes:

| Value | Meaning |
|---|---|
| `name` | full display name |
| `firstName` | first word, used in greetings |
| `initials` | up to two initials |
| `setName` | updater used by the About page |

The provider lives above the router in `main.jsx`, so the value **survives route
changes**. It is mirrored to `localStorage` (`taskflow:user-name`) so a refresh
keeps the name. `useUser()` is a small custom hook that throws a clear error if a
component is used outside the provider.

---

## Design

| Token | Value |
|---|---|
| Background | `#0B1020` |
| Card | `#151D33` |
| Primary accent | `#8B5CF6` |
| Secondary accent | `#38BDF8` |
| Text | `#F8FAFC` |
| Muted text | `#94A3B8` |

Inter typography, soft gradients, rounded cards, subtle shadows, hover and focus
states, and a responsive layout (mobile-first breakpoints at 480 / 640 / 900 /
1200px). No horizontal overflow; the dashboard preview scales instead of
overflowing.

---

## Testing performed

- `npm install` and `npm run build` complete successfully
- Headless-DOM test run: **33 assertions passed**, covering all routes,
  client-side navigation, active nav state, Context updates surviving
  navigation, contact-form validation and success, the 404 route, and zero React
  console errors
- Manual checks in the browser at mobile, tablet and desktop widths

## Deployment

Not deployed. To publish:

- **Netlify:** build command `npm run build`, publish directory `dist`
  (`public/_redirects` is already included)
- **Vercel:** framework preset Vite (build `npm run build`, output `dist`);
  `vercel.json` provides the SPA rewrite so `/about` works on refresh
