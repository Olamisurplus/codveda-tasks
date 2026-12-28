import Button from "../Button/Button.jsx";
import Tooltip from "./Tooltip.jsx";

export default {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Short supplementary hint attached to a single trigger. It opens on pointer hover **and** on keyboard focus, and closes on `Escape` — so it is never mouse-only.\n\nThe trigger keeps its normal semantics; the tooltip adds only `aria-describedby` pointing at the bubble text. Tooltips must never hold essential information or interactive content — put those in a visible label or a popover.",
      },
    },
  },
  args: { content: "Copy the install command", position: "top", delay: 120 },
  argTypes: {
    content: { control: "text", description: "The hint. Keep it under about eight words." },
    position: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    delay: { control: { type: "number", min: 0, max: 800, step: 20 }, description: "Milliseconds before the bubble appears." },
    disabled: { control: "boolean" },
  },
};

export const Default = {
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="outline">Hover or focus me</Button>
    </Tooltip>
  ),
};

export const Positions = {
  render: () => (
    <div style={{ display: "grid", gap: 28, gridTemplateColumns: "repeat(2, auto)", justifyItems: "center", padding: 40 }}>
      <Tooltip content="Top" position="top"><Button variant="secondary" size="sm">Top</Button></Tooltip>
      <Tooltip content="Right" position="right"><Button variant="secondary" size="sm">Right</Button></Tooltip>
      <Tooltip content="Left" position="left"><Button variant="secondary" size="sm">Left</Button></Tooltip>
      <Tooltip content="Bottom" position="bottom"><Button variant="secondary" size="sm">Bottom</Button></Tooltip>
    </div>
  ),
};

export const OnIconButton = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <Tooltip content="Settings">
        <Button variant="ghost" aria-label="Settings">⚙</Button>
      </Tooltip>
      <Tooltip content="Delete forever">
        <Button variant="danger" aria-label="Delete">🗑</Button>
      </Tooltip>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Icon-only triggers still need their own accessible name (`aria-label`); the tooltip is a convenience for sighted users, not a substitute.",
      },
    },
  },
};

export const Interactive = {
  render: (args) => (
    <Tooltip {...args} content="Press Tab to reach me, then Escape to dismiss">
      <Button>Keyboard friendly</Button>
    </Tooltip>
  ),
  parameters: { docs: { description: { story: "Focus the trigger with Tab, then press Escape — the bubble closes while focus stays on the button." } } },
};
