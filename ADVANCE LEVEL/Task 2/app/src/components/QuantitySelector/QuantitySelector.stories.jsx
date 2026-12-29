import { useState } from "react";

import QuantitySelector from "./QuantitySelector.jsx";

export default {
  title: "Components/Product/QuantitySelector",
  component: QuantitySelector,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Quantity stepper built from two labelled buttons and a real number input, so it works with a mouse, the keyboard spinner arrows and screen readers.\n\nValues are clamped to `[min, max]`, the buttons disable at the limits, and the current value is mirrored into a polite live region so button presses are announced. The visible label can be hidden (`hideLabel`) when the surrounding copy already explains it — the accessible name stays.",
      },
    },
  },
  args: { value: 1, min: 1, max: 10, size: "md", disabled: false, label: "Quantity" },
  argTypes: {
    value: { control: { type: "number", min: 0, max: 20 } },
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    hideLabel: { control: "boolean" },
    onChange: { action: "quantity changed" },
  },
};

const Controlled = (args) => {
  const [value, setValue] = useState(args.value);
  return <QuantitySelector {...args} value={value} onChange={setValue} />;
};

export const Default = { render: Controlled };

export const Sizes = {
  render: () => {
    const [a, setA] = useState(1);
    const [b, setB] = useState(2);
    const [c, setC] = useState(3);
    return (
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16 }}>
        <QuantitySelector size="sm" value={a} onChange={setA} />
        <QuantitySelector size="md" value={b} onChange={setB} />
        <QuantitySelector size="lg" value={c} onChange={setC} />
      </div>
    );
  },
};

export const AtLimits = {
  render: () => {
    const [value, setValue] = useState(5);
    return <QuantitySelector value={value} max={5} onChange={setValue} label="Maximum 5 per order" />;
  },
  parameters: { docs: { description: { story: "At the maximum the increase button disables — the value never exceeds the limit." } } },
};

export const Disabled = { args: { value: 2, disabled: true } };

export const WithoutVisibleLabel = {
  args: { hideLabel: true, value: 2 },
  render: Controlled,
  parameters: { docs: { description: { story: "`hideLabel` hides \"Quantity\" visually but keeps it as the input's accessible name." } } },
};
