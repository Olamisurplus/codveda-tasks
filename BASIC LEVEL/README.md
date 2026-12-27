# Basic Level

Codveda Frontend Internship — Basic Level tasks.

```
Basic Level/
├── Task 1/          # TaskFlow landing page (responsive, light/dark themes)
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
└── Task 2/          # TaskFlow account sign-up + sign-in
    ├── index.html   # Create account (interactive form)
    ├── login.html   # Sign in (demo account)
    ├── style.css    # shared by both pages
    ├── script.js    # registration logic
    └── login.js     # sign-in logic
```

Each task is a standalone project with its own `index.html`, `style.css` and
`script.js`. Open either `index.html` directly, or run a local server from this
folder and visit the task you want:

```bash
cd "Basic Level"      # adjust to your folder name
python3 -m http.server 8000
# Task 1            → http://localhost:8000/Task%201/index.html
# Task 2 (sign up)  → http://localhost:8000/Task%202/index.html
# Task 2 (sign in)  → http://localhost:8000/Task%202/login.html
```

Both tasks share the same TaskFlow design system (palette, type, radii, shadows).
The landing page's **Get Started** buttons link to the registration form, and the
form links back to the landing page — so the two run as one small site.

## Task 1 — Responsive landing page

Modern SaaS landing page: navigation, hero with dashboard preview, four feature
cards, how-it-works steps, about, FAQ accordion, call to action and footer.
Mobile-first, Flexbox + Grid, scroll reveals, and a light/dark theme toggle.

## Demo account

The sign-in page is checked in the browser against one demo account:

```
Email:    demo@taskflow.io
Password: Taskflow123
```

Use the **Use demo account** button on the page to fill both fields instantly,
then press **Sign In**. Wrong details show an inline error plus a short shake.

Task 1's **Get Started** buttons open the sign-in page, which links to the
registration page — and registration links back to sign-in.

## Task 2 — Interactive registration form

Account creation form with real-time validation, inline error messages, valid /
invalid field states, a password strength meter, show/hide password toggles,
confirm-password matching, submit validation with `preventDefault()`, and a
success modal with a reset option. Frontend demonstration only — nothing is sent
anywhere.
