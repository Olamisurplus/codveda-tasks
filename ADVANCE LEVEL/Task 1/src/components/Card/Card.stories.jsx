import Badge from "../Badge/Badge.jsx";
import Button from "../Button/Button.jsx";
import Card from "./Card.jsx";

export default {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Surface for grouped content with an optional eyebrow, title, subtitle, media block, header action and footer.\n\nPass `href` to make the whole card a single link. That is one tab stop with one accessible name, rather than a card full of nested links — the pattern screen-reader and keyboard users expect from clickable cards.",
      },
    },
  },
  args: {
    eyebrow: "Frontend",
    title: "Component API design",
    subtitle: "12 lessons · 3h 20m",
    variant: "elevated",
    padding: "md",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["elevated", "outlined", "flat"] },
    padding: { control: "inline-radio", options: ["none", "sm", "md", "lg"] },
    interactive: { control: "boolean" },
    href: { control: "text" },
    media: { control: false },
    footer: { control: false },
    action: { control: false },
  },
};

export const Default = {
  render: (args) => (
    <div style={{ maxWidth: 340 }}>
      <Card {...args}>
        <p style={{ margin: 0 }}>
          Ship a small, documented API surface: fewer props, clearer names, one obvious way to do each thing.
        </p>
      </Card>
    </div>
  ),
};

export const Variants = {
  render: () => (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
      <Card eyebrow="Elevated" title="Default shadow" subtitle="variant=elevated">
        <p style={{ margin: 0 }}>The standard surface for content blocks.</p>
      </Card>
      <Card eyebrow="Outlined" title="Border only" subtitle="variant=outlined" variant="outlined">
        <p style={{ margin: 0 }}>Quieter, for dense lists and sidebars.</p>
      </Card>
      <Card eyebrow="Flat" title="Tinted fill" subtitle="variant=flat" variant="flat">
        <p style={{ margin: 0 }}>Sits on top of an elevated card as a sub-panel.</p>
      </Card>
    </div>
  ),
};

export const WithFooterAndAction = {
  render: () => (
    <div style={{ maxWidth: 380 }}>
      <Card
        eyebrow="Design system"
        title="Token audit"
        subtitle="Updated 2 hours ago"
        action={<Badge variant="success" dot>Healthy</Badge>}
        footer={
          <>
            <span>18 tokens checked</span>
            <Button size="sm" variant="outline">View report</Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          All colour pairs pass WCAG AA in both themes. Muted text is reserved for copy at 15px and above.
        </p>
      </Card>
    </div>
  ),
};

export const LinkCard = {
  render: () => (
    <div style={{ maxWidth: 340 }}>
      <Card
        href="#card-target"
        eyebrow="Case study"
        title="Rebuilding the settings flow"
        subtitle="6 min read"
        variant="elevated"
      >
        <p style={{ margin: 0 }}>
          How a four-step wizard became one page with a sticky save bar — and why completion went up 22%.
        </p>
      </Card>
    </div>
  ),
  parameters: { docs: { description: { story: "`href` renders the card as an `<a>`; the whole surface becomes one tab stop with a single accessible name." } } },
};

export const WithMedia = {
  render: () => (
    <div style={{ maxWidth: 340 }}>
      <Card
        media={
          <div
            style={{
              display: "grid",
              placeItems: "center",
              height: 120,
              background: "linear-gradient(135deg, #3563E9, #6287F5)",
              color: "var(--dn-text-on-brand)",
              fontWeight: 700,
              fontFamily: "Inter, sans-serif",
            }}
          >
            DevNest
          </div>
        }
        title="Design tokens, explained"
        subtitle="9 min read"
        padding="md"
      />
    </div>
  ),
};

export const Interactive = {
  render: () => (
    <div style={{ maxWidth: 340 }}>
      <Card
        interactive
        title="Hover or focus me"
        subtitle="interactive + tabIndex"
        tabIndex={0}
        role="group"
        aria-label="Interactive card example"
      >
        <p style={{ margin: 0 }}>The card lifts on hover and shows the same focus ring as a button.</p>
      </Card>
    </div>
  ),
};

export const PaddingOptions = {
  render: () => (
    <div style={{ display: "grid", gap: 14, maxWidth: 360 }}>
      <Card padding="sm" variant="outlined" title="padding=sm" />
      <Card padding="md" variant="outlined" title="padding=md" />
      <Card padding="lg" variant="outlined" title="padding=lg" />
    </div>
  ),
};
