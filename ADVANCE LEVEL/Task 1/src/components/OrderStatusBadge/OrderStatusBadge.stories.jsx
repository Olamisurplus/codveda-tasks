import OrderStatusBadge from "./OrderStatusBadge.jsx";

const STATUSES = ["pending", "processing", "packed", "shipped", "out-for-delivery", "delivered", "refunded", "cancelled"];

export default {
  title: "Components/Shopping/OrderStatusBadge",
  component: OrderStatusBadge,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Order lifecycle marker for order history and tracking screens. Each status maps to a tone **and** an icon, and the label always states the status in words — colour is never the only signal.\n\nUnknown statuses fall back to \"Processing\" so a backend addition cannot render an empty badge.",
      },
    },
  },
  args: { status: "shipped", size: "md", showIcon: true },
  argTypes: {
    status: { control: "select", options: STATUSES },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    showIcon: { control: "boolean" },
    label: { control: "text", description: "Override, e.g. \"Arriving 12 Jan\"." },
  },
};

export const Default = {};

export const AllStatuses = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {STATUSES.map((status) => (
        <OrderStatusBadge key={status} status={status} />
      ))}
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <OrderStatusBadge status="delivered" size="sm" />
      <OrderStatusBadge status="delivered" size="md" />
      <OrderStatusBadge status="delivered" size="lg" />
    </div>
  ),
};

export const WithoutIcon = {
  args: { showIcon: false, status: "processing" },
};

export const TrackingRow = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        maxWidth: 480,
        padding: 16,
        fontFamily: "var(--sg-font)",
        background: "var(--sg-white)",
        border: "1px solid var(--sg-line)",
        borderRadius: 14,
      }}
    >
      <div>
        <p style={{ margin: 0, fontFamily: "var(--sg-font-mono)", fontWeight: 600, fontSize: 13 }}>SG-48213</p>
        <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--sg-muted-strong)" }}>24 Dec 2025 · 2 items</p>
      </div>
      <OrderStatusBadge status="out-for-delivery" label="Out for delivery · by 6pm" />
    </div>
  ),
};
