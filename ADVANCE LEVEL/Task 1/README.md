# DevNest UI — a reusable React component library

**Codveda Web Development Internship · Advanced Level · Task 1**

DevNest UI is a small, themeable component library built with **React 18, Vite, plain CSS and
Storybook**. It ships 17 components on top of one token file, with a documented accessibility
contract: native semantics first, ARIA only where the platform falls short, real keyboard support,
visible focus, and colour contrast checked rather than assumed.

This folder also contains the demo site that shows every component in context, and the library build
that produces distributable files. **Nothing has been published to npm** — see
[Preparing the package](#7-preparing-the-package-not-published).

---

## 1. Quick start

```bash
cd "ADVANCE LEVEL/Task 1"
npm install
```

| Command | What it does | URL |
| --- | --- | --- |
| `npm run dev` | Demo site with every component | <http://localhost:5176> |
| `npm run storybook` | Storybook catalogue with docs for each component | <http://localhost:6006> |
| `npm run build` | Production build of the demo site → `dist-demo/` | — |
| `npm run preview` | Serves the demo build | <http://localhost:4176> |
| `npm run build:lib` | Library bundle → `dist/` (ES + UMD + CSS + maps) | — |
| `npm run build-storybook` | Static Storybook → `storybook-static/` | — |

Node 18+ is required (Vite 6). No other global tooling is needed.

---

## 2. What is in the box

| Group | Components |
| --- | --- |
| Actions | **Button** |
| Forms | **TextInput**, **EmailInput**, **PasswordInput**, **Textarea**, **Checkbox**, **Select** |
| Structure & navigation | **Navbar**, **Card**, **Pagination** |
| Feedback | **Alert**, **Modal**, **Spinner**, **ProgressBar**, **Badge** |
| Identity | **Avatar**, **Tooltip** |

Every component takes props — variants, sizes, labels, hints, errors, disabled/loading states,
callbacks — so they can be composed into real screens rather than dropped in as static markup. The
full prop tables live in Storybook (`Components → <name> → Docs`).

### Quick reference

```jsx
<Button variant="primary" size="md" loading={saving} iconRight={<ArrowIcon />}>
  Save changes
</Button>

<TextInput label="Workspace slug" hint="Lowercase letters and hyphens" error={error} required />

<Select label="Team" placeholder="Choose a team" options={[{ value, label }]} onChange={…} />

<Card eyebrow="Guide" title="Design tokens first" action={<Badge variant="success" dot>Merged</Badge>}
      footer={<Button size="sm" variant="ghost">Read</Button>}>
  Body content…
</Card>

<Alert variant="warning" title="Usage at 82%" dismissible>You have used 82% of this month's minutes.</Alert>

<Modal open={open} onClose={close} title="Create a project" footer={<Button>Create</Button>}>
  …
</Modal>
```

### Props at a glance

| Component | Key props |
| --- | --- |
| `Button` | `variant` (primary · secondary · outline · ghost · danger · success), `size` (sm · md · lg), `loading`, `disabled`, `fullWidth`, `iconLeft`, `iconRight`, `type`, forwards `ref` |
| `TextInput` / `EmailInput` / `PasswordInput` | `label`, `hint`, `error`, `size`, `required`, `optional`, `disabled`, `readOnly`, `hideLabel`, `leadingIcon`; `PasswordInput` adds a reveal toggle |
| `Textarea` | `label`, `hint`, `error`, `rows`, `maxLength`, `showCounter`, `size`, `required`, `optional` |
| `Checkbox` | `label`, `description`, `checked`, `defaultChecked`, `indeterminate`, `disabled` |
| `Select` | `label`, `options` (strings or `{ value, label }`), `placeholder`, `hint`, `error`, `size`, `disabled` |
| `Navbar` | `brand`, `brandHref`, `links[]`, `activeHref`, `actions`, `sticky`, `variant` (light · dark), `label` |
| `Card` | `eyebrow`, `title`, `subtitle`, `media`, `action`, `footer`, `variant` (elevated · outlined · flat), `padding`, `interactive`, `href` |
| `Badge` | `variant` (neutral · primary · success · warning · danger · solid), `size`, `dot`, `pill` |
| `Alert` | `variant` (info · success · warning · danger), `title`, `dismissible`, `onDismiss`, `action` |
| `Modal` | `open`, `onClose`, `title`, `description`, `footer`, `size`, `closeOnBackdrop`, `showClose`, `initialFocusRef` |
| `Avatar` | `src`, `name`, `size` (xs–xl), `shape`, `status` (online · away · busy · offline) |
| `Tooltip` | `content`, `position` (top · bottom · left · right), `delay`, `disabled` |
| `Spinner` | `size`, `tone`, `label`, `inline` |
| `ProgressBar` | `value`, `max`, `label`, `showValue`, `size`, `variant`, `indeterminate`, `hideLabel`, `valueText` |
| `Pagination` | `page`, `pageCount`, `onChange`, `siblingCount`, `showFirstLast`, `label` |

---

## 3. Project structure

```
ADVANCE LEVEL/Task 1/
├── .storybook/
│   ├── main.js              # stories glob, addon-essentials, autodocs
│   ├── preview.js           # backgrounds, controls, sidebar order, global autodocs tag
│   └── storybook.css        # docs-surface styling (not shipped)
├── public/
│   └── avatar-sample.svg    # demo asset used by the Avatar story
├── src/
│   ├── components/<Name>/
│   │   ├── <Name>.jsx       # the component
│   │   ├── <Name>.css       # its styles
│   │   ├── <Name>.stories.jsx
│   │   └── index.js         # default + named export
│   ├── lib/
│   │   ├── cx.js            # tiny class-name joiner
│   │   ├── icons.jsx        # inline SVG icons (aria-hidden)
│   │   └── InputBase.jsx    # shared label/hint/error/toggle internals
│   ├── styles/
│   │   ├── tokens.css       # ← the design system
│   │   ├── forms.css        # shared field scaffolding
│   │   └── demo.css         # demo-site chrome only
│   ├── stories/
│   │   ├── Tokens.jsx       # interactive token reference
│   │   ├── Tokens.css
│   │   └── Tokens.stories.jsx
│   ├── App.jsx              # demo site
│   ├── main.jsx             # demo entry
│   ├── index.css            # optional base layer (reset + type defaults)
│   ├── index.js             # ← public entry point (all exports)
│   └── Introduction.mdx     # Storybook landing page
├── index.html
├── vite.config.js           # demo build → dist-demo/, port 5176
├── vite.lib.config.js       # library build → dist/, React external
├── package.json
└── README.md
```

---

## 4. Design tokens

`src/styles/tokens.css` is the single source of truth. 95 custom properties cover colour,
typography, spacing, radii, shadows, motion and layout, and **no component hard-codes a colour** —
a grep for hex values finds them only in the token file.

```css
:root {
  /* brand */
  --dn-navy: #101b35;
  --dn-blue: #3563e9;
  --dn-blue-secondary: #6287f5;
  --dn-bg: #f7f8fc;
  --dn-white: #ffffff;
  --dn-text: #1c2740;
  --dn-muted: #75819a;         /* brand muted — large text, icons */
  --dn-muted-strong: #5b6780;  /* small muted copy — 5.3:1 on --dn-bg */
  --dn-success: #16a36a;
  --dn-warning: #e9a23b;
  --dn-danger: #dc4c4c;

  /* filled surfaces (brand hues are too light for white text) */
  --dn-danger-strong: #b93b3b;   /* 5.3:1 with white */
  --dn-success-strong: #0d7a4e;  /* 5.3:1 with white */
}
```

Type is **Inter** with **JetBrains Mono** for code, loaded in `index.html` and in Storybook.

### Theming

Override any token on `:root`, or scope a theme to a wrapper:

```css
[data-dn-theme="ocean"] {
  --dn-blue: #0f7ea8;
  --dn-blue-hover: #0c6a8d;
  --dn-blue-soft: #e5f4f9;
}
```

```jsx
<div data-dn-theme="ocean">…</div>
```

The ocean theme ships in `tokens.css` as a worked example.

### Contrast

Every pairing used in the library was measured, not eyeballed — 53 checks covering body copy,
muted copy, badges, alerts, buttons, form states, avatar tints, tooltips and the focus ring. All
pass WCAG AA (4.5:1 for text, 3:1 for non-text). Two deliberate decisions came out of that audit:

- The brand muted `#75819A` is only 3.7:1 on the app background, so it is reserved for large text
  and icons; small muted copy uses `#5B6780` (5.3:1).
- `#DC4C4C` and `#16A36A` cannot carry white text at AA, so filled buttons use the darker
  `--dn-danger-strong` / `--dn-success-strong`, while the brand hues remain for icons, dots and
  borders.

---

## 5. Accessibility

| Requirement | How it is met |
| --- | --- |
| Semantic HTML | `<button>`, `<label for>`, `<select>`, `<textarea>`, `<fieldset>/<legend>` where a group needs a name; the navbar is `<header>` + `<nav aria-label>`, the pagination is a `<nav>` |
| ARIA only when needed | `aria-invalid`, `aria-describedby`, `aria-expanded`, `aria-controls`, `aria-current`, `aria-pressed`, `aria-busy`, `aria-modal`, `aria-valuenow`. Decorative SVG and status dots are `aria-hidden` with visible-to-screen-readers text alongside |
| Keyboard | Every control is a native focusable; Escape closes the modal, tooltip and mobile nav; the tooltip opens on focus as well as hover |
| Focus management | The modal moves focus inside on open, traps Tab/Shift+Tab, and returns focus to the trigger on close; background scroll is locked and restored |
| Visible focus | A 2px blue outline or the 3px `--dn-shadow-focus` ring — never removed without a replacement |
| Labels | Inputs, textareas, selects and checkboxes are always associated with a label; hint and error share one `aria-describedby`, and the error replaces the hint |
| Live regions | `Spinner` announces through a polite live region; `Alert` uses `role="status"` and only escalates to `role="alert"` for danger |
| Contrast | 53 measured pairs, all AA or better (see above) |
| Motion | `prefers-reduced-motion` shortens transitions, stops the card lift and slows the spinner |

---

## 6. Storybook

```bash
npm run storybook        # http://localhost:6006
npm run build-storybook  # static site in storybook-static/
```

The catalogue is ordered **Introduction → Design tokens → Components**, with form controls grouped
under `Components/Form`. Every component has an autodocs page (description, prop table, examples)
plus stories for **default, variants, sizes, disabled, error/loading and interactive** states —
129 entries in total. `Introduction.mdx` explains the library and its accessibility rules; the
Design tokens page renders the palette, type scale, spacing, radii and elevation live.

---

## 7. Preparing the package (not published)

The package metadata, entry point and build are ready for distribution. **It has not been published
to npm and no registry credentials are involved anywhere in this project.**

```bash
npm run build:lib   # dist/devnest-ui.js, devnest-ui.umd.cjs, devnest-ui.css, tokens.css (+ maps)
npm pack            # devnest-ui-0.1.0.tgz
```

`package.json` highlights:

| Field | Value |
| --- | --- |
| `name` / `version` | `devnest-ui` / `0.1.0` |
| `main` | `./dist/devnest-ui.umd.cjs` |
| `module` | `./dist/devnest-ui.js` |
| `exports` | `.` → import/require, `./styles.css` → `./dist/devnest-ui.css`, `./tokens.css` → `./dist/tokens.css` |
| `files` | `dist`, `README.md` |
| `sideEffects` | `["**/*.css"]` (so bundlers keep the stylesheet) |
| `peerDependencies` | `react`, `react-dom` `^18 || ^19` |
| `prepublishOnly` | `npm run build:lib` |

React and React DOM stay external in the library build, so consumers keep a single copy of React.
Component CSS is emitted as one file (`devnest-ui.css`, 28 kB / 5.5 kB gzipped) and the token layer is
copied alongside it as `tokens.css` for projects that only want the variables.

### Consuming it

```bash
# from another project, without publishing
npm install ../devnest-ui-0.1.0.tgz
# or
npm install "file:../ADVANCE LEVEL/Task 1"
```

```jsx
import "devnest-ui/styles.css";
import { Button, Card, TextInput } from "devnest-ui";

export default function App() {
  return (
    <Card title="Hello" footer={<Button>Save</Button>}>
      <TextInput label="Name" placeholder="Ada" />
    </Card>
  );
}
```

`src/index.css` (the base reset and type defaults) is intentionally **not** bundled — a library
should not force global styles on its host. Copy it in, or set the same defaults yourself.

---

## 8. Demo site

`npm run dev` (port 5176) serves the demo: a branded intro, a sticky `Navbar`, a scroll-spy sidebar
for section navigation, and eight sections — Overview, Buttons, Form controls, Cards & badges,
Alerts & modals, Avatars & tooltips, Progress & paging, and Design tokens. Everything on the page is
built from the library, including the four dialogs and the working sign-up form (client-side
validation only; nothing is submitted anywhere).

The layout is responsive: two columns on desktop, a collapsible section menu below 900px, and
stacked cards below 560px.

---

## 9. Quality checks

- `npm run build` — demo build succeeds (187 kB JS / 59 kB gzipped, 41 kB CSS / 7.6 kB gzipped)
- `npm run build:lib` — library build succeeds (30 kB ESM / 19 kB UMD, 28 kB CSS)
- `npm run build-storybook` — 129 story entries built without errors
- Behaviour suite (jsdom, no browser needed): **154 assertions passing**, covering exports, prop →
  DOM mapping, label/description wiring, password reveal, indeterminate checkbox, alert roles and
  dismissal, modal focus trap / Escape / focus restore / scroll lock, tooltip focus + Escape, avatar
  fallback, progress ARIA values, pagination `aria-current` and disabled ends, navbar expand/collapse,
  and a full demo-page render including empty-form validation. Zero React warnings or errors
- Contrast + token audit: **53 colour pairs across both brand and semantic tokens, all passing AA**;
  no literal hex values outside `tokens.css`
- Package check: `npm pack` → 61.8 kB tarball (8 files), installed into a scratch app where all 17
  components import through both ESM and CJS, server-side rendering works, and `devnest-ui/styles.css`
  plus `devnest-ui/tokens.css` resolve
- Not deployed. Not published.

---

## 10. Browser support

Evergreen Chromium, Firefox and Safari. The library uses CSS custom properties, flex/grid,
`backdrop-filter` (as a progressive enhancement) and `:focus-visible` — no polyfills required for
current browsers.

## License

MIT.
