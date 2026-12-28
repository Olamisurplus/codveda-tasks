import { ArrowRight } from "../../lib/icons.jsx";
import TextInput from "./TextInput.jsx";

export default {
  title: "Components/Form/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Single-line text field. The label is a real `<label for>`, and the hint or error is tied to the input with `aria-describedby` — so the message is announced when the field receives focus, not only seen.\n\nError text replaces the hint and sets `aria-invalid`, which screen readers read as \"invalid entry\".",
      },
    },
  },
  args: { label: "Full name", placeholder: "Ada Lovelace", size: "md" },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    required: { control: "boolean" },
    optional: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    hideLabel: { control: "boolean", description: "Keeps the label for screen readers but hides it visually." },
    leadingIcon: { control: false },
  },
};

export const Default = {};

export const WithHint = {
  args: { label: "Workspace slug", hint: "Lowercase letters, numbers and hyphens only.", placeholder: "acme-team" },
};

export const WithError = {
  args: {
    label: "Workspace slug",
    value: "Acme Team!",
    readOnly: true,
    error: "Remove spaces and punctuation — only letters, numbers and hyphens are allowed.",
  },
  parameters: { docs: { description: { story: "The error replaces the hint and marks the field `aria-invalid`." } } },
};

export const Required = {
  args: { label: "Company name", required: true, hint: "Shown on your invoices." },
};

export const Sizes = {
  render: (args) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 340 }}>
      <TextInput {...args} size="sm" label="Small" placeholder="sm" />
      <TextInput {...args} size="md" label="Medium" placeholder="md" />
      <TextInput {...args} size="lg" label="Large" placeholder="lg" />
    </div>
  ),
};

export const WithLeadingIcon = {
  args: { label: "Project", placeholder: "Search projects", leadingIcon: <ArrowRight size={15} /> },
};

export const Disabled = {
  args: { label: "Account ID", value: "acc_9f2c41", disabled: true, hint: "Account IDs are generated and cannot be edited." },
};

export const ReadOnly = {
  args: { label: "Plan", value: "Team (annual)", readOnly: true },
};

export const HiddenLabel = {
  args: { label: "Search components", hideLabel: true, placeholder: "Search components…" },
  parameters: { docs: { description: { story: "Use `hideLabel` only when a visible heading or icon already provides the same context — the accessible name stays intact." } } },
};

export const Interactive = {
  args: { label: "Type here", placeholder: "Focus me with Tab" },
  parameters: {
    docs: {
      description: {
        story: "Focus is shown with a blue border plus a 3px ring, so it is visible for both keyboard and mouse users.",
      },
    },
  },
};
