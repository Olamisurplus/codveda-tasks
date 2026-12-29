import { useState } from "react";

import WishlistButton from "./WishlistButton.jsx";

export default {
  title: "Components/Shopping/WishlistButton",
  component: WishlistButton,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Save-to-wishlist toggle. It is a real `<button>` with `aria-pressed`, so the saved state is exposed to assistive technology and the pressed style is visible (filled heart **and** tinted background — never colour alone).\n\nIn `icon` mode the heart is decorative and the label is visually hidden; in `labelled` mode the text is on screen. Both name the product: \"Save Nova X9 Pro to wishlist\".",
      },
    },
  },
  args: { active: false, variant: "icon", size: "md", label: "Save to wishlist", activeLabel: "Saved to wishlist" },
  argTypes: {
    active: { control: "boolean" },
    variant: { control: "inline-radio", options: ["icon", "labelled", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    activeLabel: { control: "text" },
    onToggle: { action: "toggled" },
  },
};

const Controlled = (args) => {
  const [active, setActive] = useState(args.active);
  return <WishlistButton {...args} active={active} onToggle={setActive} />;
};

export const Default = { render: Controlled };

export const Saved = { args: { active: true }, render: Controlled };

export const Labelled = { args: { variant: "labelled" }, render: Controlled };

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <WishlistButton size="sm" onToggle={() => {}} />
      <WishlistButton size="md" onToggle={() => {}} />
      <WishlistButton size="lg" onToggle={() => {}} />
    </div>
  ),
};

export const Ghost = { args: { variant: "ghost" }, render: Controlled };

export const InProductCard = {
  render: () => {
    const [active, setActive] = useState(false);
    return (
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <WishlistButton active={active} onToggle={setActive} label="Save Pulse Studio ANC to wishlist" activeLabel="Remove Pulse Studio ANC from wishlist" />
        <span style={{ fontFamily: "var(--sg-font)", fontSize: 14, color: "var(--sg-muted-strong)" }}>
          {active ? "Saved for later" : "Not saved"}
        </span>
      </div>
    );
  },
};
