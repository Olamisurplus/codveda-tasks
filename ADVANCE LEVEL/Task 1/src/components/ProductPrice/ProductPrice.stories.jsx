import ProductPrice from "./ProductPrice.jsx";

export default {
  title: "Components/Product/ProductPrice",
  component: ProductPrice,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Price display for a product. The previous price is wrapped in `<s>` (so it is announced as no longer current) with a hidden \"Was\" prefix, and the percentage saving is derived from the two amounts rather than typed by hand.\n\n`currency` and `locale` are passed to `Intl.NumberFormat`, so the same component renders $1,199, ₦1,799,000 or €1.099,00.",
      },
    },
  },
  args: { price: 1199, compareAtPrice: 1349, currency: "USD", size: "md", showDiscount: true },
  argTypes: {
    price: { control: "number" },
    compareAtPrice: { control: "number" },
    currency: { control: "text" },
    locale: { control: "text" },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "xl"] },
    showDiscount: { control: "boolean" },
    inStock: { control: "boolean" },
    freeShipping: { control: "boolean" },
  },
};

export const Default = {};

export const OnSale = {
  args: { price: 399, compareAtPrice: 449 },
  parameters: { docs: { description: { story: "The saving (11%) is derived from the two prices and labelled \"Save\", not just a colour change." } } },
};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <ProductPrice price={1199} compareAtPrice={1349} size="sm" />
      <ProductPrice price={1199} compareAtPrice={1349} size="md" />
      <ProductPrice price={1199} compareAtPrice={1349} size="lg" />
      <ProductPrice price={1199} compareAtPrice={1349} size="xl" />
    </div>
  ),
};

export const Currencies = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <ProductPrice price={1199} currency="USD" />
      <ProductPrice price={1799000} currency="NGN" locale="en-NG" />
      <ProductPrice price={1099} currency="EUR" locale="de-DE" />
      <ProductPrice price={949} currency="GBP" locale="en-GB" />
    </div>
  ),
  parameters: { docs: { description: { story: "One component, four storefronts — the formatting comes from `Intl.NumberFormat`." } } },
};

export const OutOfStock = {
  args: { price: 249, inStock: false },
};

export const FreeDelivery = {
  args: { price: 429, freeShipping: true },
};

export const DiscountHidden = {
  args: { price: 1299, compareAtPrice: 1399, showDiscount: false },
  parameters: { docs: { description: { story: "Some markets show the struck-through price without the percentage — `showDiscount={false}`." } } },
};
