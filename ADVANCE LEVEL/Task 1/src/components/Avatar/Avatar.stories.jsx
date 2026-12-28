import Avatar from "./Avatar.jsx";

export default {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Profile image with an initials fallback. If the image fails to load the component falls back to initials instead of showing a broken-image icon, and the initials are given a deterministic tint per name.\n\nThe status dot is decorative — its meaning is repeated as visually hidden text (\"Online\", \"Busy\"…) so it is not colour-only.",
      },
    },
  },
  args: { name: "Adeola Balogun", size: "md", shape: "circle", status: "online" },
  argTypes: {
    name: { control: "text", description: "Used for initials, alt text and the colour seed." },
    src: { control: "text", description: "Image URL. Falls back to initials on error." },
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl"] },
    shape: { control: "inline-radio", options: ["circle", "square"] },
    status: { control: "inline-radio", options: [null, "online", "away", "busy", "offline"] },
  },
};

export const Default = {};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      {["xs", "sm", "md", "lg", "xl"].map((size) => (
        <Avatar key={size} name="Adeola Balogun" size={size} />
      ))}
    </div>
  ),
};

export const Shapes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Avatar name="Adeola Balogun" size="lg" shape="circle" />
      <Avatar name="Adeola Balogun" size="lg" shape="square" />
    </div>
  ),
};

export const Statuses = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Avatar name="Ada Lovelace" status="online" />
      <Avatar name="Grace Hopper" status="away" />
      <Avatar name="Alan Turing" status="busy" />
      <Avatar name="Katherine Johnson" status="offline" />
    </div>
  ),
};

export const WithImage = {
  args: {
    name: "Ada Lovelace",
    src: "/avatar-sample.svg",
    size: "xl",
    status: "online",
  },
};

export const BrokenImageFallsBack = {
  args: { name: "Grace Hopper", src: "https://example.invalid/missing.jpg", size: "lg" },
  parameters: { docs: { description: { story: "A 404 image degrades to initials rather than a broken icon." } } },
};

export const Group = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center" }}>
      {["Adeola Balogun", "Ada Lovelace", "Grace Hopper", "Alan Turing"].map((name, index) => (
        <span key={name} style={{ marginLeft: index === 0 ? 0 : -10, border: "2px solid #fff", borderRadius: "50%" }}>
          <Avatar name={name} size="sm" />
        </span>
      ))}
      <span style={{ marginLeft: 10, fontFamily: "Inter, sans-serif", fontSize: 14, color: "var(--dn-muted-strong)" }}>+7 others</span>
    </div>
  ),
  parameters: { docs: { description: { story: "Overlapping stack for participant lists — always pair the stack with a text count." } } },
};
