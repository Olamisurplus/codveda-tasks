import ProductRating from "./ProductRating.jsx";

export default {
  title: "Components/Product/ProductRating",
  component: ProductRating,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Star rating. The stars are decorative (`aria-hidden`) and a single `role=\"img\"` label reads \"4.8 out of 5 stars, 1,284 reviews\" — so a screen reader hears one sentence instead of ten star glyphs.\n\nHalf stars come from clipping the filled layer to a percentage, not from a separate half-star icon. Pass `onReviewsClick` to turn the review count into a button.",
      },
    },
  },
  args: { rating: 4.8, reviewCount: 1284, max: 5, size: "md", showValue: true },
  argTypes: {
    rating: { control: { type: "range", min: 0, max: 5, step: 0.1 } },
    reviewCount: { control: "number" },
    max: { control: { type: "number", min: 3, max: 10 } },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    showValue: { control: "boolean" },
    onReviewsClick: { action: "reviews clicked" },
  },
};

export const Default = {};

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 14 }}>
      <ProductRating rating={4.6} reviewCount={2310} size="sm" />
      <ProductRating rating={4.6} reviewCount={2310} size="md" />
      <ProductRating rating={4.6} reviewCount={2310} size="lg" />
    </div>
  ),
};

export const HalfStars = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <ProductRating rating={5} reviewCount={412} />
      <ProductRating rating={4.5} reviewCount={188} />
      <ProductRating rating={3.7} reviewCount={92} />
      <ProductRating rating={2.5} reviewCount={31} />
      <ProductRating rating={0.5} reviewCount={4} />
    </div>
  ),
  parameters: { docs: { description: { story: "Any fractional rating renders correctly because the fill is clipped by percentage." } } },
};

export const WithoutValue = {
  args: { showValue: false, reviewCount: undefined },
  parameters: { docs: { description: { story: "Compact variant for tight card layouts — the accessible name still carries the score." } } },
};

export const Interactive = {
  args: { rating: 4.4, reviewCount: 531, onReviewsClick: () => {} },
  parameters: { docs: { description: { story: "With `onReviewsClick` the count becomes a link-styled button that jumps to the reviews section." } } },
};

export const NoReviews = {
  args: { rating: 0, reviewCount: 0 },
};
