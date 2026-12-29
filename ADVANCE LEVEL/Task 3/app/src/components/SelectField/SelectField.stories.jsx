import SelectField from "./SelectField.jsx";

const options = [
  { value: "256", label: "256GB — included" },
  { value: "512", label: "512GB — +$120" },
  { value: "1024", label: "1TB — +$320" },
];

export default {
  title: "Components/Forms & feedback/SelectField",
  component: SelectField,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Native `<select>` in a styled wrapper, used for storage, colour, delivery speed and sorting. Keeping the platform control means the native picker, type-ahead, keyboard support and screen-reader behaviour all work without re-implementation.\n\nOptions can be strings or `{ value, label, disabled }` objects — disabled options are perfect for sold-out variants. A `placeholder` adds an empty first option.",
      },
    },
  },
  args: { label: "Storage", placeholder: "Choose storage", options, size: "md" },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    options: { control: "object" },
    hint: { control: "text" },
    error: { control: "text" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export const Default = {};

export const WithValue = { args: { defaultValue: "512" } };

export const WithHint = {
  args: { label: "Delivery speed", options: [
    { value: "standard", label: "Standard — 3–5 days" },
    { value: "express", label: "Express — next day ($19)" },
    { value: "pickup", label: "Collect in store" },
  ], defaultValue: "express", hint: "Express orders placed before 4pm ship the same day." },
};

export const WithError = {
  args: { label: "Colour", options: ["Midnight Black", "Silver", "Titanium Blue"], error: "Choose a colour to continue." },
};

export const DisabledOptions = {
  args: {
    label: "Colour",
    defaultValue: "black",
    options: [
      { value: "black", label: "Midnight Black" },
      { value: "silver", label: "Silver — sold out", disabled: true },
      { value: "blue", label: "Titanium Blue" },
    ],
    hint: "Sold-out options stay visible so the choice is understandable.",
  },
};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 340 }}>
      <SelectField label="Small" size="sm" options={options} defaultValue="256" />
      <SelectField label="Medium" size="md" options={options} defaultValue="512" />
      <SelectField label="Large" size="lg" options={options} defaultValue="1024" />
    </div>
  ),
};

export const Disabled = { args: { defaultValue: "256", disabled: true, hint: "This variant is configured per order." } };
