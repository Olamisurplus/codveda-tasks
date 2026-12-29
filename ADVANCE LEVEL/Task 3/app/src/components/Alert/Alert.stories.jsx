import Alert from "./Alert.jsx";
import FormButton from "../FormButton/FormButton.jsx";

export default {
  title: "Components/Forms & feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Inline message for the page flow: delivery notices, stock warnings, payment failures.\n\n`variant` chooses the tone **and** the live-region politeness — `danger` uses `role=\"alert\"` (assertive, for a failed action) while the others use `role=\"status\"`. Each tone ships an icon and a coloured left edge, so meaning never depends on colour alone. Dismissing is a real button with the label \"Dismiss message\".",
      },
    },
  },
  args: { title: "Delivery update", children: "Your order is packed and leaves our Lagos warehouse tonight." },
  argTypes: {
    variant: { control: "inline-radio", options: ["info", "success", "warning", "danger"] },
    title: { control: "text" },
    children: { control: "text" },
    dismissible: { control: "boolean" },
    action: { control: false },
    icon: { control: false },
    onDismiss: { action: "dismissed" },
  },
};

export const Default = {};

export const Variants = {
  render: () => (
    <div style={{ display: "grid", gap: 14, maxWidth: 620 }}>
      <Alert variant="info" title="Restock alert">Nova X9 Pro returns to stock on 4 January — join the waitlist to be told first.</Alert>
      <Alert variant="success" title="Payment confirmed">We received $1,349.00. Your receipt is in your inbox.</Alert>
      <Alert variant="warning" title="Only 2 left">This bundle is almost gone and cannot be reserved.</Alert>
      <Alert variant="danger" title="Card declined">Your bank declined the payment. Try another card or pay on delivery.</Alert>
    </div>
  ),
};

export const Dismissible = {
  args: { dismissible: true, variant: "info", title: "Free delivery this week", children: "Orders over $300 ship free until Sunday." },
  decorators: [(Story) => <div style={{ maxWidth: 620 }}><Story /></div>],
  parameters: { docs: { description: { story: "The close button hides the alert and calls `onDismiss` — the storefront decides whether to re-show it." } } },
};

export const WithAction = {
  args: {
    variant: "warning",
    title: "Session expiring",
    children: "You have been idle for 20 minutes. Sign in again to keep your cart.",
    action: <FormButton size="sm" variant="secondary" type="button">Stay signed in</FormButton>,
  },
  decorators: [(Story) => <div style={{ maxWidth: 620 }}><Story /></div>],
};

export const BodyOnly = {
  args: { title: null, children: "Prices include VAT. Delivery is calculated at checkout." },
  decorators: [(Story) => <div style={{ maxWidth: 620 }}><Story /></div>],
};

export const DismissInteractive = {
  render: () => (
    <div style={{ display: "grid", gap: 14, maxWidth: 620 }}>
      <Alert variant="success" title="Added to cart" dismissible>Pulse Studio ANC · Midnight Black</Alert>
      <Alert variant="danger" title="Out of stock" dismissible>The selected colour sold out while you were shopping.</Alert>
    </div>
  ),
};
