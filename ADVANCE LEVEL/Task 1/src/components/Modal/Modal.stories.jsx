import { useRef, useState } from "react";

import Button from "../Button/Button.jsx";
import TextInput from "../TextInput/TextInput.jsx";
import Modal from "./Modal.jsx";

export default {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Dialog with a full keyboard contract:\n\n- Focus moves into the panel on open and is trapped there (Tab / Shift+Tab cycle).\n- `Escape` and the close button dismiss it.\n- Focus returns to the element that opened it.\n- Background scroll is locked while it is open.\n- `aria-modal=\"true\"` plus `aria-labelledby` / `aria-describedby` give it a name and hide the rest of the page from assistive tech.\n\nIt renders through a portal, so no parent `overflow: hidden` can clip it.",
      },
    },
  },
  args: { title: "Create a project", description: "Projects group components, docs and releases.", size: "md", showClose: true, closeOnBackdrop: true },
  argTypes: {
    open: { control: "boolean" },
    title: { control: "text" },
    description: { control: "text" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    showClose: { control: "boolean" },
    closeOnBackdrop: { control: "boolean", description: "Backdrop click closes the dialog. Escape always works." },
    onClose: { action: "closed" },
    footer: { control: false },
  },
};

function Demo(props) {
  const [open, setOpen] = useState(false);
  const openerRef = useRef(null);

  return (
    <>
      <Button ref={openerRef} onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Modal
        {...props}
        open={open}
        onClose={() => {
          setOpen(false);
          props.onClose?.();
        }}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Create project</Button>
          </>
        }
      >
        <div style={{ display: "grid", gap: 16 }}>
          <TextInput label="Project name" placeholder="DevNest UI" required />
          <TextInput label="Repository" placeholder="acme/devnest-ui" hint="Paste the Git URL or owner/name." />
        </div>
      </Modal>
    </>
  );
}

export const Default = {
  render: (args) => <Demo {...args} />,
};

export const Small = {
  render: (args) => <Demo {...args} size="sm" title="Delete component?" description="This cannot be undone." />,
};

export const Large = {
  render: (args) => <Demo {...args} size="lg" title="Publish release" description="Publishing is permanent — the version number cannot be reused." />,
};

export const LongContent = {
  render: (args) => (
    <Demo {...args} title="Terms of use" size="md">
      <div style={{ display: "grid", gap: 12 }}>
        {Array.from({ length: 8 }, (_, index) => (
          <p key={index} style={{ margin: 0 }}>
            {index + 1}. DevNest UI is provided as-is for evaluation and internal products. You are responsible
            for accessibility testing in your own application context.
          </p>
        ))}
      </div>
    </Demo>
  ),
  parameters: { docs: { description: { story: "The body scrolls while the header and footer stay put, so the actions never leave the screen." } } },
};

export const NoCloseButton = {
  render: (args) => <Demo {...args} title="Confirm your email" showClose={false} description="You must act before continuing." />,
  parameters: { docs: { description: { story: "`showClose={false}` suits blocking confirmations; Escape still closes it unless the product genuinely needs to block." } } },
};

export const Sizes = {
  render: () => {
    const [open, setOpen] = useState(null);
    return (
      <>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Button variant="outline" onClick={() => setOpen("sm")}>Small</Button>
          <Button variant="outline" onClick={() => setOpen("md")}>Medium</Button>
          <Button variant="outline" onClick={() => setOpen("lg")}>Large</Button>
        </div>
        <Modal
          open={open !== null}
          onClose={() => setOpen(null)}
          size={open || "md"}
          title={`${open} dialog`}
          description="Resize the viewport — below 560px the dialog becomes a bottom sheet."
        >
          <p style={{ margin: 0 }}>Tab through the close button and the footer actions to see the focus loop.</p>
        </Modal>
      </>
    );
  },
  parameters: { docs: { description: { story: "Three widths. On narrow screens every size becomes a full-width bottom sheet." } } },
};
