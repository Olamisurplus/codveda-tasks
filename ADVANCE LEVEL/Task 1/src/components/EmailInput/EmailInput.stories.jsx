import EmailInput from "./EmailInput.jsx";

export default {
  title: "Components/Form/EmailInput",
  component: EmailInput,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Email field built on `type=\"email\"` with `inputMode=\"email\"` and `autoComplete=\"email\"`. Phones show an @ key, browsers validate the format, and password managers can fill it — all without custom JavaScript.",
      },
    },
  },
  args: { label: "Email address", placeholder: "you@company.com", type: "email" },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};

export const Default = {};

export const WithHint = {
  args: { label: "Work email", hint: "We only use this for account notifications.", required: true },
};

export const WithError = {
  args: { label: "Work email", value: "ada@company", readOnly: true, error: "That address is missing a domain — try ada@company.com." },
};

export const Disabled = {
  args: { label: "Billing email", value: "billing@acme.io", disabled: true },
};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 340 }}>
      <EmailInput label="Small" size="sm" placeholder="sm" />
      <EmailInput label="Medium" size="md" placeholder="md" />
      <EmailInput label="Large" size="lg" placeholder="lg" />
    </div>
  ),
};

export const Interactive = {
  args: { label: "Email address", placeholder: "Tab to me, then type" },
};
