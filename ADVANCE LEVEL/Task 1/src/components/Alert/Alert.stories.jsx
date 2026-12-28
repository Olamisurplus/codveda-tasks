import Button from "../Button/Button.jsx";
import Alert from "./Alert.jsx";

export default {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Inline message for feedback that belongs in the page flow. `info`, `success` and `warning` use `role=\"status\"` (polite); `danger` uses `role=\"alert\"` (assertive) because it usually means the user's action failed.\n\nKeep the message short, say what happened and what to do next, and never rely on the colour alone — the text carries the meaning.",
      },
    },
  },
  args: { title: "Heads up", children: "Your trial ends in 3 days.", variant: "info", dismissible: false },
  argTypes: {
    variant: { control: "inline-radio", options: ["info", "success", "warning", "danger"] },
    title: { control: "text" },
    dismissible: { control: "boolean" },
    onDismiss: { action: "dismissed" },
    action: { control: false },
    icon: { control: false },
  },
};

export const Default = {};

export const Variants = {
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 560 }}>
      <Alert variant="info" title="New in 0.1.0">
        Focus trapping, keyboard support and a Pagination component.
      </Alert>
      <Alert variant="success" title="Deployment succeeded">
        Build finished in 41s and is live on the staging URL.
      </Alert>
      <Alert variant="warning" title="Usage at 82%">
        You have used 82% of this month's build minutes.
      </Alert>
      <Alert variant="danger" title="Payment declined">
        The card ending 4242 was declined. Update your payment method to keep builds running.
      </Alert>
    </div>
  ),
};

export const WithAction = {
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Alert
        variant="warning"
        title="Two-factor authentication is off"
        action={<Button size="sm" variant="outline">Enable 2FA</Button>}
      >
        Turning it on takes about a minute and protects every workspace member.
      </Alert>
    </div>
  ),
};

export const Dismissible = {
  args: { dismissible: true, title: "Invite sent", children: "ada@company.com will receive an email shortly.", variant: "success" },
  parameters: { docs: { description: { story: "The close button is icon-only, so it carries a visible-to-screen-readers \"Dismiss message\" label." } } },
};

export const PlainText = {
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Alert variant="info">Your workspace was moved to the Team plan.</Alert>
    </div>
  ),
  parameters: { docs: { description: { story: "Titles are optional — for a one-line message the text alone is enough." } } },
};

export const Interactive = {
  args: { dismissible: true, variant: "danger", title: "Could not save", children: "Check your connection and try again." },
};
