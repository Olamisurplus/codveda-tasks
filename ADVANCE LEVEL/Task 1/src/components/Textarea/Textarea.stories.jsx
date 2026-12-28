import Textarea from "./Textarea.jsx";

export default {
  title: "Components/Form/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Multi-line text field for notes, descriptions and messages. Optional `showCounter` adds a live `current/max` readout; the counter is `aria-hidden` because `maxLength` already enforces the limit, so double-announcing would be noise.",
      },
    },
  },
  args: { label: "Project description", placeholder: "What is this project for?", rows: 4 },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    rows: { control: { type: "number", min: 2, max: 12 } },
    maxLength: { control: "number" },
    showCounter: { control: "boolean" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};

export const Default = {};

export const WithHintAndCounter = {
  args: {
    label: "Release notes",
    hint: "Markdown is supported.",
    maxLength: 240,
    showCounter: true,
    defaultValue: "Adds a focus trap to the modal and a new Pagination component.",
  },
};

export const WithError = {
  args: { label: "Feedback", value: "…", error: "Please write at least two sentences." },
};

export const Required = {
  args: { label: "Why do you need access?", required: true, rows: 3 },
};

export const Disabled = {
  args: { label: "Archived note", value: "Locked after the project closed.", disabled: true },
};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
      <Textarea label="Small" size="sm" rows={3} placeholder="Three rows" />
      <Textarea label="Medium" size="md" rows={4} placeholder="Four rows" />
      <Textarea label="Large" size="lg" rows={6} placeholder="Six rows" />
    </div>
  ),
};

export const Interactive = {
  args: { label: "Try typing", showCounter: true, maxLength: 120, defaultValue: "" },
};
