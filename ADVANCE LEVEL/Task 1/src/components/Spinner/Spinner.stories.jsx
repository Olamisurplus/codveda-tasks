import Spinner from "./Spinner.jsx";

export default {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Indeterminate loading indicator for waits under about ten seconds. The rotating ring is decorative; the `label` is exposed through a polite live region so assistive tech announces the state once.\n\nFor measurable progress use `ProgressBar` instead.",
      },
    },
  },
  args: { size: "md", tone: "primary", label: "Loading" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    tone: { control: "inline-radio", options: ["primary", "muted", "inverse", "inherit"] },
    label: { control: "text", description: "Announced to screen readers. Pass null when a nearby text explains the wait." },
    inline: { control: "boolean" },
  },
};

export const Default = {};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Spinner size="sm" label="Loading small" />
      <Spinner size="md" label="Loading medium" />
      <Spinner size="lg" label="Loading large" />
    </div>
  ),
};

export const Tones = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Spinner tone="primary" />
      <Spinner tone="muted" />
      <span style={{ padding: "8px 14px", borderRadius: 10, background: "var(--dn-navy)", display: "inline-flex" }}>
        <Spinner tone="inverse" label="Loading on dark" />
      </span>
    </div>
  ),
};

export const InsideButton = {
  render: () => (
    <button
      type="button"
      disabled
      aria-busy="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 18px",
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        color: "var(--dn-text-on-brand)",
        background: "var(--dn-blue)",
        border: 0,
        borderRadius: 10,
        opacity: 0.75,
      }}
    >
      <Spinner size="sm" tone="inherit" label={null} />
      Publishing…
    </button>
  ),
  parameters: { docs: { description: { story: "Because the ring is small and conveys no meaning on its own, the button carries the text — the spinner is silent here." } } },
};

export const DisabledUnderReducedMotion = {
  render: () => <Spinner size="lg" />,
  parameters: {
    docs: {
      description: {
        story: "With `prefers-reduced-motion: reduce` the ring slows to a gentle 1.6s rotation instead of removing all feedback.",
      },
    },
  },
};
