# TaskFlow — Premium SaaS Landing Page (Basic Level)

A modern, fully responsive landing page for **TaskFlow**, a productivity platform for
students, freelancers and professionals.

Built with **HTML5, CSS3 and vanilla JavaScript** only — no frameworks, no build step,
no dependencies. Works directly with VS Code Live Server.

**Codveda Frontend Internship · Basic Level · Task 1**

---

## Files

```
index.html    # semantic markup for all sections
style.css     # design tokens, layout, components, animations, media queries
script.js     # navigation, smooth scroll, reveals, ripple, FAQ accordion
```

## Related

**Task 2** (the account registration form) lives in `../Task 2/`. This page's
*Get Started* buttons link to it, and the form links back here.

## Running it

- **VS Code:** right-click `index.html` → *Open with Live Server*
- **Or:** double-click `index.html`
- **Or terminal:** `python3 -m http.server 8000` → visit `http://localhost:8000`

---

## Sections

1. **Navigation bar** — logo, links (Home, Features, How It Works, About), *Get Started* button, hamburger menu below 900px
2. **Hero** — "Get More Done. Stress Less.", supporting copy, two CTAs, social proof, dashboard preview (stats, task list, progress ring, weekly chart)
3. **Features** — four cards: Smart Task Management, Deadline Tracking, Progress Monitoring, Productivity Insights
4. **How It Works** — three numbered steps
5. **About** — mission statement plus four key metrics
6. **FAQ** — accessible accordion (extra section)
7. **Call to action** — "Your Goals Deserve More Than Good Intentions." + *Start Your Journey*
8. **Footer** — logo, description, social icons, three link columns, copyright

## Design system

| Token | Value |
|---|---|
| Background (dark) | `#0B1020` |
| Card (dark) | `#151D33` |
| Background (light) | `#F5F7FC` |
| Card (light) | `#FFFFFF` |
| Primary accent | `#8B5CF6` |
| Secondary accent | `#38BDF8` |
| Text | `#F8FAFC` |
| Muted text | `#94A3B8` (dark) / `#52627A` (light) |

Typography is **Inter** (with a system-font fallback), gradients and soft shadows are
used sparingly, and cards use a subtle gradient hairline on hover.

## Dark & light mode

The page ships with **two themes** and a toggle in the header (sun / moon icon).

- **Dark** is the default (matches the design brief).
- **Light** remaps the same design tokens, so every component adapts — cards,
  dashboard preview, accordion, CTA panel and footer included.
- The choice is saved to `localStorage` (`taskflow-theme`) and restored on the
  next visit. A tiny inline script in `<head>` applies it **before first paint**,
  so there is no flash of the wrong theme.
- Visitors who have never chosen follow their OS setting
  (`prefers-color-scheme`), and live OS changes are respected too.
- The button exposes `aria-pressed` and an `aria-label` that names the mode it
  will switch to; the `<meta name="theme-color">` value updates with the theme.
- Colours were checked for WCAG AA contrast in **both** themes.

Toggle it in the browser, or from the console:

```js
document.documentElement.setAttribute("data-theme", "light"); // or "dark"
```

## JavaScript features

- Functional mobile menu — closes on link click, `Escape`, and on resize past 900px
- Smooth scrolling with sticky-header offset, plus focus management for keyboard users
- `IntersectionObserver` scroll reveals (once per element, then unobserved)
- Button ripple on click
- FAQ accordion — one answer at a time, `aria-expanded` / `aria-controls`
- Active nav link tracking
- Light / dark theme switch with saved preference
- Automatic footer year

## Responsiveness

Mobile-first, with breakpoints at **480px, 640px, 900px and 1200px**, plus a
`max-width: 359px` guard for the smallest phones.

Checked from **320px** up to large desktop: no horizontal overflow, no overlapping
text, and the dashboard preview reflows from stacked panels to a two-column
layout as space allows.

## Accessibility

- `header` / `nav` / `main` / `section` / `footer` landmarks, one `h1`, no skipped heading levels
- Skip link, visible focus rings, `aria-current` on the active nav link
- Decorative SVGs marked `aria-hidden`; the dashboard preview has a text alternative
- Colour contrast meets WCAG AA for body text on the dark background
- All motion respects `prefers-reduced-motion`
