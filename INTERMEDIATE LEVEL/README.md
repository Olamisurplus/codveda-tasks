# Intermediate Level

Codveda Frontend Internship — Intermediate Level tasks.

```
INTERMEDIATE LEVEL/
├── Task 1/          # SkillBridge — online learning SPA (React + Vite + Router + Context)
├── Task 2/          # SkillBridge — Explore Developers (React + Vite + GitHub REST API)
└── Task 3/          # not built yet
```

Tasks 1 and 2 are built. Task 3 is intentionally left empty until it is
assigned.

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

---

## Task 2 — SkillBridge: Explore Developers (REST API integration)

A focused React app that searches GitHub for developers and renders **live
profiles**. Heading: “Discover Developers Around the World”.

**Stack:** React 18 · Vite 6 · JSX · CSS3 · Fetch API · GitHub REST API
(no UI framework, no icon library, no Axios, no extra dependencies)

**What it does**

- Search field with **Search** and **Clear** buttons, debounced by 500 ms so
  typing does not fire a request per keystroke; **Enter** searches immediately
- Real API calls: `GET /search/users?q=<term>&per_page=8` then
  `GET /users/<login>` for each result, so every card can show name, bio,
  location, company, public repositories, followers, following and a link to
  the GitHub profile
- Results count (“Showing 8 of 12 345 developers for ‘react’”), suggestion
  chips before the first search, and a helpful empty state
- Skeleton cards while loading, a friendly no-results message, an error panel
  with **Try again**, and a dedicated **rate-limit** message that reads GitHub's
  `x-ratelimit-reset` header and says when the window reopens
- Old responses can never overwrite new ones: each search aborts the previous
  request with `AbortController` and a request id discards late arrivals
- Responsive card grid (1 / 2 / 3 / 4 columns), subtle hover lift, visible focus
  rings, `aria-live` states and a `prefers-reduced-motion` fallback

**Reaching Task 2 from Task 1**

Task 1's Home page ends with a **directory band** for “Explore Developers” —
written as one of SkillBridge's own features (mentors and graduates, live
profiles), with a decorative preview of the directory and an **Explore
developers** button. The footer repeats a plain **Explore Developers** link.
No task numbers or badges appear in the UI. The URL is resolved at runtime by
`Task 1/src/lib/taskTwo.js`: `VITE_TASK2_URL` if set, otherwise the Task 2 dev
server on `http://localhost:5174` when Task 1 runs on `:5173`, otherwise the
sibling `../Task 2/` folder. Run both projects to click through locally.

**Files**

- `Task 2/src/api/github.js` — the fetch layer (search, profiles, errors,
  rate-limit parsing)
- `Task 2/src/hooks/useDeveloperSearch.js` — debounce, submit, abort, retry,
  clear and the `idle · short · loading · success · empty · error` status machine
- `Task 2/src/components/` — `Header`, `SearchBar`, `ResultsHeader`,
  `DeveloperCard`, `LoadingState`, `ErrorMessage`, `EmptyState`, `NoResults`,
  `Footer`, `Icons`
- `Task 2/src/App.jsx`, `Task 2/src/main.jsx`, `Task 2/src/index.css`
- `Task 2/README.md` — full documentation, including the API and rate limits

**Run it**

```bash
cd "Task 2"
npm install
npm run dev        # http://localhost:5174
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4174
```

A network connection is required at runtime: the browser calls
`api.github.com` directly. Unauthenticated GitHub allows **30 search
requests/minute** and **60 core requests/hour**, so the debounce and the
one-search-at-a-time abort are functional, not cosmetic. The project has
**not** been deployed.
