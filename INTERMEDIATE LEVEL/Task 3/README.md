# SkillBridge — Learning Dashboard

**Codveda Web Development Internship · Intermediate Level · Task 3**
CSS frameworks — React + Vite + **Bootstrap 5.3** + Bootstrap Icons.

A learning dashboard for the SkillBridge brand: welcome banner, learning
statistics, a “continue where you stopped” shelf, a searchable course catalogue,
category browsing and a course details modal — all built on Bootstrap's grid and
components, re-skinned to the SkillBridge palette.

---

## 1. Run it

```bash
cd "INTERMEDIATE LEVEL/Task 3"
npm install
npm run dev        # http://localhost:5175  (Task 1 → 5173, Task 2 → 5174)
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4175
```

Node 18+ (20/22 recommended) for Vite 6. No API, no backend, no environment
variables — everything runs in the browser from a local dataset.

`public/_redirects`-style hosting files are not needed: the dashboard is a single
page with in-page navigation only. **The project has not been deployed.**

## 2. Where Bootstrap is used

Bootstrap is imported once, before the brand stylesheet, in `src/main.jsx`:

```js
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css"; // brand overrides — must come last
```

| Area | Bootstrap pieces |
| --- | --- |
| Navigation | `navbar navbar-expand-lg sticky-top`, `container`, `navbar-brand`, `navbar-toggler` + `collapse navbar-collapse` (React controls `.show`), `navbar-nav` / `nav-item` / `nav-link` with `.active`, `dropdown` + `dropdown-menu` for the avatar menu, `badge` for the enrolled count |
| Page layout | `container`, `row`, `col-*` breakpoints (`col-6 col-xl-3` for stats, `col-md-6 col-xl-4` for courses, `col-sm-6 col-lg-4` for categories), `g-3 g-lg-4` gutters |
| Cards | `card`, `card-body`, `card-header`, `h-100`, `list-group` / `list-group-flush` / `list-group-item` for the enrolled list and modal outcomes |
| Progress | `progress` + `progress-bar` with inline widths, `role="progressbar"` and `aria-valuenow` for each course |
| Forms | `form-label`, `input-group` + `input-group-text` + `form-control` (search), `form-select` (level filter) |
| Buttons | `btn`, `btn-primary`, `btn-outline-primary`, `btn-outline-secondary`, `btn-light`, `btn-outline-light`, `btn-sm`, `btn-lg`, `btn-link`, `btn-close` |
| Feedback | `alert` for the “no results” state and the dismissible confirmation, `badge` for levels, progress and counts |
| Modal | `modal`, `modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg`, `modal-content`, `modal-header` / `-body` / `-footer`, `modal-backdrop`, `btn-close` — rendered by React state, so no Bootstrap JS bundle is needed |
| Utilities | `d-flex`, `justify-content-between`, `align-items-center`, `flex-grow-1`, `gap-*`, `mt-auto`, `text-nowrap`, `position-absolute`, `visually-hidden`, … |

Bootstrap's **JavaScript bundle is deliberately not used**: the navbar collapse,
avatar dropdown, modal and alerts are driven by React state with the same
Bootstrap classes. That keeps one source of truth for UI state, avoids mixing
jQuery-era DOM plugins with React, and produces no console warnings.

## 3. Brand customisation

`src/index.css` starts with brand tokens and maps them onto Bootstrap's CSS
variables, so components inherit the look without SASS or a compile step:

```css
:root {
  --bs-primary: #3563e9;
  --bs-primary-rgb: 53, 99, 233;
  --bs-body-bg: #f7f8fc;
  --bs-body-color: #1c2740;
  --bs-secondary-color: #75819a;
  --bs-border-color: #e5e8f2;
  --bs-border-radius: 16px;
  --bs-border-radius-lg: 22px;
  --bs-font-sans-serif: "Inter", …;
  --bs-heading-color: #101b35;
}
```

Then component-level variables do the rest:

- **Buttons** — `--bs-btn-bg`, `--bs-btn-border-color`, `--bs-btn-hover-*` on
  `.btn-primary`, `.btn-outline-*`, `.btn-light`
- **Cards** — `--bs-card-border-radius`, `--bs-card-border-color`, `--bs-card-bg`
- **Progress** — `--bs-progress-height`, `--bs-progress-bg`, `--bs-progress-bar-bg`
- **Badges** — `--bs-badge-padding-x`, `--bs-badge-border-radius`, `--bs-badge-font-size`
- **Forms** — border colour, focus ring (`box-shadow: 0 0 0 3px rgba(53,99,233,.16)`)
- **Navbar / modals / dropdowns** — surface, border, radius and shadow overrides

