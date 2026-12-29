import { useState } from "react";

import Modal from "./Modal.jsx";
import FormButton from "../FormButton/FormButton.jsx";
import InputField from "../InputField/InputField.jsx";
import ProductImageGallery from "../ProductImageGallery/ProductImageGallery.jsx";
import { FEATURED } from "../../data/products.js";

export default {
  title: "Components/Forms & feedback/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Dialog built on a portal with a full focus trap: focus moves to `initialFocusRef` (or the first focusable child) on open, Tab / Shift+Tab cycle inside the panel, `Escape` closes, and focus returns to the element that opened it. Background scroll is locked and restored.\n\nThe panel is labelled by its `title` (`aria-labelledby`) and described by `description`, with `aria-modal=\"true\"`. Sizes: `sm` 400px · `md` 520px · `lg` 720px · `full` (mobile sheet).",
      },
    },
  },
  args: { open: true, title: "Quick view", description: "Nova X9 Pro · 512GB Titanium Blue", size: "md", closeOnBackdrop: true, showClose: true },
  argTypes: {
    open: { control: "boolean" },
    title: { control: "text" },
    description: { control: "text" },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "full"] },
    closeOnBackdrop: { control: "boolean" },
    showClose: { control: "boolean" },
    footer: { control: false },
    onClose: { action: "closed" },
  },
};

const mockOnClose = () => {};

export const Default = {
  args: { onClose: mockOnClose },
  render: (args) => (
    <div>
      <p style={{ fontFamily: "var(--sg-font)", fontSize: 14, color: "var(--sg-muted-strong)", maxWidth: 460 }}>
        The dialog is already open below. Press Tab to cycle inside it, then Escape to close.
      </p>
      <Modal {...args} onClose={mockOnClose}>
        <ProductImageGallery images={FEATURED.images} activeIndex={0} onChange={() => {}} onZoom={() => {}} />
      </Modal>
    </div>
  ),
};

const QuickViewDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ fontFamily: "var(--sg-font)" }}>
      <FormButton type="button" onClick={() => setOpen(true)}>Quick view</FormButton>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Quick view"
        description="Nova X9 Pro · 512GB Titanium Blue"
        footer={
          <>
            <FormButton type="button" variant="ghost" onClick={() => setOpen(false)}>Close</FormButton>
            <FormButton type="button" onClick={() => setOpen(false)}>Add to cart</FormButton>
          </>
        }
      >
        <p style={{ margin: "0 0 16px", fontFamily: "var(--sg-font)" }}>
          Focus moves into the dialog on open and returns to this button when it closes.
        </p>
        <InputField label="Quantity" type="number" defaultValue="1" hint="Maximum 3 per order." />
      </Modal>
    </div>
  );
};

export const Interactive = {
  render: () => <QuickViewDemo />,
  parameters: { docs: { description: { story: "Open it, tab to the last control, then press Tab once more — focus wraps to the first control inside the dialog." } } },
};

export const Confirmation = {
  render: () => (
    <Modal
      open
      onClose={mockOnClose}
      size="sm"
      title="Remove from cart?"
      description="Nova X9 Pro will be removed from your basket."
      footer={
        <>
          <FormButton type="button" variant="ghost">Cancel</FormButton>
          <FormButton type="button" variant="danger">Remove item</FormButton>
        </>
      }
    >
      <p style={{ margin: 0, fontFamily: "var(--sg-font)" }}>This cannot be undone, but you can add it back at any time.</p>
    </Modal>
  ),
};

export const Large = {
  args: { size: "lg", onClose: mockOnClose, title: "Delivery & returns", description: "Everything you need to know before you order." },
  render: (args) => (
    <Modal {...args}>
      <ul style={{ margin: 0, paddingLeft: 20, fontFamily: "var(--sg-font)", display: "grid", gap: 8 }}>
        <li>Free next-day delivery on orders over $500.</li>
        <li>14-day returns, no restocking fee.</li>
        <li>Two-year surplus Gd warranty on all devices.</li>
      </ul>
    </Modal>
  ),
};

export const WithoutCloseButton = {
  args: { size: "sm", showClose: false, closeOnBackdrop: false, onClose: mockOnClose, title: "Confirm your email", description: "Required before checkout." },
  render: (args) => (
    <Modal {...args} footer={<FormButton type="button">Send the link again</FormButton>}>
      <p style={{ margin: 0, fontFamily: "var(--sg-font)" }}>We cannot close this until you confirm — a deliberate use of a modal without an escape hatch.</p>
    </Modal>
  ),
};
