# SkillBridge — Explore Developers

**Codveda Frontend Internship · Intermediate Level · Task 2**
REST API integration — React + Vite + Fetch API + the GitHub REST API.

Search GitHub for developers by name, username or technology and browse **real
profiles**: avatar, name, bio, location, public repositories, followers,
following and a link to the account. Nothing on the page is hardcoded — every
card comes from a live API response.

---

## 1. What the feature does

| Behaviour | How it works |
| --- | --- |
| Search developers | `GET https://api.github.com/search/users?q=<term>&per_page=8` |
| Show full details | `GET https://api.github.com/users/<login>` for each of the 8 results |
| Debounced typing | 500 ms after you stop typing — no request per keystroke |
| Enter key | Submits immediately, skipping the debounce |
| Search button | Same as Enter (disabled while the field is empty or too short) |
| Clear button | Empties the field **and** the results, returning to the empty state |
| Results count | “Showing 8 of 12 345 developers for ‘react’” |
| Loading | Spinner label + eight shimmering skeleton cards |
| No results | Friendly message with the term that was searched |
| Errors | Red in-page panel with a **Try again** button |
| Rate limits | A 403 with `x-ratelimit-remaining: 0` becomes an explicit rate-limit message with the reset time |
| Stale responses | Every new search aborts the previous one with `AbortController`; a request counter discards any late response |

## 2. The API

Both calls are public and need no key. Requests send
`Accept: application/vnd.github+json`.

### Search

```
GET /search/users?q=react&per_page=8
```

Returns `{ total_count, incomplete_results, items[] }`. Search results only
contain a handful of fields (`login`, `avatar_url`, `html_url`, `type`, `id`),
so they are **not** enough for a profile card.

### Profile

```
GET /users/<login>
```

Returns the fields the cards display: `name`, `bio`, `location`, `company`,
`public_repos`, `followers`, `following`, `avatar_url`, `html_url`.

### Why both

The brief asks for name, bio, location, repositories, followers and following.
Only the profile endpoint has them — for example the search payload for
`reactjs` carries no `bio` or `followers` at all. `src/api/github.js` therefore
runs the search first, then enriches each of the 8 results with a profile
request in parallel (`Promise.allSettled`).

If a single profile request fails (a deleted account, or the core rate limit
running out mid-flight), **only that card** falls back to the search payload and
shows “—” for the missing numbers. The rest of the grid still renders.

### Rate limits (unauthenticated)

| Bucket | Limit | Applies to |
| --- | --- | --- |
| Search | **30 requests / minute** | `/search/users` |
| Core | **60 requests / hour** | `/users/<login>` |

Because every search costs **1 search request + 8 profile requests**, the app
guards the API in three ways:

1. **500 ms debounce** — typing “developer” is one request, not nine.
2. **One search at a time** — a new term aborts the request in flight, so
   abandoned searches stop costing quota.
3. **Rate-limit awareness** — `x-ratelimit-remaining`, `x-ratelimit-limit` and
   `x-ratelimit-reset` are read from the response. On `403`/`429` with an
   exhausted bucket the UI says when the window resets instead of pretending
   something broke.

Authenticated requests (a personal access token on a server) would raise the
search limit to 30/min and core to 5 000/hour, but that is deliberately **not**
done here: the task is a frontend-only integration and a token in client-side
code would be public.

## 3. Run it

```bash
cd "INTERMEDIATE LEVEL/Task 2"
npm install
npm run dev        # http://localhost:5174  (Task 1 uses 5173)
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4174
```

Requires Node 18+ (Node 20/22 recommended) for Vite 6. An internet connection is
needed while the app runs — it calls GitHub directly from the browser.

`public/_redirects` (Netlify) and `vercel.json` (Vercel) are included so the
static build serves correctly on either host. **The project has not been
deployed.**

## 4. Files

