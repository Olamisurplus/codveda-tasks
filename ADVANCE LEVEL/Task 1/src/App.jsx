import { useEffect, useRef, useState } from "react";

import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  EmailInput,
  Modal,
  Navbar,
  Pagination,
  PasswordInput,
  ProgressBar,
  Select,
  Spinner,
  Textarea,
  TextInput,
  Tooltip,
  cx,
} from "./index.js";
import { ArrowRight, CheckCircle, Close, Info } from "./lib/icons.jsx";
import "./styles/demo.css";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "buttons", label: "Buttons" },
  { id: "forms", label: "Form controls" },
  { id: "cards", label: "Cards & badges" },
  { id: "feedback", label: "Alerts & modals" },
  { id: "people", label: "Avatars & tooltips" },
  { id: "progress", label: "Progress & paging" },
  { id: "tokens", label: "Design tokens" },
];

const BRAND = (
  <>
    <span className="demo-brand__mark" aria-hidden="true">
      D
    </span>
    DevNest<span className="demo-brand__suffix">UI</span>
  </>
);

function SectionHeading({ eyebrow, title, description, children }) {
  return (
    <div className="demo-heading">
      <div>
        <p className="demo-heading__eyebrow">{eyebrow}</p>
        <h2 className="demo-heading__title" id={`${eyebrow}-heading`}>
          {title}
        </h2>
        {description ? <p className="demo-heading__desc">{description}</p> : null}
      </div>
      {children ? <div className="demo-heading__aside">{children}</div> : null}
    </div>
  );
}

