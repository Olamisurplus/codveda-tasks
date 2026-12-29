import DiscountBadge from "./DiscountBadge.jsx";

export default {
  title: "Components/Product/DiscountBadge",
  component: DiscountBadge,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Sale marker used on cards, gallery corners and price rows. Pass `percent` directly, or a `price` + `compareAtPrice` pair and the percentage is computed with the shared `discountPercent` helper (rounded down, so a discount is never overstated).\n\nThe default amber variant announces \"Sale: -15%\" to screen readers so the percentage is not just a visual sticker.",
      },
    },
  },
  args: { percent: 15, variant: "accent", size: "md" },
  argTypes: {
    percent: { control: { type: "number", min: 0, max: 90 } },
    price: { control: "number" },
    compareAtPrice: { control: "number" },
    label: { control: "text", description: "Overrides the computed text, e.g. \"Deal of the day\"." },
    variant: { control: "inline-radio", options: ["accent", "danger", "subtle", "outline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};

export const Default = {};

export const Variants = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <DiscountBadge percent={10} variant="accent" />
      <DiscountBadge percent={25} variant="danger" />
      <DiscountBadge percent={40} variant="subtle" />
      <DiscountBadge percent={5} variant="outline" />
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <DiscountBadge percent={15} size="sm" />
      <DiscountBadge percent={15} size="md" />
      <DiscountBadge percent={15} size="lg" />
    </div>
  ),
};

export const DerivedFromPrices = {
  args: { percent: undefined, price: 149.99, compareAtPrice: 179.99 },
  parameters: { docs: { description: { story: "Passing the two prices avoids the badge disagreeing with the price block — both use the same helper." } } },
};

export const CustomLabel = {
  args: { label: "Deal of the day", percent: 0 },
};

export const InContext = {
  render: () => (
    <div
      style={{
        position: "relative",
        display: "grid",
        placeItems: "center",
        width: 260,
        height: 200,
        background: "linear-gradient(165deg,#f8fafc,#eef2f9)",
        border: "1px solid var(--sg-line)",
        borderRadius: 18,
      }}
    >
      <span style={{ position: "absolute", top: 12, left: 12 }}>
        <DiscountBadge price={1199} compareAtPrice={1349} />
      </span>
      <img src={PRODUCT_IMAGES.phoneFront} alt="" width={400} height={400} style={{ maxHeight: 150 }} />
    </div>
  ),
};
