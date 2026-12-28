import PasswordInput from "./PasswordInput.jsx";

export default {
  title: "Components/Form/PasswordInput",
  component: PasswordInput,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Password field with a reveal toggle. The toggle is a real button with `aria-pressed` and a visually hidden \"Show password\" / \"Hide password\" label, so it works from the keyboard and is announced correctly.\n\nThe field keeps `autoComplete=\"current-password\"` so browser and password-manager filling still works.",
      },
    },
  },
  args: { label: "Password", placeholder: "••••••••", defaultValue: "DevNest123" },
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
  args: { label: "New password", hint: "At least 10 characters, including one number.", defaultValue: "" },
};

export const WithError = {
  args: { label: "Password", defaultValue: "abc", error: "Use at least 10 characters." },
};

export const Disabled = {
  args: { label: "Password", value: "unchanged", disabled: true, hint: "Passwords cannot be edited here." },
};

export const Interactive = {
  args: { label: "Password", defaultValue: "reveal-me-2026" },
  parameters: {
    docs: {
      description: {
        story: "Tab to the eye button and press Space or Enter to reveal the value. The button reports `aria-pressed` so the state is announced.",
      },
    },
  },
};