```
Task 2/
├── index.html                  Vite entry — title, meta, fonts, inline SVG favicon
├── package.json                react · react-dom · vite · @vitejs/plugin-react
├── vite.config.js              dev 5174, preview 4174
├── public/_redirects           Netlify SPA fallback
├── vercel.json                 Vercel config
└── src/
    ├── main.jsx                React root
    ├── App.jsx                 page layout + which state to render
    ├── index.css               design tokens and every style (14 sections)
    ├── api/github.js           fetch layer: search, profiles, rate limits, GitHubError
    ├── hooks/useDeveloperSearch.js
    │                           debounce, submit, abort, retry, clear, status machine
    └── components/
        ├── Header.jsx          sticky nav with the SkillBridge mark
        ├── SearchBar.jsx       input + Search + Clear, Enter handling
        ├── ResultsHeader.jsx   results count + “Clear results”
        ├── DeveloperCard.jsx   avatar, name, login, bio, location, stats, link
        ├── LoadingState.jsx    spinner label + 8 skeleton cards
        ├── ErrorMessage.jsx    failure panel, rate-limit variant, retry
        ├── EmptyState.jsx      pre-search invitation + suggestion chips
        ├── NoResults.jsx       “No developers found for …”
        ├── Footer.jsx          API attribution
        └── Icons.jsx           hand-written SVG icons (no icon library)
```

### How the state machine works

`useDeveloperSearch` keeps one `status`:

```
idle ──typing≥2──▶ (500ms) ──▶ loading ──▶ success | empty | error
  ▲                                            │
  └──────────────── clear ◀────────────────────┘
```

`App.jsx` renders exactly one branch per status: `EmptyState`, the “keep typing”
hint, `LoadingState`, `ErrorMessage`, `NoResults`, or the results grid.

Outdated responses are prevented twice over: `AbortController` cancels the
in-flight `fetch`, and a monotonically increasing `requestRef` id means a
response that still resolves is compared against the newest id and dropped.

## 5. Design

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#101B35` | headings, footer, primary text |
| Blue | `#3563E9` | brand, buttons, links, focus rings |
| Lavender | `#EEF0FF` | hero wash, icon tiles, badges |
| White | `#FFFFFF` | cards, header |
| Page background | `#F7F8FC` | body |

Rounded cards (22 px), soft shadows, subtle lift on hover, skeleton shimmer
while loading, and a responsive grid: 1 column on phones, 2 on tablets, 3 on
laptops and 4 on wide screens. Focus rings are visible, the search field is
labelled, states are announced with `aria-live`, and motion is reduced when the
OS asks for it.

SkillBridge keeps the identity established in Task 1 (Outfit + Inter Tight, the
same palette and the bridge mark) but this project is **completely
self-contained** — it shares no files, imports or components with Task 1 or with
the Basic Level.

## 6. Verification

- `npm run build` — succeeds (≈162 kB JS / 12.6 kB CSS, 52 kB gzip JS)
- Called the **real** GitHub API through `src/api/github.js`: 8 profiles
  returned for `react`, each with a live avatar, name, bio/location where the
  account has them, repo and follower counts, and a correct
  `https://github.com/<login>` URL; a nonsense term returns zero results
- 50 assertions in a headless DOM (jsdom, `fetch` stubbed) covering the empty
  state, debounce timing (no request before 500 ms), skeletons, card fields,
  Enter-key search, no-results, HTTP error, rate-limit message, retry, stale
  response ordering, clear, and suggestion chips — 0 console errors
- Class audit: every `className` used in the JSX has a matching CSS selector
- Dev server on port 5174 serves the app, the modules and the stylesheet without
  transform errors

## 7. Notes and limits

- Unauthenticated GitHub search is capped at 30 requests/minute and profile
  lookups at 60/hour. Heavy use will hit the message described above — that is
  GitHub's limit, not a bug.
- `name`, `bio`, `location` and `company` are genuinely optional on GitHub.
  Cards show “No bio on GitHub yet” and hide location/company lines rather than
  inventing values.
- Avatars load from `avatars.githubusercontent.com`; if one fails, the card
  falls back to initials.
- Only the first 8 matches are shown, per the brief's `per_page=8`. The total
  count in the header is GitHub's real `total_count`.
