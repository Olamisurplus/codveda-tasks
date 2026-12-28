# Intermediate Level

Codveda Frontend Internship — Intermediate Level tasks.

```
Intermediate Level/
└── Task 1/          # TaskFlow SPA (React + Vite + React Router + Context)
```

## Task 1 — Single Page Application

A React single-page application for TaskFlow with three routed pages (Home,
About, Contact), a custom 404, shared state via the Context API, and a validated
contact form.

**Stack:** React 18 · Vite · React Router DOM · Context API · Lucide icons · CSS3

**Files**

- `Task 1/index.html` — Vite entry HTML
- `Task 1/package.json`, `Task 1/vite.config.js`
- `Task 1/src/main.jsx` — React root, BrowserRouter, UserProvider
- `Task 1/src/App.jsx` — route table, layout shell, page transitions
- `Task 1/src/pages/` — Home, About, Contact, NotFound
- `Task 1/src/components/` — Navbar, Footer, Logo, FeatureCard, SectionHeading,
  DashboardPreview, ScrollToTop
- `Task 1/src/context/UserContext.jsx` — shared profile state
- `Task 1/src/index.css` — design tokens and all styles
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
included so client-side routes survive a refresh. The app has not been deployed.