| Token | Value | Use |
| --- | --- | --- |
| Deep navy | `#101B35` | headings, hero gradient, footer |
| Primary blue | `#3563E9` | buttons, links, active nav, progress |
| Soft lavender | `#EEF0FF` | active nav pill, badges, icon tiles |
| Light background | `#F7F8FC` | page surface |
| White | `#FFFFFF` | cards, navbar |
| Main text | `#1C2740` | body copy |
| Muted text | `#75819A` | secondary copy, meta |

Type is **Inter** (Google Fonts, with a system fallback stack), eight-weight
scale capped at 700/800 for headings.

## 4. Light and dark theme

The dashboard ships with both themes and a toggle in the navigation.

### How a surface is decided

Every surface reads a token, and the dark theme swaps the tokens — so no
component can be "forgotten":

| Token | Light | Dark | Used by |
| --- | --- | --- | --- |
| `--sb-bg` | `#F7F8FC` | `#0B1222` | page background |
| `--sb-surface` | `#FFFFFF` | `#141F36` | every `.card`, modal, dropdown, input |
| `--sb-surface-2` | `#F1F3FA` | `#1C2841` | hover fills, count pills |
| `--sb-band` | `#FFFFFF` | `#0E1728` | the “My Learning” band |
| `--sb-heading` | `#101B35` | `#EEF2FB` | headings, stat values, names |
| `--sb-copy` | `#48536B` | `#B9C5DA` | body copy inside cards |
| `--sb-muted` | `#5F6A83` | `#94A2BD` | meta text, helper copy |
| `--sb-line` / `-strong` | `#E5E8F2` / `#CCD4E5` | `#22304A` / `#31415F` | borders, rules |

- **Bootstrap colour modes** — the toggle sets `data-bs-theme="light|dark"` on
  `<html>`, so Bootstrap's own widgets (form-select arrow, close buttons,
  dropdowns, list groups, input placeholders) switch with no per-component
  patching
- **Brand rules** — `index.css` §17 adds ~30 targeted rules for the pieces that
  Bootstrap cannot theme for us: navbar glass, chips and their count pills,
  tinted icon tiles (opaque pastels → translucent glows), outline buttons,
  progress track, alerts, level badges, modal border/backdrop, footer
- **Persistence** — the choice is stored under `skillbridge:theme` in
  `localStorage` (the same key Task 1 uses, so the SkillBridge theme follows you
  between the projects)
- **First visit** — `prefers-color-scheme` is respected and an inline script in
  `index.html` applies the theme before first paint, so there is no flash
- **Toggle** — a real `<button>` with `aria-pressed`, a screen-reader label
  (“Switch to dark theme” / “Switch to light theme”), a sun or moon icon, and an
  icon-only mode below 576px. Focus ring comes from the global `:focus-visible`
  rule

### Checked, not assumed

A stylesheet resolver audits both themes in CI-style fashion (see §9): it
resolves the cascade and the `var()` chain for 22 surface/text pairs and reports
the contrast ratio of each. Dark mode is also scanned for any surface that stays
lighter than the threshold — the two remaining literal `#fff` fills are the count
pill inside an active blue chip and the level badge on dark artwork, both
intentional.

## 5. Feature checklist

- **Welcome section** — “Welcome back, Adeola! 😊” — a smiley that does a small
  hello tilt on load (`prefers-reduced-motion` respected), the greeting, the nav pill and
  the avatar menu all read the learner from `src/data/courses.js` (`LEARNER`), so
  changing the name in one place updates the whole dashboard), motivational copy,
  a weekly-goal panel with a Bootstrap progress bar, and two buttons (Explore
  courses / Continue learning)
- **Learning statistics** — four stat cards (Enrolled Courses, Completed Courses,
  Learning Hours, Current Streak) flagged as **demo data**
- **Continue learning** — six in-progress course cards with thumbnail, title,
  instructor, percentage, Bootstrap progress bar and a Continue button that
  confirms where the lesson resumes
- **My learning** — the same shelf plus a `list-group` of every enrolled course
  with its progress
- **Explore courses** — live search across titles, instructors and summaries;
  category chips with counts; level `form-select`; “13 of 13 courses” live count;
  a helpful empty state with a reset action
- **Categories** — six cards (Web Development, UI/UX Design, Data Science,
  Digital Marketing, Cybersecurity, Mobile Development); “Browse” filters the
  catalogue and jumps to it
- **Course modal** — full description, outcomes, meta, progress and a primary
  action; closes on Escape, backdrop click or the close button, and returns focus
  to the button that opened it
- **Footer** — brand block, three link columns, social icons, copyright
- **Light and dark theme** — toggle in the navbar, remembered between visits
  (details in §5)

All content comes from `src/data/courses.js` (13 courses, 6 categories). It is
**sample data for a front-end demo**, which is why the UI labels the statistics
as such.

## 6. Structure

