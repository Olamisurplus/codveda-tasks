# SkillBridge — Intermediate Task 1

A modern online-learning single page application for the **Codveda Technologies
Frontend Internship — Intermediate Level, Task 1**.

SkillBridge helps people discover skills, explore learning opportunities and grow
their careers. Working React app: real routing, real shared state, a validated
form, and a responsive interface with no UI framework or icon library.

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

`src/context/SessionContext.jsx` exports `SessionProvider` and `useSession()`.

Two slices live in Context and are available on every route:

1. **Saved courses.** Each course card has a save button (`aria-pressed`) that
   toggles the course ID. The navigation counter, the hero trust line and the
   About page saved list all read the same array — save on Home and About already
   knows; remove on About and the counter drops immediately.
2. **Learner display name.** Defaults to `"Amara"`. The navigation greets
   `Hi, {name}`, the hero opens with the learner's name, the About heading uses
   it, and the contact receipt signs off with it.

3. **Theme.** `"light"` or `"dark"`, written to `<html data-theme>` so the
   stylesheet swaps its surface tokens. The choice follows the OS preference on
   first visit, persists to `localStorage`, and stays applied across routes.

All slices are written to `localStorage` (`skillbridge:learner`,
`skillbridge:saved`, `skillbridge:theme`) through guarded helpers, so state
survives a refresh as well as a route change. The context value is memoised and
`useSession()` throws a clear error outside the provider.

### Dark / light mode

The toggle in the navigation switches theme instantly and is exposed as a real
button (`aria-pressed`, descriptive `aria-label`). An inline script in
`index.html` resolves the theme before first paint, so there is no flash of the
wrong palette. Dark mode redefines the surface tokens (`--paper`, `--white`,
`--lavender`, `--ink`, `--line`, shadows) and patches the few rules that use
literal colours — nav glass, hero wash, tags, code panels, the 404 wash and the
receipt tick.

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

- **Outfit** for display type, **Inter Tight** for body copy.
- Poster-style hero: centred display type over a lavender wash, with three
  fanned course cards (rotated, overlapping, gently spreading on hover) showing
  real progress bars — the product is demonstrated, not described.
- Six category cards with circular icon badges; a three-column course deck below.
- Course cards lead with gradient artwork, a level pill and a hover “Preview”
  affordance; rating, facts, price and a Context-backed save button below.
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
├── index.html                  # Vite entry: meta, fonts, favicon, no-flash theme script
├── package.json
├── vite.config.js              # dev server 5173, preview 4173, build output
├── vercel.json                 # SPA rewrite for Vercel
├── public/_redirects           # SPA fallback for Netlify
├── .env.example                # optional VITE_TASK2_URL for the Task 2 button
└── src/
    ├── main.jsx                # createRoot → BrowserRouter → SessionProvider → App
    ├── App.jsx                 # shell, skip link, route table, transitions
    ├── index.css               # tokens + all styles (22 sections, incl. theming)
    ├── context/SessionContext.jsx  # name, saved courses, theme (localStorage)
    ├── data/catalog.js         # categories, courses, metrics, copy
    ├── lib/taskTwo.js          # resolves the Intermediate Task 2 URL
    ├── components/
    │   ├── NavBar.jsx          # sticky nav, drawer, theme toggle, saved counter
    │   ├── Footer.jsx          # link columns, socials, Task 2 link
    │   ├── ProjectShowcase.jsx # Task 2 showcase: copy + preview + link out
    │   ├── Brand.jsx           # bridge mark, dark + light tones
    │   ├── CourseCard.jsx      # artwork, meta, price, save toggle
    │   ├── CategoryCard.jsx
    │   ├── Heading.jsx
    │   ├── ScrollToTop.jsx
    │   └── Icons.jsx           # inline SVG icon set (incl. Sun/Moon)
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```
---

## Hand-off to Task 2 (the “Open the project” card)

Intermediate **Task 2 — Explore Developers** is a separate React app with its
own dev server, so Task 1 links to it instead of importing it.

On the Home page, after the learner stories and before the closing call to
action, there is a **project showcase band**:

- Two-column white card on the page surface — copy on the left, a decorative
  preview of the Task 2 interface on the right
- Left: eyebrow “Built inside SkillBridge”, the title **Explore Developers** with
  a `Task 2` badge, a paragraph about live GitHub data, three ticked feature
  points, and the primary **Open the project** button (new tab, so this site
  stays open while you review it) with a small note about its dev server
- Right: a navy mock of the Task 2 screen — window dots, the brand mark, a
  search field showing a query with a blinking caret, two profile rows, a
  shimmering skeleton row and a green “Live results from api.github.com”
  footnote. Purely decorative (`aria-hidden`), so it stays honest: no fake
  developer data is announced to a screen reader
- Responsive: the preview stacks under the copy below 900px, and the button goes
  full width below 480px
- Fits the SkillBridge story — “every course ends in something you can show” —
  rather than sitting in the middle of the hero

The footer also carries a **Task 2 — Explore Developers** link on every page.

### How the URL is resolved

`src/lib/taskTwo.js` picks the target at runtime:

| Situation | Where the button goes |
| --- | --- |
| `VITE_TASK2_URL` is set | that URL, exactly |
| Local dev (this app on `:5173`) | `http://localhost:5174/` — Task 2's dev server |
| Local preview (`npm run preview`, `:4173`) | `http://localhost:4174/` |
| Hosted preview that puts the port in the hostname (`5173-xxx.host`) | the `5174-xxx.host` sibling |
| Anything else | `../Task%202/` (the sibling task folder) |

To review Task 2 locally, run **both** projects:

```bash
# terminal 1 — this app
cd "INTERMEDIATE LEVEL/Task 1" && npm run dev     # http://localhost:5173

# terminal 2 — Task 2
cd "INTERMEDIATE LEVEL/Task 2" && npm run dev     # http://localhost:5174
```

Then open <http://localhost:5173> and click **Open Task 2**.

For a deployment, set the environment variable before building:

```bash
VITE_TASK2_URL=https://your-task2-url.example.com npm run build
```

(see `.env.example`). Without it, the link falls back to the sibling folder.

---

## Verification

A headless DOM (jsdom) run against the real component tree passes **62
assertions with 0 console errors**:

- Home: exact headline, both CTAs, 3 hero preview cards, 4 metrics, 6 categories,
  6 course cards, 3 advantages, 2 learner voices, CTA, active nav link
- Context: save → header counter + hero line; navigate → About shelf lists the
  same courses; remove on About → counter decrements
- Routing: `/` → `/about` → `/contact` with no reload and correct active states;
  `/about` and `/contact` also verified by direct mount
- Contact: prefill, three validation messages, `aria-invalid`, focus management,
  live error clearing, `preventDefault`, receipt, restore
- 404 page, and no React console errors

`npm run build` completes cleanly: ≈ 202 kB JS / 27 kB CSS before gzip
(65 kB / 6 kB compressed).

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
