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
└── Task 1/           # DevNest UI — React component library (Vite + Storybook)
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

### Task 1 — DevNest UI, a reusable React component library

A themeable component library built with **React 18, Vite, plain CSS and Storybook**, plus a demo
site that showcases every component in context.

- **17 components**, all prop-driven rather than static markup: Button; TextInput, EmailInput,
  PasswordInput, Textarea, Checkbox, Select; Navbar, Card, Pagination; Alert, Modal, Spinner,
  ProgressBar, Badge; Avatar, Tooltip
- **Design tokens** in one file (`src/styles/tokens.css`) — navy `#101B35`, blue `#3563E9`,
  secondary blue `#6287F5`, background `#F7F8FC`, text `#1C2740`, muted `#75819A`, success
  `#16A36A`, warning `#E9A23B`, danger `#DC4C4C`, Inter + JetBrains Mono, plus spacing, radii,
  shadows and motion. 95 custom properties; no component hard-codes a colour, and a scoped
  `data-dn-theme` block shows how to re-theme the library
- **Storybook** on `:6006` — Introduction and Design tokens pages, then every component with
  autodocs (description + prop table) and stories for default, variants, sizes, disabled,
  error/loading and interactive states; 129 entries, ordered in a clean sidebar
- **Accessibility**: semantic HTML first, ARIA only where native semantics fall short, keyboard
  support throughout, modal focus trap with Escape and focus restore, labelled inputs,
  `aria-current` / `aria-invalid` / `aria-live` states and visible focus rings. 53 measured contrast
  pairs pass WCAG AA — the brand muted `#75819A` is reserved for large text, with `#5B6780` for
  small copy, and filled danger/success buttons use darker `-strong` tints
- **Demo site** on `:5176`: branding and intro, scroll-spy sidebar navigation, and sections for
  buttons, forms, cards and badges, alerts and modals, avatars and tooltips, progress and paging,
  and the token reference — responsive from phone to desktop
- **npm-ready but not published**: `package.json` declares `main` / `module` / `exports` / `files` /
  `sideEffects` / React peer deps, `src/index.js` exports every component, and `npm run build:lib`
  produces `dist/devnest-ui.js`, `devnest-ui.umd.cjs` and `devnest-ui.css`. Nothing is uploaded to
  any registry
- Verified with a 154-assertion jsdom behaviour suite (props, labels, focus trap, Escape handling,
  focus restore, ARIA values, validation) and a contrast/token audit; demo, library and Storybook
  builds all succeed with no console errors. Not deployed

```bash
cd "ADVANCE LEVEL/Task 1"
npm install
npm run dev            # http://localhost:5176
npm run storybook      # http://localhost:6006
npm run build:lib      # distributable in dist/
```

Full documentation: `ADVANCE LEVEL/Task 1/README.md`.
