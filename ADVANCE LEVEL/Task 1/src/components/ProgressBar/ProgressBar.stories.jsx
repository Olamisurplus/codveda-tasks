import { useEffect, useState } from "react";

import ProgressBar from "./ProgressBar.jsx";

export default {
  title: "Components/Forms & feedback/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Progress indicator for free-delivery thresholds, checkout steps and order tracking.\n\nThe track is a `role=\"progressbar\"` with `aria-valuemin/max/now` and a human `aria-valuetext` (\"Step 2 of 4\", \"$120 away from free delivery\") instead of a bare decimal. Values are clamped, so an over-range number cannot overflow the bar, and the visible % is hidden from assistive tech because `valuetext` already says it. Pass `indeterminate` when progress is unknown.",
      },
    },
  },
  args: { value: 64, max: 100, label: "Free delivery", showValue: true, size: "md", variant: "primary" },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    max: { control: "number" },
    label: { control: "text" },
    valueText: { control: "text", description: "Sentence read instead of the raw number." },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    variant: { control: "inline-radio", options: ["primary", "secondary", "accent", "success", "danger"] },
    showValue: { control: "boolean" },
    indeterminate: { control: "boolean" },
    hideLabel: { control: "boolean" },
  },
};

export const Default = {};

export const FreeDeliveryThreshold = {
  args: {
    value: 380,
    max: 500,
    label: "Spend $120 more for free delivery",
    valueText: "$120 away from free delivery",
    variant: "accent",
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
};

export const Variants = {
  render: () => (
    <div style={{ display: "grid", gap: 18, maxWidth: 420 }}>
      <ProgressBar value={35} label="Primary" variant="primary" showValue />
      <ProgressBar value={50} label="Secondary" variant="secondary" showValue />
      <ProgressBar value={65} label="Accent" variant="accent" showValue />
      <ProgressBar value={80} label="Success" variant="success" showValue />
      <ProgressBar value={15} label="Danger" variant="danger" showValue />
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 18, maxWidth: 420 }}>
      <ProgressBar value={42} label="Small" size="sm" showValue />
      <ProgressBar value={42} label="Medium" size="md" showValue />
      <ProgressBar value={42} label="Large" size="lg" showValue />
    </div>
  ),
};

export const CheckoutSteps = {
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <ProgressBar value={2} max={4} label="Step 2 of 4 · Delivery" valueText="Step 2 of 4: delivery details" showValue={false} />
    </div>
  ),
  parameters: { docs: { description: { story: "With `max={4}` the same component becomes a step indicator — `valueText` supplies the sentence." } } },
};

export const Indeterminate = {
  args: { indeterminate: true, label: "Syncing your cart", showValue: false },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
};

const AnimatedBar = () => {
  const [value, setValue] = useState(8);
  useEffect(() => {
    const id = setInterval(() => setValue((current) => (current >= 100 ? 8 : current + 4)), 320);
    return () => clearInterval(id);
  }, []);
  return <ProgressBar value={value} label="Uploading product images" valueText={`${Math.round(value)} percent uploaded`} showValue />;
};

export const Animated = {
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <AnimatedBar />
    </div>
  ),
  parameters: { docs: { description: { story: "A live value updates `aria-valuenow` without re-announcing on every frame." } } },
};
