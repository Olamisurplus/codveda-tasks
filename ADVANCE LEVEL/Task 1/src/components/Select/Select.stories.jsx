import { useState } from "react";

import Select from "./Select.jsx";

const options = [
  { value: "frontend", label: "Frontend engineering" },
  { value: "design", label: "Product design" },
  { value: "data", label: "Data & analytics" },
];

export default {
  title: "Components/Form/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Native `<select>` in a styled wrapper. Keeping the platform control means the native picker, type-ahead and screen-reader behaviour all work — a custom listbox would have to re-implement every one of those.\n\nPass a `placeholder` to get an empty first option, and `options` as strings or `{ value, label }` objects.",
      },
    },
  },
  args: { label: "Team", placeholder: "Choose a team", options, defaultValue: "" },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    placeholder: { control: "text" },
    required: { control: "boolean" },
    optional: { control: "boolean" },
    disabled: { control: "boolean" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};

export const Default = {};

export const WithHint = {
  args: { label: "Team", hint: "You can change this later in settings.", placeholder: "Choose a team" },
};

export const WithError = {
  args: { label: "Team", error: "Pick a team to continue.", placeholder: "Choose a team" },
};

export const Disabled = {
  args: { label: "Team", options, defaultValue: "design", disabled: true, hint: "Only owners can move a project between teams." },
};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 340 }}>
      <Select label="Small" size="sm" options={options} defaultValue="data" />
      <Select label="Medium" size="md" options={options} defaultValue="data" />
      <Select label="Large" size="lg" options={options} defaultValue="data" />
    </div>
  ),
};

export const Interactive = {
  render: () => {
    const [team, setTeam] = useState("");
    return (
      <div style={{ display: "grid", gap: 10, maxWidth: 340, fontFamily: "Inter, sans-serif" }}>
        <Select
          label="Team"
          options={options}
          placeholder="Choose a team"
          value={team}
          onChange={(event) => setTeam(event.target.value)}
        />
        <p style={{ margin: 0, fontSize: 13, color: "var(--dn-muted-strong)" }}>
          Selected: <strong>{team || "nothing yet"}</strong>
        </p>
      </div>
    );
  },
};
