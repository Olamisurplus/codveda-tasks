# Intermediate Level

Codveda Frontend Internship — Intermediate Level tasks.

```
INTERMEDIATE LEVEL/
├── Task 1/          # SkillBridge — online learning SPA (React + Vite + Router + Context)
├── Task 2/          # not built yet
└── Task 3/          # not built yet
```

Only Task 1 is built. Task 2 and Task 3 are intentionally left empty until they
are assigned.

## Task 1 — SkillBridge (Single Page Application)

A complete React SPA for **SkillBridge**, a modern learning platform: mentor-led
courses that end in a project you can show.

**Stack:** React 18 · Vite 6 · React Router DOM 6 · Context API · JSX · CSS3
(no UI framework, no icon library — the icons are hand-written SVG components)

**Routes:** `/` Home · `/about` About · `/contact` Contact · `*` custom 404

**Highlights**

- Poster-style hero with the exact headline “Build Skills. Unlock Your
  Potential.”, **Get Started** and **Explore Courses**, plus three fanned
  course-preview cards with live progress bars
- Metrics strip, six category cards, six gradient course cards with rating,
  level, hours, learners and price
- “Why SkillBridge” reasons, a stats band, learner testimonials and a call to
  action banner
- About page covering the introduction, mission, vision, why the platform exists
  and the benefits of learning with SkillBridge, plus a live saved-course shelf
- Contact page with contact details, quick answers and a validated
  name/email/message form that shows a success receipt without reloading
- **Context API shared state:** saving a course on Home updates the header
  counter immediately and is listed on the About page (where it can also be
  removed, updating the counter); the learner's display name flows into the
  header greeting, the About shelf headline and the contact receipt; the theme
  (dark/light) is shared too. All persist to `localStorage`
- **Light and dark mode** with a navigation toggle, OS preference on first visit
  and a no-flash inline script
- Client-side navigation only — no full page reloads — plus a custom 404 and
  scroll restoration on route change
- Poster / paper-band design language — Outfit + Inter Tight — responsive
  from phone to desktop, with smooth hovers, page transitions and a
  `prefers-reduced-motion` fallback

**Files**

- `Task 1/index.html` — Vite entry (title, meta, fonts, favicon)
- `Task 1/package.json`, `Task 1/vite.config.js`
- `Task 1/src/main.jsx` — React root, `BrowserRouter`, `UserProvider`
- `Task 1/src/App.jsx` — layout shell, route table, page transitions
- `Task 1/src/pages/` — `Home.jsx`, `About.jsx`, `Contact.jsx`, `NotFound.jsx`
- `Task 1/src/components/` — `NavBar`, `Footer`, `Brand`, `CourseCard`,
  `CategoryCard`, `Heading`, `ScrollToTop`, `Icons`
- `Task 1/src/context/SessionContext.jsx` — shared name + saved courses
- `Task 1/src/data/catalog.js` — categories, courses, metrics, copy
- `Task 1/src/index.css` — design tokens and all styles
- `Task 1/public/_redirects`, `Task 1/vercel.json` — SPA redirects for Netlify / Vercel
- `Task 1/README.md` — full project documentation

**Run it**

```bash
cd "Task 1"
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4173
```

**Deployment:** `public/_redirects` (Netlify) and `vercel.json` (Vercel) are
included so client-side routes survive a refresh. `npm run build` succeeds.
The app has **not** been deployed.
