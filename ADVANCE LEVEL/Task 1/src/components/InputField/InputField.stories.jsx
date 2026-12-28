import InputField from "./InputField.jsx";
import { Search } from "../../lib/icons.jsx";

export default {
  title: "Components/Forms & feedback/InputField",
  component: InputField,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Labelled text input for every storefront field: search, account, delivery address and payment details.\n\nThe label is a real `<label for>`, the hint or error is attached with `aria-describedby` (so it is read when the field receives focus), and invalid fields set `aria-invalid`. An error replaces the hint — showing both at once is noise. Use `revealable` for password fields to get a toggle with `aria-pressed`.",
      },
    },
  },
  args: { label: "Email address", placeholder: "you@example.com", size: "md" },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    type: { control: "select", options: ["text", "email", "password", "tel", "number", "search", "url"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    required: { control: "boolean" },
    optional: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    revealable: { control: "boolean", description: "Adds the show/hide password toggle." },
    hideLabel: { control: "boolean" },
    leadingIcon: { control: false },
  },
};

export const Default = {};

export const WithHint = {
  args: { label: "Delivery note", placeholder: "Leave with reception", hint: "Optional message for the courier." },
};

export const WithError = {
  args: { label: "Email address", value: "ada@", readOnly: true, error: "Enter a full email address, e.g. ada@example.com." },
  parameters: { docs: { description: { story: "The error replaces the hint and sets `aria-invalid` — the field is announced as invalid when focused." } } },
};

export const Required = {
  args: { label: "Full name", required: true, placeholder: "Adeola Balogun", autoComplete: "name" },
};

export const Password = {
  args: { label: "Password", type: "password", revealable: true, defaultValue: "gadget2026", hint: "At least 10 characters." },
  parameters: { docs: { description: { story: "The eye button reports `aria-pressed` and its label flips between Show and Hide password." } } },
};

export const WithLeadingIcon = {
  args: { label: "Track an order", placeholder: "SG-48213", leadingIcon: <Search size={16} /> },
};

export const Sizes = {
  render: (args) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 360 }}>
      <InputField {...args} size="sm" label="Small" placeholder="size=sm" />
      <InputField {...args} size="md" label="Medium" placeholder="size=md" />
      <InputField {...args} size="lg" label="Large" placeholder="size=lg" />
    </div>
  ),
};

export const Disabled = {
  args: { label: "Account email", value: "ada@surplusgd.com", disabled: true, hint: "Contact support to change your email." },
};

export const ReadOnly = {
  args: { label: "Order reference", value: "SG-48213", readOnly: true },
};

export const HiddenLabel = {
  args: { label: "Search orders", hideLabel: true, placeholder: "Search orders…" },
  parameters: { docs: { description: { story: "Only hide the label when nearby copy already names the field — the accessible name stays." } } },
};
