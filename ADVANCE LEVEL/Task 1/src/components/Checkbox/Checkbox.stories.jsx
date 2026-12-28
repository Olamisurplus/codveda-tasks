import Checkbox from "./Checkbox.jsx";

export default {
  title: "Components/Form/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Checkbox wrapped around a real `<input type=\"checkbox\">`. The native input is visually hidden but still the focus target, so Space toggles it and the label is clickable.\n\n`indeterminate` mirrors the DOM property React cannot set through props — use it for \"some but not all\" parent rows, alongside `aria-checked=\"mixed\"` semantics provided natively.",
      },
    },
  },
  args: { label: "Email me about product updates" },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    indeterminate: { control: "boolean" },
    disabled: { control: "boolean" },
    checked: { control: "boolean" },
    defaultChecked: { control: "boolean" },
  },
};

export const Default = {};

export const WithDescription = {
  args: {
    label: "Two-factor authentication",
    description: "Require a one-time code in addition to your password.",
    defaultChecked: true,
  },
};

export const Checked = { args: { label: "Sync settings across devices", defaultChecked: true } };

export const Indeterminate = {
  args: { label: "Select all components", indeterminate: true },
  parameters: { docs: { description: { story: "Indeterminate is a visual state only — set it together with `checked={false}` and expose the meaning in nearby text." } } },
};

export const Disabled = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Checkbox label="Unchecked and disabled" disabled />
      <Checkbox label="Checked and disabled" disabled defaultChecked />
    </div>
  ),
};

export const Group = {
  render: () => (
    <fieldset style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 12, fontFamily: "Inter, sans-serif" }}>
      <legend style={{ fontWeight: 600, marginBottom: 10, color: "var(--dn-navy)" }}>Notifications</legend>
      <Checkbox label="Comments" defaultChecked />
      <Checkbox label="Mentions" defaultChecked />
      <Checkbox label="Weekly digest" />
    </fieldset>
  ),
  parameters: { docs: { description: { story: "Wrap related checkboxes in a `<fieldset>` with a `<legend>` so the group has a shared accessible name." } } },
};

export const Interactive = {
  args: { label: "Toggle me with Space" },
};
