# Task 1 — Responsive Landing Page

**Codveda Frontend Internship · Basic Level · Task 1**

A fully responsive landing page for a fictional SaaS product ("Lumo"), built with
plain HTML, CSS and vanilla JavaScript — no frameworks, no build step, no dependencies.

---

## How to run

Open `index.html` directly in a browser, or serve the folder locally:

```bash
# from this folder
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Project structure

```
task1/
├── index.html      # semantic markup for every section
├── css/
│   └── style.css   # design tokens, layout, animations, media queries
├── js/
│   └── main.js     # navigation, scroll reveal, counters, form validation
└── README.md
```

---

## Requirement checklist

### 1. Essential sections

| Section | Where | Notes |
|---|---|---|
| Navigation bar | `<header class="site-header">` | Sticky, blurs on scroll, collapses to a hamburger menu on mobile |
| Hero section | `<section class="hero">` | Headline, sub-copy, two CTAs, product preview card |
| Features | `<section id="features">` | Six feature cards in a CSS Grid |
| Footer | `<footer class="site-footer">` | Brand blurb, three link columns, copyright bar |

Extras: stats band, "how it works" steps, pricing cards and a final CTA with a form.

### 2. Semantic HTML for accessibility and SEO

- Landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- Every section is labelled with `aria-labelledby` pointing at its heading
- One `<h1>`, then a strict `h2` → `h3` hierarchy (no skipped levels)
- Lists (`<ul>` / `<ol>`) for nav items, features, steps and footer links
- `skip-link` so keyboard users can bypass the navigation
- Hamburger button exposes `aria-expanded` + `aria-controls`; `Escape` closes it
- Decorative SVG/icons marked `aria-hidden="true"`; product preview given a text alternative
- `:focus-visible` outlines on every interactive element
- `<meta name="description">` plus Open Graph tags for SEO/social previews
- Form has a real `<label>`, and status messages use `role="status"` + `aria-live`

### 3. Flexbox and Grid for layout

- **Flexbox** — header bar, brand, buttons, hero CTAs, hero proof list, app task rows, footer bottom bar
- **Grid** — features (1 → 2 → 3 columns), steps (1 → 2 → 3), stats (2 → 4), pricing (1 → 2), footer columns
- `minmax(0, 1fr)` track sizing prevents grid blowout from long content

### 4. Mobile-first responsiveness

Base styles target phones; only `min-width` media queries add complexity:

| Breakpoint | Behaviour |
|---|---|
| Base (< 640px) | Single column, hamburger menu, stacked hero, full-width buttons |
| `≥ 640px` | Two-column features/steps/pricing, inline email form, multi-column footer |
| `≥ 900px` | Desktop nav replaces hamburger, two-column hero, three-column features, four-column stats |
| `≥ 1200px` | Larger feature padding and hero text |

Fluid type via `clamp()` and a `--gutter` custom property keep spacing sane at every width.

### 5. Smooth scrolling and animations

- `scroll-behavior: smooth` + `scroll-padding-top` so anchors don't hide under the sticky header
- `IntersectionObserver` scroll-reveal with a staggered cascade for grid children
- Animated statistic counters (`easeOutCubic`) triggered when scrolled into view
- Header gains a shadow after scrolling; nav link for the current section is highlighted
- Micro-interactions: button lift, feature card hover, product card straightens on hover
- **`prefers-reduced-motion: reduce` disables all animation** for users who ask for it

---

## Testing notes

Checked at 360 px (phone), 768 px (tablet), 1024 px and 1440 px (desktop):
no horizontal scroll, tap targets ≥ 44 px, the mobile menu closes on link click,
`Escape`, and when resizing into the desktop layout.

Lighthouse-relevant basics: no external requests (fonts and icons are inline or system),
so the page loads instantly and works offline.

---

## Notes for the reviewer

- The product name, copy and statistics are fictional demo content.
- The sign-up form validates the email in the browser and shows an inline message;
  it does not post to a server.
