import Breadcrumbs from "./Breadcrumbs.jsx";

const trail = [
  { label: "Home", href: "#home" },
  { label: "Audio", href: "#audio" },
  { label: "Headphones", href: "#headphones" },
  { label: "Pulse Studio ANC" },
];

export default {
  title: "Components/Navigation/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Breadcrumb trail inside a `<nav aria-label=\"Breadcrumb\">`. The final crumb is a plain `<span aria-current=\"page\">` rather than a link — linking to the page you are already on is a common, confusing mistake.\n\nSet `maxItems` to collapse long category paths in the middle so the trail stays on one line on a phone.",
      },
    },
  },
  args: { items: trail, maxItems: 0, size: "md" },
  argTypes: {
    items: { control: "object", description: "`{ label, href, current? }[]` — the last item is the current page." },
    maxItems: { control: { type: "number", min: 0, max: 6 }, description: "0 = show every crumb." },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};

export const Default = {};

export const Collapsed = {
  args: {
    maxItems: 3,
    items: [
      { label: "Home", href: "#home" },
      { label: "Computers", href: "#computers" },
      { label: "Laptops", href: "#laptops" },
      { label: '14-inch', href: "#14" },
      { label: "AeroBook Air" },
    ],
  },
  parameters: { docs: { description: { story: "`maxItems={3}` keeps the first and last crumbs and hides the middle in an ellipsis." } } },
};

export const Sizes = {
  render: (args) => (
    <div style={{ display: "grid", gap: 14 }}>
      <Breadcrumbs {...args} size="sm" />
      <Breadcrumbs {...args} size="md" />
      <Breadcrumbs {...args} size="lg" />
    </div>
  ),
};

export const TwoLevels = {
  args: { items: [{ label: "Home", href: "#home" }, { label: "Checkout" }] },
};

export const Interactive = {
  args: { items: trail },
  parameters: {
    docs: {
      description: {
        story: "Every crumb except the last is a link and a tab stop; the current page is announced as \"current page\" and is not focusable.",
      },
    },
  },
};