```
Task 3/
├── index.html               Vite entry (title, meta, Inter, inline SVG favicon)
├── package.json             react · react-dom · bootstrap · bootstrap-icons · vite
├── vite.config.js           dev 5175, preview 4175
└── src/
    ├── main.jsx             Bootstrap CSS → icons → brand CSS → App
    ├── App.jsx              page composition, filters, modal state, notices
    ├── index.css            brand tokens + Bootstrap overrides (17 sections,
    │                        incl. §17 dark theme)
    ├── data/courses.js      courses, categories, learner, statistics
    ├── hooks/useTheme.js    light/dark state, localStorage, prefers-color-scheme
    └── components/
        ├── Navbar.jsx       brand, links, collapse, avatar dropdown
        ├── WelcomeBanner.jsx
        ├── StatCard.jsx
        ├── CourseCard.jsx   explore card and in-progress variant
        ├── CourseArt.jsx    gradient thumbnail (no remote images)
        ├── CategoryCard.jsx
        ├── CategoryGrid.jsx
        ├── ExploreCourses.jsx  search, chips, level filter, grid, empty state
        ├── MyLearning.jsx   continue shelf + enrolled list-group
        ├── CourseModal.jsx
        ├── SectionHeading.jsx
        ├── Avatar.jsx
        ├── Brand.jsx
        └── Footer.jsx
```

## 7. Responsive behaviour

| Width | What changes |
| --- | --- |
| ≥ 1200px | stats 4-up, courses 3-up, categories 3-up |
| 992–1199px | stats 2-up, courses 2-up, categories 3-up; full navbar |
| 768–991px | navbar collapses into the toggler panel; courses 2-up; stats 2-up |
| < 768px | course actions stretch, enrolled rows stack their progress bar, hero buttons go full width |
| < 576px | stats 2-up with smaller figures, category grid 1-up, shorter artwork, 2-column hero figures |

## 8. Accessibility

- Landmarks: `nav`, `main`, `footer`, plus a “Skip to dashboard content” link
- Every input has a real `<label>` (`course-search`, `level-filter`) and search
  help text wired through `aria-describedby`
- Nav links expose `aria-current="page"`; the collapse toggle exposes
  `aria-expanded` / `aria-controls`; category chips expose `aria-pressed`
- Progress bars carry `aria-valuenow` / `aria-valuemin` / `aria-valuemax` and a
  course-specific label
- The modal uses `role="dialog"`, `aria-modal`, `aria-labelledby`, closes on
  Escape, locks background scroll and restores focus to its trigger
- The theme toggle exposes `aria-pressed`, an accessible label and a `title`, and
  both themes keep the same contrast ratios (dark surfaces `#0A1120` / `#131E33`
  with `#E6ECFA` text)
- Notices use `role="status"`; decorative icons are `aria-hidden`, while artwork
  and avatars are labelled with `role="img"` + `aria-label` (there are no raster
  images to break, so no missing `alt` attributes)
- Visible focus ring on every interactive element (`:focus-visible`), contrast
  checked against the palette, and a `prefers-reduced-motion` block

## 9. Verification

- `npm run build` — succeeds (178 kB JS / 335 kB CSS, ~50 kB gzip CSS including
  Bootstrap and the icon font)
- **Theme resolution audit** — the stylesheet is resolved for both themes and
  **22 surface/text pairs** are checked (page, cards, band, navbar, modal,
  dropdown, inputs, chips, footer, theme pill): every pair passes **WCAG AA**
  (4.5:1 body, 3:1 large), every swapped token actually changes, and **no
  surface stays light in dark mode**
- **110 assertions** in a headless DOM (jsdom) — **86** for the dashboard and
  **24** for theming: navbar collapse and active states,
  avatar dropdown, exact greeting, four statistic cards, six progress cards with
  matching `aria-valuenow` values, enrolled list, search (including
  case-insensitive and instructor matches), category + level + search
  combinations, empty state and resets, category browsing, modal open/Escape/
  close/focus return/scroll lock, continue notice, landmarks and decorative-icon
  checks — **0 console errors**
- Class audit: every custom class used in JSX has a rule in `index.css`, and every
  tint/artwork/avatar variant the data can produce is styled
- Dev server on `:5175` serves the app, Bootstrap CSS, Bootstrap Icons and the
  modules without transform errors

## 10. Notes and limits

- Sample content only — no authentication, no persistence, no API. Progress and
  statistics are illustrative figures, labelled as demo data in the UI.
- Buttons that would open a player or a settings screen are intentionally inert
  (profile menu items are disabled) rather than pretending to work.
- The theme is a client-side preference only; there is no server-side theming.
- SkillBridge shares the identity of Tasks 1 and 2 (same palette, Inter Tight /
  Outfit typography family in spirit, bridge mark) but this project is
  self-contained: it imports nothing from the other tasks.
