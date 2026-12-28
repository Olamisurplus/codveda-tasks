import Badge from "./Badge.jsx";

const VARIANTS = ["neutral", "primary", "success", "warning", "danger", "solid"];

export default {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Compact status label for counts, categories and states inside cards, tables and headings. Badges render a `<span>`; they are never interactive, so nothing inside them can be tabbed to.\n\nColour is a secondary cue — pair a badge with text that already says what the state is, rather than relying on red/green alone.",
      },
    },
  },
  args: { children: "In review", variant: "neutral", size: "md", dot: false, pill: true },
  argTypes: {
    variant: { control: "inline-radio", options: VARIANTS },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    dot: { control: "boolean", description: "Adds a colour dot for extra scanning speed." },
    pill: { control: "boolean", description: "Fully rounded vs. soft-cornered." },
  },
};

export const Default = {};

export const Variants = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {VARIANTS.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
};

export const WithDot = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <Badge variant="success" dot>Published</Badge>
      <Badge variant="warning" dot>Draft</Badge>
      <Badge variant="danger" dot>Failed</Badge>
      <Badge variant="neutral" dot>Archived</Badge>
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Badge size="sm" variant="primary">sm</Badge>
      <Badge size="md" variant="primary">md</Badge>
      <Badge size="lg" variant="primary">lg</Badge>
    </div>
  ),
};

export const InContext = {
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        maxWidth: 420,
        padding: 16,
        background: "var(--dn-white)",
        border: "1px solid #e4e8f2",
        borderRadius: 16,
      }}
    >
      <div>
        <p style={{ margin: 0, fontFamily: "Inter, sans-serif", fontWeight: 600, color: "var(--dn-navy)" }}>
          Design tokens v2
        </p>
        <p style={{ margin: "2px 0 0", fontFamily: "Inter, sans-serif", fontSize: 13, color: "var(--dn-muted-strong)" }}>
          Updated 2 hours ago
        </p>
      </div>
      <Badge variant="success" dot>Merged</Badge>
    </div>
  ),
  parameters: { docs: { description: { story: "Badges sit comfortably at the end of a row without pushing the title out of alignment." } } },
};

export const DisabledStateNote = {
  render: () => <Badge variant="neutral">Read only</Badge>,
  parameters: {
    docs: {
      description: {
        story: "Badges have no disabled state by design — a badge is information, not a control. If a user must be able to turn something off, use a `Checkbox` or a `Button`.",
      },
    },
  },
};
