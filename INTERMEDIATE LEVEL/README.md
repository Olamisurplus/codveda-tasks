# Intermediate Level

Codveda Frontend Internship — Intermediate Level tasks.

```
INTERMEDIATE LEVEL/
├── Task 1/          # SkillBridge — online learning SPA (React + Vite + Router + Context)
├── Task 2/          # SkillBridge — Explore Developers (React + Vite + GitHub REST API)
└── Task 3/          # SkillBridge — Learning Dashboard (React + Bootstrap 5.3)
```

All three Intermediate Level tasks are built.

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

---

## Task 3 — SkillBridge: Learning Dashboard (CSS frameworks)

A learning dashboard built with **React 18, Vite 6, Bootstrap 5.3 and Bootstrap
Icons**, re-skinned to the SkillBridge palette.

**What it does**

- Sticky Bootstrap navbar (brand, Dashboard, Explore Courses, My Learning,
  Categories, avatar dropdown) that collapses into a toggler panel on mobile
- “Welcome back, Adeola! 😊” banner (the name comes from the learner record in
  `src/data/courses.js`) with a weekly-goal progress panel and two primary
  actions
- Four statistic cards (Enrolled Courses, Completed Courses, Learning Hours,
  Current Streak) marked as demo data
- **Continue learning** shelf: course artwork, title, instructor, percentage,
  Bootstrap progress bar, Continue + details buttons, plus an enrolled
  `list-group`
- **Explore courses**: live search across titles, instructors and summaries;
  category chips with counts; level filter; live “13 of 13 courses” count; a
  friendly empty state with reset
- **Categories**: six cards that filter the catalogue and jump to it
- Course modal with description, outcomes, progress and a primary action —
  Escape, backdrop and close-button support, focus returned to the trigger
- Footer with brand, link columns, socials and copyright
- **Light and dark theme** via a navbar toggle: `data-bs-theme` for Bootstrap's
  own colour modes, brand tokens for everything custom, `localStorage`
  persistence, OS preference on first visit and a no-flash inline script

**Bootstrap done properly** — grid, navbar collapse, cards, badges, progress
bars, input groups, form-select, list groups, alerts, dropdown and modal all come
from Bootstrap; `src/index.css` only maps brand tokens onto Bootstrap's CSS
variables (`--bs-primary`, `--bs-body-bg`, `--bs-card-border-radius`,
`--bs-progress-*`, …) and adds the blocks Bootstrap has no component for.

**Files**

- `Task 3/src/data/courses.js` — 13 courses, 6 categories, learner, statistics
- `Task 3/src/components/` — `Navbar`, `WelcomeBanner`, `StatCard`, `CourseCard`,
  `CourseArt`, `CategoryCard`, `CategoryGrid`, `ExploreCourses`, `MyLearning`,
  `CourseModal`, `SectionHeading`, `Avatar`, `Brand`, `Footer`
- `Task 3/src/hooks/useTheme.js` — light/dark state and persistence
- `Task 3/src/App.jsx`, `Task 3/src/main.jsx`, `Task 3/src/index.css`
- `Task 3/README.md` — Bootstrap implementation notes, accessibility and tests

**Run it**

```bash
cd "Task 3"
npm install
npm run dev        # http://localhost:5175
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4175
```

Sample data only — no API, no persistence. Not deployed.
