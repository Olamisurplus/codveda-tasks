import Tooltip from "./Tooltip.jsx";
import FormButton from "../FormButton/FormButton.jsx";
import { Info, Shield, Truck } from "../../lib/icons.jsx";

export default {
  title: "Components/Forms & feedback/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Short supplementary hint attached to a single element. It opens on hover **and** keyboard focus (so it is never mouse-only), waits `delay` ms to avoid flicker, and Escape dismisses it. While open the trigger gets `aria-describedby`, so the hint is announced.\n\nNever put interactive content or essential information in a tooltip — if the user must act on it, use an `Alert` or a `Modal`.",
      },
    },
  },
  args: { content: "Delivered in 1–2 working days in Lagos.", position: "top", delay: 120 },
  argTypes: {
    content: { control: "text" },
    position: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    delay: { control: { type: "number", min: 0, max: 1000, step: 20 } },
    disabled: { control: "boolean" },
    children: { control: false, description: "The trigger — must be a single focusable element." },
  },
};

const trigger = <FormButton type="button" variant="outline">Delivery estimate</FormButton>;

export const Default = { args: { children: trigger } };

export const Positions = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 28, padding: "40px 0" }}>
      {["top", "right", "bottom", "left"].map((position) => (
        <Tooltip key={position} position={position} content={`Tooltip on ${position}`}>
          <FormButton type="button" variant="subtle">{position}</FormButton>
        </Tooltip>
      ))}
    </div>
  ),
};

export const OnIcon = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 18, color: "var(--sg-secondary-hover)" }}>
      <Tooltip content="Free delivery over $500">
        <button type="button" aria-label="Delivery information" style={{ padding: 6, color: "inherit", background: "none", border: 0, borderRadius: 8 }}>
          <Truck size={18} />
        </button>
      </Tooltip>
      <Tooltip content="Two-year surplus Gd warranty">
        <button type="button" aria-label="Warranty information" style={{ padding: 6, color: "inherit", background: "none", border: 0, borderRadius: 8 }}>
          <Shield size={18} />
        </button>
      </Tooltip>
      <Tooltip content="Prices include VAT">
        <button type="button" aria-label="Pricing information" style={{ padding: 6, color: "inherit", background: "none", border: 0, borderRadius: 8 }}>
          <Info size={18} />
        </button>
      </Tooltip>
    </div>
  ),
  parameters: { docs: { description: { story: "Icon triggers carry their own `aria-label`, and the tooltip adds the description on top." } } },
};

export const KeyboardOnly = {
  args: { children: trigger, content: "Tab here, and the tooltip opens without a mouse." },
  parameters: { docs: { description: { story: "Focus the button with Tab — the hint appears; press Escape to dismiss it." } } },
};

export const Disabled = {
  args: { children: trigger, content: "This will never show", disabled: true },
};
