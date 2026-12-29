import LoadingSpinner from "./LoadingSpinner.jsx";

export default {
  title: "Components/Forms & feedback/LoadingSpinner",
  component: LoadingSpinner,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Indeterminate loading indicator. The animated ring is `aria-hidden` and the component itself is a `role=\"status\"` polite live region containing a screen-reader-only label, so \"Loading\" is announced once rather than with every rotation.\n\n`overlay` covers its nearest positioned parent for blocking states — pair it with `aria-busy=\"true\"` on the region being refreshed. The animation respects `prefers-reduced-motion`.",
      },
    },
  },
  args: { size: "md", tone: "primary", label: "Loading" },
  argTypes: {
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl"] },
    tone: { control: "inline-radio", options: ["primary", "secondary", "neutral", "inherit"] },
    label: { control: "text", description: "Announced text; keep it specific (\"Loading orders\")." },
    inline: { control: "boolean" },
    overlay: { control: "boolean" },
  },
};

export const Default = {};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <LoadingSpinner size="xs" />
      <LoadingSpinner size="sm" />
      <LoadingSpinner size="md" />
      <LoadingSpinner size="lg" />
      <LoadingSpinner size="xl" />
    </div>
  ),
};

export const Tones = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <LoadingSpinner tone="primary" label="Loading primary" />
      <LoadingSpinner tone="secondary" label="Loading secondary" />
      <LoadingSpinner tone="neutral" label="Loading neutral" />
    </div>
  ),
};

export const Inline = {
  args: { inline: true, size: "sm", label: "Saving" },
  render: (args) => (
    <p style={{ display: "flex", alignItems: "center", gap: 8, margin: 0, fontFamily: "var(--sg-font)", fontSize: 14 }}>
      <LoadingSpinner {...args} /> Saving your changes…
    </p>
  ),
};

export const Overlay = {
  args: { overlay: true, size: "lg", label: "Loading order history" },
  render: (args) => (
    <div
      style={{
        position: "relative",
        height: 220,
        padding: 18,
        fontFamily: "var(--sg-font)",
        background: "var(--sg-white)",
        border: "1px solid var(--sg-line)",
        borderRadius: 16,
      }}
      aria-busy="true"
    >
      <p style={{ margin: 0, fontWeight: 600 }}>Order history</p>
      <p style={{ margin: "6px 0 0", fontSize: 14, color: "var(--sg-muted-strong)" }}>SG-48213 · Out for delivery</p>
      <LoadingSpinner {...args} />
    </div>
  ),
};

export const OnDark = {
  render: () => (
    <div style={{ display: "grid", placeItems: "center", height: 160, background: "var(--sg-primary)", borderRadius: 16 }}>
      <LoadingSpinner tone="inherit" size="lg" label="Loading checkout" />
    </div>
  ),
};