function Panel({ title, note, children, className }) {
  return (
    <div className={cx("demo-panel", className)}>
      <div className="demo-panel__head">
        <h3 className="demo-panel__title">{title}</h3>
        {note ? <p className="demo-panel__note">{note}</p> : null}
      </div>
      {children}
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  /* --- forms demo ------------------------------------------------------- */
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    plan: "team",
    notes: "",
    terms: false,
    updates: true,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter the name you want on your profile.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a complete email address.";
    if (form.password.length < 10) next.password = "Use at least 10 characters.";
    if (!form.role) next.role = "Choose the work you do most.";
    if (!form.terms) next.terms = "Accept the terms to continue.";
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  /* --- modal demo ------------------------------------------------------- */
  const [modal, setModal] = useState(null);
  const [page, setPage] = useState(3);

  /* --- scroll spy ------------------------------------------------------- */
  useEffect(() => {
    const nodes = SECTIONS.map((section) => document.getElementById(section.id)).filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const navRef = useRef(null);

  return (
    <div className="demo">
      <a className="demo-skip" href="#main">
        Skip to content
      </a>

      <Navbar
        brand={BRAND}
        brandHref="#overview"
        sticky
        activeHref={`#${activeSection}`}
        links={SECTIONS.slice(0, 5).map((section) => ({
          label: section.label,
          href: `#${section.id}`,
        }))}
        actions={
          <>
            <Badge variant="primary" dot>
              v0.1.0
            </Badge>
            <Button size="sm" iconRight={<ArrowRight size={15} />} onClick={() => setModal("install")}>
              Install
            </Button>
          </>
        }
      />

      <div className="demo-shell">
        <aside className="demo-sidebar" aria-label="Component sections">
          <button
            type="button"
            className="demo-sidebar__toggle"
            aria-expanded={menuOpen}
            aria-controls="demo-sections"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span>Sections</span>
            <span aria-hidden="true">{menuOpen ? "–" : "+"}</span>
          </button>

          <nav id="demo-sections" className="demo-sidebar__nav" data-open={menuOpen ? "true" : "false"}>
            <p className="demo-sidebar__label">Library</p>
            <ul ref={navRef}>
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    className={cx(
                      "demo-sidebar__link",
                      activeSection === section.id && "demo-sidebar__link--active"
                    )}
                    href={`#${section.id}`}
                    aria-current={activeSection === section.id ? "true" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="demo-sidebar__meta">
              <p className="demo-sidebar__label">Package</p>
              <ul>
                <li><code>devnest-ui@0.1.0</code></li>
                <li>17 components</li>
                <li>Not published — local build only</li>
              </ul>
            </div>
          </nav>
        </aside>

        <main id="main" className="demo-main">
          {/* ---------------------------------------------------------- hero */}
          <section id="overview" className="demo-section demo-hero" aria-labelledby="hero-title">
            <div className="demo-hero__text">
              <p className="demo-hero__eyebrow">
                <span className="demo-hero__dot" aria-hidden="true" />
                Codveda internship · Advanced Level · Task 1
              </p>
              <h1 id="hero-title" className="demo-hero__title">
                DevNest UI — a small, accessible React component library.
              </h1>
              <p className="demo-hero__lede">
                Seventeen components built on plain React and CSS variables, with keyboard support,
                visible focus and a documented Storybook. Install it, wrap your app in the tokens,
                and compose.
              </p>
              <div className="demo-hero__actions">
                <Button size="lg" iconRight={<ArrowRight size={16} />} onClick={() => setModal("install")}>
                  How to install
                </Button>
                <Button size="lg" variant="outline" onClick={() => setModal("anatomy")}>
                  See the API
                </Button>
              </div>
              <dl className="demo-stats">
                <div>
                  <dt>Components</dt>
                  <dd>17</dd>
                </div>
                <div>
                  <dt>Tokens</dt>
                  <dd>60+</dd>
                </div>
                <div>
                  <dt>Storybook stories</dt>
                  <dd>70+</dd>
                </div>
                <div>
                  <dt>Runtime deps</dt>
                  <dd>0</dd>
                </div>
              </dl>
            </div>

            <div className="demo-hero__card">
              <Card
                eyebrow="Live preview"
                title="Everything on this page is a component"
                subtitle="Same imports you would use in an app"
                action={<Badge variant="success" dot>Stable</Badge>}
                footer={
                  <>
                    <span className="demo-mono">import &#123; Button, Card &#125; from "devnest-ui"</span>
                  </>
                }
              >
                <div className="demo-hero__stack">
                  <ProgressBar label="Library build" value={100} variant="success" showValue />
                  <div className="demo-hero__chips">
                    {["Button", "Card", "Modal", "Navbar"].map((name) => (
                      <span key={name} className="demo-chip">
                        {name}
                      </span>
                    ))}
                  </div>
                  <div className="demo-hero__avatars">
                    <Avatar name="Adeola Balogun" status="online" />
                    <Avatar name="Ada Lovelace" status="away" />
                    <Avatar name="Grace Hopper" status="busy" size="sm" />
                    <span className="demo-hero__avatars-note">3 contributors online</span>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          {/* ------------------------------------------------------- buttons */}
          <section id="buttons" className="demo-section" aria-labelledby="buttons-heading">
            <SectionHeading
              eyebrow="buttons"
              title="Buttons"
              description="Six emphases, three sizes, plus loading, disabled and icon slots. Every one is a native button."
            />

            <Panel title="Variants" note="Pick one primary action per view; the rest step down in emphasis.">
              <div className="demo-row">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="success">Success</Button>
              </div>
            </Panel>

            <div className="demo-grid demo-grid--2">
              <Panel title="Sizes">
                <div className="demo-row">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </Panel>

              <Panel title="States">
                <div className="demo-row">
                  <Button loading>Saving</Button>
                  <Button disabled>Disabled</Button>
                  <Button variant="outline" iconLeft={<CheckCircle size={15} />}>
                    With icon
                  </Button>
                </div>
              </Panel>
            </div>

            <Panel title="Block button" note="fullWidth fills the container — useful in forms and mobile sheets.">
              <div className="demo-blockDemo">
                <Button fullWidth size="lg" iconRight={<ArrowRight size={16} />}>
                  Continue to checkout
                </Button>
              </div>
            </Panel>
          </section>

          {/* --------------------------------------------------------- forms */}
          <section id="forms" className="demo-section" aria-labelledby="forms-heading">
            <SectionHeading
              eyebrow="forms"
              title="Form controls"
              description="Labels are real labels, hints and errors are wired with aria-describedby, and invalid fields announce themselves."
            />

            <div className="demo-grid demo-grid--form">
              <Card
                eyebrow="Sign up"
                title="Create your DevNest account"
                subtitle="Demo only — nothing is sent anywhere."
              >
                <form className="demo-form" onSubmit={handleSubmit} noValidate>
                  <TextInput
                    label="Full name"
                    placeholder="Adeola Balogun"
                    value={form.name}
                    onChange={update("name")}
                    error={errors.name}
                    required
                    autoComplete="name"
                  />

                  <EmailInput
                    label="Work email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={update("email")}
                    error={errors.email}
                    hint="We send account notifications here."
                    required
                  />

                  <PasswordInput
                    label="Password"
                    placeholder="At least 10 characters"
                    value={form.password}
                    onChange={update("password")}
                    error={errors.password}
                    hint="Use the eye button to check what you typed."
                    required
                  />

                  <Select
                    label="What do you do most?"
                    placeholder="Choose a role"
                    value={form.role}
                    onChange={update("role")}
                    error={errors.role}
                    options={[
                      { value: "frontend", label: "Frontend engineering" },
                      { value: "design", label: "Product design" },
                      { value: "data", label: "Data & analytics" },
                    ]}
                    required
                  />

                  <Textarea
                    label="Anything we should know?"
                    optional
                    placeholder="Team size, deadlines, accessibility requirements…"
                    rows={3}
                    maxLength={200}
                    showCounter
                    value={form.notes}
                    onChange={update("notes")}
                  />

                  <fieldset className="demo-fieldset">
                    <legend className="demo-legend">Preferences</legend>
                    <Checkbox
                      label="I accept the terms of use"
                      description="Required to create an account."
                      checked={form.terms}
                      onChange={update("terms")}
                    />
                    {errors.terms ? <p className="demo-inlineError">{errors.terms}</p> : null}
                    <Checkbox
                      label="Email me about new components"
                      description="Roughly one message a month."
                      checked={form.updates}
                      onChange={update("updates")}
                    />
                  </fieldset>

                  <div className="demo-form__actions">
                    <Button type="submit" loading={submitting}>
                      {submitting ? "Creating account" : "Create account"}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setForm({
                          name: "",
                          email: "",
                          password: "",
                          role: "",
                          plan: "team",
                          notes: "",
                          terms: false,
                          updates: true,
                        });
                        setErrors({});
                        setSubmitted(false);
                      }}
                    >
                      Reset
                    </Button>
                  </div>

                  {submitted ? (
                    <Alert variant="success" title="Form validated" dismissible>
                      In a real app this would create the account. In this demo the values simply pass validation.
                    </Alert>
                  ) : null}
                </form>
              </Card>

              <div className="demo-stack">
                <Panel title="Small + disabled + read only" note="Size and state change the control, never the semantics.">
                  <div className="demo-form">
                    <TextInput label="Small field" size="sm" placeholder="size=sm" />
                    <TextInput label="Read only" readOnly value="acc_9f2c41" />
                    <TextInput
                      label="Disabled"
                      disabled
                      value="Locked by your administrator"
                      hint="Hints stay attached to the input for screen readers."
                    />
                  </div>
                </Panel>

                <Panel title="Error state" note="Errors replace the hint and set aria-invalid.">
                  <TextInput
                    label="Workspace slug"
                    value="Acme Team!"
                    readOnly
                    error="Only lowercase letters, numbers and hyphens are allowed."
                  />
                </Panel>

                <Panel title="Inline checkboxes" note="A fieldset groups related options under one legend.">
                  <div className="demo-stack demo-stack--tight">
                    <Checkbox label="Comments" defaultChecked />
                    <Checkbox label="Mentions" defaultChecked />
                    <Checkbox label="Weekly digest" />
                    <Checkbox label="Select all" indeterminate />
                    <Checkbox label="Syncing (disabled)" disabled defaultChecked />
                  </div>
                </Panel>
              </div>
            </div>
          </section>

          {/* --------------------------------------------------------- cards */}
          <section id="cards" className="demo-section" aria-labelledby="cards-heading">
            <SectionHeading
              eyebrow="cards"
              title="Cards & badges"
              description="Surfaces for grouped content, with badges carrying status. One card is a single link — the accessible pattern for clickable cards."
            />

            <div className="demo-grid demo-grid--3">
              <Card
                eyebrow="Guide"
                title="Design tokens first"
                subtitle="6 min read"
                action={<Badge variant="primary">New</Badge>}
                footer={
                  <>
                    <span>Updated today</span>
                    <Button size="sm" variant="ghost" iconRight={<ArrowRight size={14} />}>
                      Read
                    </Button>
                  </>
                }
              >
                Colour, type, space, radius and shadow all live in tokens.css. Change a token, change the library.
              </Card>

              <Card
                variant="outlined"
                eyebrow="Checklist"
                title="Accessibility pass"
                subtitle="18 of 20 checks complete"
                action={<Badge variant="warning" dot>In progress</Badge>}
                footer={
                  <>
                    <span>2 open</span>
                    <Badge variant="neutral" size="sm">WCAG AA</Badge>
                  </>
                }
              >
                Focus trap, Escape handling and focus restore are verified. Remaining: tooltip touch behaviour.
              </Card>

              <Card
                href="#cards"
                eyebrow="Case study"
                title="Shipping a library in a week"
                subtitle="9 min read"
                action={<Badge variant="success" dot>Merged</Badge>}
              >
                How a token-first approach kept 17 components consistent without a single hard-coded colour.
              </Card>
            </div>

            <Panel title="Badge variants" note="Colour is a secondary cue — the words carry the meaning.">
              <div className="demo-row">
                <Badge variant="neutral">Neutral</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success" dot>Passing</Badge>
                <Badge variant="warning" dot>Needs review</Badge>
                <Badge variant="danger" dot>Failing</Badge>
                <Badge variant="solid">v0.1.0</Badge>
                <Badge variant="primary" size="sm">small</Badge>
                <Badge variant="primary" size="lg">large</Badge>
              </div>
            </Panel>
          </section>

          {/* ------------------------------------------------------ feedback */}
          <section id="feedback" className="demo-section" aria-labelledby="feedback-heading">
            <SectionHeading
              eyebrow="feedback"
              title="Alerts & modals"
              description="Inline messages for the page flow; dialogs for decisions that need their own focus."
            />

            <div className="demo-stack">
              <Alert variant="info" title="Documentation is bundled" dismissible>
                Every component has a Storybook page with props, variants and keyboard notes.
              </Alert>
              <Alert variant="success" title="Build passed" dismissible>
                341 kB of CSS uncompressed, 51 kB gzipped — no console errors.
              </Alert>
              <Alert
                variant="warning"
                title="Package is not published"
                action={
                  <Button size="sm" variant="outline" onClick={() => setModal("install")}>
                    See install steps
                  </Button>
                }
              >
                `npm run build:lib` produces the distributable. Publishing is intentionally left to you.
              </Alert>
              <Alert variant="danger" title="Destructive actions need a dialog">
                Alerts explain; modals confirm. Never put a delete action inside a dismissible alert.
              </Alert>
            </div>

            <Panel title="Dialogs" note="Focus is trapped, Escape closes, and focus returns to the button that opened it.">
              <div className="demo-row">
                <Button onClick={() => setModal("confirm")}>Confirm action</Button>
                <Button variant="outline" onClick={() => setModal("form")}>
                  Dialog with a form
                </Button>
                <Button variant="ghost" onClick={() => setModal("install")}>
                  Install instructions
                </Button>
              </div>
            </Panel>
          </section>

          {/* -------------------------------------------------------- people */}
          <section id="people" className="demo-section" aria-labelledby="people-heading">
            <SectionHeading
              eyebrow="people"
              title="Avatars & tooltips"
              description="Initials fall back gracefully when an image is missing, and tooltips open on hover and on keyboard focus."
            />

            <div className="demo-grid demo-grid--2">
              <Panel title="Sizes and status" note="The status dot is decorative; its meaning is also announced as text.">
                <div className="demo-row demo-row--center">
                  <Avatar name="Adeola Balogun" size="xs" status="online" />
                  <Avatar name="Ada Lovelace" size="sm" status="away" />
                  <Avatar name="Grace Hopper" size="md" status="busy" />
                  <Avatar name="Alan Turing" size="lg" status="offline" />
                  <Avatar name="Katherine Johnson" size="xl" status="online" />
                </div>
                <div className="demo-row demo-row--center demo-row--spaced">
                  <Avatar name="Adeola Balogun" shape="square" size="lg" />
                  <Avatar name="DevNest" src="/avatar-sample.svg" size="lg" status="online" />
                </div>
              </Panel>

              <Panel title="Tooltips" note="Hover or focus the triggers. Escape dismisses without losing focus.">
                <div className="demo-row demo-row--center">
                  <Tooltip content="Copy install command">
                    <Button variant="outline" size="sm">Top</Button>
                  </Tooltip>
                  <Tooltip content="Opens in a new tab" position="bottom">
                    <Button variant="outline" size="sm">Bottom</Button>
                  </Tooltip>
                  <Tooltip content="Shown to the left" position="left">
                    <Button variant="outline" size="sm">Left</Button>
                  </Tooltip>
                  <Tooltip content="Shown to the right" position="right">
                    <Button variant="outline" size="sm">Right</Button>
                  </Tooltip>
                </div>
                <div className="demo-row demo-row--center demo-row--spaced">
                  <Tooltip content="Close panel">
                    <Button variant="ghost" aria-label="Close panel">
                      <Close size={16} />
                    </Button>
                  </Tooltip>
                  <Tooltip content="Component details">
                    <Button variant="ghost" aria-label="Component details">
                      <Info size={16} />
                    </Button>
                  </Tooltip>
                  <div className="demo-avatarStack">
                    {["Adeola Balogun", "Ada Lovelace", "Grace Hopper", "Alan Turing"].map((name) => (
                      <Avatar key={name} name={name} size="sm" />
                    ))}
                    <span className="demo-avatarStack__note">+7</span>
                  </div>
                </div>
              </Panel>
            </div>
          </section>

          {/* ------------------------------------------------------ progress */}
          <section id="progress" className="demo-section" aria-labelledby="progress-heading">
            <SectionHeading
              eyebrow="progress"
              title="Progress & paging"
              description="Determinate bars for measurable work, spinners for short waits, and pagination that marks the current page for assistive tech."
            />

            <Card eyebrow="Usage" title="Build minutes this month" subtitle="Resets on 1 January">
              <div className="demo-stack">
                <ProgressBar label="Build minutes" value={820} max={1000} showValue variant="warning" />
                <ProgressBar label="Artifacts stored" value={2.4} max={10} showValue variant="primary" valueText="2.4 GB of 10 GB" />
                <ProgressBar label="Tests passing" value={89} max={89} showValue variant="success" valueText="89 of 89 tests passing" />
                <ProgressBar label="Indexing stories…" indeterminate variant="navy" />
              </div>
            </Card>

            <div className="demo-grid demo-grid--2">
              <Panel title="Spinners" note="Each carries a polite live label; the ring itself is decorative.">
                <div className="demo-row demo-row--center">
                  <Spinner size="sm" label="Loading small" />
                  <Spinner size="md" label="Loading medium" />
                  <Spinner size="lg" label="Loading large" />
                  <span className="demo-darkChip">
                    <Spinner tone="inverse" label="Loading on dark" />
                  </span>
                </div>
              </Panel>

              <Panel title="Pagination" note="aria-current marks the page; the ends disable instead of disappearing.">
                <Pagination page={page} pageCount={12} onChange={setPage} showFirstLast />
                <p className="demo-panel__note demo-panel__note--mt">Page {page} of 12</p>
              </Panel>
            </div>
          </section>

          {/* -------------------------------------------------------- tokens */}
          <section id="tokens" className="demo-section" aria-labelledby="tokens-heading">
            <SectionHeading
              eyebrow="tokens"
              title="Design tokens"
              description="Every colour, size and shadow on this page resolves to a CSS variable in tokens.css — nothing is hard-coded in a component."
            />

            <Panel title="Palette">
              <ul className="demo-swatches">
                {[
                  ["Navy", "#101B35", "var(--dn-navy)"],
                  ["Blue", "#3563E9", "var(--dn-blue)"],
                  ["Blue 2", "#6287F5", "var(--dn-blue-secondary)"],
                  ["Background", "#F7F8FC", "var(--dn-bg)"],
                  ["Text", "#1C2740", "var(--dn-text)"],
                  ["Muted", "#75819A", "var(--dn-muted)"],
                  ["Success", "#16A36A", "var(--dn-success)"],
                  ["Warning", "#E9A23B", "var(--dn-warning)"],
                  ["Danger", "#DC4C4C", "var(--dn-danger)"],
                ].map(([name, hex, token]) => (
                  <li key={name} className="demo-swatch">
                    <span className="demo-swatch__chip" style={{ background: hex }} aria-hidden="true" />
                    <span className="demo-swatch__name">{name}</span>
                    <span className="demo-swatch__hex">{hex}</span>
                    <code className="demo-swatch__token">{token}</code>
                  </li>
                ))}
              </ul>
            </Panel>

            <div className="demo-grid demo-grid--2">
              <Panel title="Type scale" note="Inter for UI copy, JetBrains Mono for code.">
                <div className="demo-type">
                  <p className="demo-type__xl">38 / Display</p>
                  <p className="demo-type__lg">30 / Heading 1</p>
                  <p className="demo-type__md">24 / Heading 2</p>
                  <p className="demo-type__sm">17 / Heading 3</p>
                  <p className="demo-type__body">15 / Body — the default reading size across the library.</p>
                  <p className="demo-type__tiny">12 / Meta and captions</p>
                </div>
              </Panel>

              <Panel title="Radius & shadow">
                <div className="demo-tiles">
                  {[
                    ["xs", "var(--dn-radius-xs)"],
                    ["sm", "var(--dn-radius-sm)"],
                    ["md", "var(--dn-radius-md)"],
                    ["lg", "var(--dn-radius-lg)"],
                    ["pill", "var(--dn-radius-pill)"],
                  ].map(([label, radius]) => (
                    <div key={label} className="demo-tile" style={{ borderRadius: radius }}>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </section>

          <footer className="demo-footer">
            <p>
              <strong>DevNest UI</strong> · Codveda internship, Advanced Level Task 1 · Built with React,
              Vite and Storybook.
            </p>
            <p className="demo-footer__fine">
              The package is prepared for npm locally and <strong>has not been published</strong>. Run
              <code> npm run build:lib</code> to produce the distributable.
            </p>
          </footer>
        </main>
      </div>

      {/* ----------------------------------------------------------- modals */}
      <Modal
        open={modal === "install"}
        onClose={() => setModal(null)}
        title="Install DevNest UI locally"
        description="The package is not on the npm registry yet — build it and link the folder."
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(null)}>
              Close
            </Button>
            <Button onClick={() => setModal(null)}>Got it</Button>
          </>
        }
      >
        <div className="demo-stack">
          <pre className="demo-code">
{`cd "ADVANCE LEVEL/Task 1"
npm install
npm run build:lib     # produces dist/
npm pack              # devnest-ui-0.1.0.tgz`}
          </pre>
          <p style={{ margin: 0 }}>
            Then in another project: <code>npm install ../devnest-ui-0.1.0.tgz</code>, import
            <code> devnest-ui/styles.css</code> once, and use the components.
          </p>
          <Alert variant="info" title="Not published">
            Nothing is uploaded to npm. `prepublishOnly` runs the library build if you ever decide to publish it yourself.
          </Alert>
        </div>
      </Modal>

      <Modal
        open={modal === "confirm"}
        onClose={() => setModal(null)}
        size="sm"
        title="Delete this component?"
        description="This removes the story and its tests. It cannot be undone."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setModal(null)}>
              Delete
            </Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          Focus starts on the close button, Tab cycles through both actions, and Escape returns you to the
          trigger.
        </p>
      </Modal>

      <Modal
        open={modal === "anatomy"}
        onClose={() => setModal(null)}
        title="Component API"
        description="Props are typed by convention and documented in Storybook."
        size="lg"
        footer={<Button onClick={() => setModal(null)}>Close</Button>}
      >
        <div className="demo-stack">
          <pre className="demo-code">
{`<Button
  variant="primary"   // primary | secondary | outline | ghost | danger | success
  size="md"           // sm | md | lg
  loading={false}
  fullWidth={false}
  iconLeft={null}
  iconRight={null}
>
  Save changes
</Button>`}
          </pre>
          <p style={{ margin: 0 }}>
            Every component keeps native semantics first: buttons are buttons, labels are labels, and the
            dialog is a real `role="dialog"` with a focus trap.
          </p>
        </div>
      </Modal>

      <Modal
        open={modal === "form"}
        onClose={() => setModal(null)}
        title="Invite a teammate"
        description="They will get access to this workspace."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button onClick={() => setModal(null)}>Send invite</Button>
          </>
        }
      >
        <div className="demo-form">
          <EmailInput label="Their email" placeholder="teammate@company.com" required />
          <Select
            label="Role"
            placeholder="Choose a role"
            options={[
              { value: "viewer", label: "Viewer" },
              { value: "editor", label: "Editor" },
              { value: "admin", label: "Admin" },
            ]}
          />
          <Checkbox label="Send a welcome note" description="Includes a short getting-started guide." />
        </div>
      </Modal>
    </div>
  );
}
