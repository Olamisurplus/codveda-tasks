import { useState } from "react";

import Avatar from "../Avatar/Avatar.jsx";
import Button from "../Button/Button.jsx";
import Navbar from "./Navbar.jsx";

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Components", href: "#components" },
  { label: "Tokens", href: "#tokens" },
  { label: "Changelog", href: "#changelog" },
];

const Brand = () => (
  <>
    <span
      aria-hidden="true"
      style={{
        display: "grid",
        placeItems: "center",
        width: 26,
        height: 26,
        borderRadius: 8,
        background: "var(--dn-blue)",
        color: "var(--dn-text-on-brand)",
        fontSize: 13,
        fontWeight: 800,
      }}
    >
      D
    </span>
    DevNest
  </>
);

export default {
  title: "Components/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Responsive top navigation. Links live in one `<ul>` for every breakpoint, and the mobile toggle is a real button with `aria-expanded` / `aria-controls`. `Escape` closes the panel while focus stays on the toggle.\n\nThe bar is a `<header>` containing a `<nav aria-label=\"Main\">`, so it shows up in the screen-reader landmark list. Mark the current page with `activeHref` — it becomes `aria-current=\"page\"`.",
      },
    },
  },
  args: { brand: <Brand />, links, activeHref: "#components", sticky: false, variant: "light" },
  argTypes: {
    brand: { control: false },
    links: { control: "object" },
    activeHref: { control: "text" },
    actions: { control: false },
    sticky: { control: "boolean" },
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
};

export const Default = {
  render: (args) => (
    <Navbar
      {...args}
      brand={<Brand />}
      actions={
        <>
          <Button variant="ghost" size="sm">Sign in</Button>
          <Button size="sm">Get started</Button>
        </>
      }
    />
  ),
};

export const Dark = {
  render: (args) => (
    <Navbar
      {...args}
      variant="dark"
      brand={<Brand />}
      actions={<Button size="sm" variant="secondary">Get started</Button>}
    />
  ),
};

export const WithAvatarActions = {
  render: (args) => (
    <Navbar
      {...args}
      brand={<Brand />}
      actions={
        <>
          <Button variant="outline" size="sm">Docs</Button>
          <Avatar name="Adeola Balogun" size="sm" status="online" />
        </>
      }
    />
  ),
};

export const Sticky = {
  args: { sticky: true },
  render: (args) => (
    <div>
      <Navbar {...args} brand={<Brand />} actions={<Button size="sm">Get started</Button>} />
      <div style={{ display: "grid", gap: 16, padding: 24, fontFamily: "Inter, sans-serif" }}>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index} style={{ margin: 0, color: "var(--dn-text-secondary)" }}>
            Scroll the page — the bar stays pinned to the top. Paragraph {index + 1}.
          </p>
        ))}
      </div>
    </div>
  ),
  parameters: { layout: "fullscreen", docs: { description: { story: "`sticky` pins the bar to the top of the viewport with a subtle blur behind it." } } },
};

export const Responsive = {
  render: (args) => {
    const [active, setActive] = useState("#components");
    return (
      <div>
        <Navbar
          {...args}
          brand={<Brand />}
          activeHref={active}
          links={links.map((link) => ({ ...link, onClick: () => setActive(link.href) }))}
          actions={
            <>
              <Button variant="ghost" size="sm">Sign in</Button>
              <Button size="sm">Get started</Button>
            </>
          }
        />
        <div style={{ padding: 24, fontFamily: "Inter, sans-serif", color: "var(--dn-text-secondary)" }}>
          <p>Narrow the preview below 760px, then use the menu button.</p>
        </div>
      </div>
    );
  },
  parameters: { docs: { description: { story: "The mobile panel opens with the toggle, closes on Escape, and collapses again after a link is chosen." } } },
};
