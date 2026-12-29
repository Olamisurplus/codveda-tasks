import AddToCartButton from "./AddToCartButton.jsx";

export default {
  title: "Components/Product/AddToCartButton",
  component: AddToCartButton,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The primary commerce action. Three real states:\n\n- **idle** — cart icon and \"Add to cart\"\n- **busy** — `loading` disables it, sets `aria-busy` and swaps the icon for a spinner\n- **sold out** — disabled, outlined, and labelled \"Sold out\" so the shopper knows why they cannot buy\n\nAfter a click the label briefly becomes \"Added to cart\" with a tick, and the same message is pushed into a polite live region so the confirmation is not visual-only. The feedback timer is cleared on unmount.",
      },
    },
  },
  args: { children: "Add to cart", size: "md", variant: "primary", fullWidth: false },
  argTypes: {
    children: { control: "text" },
    onClick: { action: "clicked" },
    loading: { control: "boolean" },
    soldOut: { control: "boolean" },
    addedFeedback: { control: "boolean", description: "Turn off to keep the label static." },
    feedbackDuration: { control: { type: "number", min: 400, max: 4000, step: 100 } },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    variant: { control: "inline-radio", options: ["primary", "secondary", "accent", "subtle"] },
    fullWidth: { control: "boolean" },
  },
};

export const Default = {};

export const Interactive = {
  parameters: { docs: { description: { story: "Click it: the button shows \"Added to cart\" for 1.8s and announces the change." } } },
};

export const Loading = { args: { loading: true } };

export const SoldOut = { args: { soldOut: true } };

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <AddToCartButton size="sm" feedbackDuration={0} />
      <AddToCartButton size="md" feedbackDuration={0} />
      <AddToCartButton size="lg" feedbackDuration={0} />
    </div>
  ),
};

export const Variants = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <AddToCartButton variant="primary" feedbackDuration={0} />
      <AddToCartButton variant="secondary" feedbackDuration={0} />
      <AddToCartButton variant="accent" feedbackDuration={0} />
      <AddToCartButton variant="subtle" feedbackDuration={0} />
    </div>
  ),
};

export const FullWidth = {
  args: { fullWidth: true },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
};
