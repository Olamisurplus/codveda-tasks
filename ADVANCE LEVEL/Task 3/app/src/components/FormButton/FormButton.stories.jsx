import FormButton from "./FormButton.jsx";

export default {
  title: "Components/Forms & feedback/FormButton",
  component: FormButton,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Submit button for forms. It defaults to `type=\"submit\"`, so pressing Enter inside any field submits the form, and while `loading` it disables itself, sets `aria-busy` and shows a spinner with a \"Saving\" label.\n\nSix emphasis levels are available; use `primary` for the single main action in a form and `ghost` / `outline` for cancel-style actions.",
      },
    },
  },
  args: { children: "Save delivery details", variant: "primary", size: "md", type: "submit" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "accent", "outline", "subtle", "ghost", "danger", "success"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    loading: { control: "boolean" },
    loadingLabel: { control: "text" },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
    type: { control: "inline-radio", options: ["submit", "button", "reset"] },
    onClick: { action: "clicked" },
  },
};

export const Default = {};

export const Variants = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {["primary", "secondary", "accent", "outline", "subtle", "ghost", "danger", "success"].map((variant) => (
        <FormButton key={variant} variant={variant} type="button">
          {variant}
        </FormButton>
      ))}
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <FormButton size="sm" type="button">Small</FormButton>
      <FormButton size="md" type="button">Medium</FormButton>
      <FormButton size="lg" type="button">Large</FormButton>
    </div>
  ),
};

export const Loading = { args: { loading: true, loadingLabel: "Saving details" } };

export const Disabled = { args: { disabled: true } };

export const FullWidth = {
  args: { fullWidth: true },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
};

export const InAForm = {
  render: () => (
    <form
      onSubmit={(event) => event.preventDefault()}
      style={{ display: "grid", gap: 14, maxWidth: 340, fontFamily: "var(--sg-font)" }}
    >
      <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
        Email address
        <input
          type="email"
          placeholder="you@example.com"
          style={{
            minHeight: 42,
            padding: "0 12px",
            fontFamily: "inherit",
            fontSize: 15,
            border: "1px solid var(--sg-line-strong)",
            borderRadius: 10,
          }}
        />
      </label>
      <FormButton>Subscribe to drops</FormButton>
      <p style={{ margin: 0, fontSize: 12, color: "var(--sg-muted-strong)" }}>
        Press Enter inside the field — the button submits without extra JavaScript.
      </p>
    </form>
  ),
};
