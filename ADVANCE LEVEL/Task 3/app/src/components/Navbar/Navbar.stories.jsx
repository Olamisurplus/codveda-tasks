import Navbar from "./Navbar.jsx";
import SearchBar from "../SearchBar/SearchBar.jsx";

const Brand = () => (
  <>
    <span
      aria-hidden="true"
      style={{
        display: "grid",
        placeItems: "center",
        width: 28,
        height: 28,
        borderRadius: 9,
        background: "linear-gradient(140deg, var(--sg-primary), var(--sg-secondary))",
      }}
    >
      <span style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--sg-accent)" }} />
    </span>
    surplus <span style={{ color: "var(--sg-secondary)" }}>Gd</span>
  </>
);

const links = [
  { label: "New in", href: "#new" },
  { label: "Phones", href: "#phones" },
  { label: "Laptops", href: "#laptops" },
  { label: "Audio", href: "#audio" },
  { label: "Offers", href: "#offers", badge: "-40%" },
];

export default {
  title: "Components/Navigation/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Storefront header for surplus Gd. It carries the promo strip, the brand, an optional inline `SearchBar` slot, category links and the cart / wishlist actions.\n\nLinks live in one `<ul>` for every breakpoint, and the mobile toggle is a real button with `aria-expanded` / `aria-controls`. `Escape` closes the panel, and choosing a link collapses it again. The current category is marked with `activeHref` → `aria-current=\"page\"`.",
      },
    },
  },
  args: {
    brand: <Brand />,
    links,
    activeHref: "#phones",
    announcement: "Free next-day delivery over $500 · 14-day returns",
    sticky: false,
    variant: "light",
  },
  argTypes: {
    brand: { control: false },
    links: { control: "object" },
    activeHref: { control: "text" },
    actions: { control: false, description: "Cart / wishlist controls." },
    search: { control: false, description: "SearchBar slot, shown inline on desktop." },
    announcement: { control: "text", description: "Promo strip above the bar. Pass null to remove." },
    sticky: { control: "boolean" },
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
};

export const Default = {
  render: (args) => (
    <Navbar
      {...args}
      brand={<Brand />}
      actions={<span style={{ fontWeight: 600, fontSize: 14, color: "var(--sg-secondary-hover)" }}>Cart (2)</span>}
    />
  ),
};

export const WithSearch = {
  render: (args) => (
    <Navbar
      {...args}
      brand={<Brand />}
      search={<SearchBar value="" onChange={() => {}} size="sm" placeholder="Search phones, laptops, audio…" />}
      actions={<span style={{ fontWeight: 600, fontSize: 14, color: "var(--sg-secondary-hover)" }}>Cart (2)</span>}
    />
  ),
  parameters: { docs: { description: { story: "The header search slot sits between the brand and the links; it becomes full width in the mobile panel." } } },
};

export const Dark = {
  args: { variant: "dark", announcement: null },
  render: (args) => (
    <Navbar
      {...args}
      brand={<Brand />}
      actions={<span style={{ fontWeight: 600, fontSize: 14, color: "var(--sg-accent)" }}>Sign in</span>}
    />
  ),
};

export const NoAnnouncement = {
  args: { announcement: null, activeHref: "#audio" },
  render: (args) => (
    <Navbar
      {...args}
      brand={<Brand />}
      actions={<span style={{ fontWeight: 600, fontSize: 14, color: "var(--sg-secondary-hover)" }}>Cart (0)</span>}
    />
  ),
};

export const Sticky = {
  args: { sticky: true, announcement: null },
  render: (args) => (
    <div>
      <Navbar
        {...args}
        brand={<Brand />}
        actions={<span style={{ fontWeight: 600, fontSize: 14, color: "var(--sg-secondary-hover)" }}>Cart (2)</span>}
      />
      <div style={{ padding: 24, display: "grid", gap: 14, fontFamily: "var(--sg-font)", color: "var(--sg-neutral-text)" }}>
        {Array.from({ length: 10 }, (_, index) => (
          <p key={index} style={{ margin: 0 }}>
            Scroll — the header stays pinned. Paragraph {index + 1}.
          </p>
        ))}
      </div>
    </div>
  ),
  parameters: { docs: { description: { story: "`sticky` pins the bar with a light blur so product imagery scrolls underneath it." } } },
};

export const Responsive = {
  render: (args) => (
    <Navbar
      {...args}
      brand={<Brand />}
      search={<SearchBar value="" onChange={() => {}} size="sm" />}
      actions={<span style={{ fontWeight: 600, fontSize: 14, color: "var(--sg-secondary-hover)" }}>Cart (2)</span>}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "Below 900px the links collapse into the menu panel. Tab to the toggle, press Space to open, Escape to close.",
      },
    },
  },
};
