import Checkbox from "./Checkbox.jsx";

export default {
  title: "Components/Forms & feedback/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Checkbox wrapped around a real `<input type=\"checkbox\">`. The native input is visually hidden but still the focus target, so Space toggles it and the label is clickable.\n\n`indeterminate` mirrors the DOM property React cannot set through props — use it for \"some but not all\" parent filters. Group related boxes in a `<fieldset>` with a `<legend>`.",
      },
    },
  },
  args: { label: "Email me order updates", description: "Delivery windows, delays and receipts." },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    checked: { control: "boolean" },
    defaultChecked: { control: "boolean" },
    indeterminate: { control: "boolean" },
    disabled: { control: "boolean" },
    onChange: { action: "changed" },
  },
};

export const Default = {};

export const Checked = { args: { label: "In stock only", defaultChecked: true } };

export const WithDescription = {
  args: { label: "Save these details for next time", description: "Speeds up checkout on this device." },
};

export const Indeterminate = {
  args: { label: "Brands (some selected)", indeterminate: true },
  parameters: { docs: { description: { story: "Indeterminate is visual only — pair it with checked={false} and make the partial state clear in the surrounding copy." } } },
};

export const Disabled = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Checkbox label="Available" disabled />
      <Checkbox label="Unavailable" disabled defaultChecked />
      <Checkbox label="Gift wrap (+$8)" description="Not available for pre-orders." disabled />
    </div>
  ),
};

export const FilterGroup = {
  render: () => (
    <fieldset style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 12, fontFamily: "var(--sg-font)" }}>
      <legend style={{ fontWeight: 600, marginBottom: 10, color: "var(--sg-text)" }}>Availability</legend>
      <Checkbox label="In stock only" defaultChecked />
      <Checkbox label="On sale" />
      <Checkbox label="Include pre-orders" description="Ships in 2–3 weeks." />
      <Checkbox label="Show discontinued" disabled />
    </fieldset>
  ),
  parameters: { docs: { description: { story: "A fieldset and legend give the group a shared accessible name." } } },
};

export const Interactive = { args: { label: "Toggle me with Space" } };
