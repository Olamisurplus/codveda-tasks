import CheckoutButton from "./CheckoutButton.jsx";

export default {
  title: "Components/Shopping/CheckoutButton",
  component: CheckoutButton,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "High-emphasis checkout CTA that carries the order total on the right-hand side. The total is also part of the accessible name (\"Checkout securely, $2,398.00\"), so the control is unambiguous when a screen reader lists the page buttons.\n\n`loading` disables it and sets `aria-busy`, which prevents a double submission.",
      },
    },
  },
  args: { total: 2398, currency: "USD", loading: false, disabled: false, fullWidth: true, note: "Taxes and delivery calculated at checkout" },
  argTypes: {
    total: { control: "number" },
    currency: { control: "text" },
    children: { control: "text" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    note: { control: "text" },
    onClick: { action: "checkout clicked" },
  },
};

export const Default = {
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
};

export const Loading = {
  args: { loading: true },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
};

export const Disabled = {
  args: { disabled: true, note: "Add an item to continue" },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
};

export const WithoutTotal = {
  args: { total: undefined, note: undefined },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
  parameters: { docs: { description: { story: "On the payment step the total is already on screen — omit it and keep the label clean." } } },
};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 14, maxWidth: 420 }}>
      <CheckoutButton size="sm" total={1199} note={null} />
      <CheckoutButton size="md" total={1199} note={null} />
      <CheckoutButton size="lg" total={1199} note={null} />
    </div>
  ),
};
