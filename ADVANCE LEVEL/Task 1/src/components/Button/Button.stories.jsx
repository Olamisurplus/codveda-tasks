import { ArrowRight } from "../../lib/icons.jsx";
import Button from "./Button.jsx";

const VARIANTS = ["primary", "secondary", "outline", "ghost", "danger", "success"];
const SIZES = ["sm", "md", "lg"];

const Row = ({ children }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
    {children}
  </div>
);

export default {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The library's primary action control. Renders a native `<button>` so keyboard activation, focus rings and form submission behave exactly as the browser defines them.\n\nUse `primary` for the single most important action in a view, `secondary` / `outline` / `ghost` for progressively quieter actions, and `danger` only for destructive actions such as deleting a record.",
      },
    },
  },
  args: { children: "Save changes", variant: "primary", size: "md" },
  argTypes: {
    variant: { control: "inline-radio", options: VARIANTS, description: "Visual emphasis." },
    size: { control: "inline-radio", options: SIZES, description: "Control height and text size." },
    loading: { control: "boolean", description: "Swaps the label for a spinner and disables the button." },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean", description: "Stretch to the parent width." },
    iconLeft: { control: false },
    iconRight: { control: false },
    onClick: { action: "clicked" },
  },
};

export const Default = {};

export const Variants = {
  render: () => (
    <Row>
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant[0].toUpperCase() + variant.slice(1)}
        </Button>
      ))}
    </Row>
  ),
  parameters: { docs: { description: { story: "Six emphasis levels, all sharing the same padding, radius and focus ring." } } },
};

export const Sizes = {
  render: () => (
    <Row>
      {SIZES.map((size) => (
        <Button key={size} size={size}>
          Size {size}
        </Button>
      ))}
    </Row>
  ),
};

export const WithIcons = {
  render: () => (
    <Row>
      <Button iconRight={<ArrowRight size={16} />}>Continue</Button>
      <Button variant="outline" iconLeft={<ArrowRight size={16} />}>
        Back to library
      </Button>
    </Row>
  ),
};

export const Disabled = {
  render: () => (
    <Row>
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant} disabled>
          {variant}
        </Button>
      ))}
    </Row>
  ),
  parameters: { docs: { description: { story: "Disabled buttons keep their size but drop to 55% opacity, and stop responding to pointer and keyboard input." } } },
};

export const Loading = {
  args: { loading: true, children: "Saving" },
  parameters: { docs: { description: { story: "`loading` sets `aria-busy`, disables the button and reserves the space so the layout does not jump." } } },
};

export const FullWidth = {
  args: { fullWidth: true, children: "Create workspace" },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export const Interactive = {
  args: { children: "Click me" },
  parameters: {
    docs: {
      description: {
        story: "Every button is focusable with Tab and activates with Enter or Space. The focus ring is a 3px blue glow, visible in both light and dark backgrounds.",
      },
    },
  },
};
