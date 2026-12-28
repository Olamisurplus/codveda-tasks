import { useState } from "react";

import Button from "../Button/Button.jsx";
import ProgressBar from "./ProgressBar.jsx";

export default {
  title: "Components/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Determinate or indeterminate progress. The bar exposes `role=\"progressbar\"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`, plus `aria-valuetext` so screen readers hear \"42%\" rather than \"0.42\".\n\nWhen it climbs on its own, wrap the surrounding region in `aria-live=\"polite\"` — do not make the bar itself a live region.",
      },
    },
  },
  args: { value: 42, max: 100, label: "Build minutes used", showValue: true, size: "md", variant: "primary" },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    max: { control: "number" },
    label: { control: "text" },
    showValue: { control: "boolean" },
    indeterminate: { control: "boolean" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    variant: { control: "inline-radio", options: ["primary", "success", "warning", "danger", "navy"] },
  },
};

export const Default = {
  render: (args) => <div style={{ maxWidth: 460 }}><ProgressBar {...args} /></div>,
};

export const Variants = {
  render: () => (
    <div style={{ display: "grid", gap: 20, maxWidth: 460 }}>
      <ProgressBar label="Primary" value={64} showValue />
      <ProgressBar label="Success" value={100} showValue variant="success" />
      <ProgressBar label="Warning" value={82} showValue variant="warning" />
      <ProgressBar label="Danger" value={96} showValue variant="danger" />
      <ProgressBar label="Navy" value={30} showValue variant="navy" />
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 20, maxWidth: 460 }}>
      <ProgressBar label="Small" value={35} size="sm" />
      <ProgressBar label="Medium" value={55} size="md" />
      <ProgressBar label="Large" value={75} size="lg" />
    </div>
  ),
};

export const Indeterminate = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 460 }}>
      <ProgressBar label="Indexing files…" indeterminate />
      <ProgressBar label="Connecting to build runner" indeterminate variant="navy" size="sm" />
    </div>
  ),
  parameters: { docs: { description: { story: "For unknown durations omit the value attributes entirely — an indeterminate bar must not claim a percentage it cannot know." } } },
};

export const LabelledOnlyForScreenReaders = {
  render: () => (
    <div style={{ maxWidth: 460 }}>
      <ProgressBar label="Upload progress" value={28} hideLabel />
    </div>
  ),
  parameters: { docs: { description: { story: "`hideLabel` keeps the accessible name while the visible copy lives elsewhere on the page." } } },
};

export const Steps = {
  render: () => {
    const steps = ["Account", "Workspace", "Invite team", "Done"];
    const current = 2;
    return (
      <div style={{ display: "grid", gap: 10, maxWidth: 460, fontFamily: "Inter, sans-serif" }}>
        <ProgressBar
          label={`Step ${current} of ${steps.length}: ${steps[current - 1]}`}
          value={current}
          max={steps.length}
          showValue
        />
        <p style={{ margin: 0, fontSize: 13, color: "var(--dn-muted-strong)" }}>
          The same component works for steps — pass the step index as `value` and the total as `max`.
        </p>
      </div>
    );
  },
};

export const Interactive = {
  render: () => {
    const [value, setValue] = useState(0);
    return (
      <div style={{ display: "grid", gap: 16, maxWidth: 460, fontFamily: "Inter, sans-serif" }}>
        <ProgressBar label="Simulated upload" value={value} showValue variant={value === 100 ? "success" : "primary"} />
        <div style={{ display: "flex", gap: 8 }}>
          <Button size="sm" variant="outline" onClick={() => setValue((v) => Math.min(100, v + 20))}>Add 20%</Button>
          <Button size="sm" variant="ghost" onClick={() => setValue(0)}>Reset</Button>
        </div>
      </div>
    );
  },
};
