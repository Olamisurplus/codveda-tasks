import StockStatus from "./StockStatus.jsx";

export default {
  title: "Components/Product/StockStatus",
  component: StockStatus,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Availability pill. It always pairs the dot with a word, because a coloured dot alone is a colour-only cue. For low stock you can append the remaining quantity (`quantity` + `showCount`) or pass a full custom `label` such as a pre-order ship date.",
      },
    },
  },
  args: { status: "in-stock", size: "md", showCount: false },
  argTypes: {
    status: {
      control: "inline-radio",
      options: ["in-stock", "low-stock", "out-of-stock", "preorder", "backorder"],
    },
    quantity: { control: "number" },
    showCount: { control: "boolean", description: "Appends the remaining quantity for low stock." },
    label: { control: "text", description: "Full override, e.g. \"Pre-order · ships 12 Jan\"." },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};

export const Default = {};

export const States = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <StockStatus status="in-stock" />
      <StockStatus status="low-stock" quantity={6} showCount />
      <StockStatus status="out-of-stock" />
      <StockStatus status="preorder" label="Pre-order · ships 12 Jan" />
      <StockStatus status="backorder" />
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <StockStatus status="low-stock" size="sm" quantity={3} showCount />
      <StockStatus status="low-stock" size="md" quantity={3} showCount />
      <StockStatus status="low-stock" size="lg" quantity={3} showCount />
    </div>
  ),
};

export const LowStockCount = {
  args: { status: "low-stock", quantity: 3, showCount: true },
  parameters: { docs: { description: { story: "For low stock, `showCount` turns \"Low stock\" into \"Low stock — 3 left\"." } } },
};

export const CustomLabel = {
  args: { status: "preorder", label: "Pre-order · ships 12 January" },
};
