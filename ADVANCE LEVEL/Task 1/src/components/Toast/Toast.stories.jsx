import Toast from "./Toast.jsx";
import ToastProvider, { useToast } from "./ToastProvider.jsx";
import FormButton from "../FormButton/FormButton.jsx";

export default {
  title: "Components/Forms & feedback/Toast",
  component: Toast,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Transient confirmation — \"Added to cart\", \"Saved to wishlist\", \"Coupon applied\".\n\n`ToastProvider` owns a permanently mounted `aria-live=\"polite\"` region (an empty live region must exist before the first message for announcements to be reliable), keeps a queue with independent timers, and pauses nothing the merchant cannot control: pass `duration: 0` for a sticky toast. Toasts stack bottom-right by default and cap at `max` items.\n\nUse `Toast` directly only if you render your own live region.",
      },
    },
  },
  subcomponents: { ToastProvider },
  args: { title: "Added to cart", children: "Nova X9 Pro · 512GB Titanium Blue", variant: "success" },
  argTypes: {
    variant: { control: "inline-radio", options: ["success", "error", "warning", "info"] },
    title: { control: "text" },
    children: { control: "text" },
    onClose: { control: false },
    action: { control: false },
  },
};

export const Default = {
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
};

export const Variants = {
  render: () => (
    <div style={{ display: "grid", gap: 14, maxWidth: 400 }}>
      <Toast variant="success" title="Added to cart" onClose={() => {}}>Pulse Studio ANC · Midnight Black</Toast>
      <Toast variant="info" title="Saved for later" onClose={() => {}}>AeroBook Air 14 is on your wishlist.</Toast>
      <Toast variant="warning" title="Low stock" onClose={() => {}}>Only 2 units of the Titan bundle remain.</Toast>
      <Toast variant="error" title="Payment failed" onClose={() => {}}>Your card was declined. No charge was made.</Toast>
    </div>
  ),
};

export const WithAction = {
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <Toast
        variant="success"
        title="Item removed"
        onClose={() => {}}
        action={<FormButton size="sm" variant="ghost" type="button">Undo</FormButton>}
      >
        Nova X9 Pro removed from your cart.
      </Toast>
    </div>
  ),
};

const Demo = () => {
  const toast = useToast();
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420, fontFamily: "var(--sg-font)" }}>
      <p style={{ margin: 0, fontSize: 14, color: "var(--sg-muted-strong)" }}>
        Fire real toasts from the provider — each one lands in the live region bottom-right.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <FormButton type="button" onClick={() => toast.success("Added to cart", "Pulse Studio ANC · Midnight Black")}>
          Success toast
        </FormButton>
        <FormButton type="button" variant="secondary" onClick={() => toast.info("Wishlist updated", "Saved AeroBook Air 14")}>
          Info toast
        </FormButton>
        <FormButton type="button" variant="outline" onClick={() => toast.warning("Only 2 left", "Titan bundle")}>
          Warning toast
        </FormButton>
        <FormButton type="button" variant="danger" onClick={() => toast.error("Payment failed", "Your card was declined.")}>
          Error toast
        </FormButton>
        <FormButton
          type="button"
          variant="ghost"
          onClick={() => toast.push({ title: "Sticky toast", children: "No timer — dismiss it yourself.", duration: 0 })}
        >
          Sticky toast
        </FormButton>
      </div>
    </div>
  );
};

export const ProviderPlayground = {
  decorators: [(Story) => <ToastProvider><Story /></ToastProvider>],
  render: () => <Demo />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "The provider renders into `document.body` through a portal, so toasts escape any overflow container. Each is dismissible and announced once.",
      },
    },
  },
};
