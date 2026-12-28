import { useState } from "react";

import ProductImageGallery from "./ProductImageGallery.jsx";
import { FEATURED } from "../../data/products.js";

export default {
  title: "Components/Product/ProductImageGallery",
  component: ProductImageGallery,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Product gallery with one large image and a thumbnail strip.\n\n- Thumbnails are buttons with `aria-pressed`; only the selected one is in the tab order, and Arrow / Home / End move between them.\n- The large image keeps descriptive alt text, and a counter is exposed once (visually) with a screen-reader-only version.\n- Arrows disable at the ends rather than wrapping silently.",
      },
    },
  },
  args: { images: FEATURED.images, thumbnails: "bottom", showCounter: true },
  argTypes: {
    images: { control: "object", description: "`{ src, alt, thumb? }[]`" },
    thumbnails: { control: "inline-radio", options: ["bottom", "left"] },
    showCounter: { control: "boolean" },
    onChange: { action: "image changed" },
    onZoom: { control: false },
  },
};

const Controlled = (args) => {
  const [index, setIndex] = useState(0);
  return (
    <div style={{ maxWidth: 460 }}>
      <ProductImageGallery {...args} activeIndex={index} onChange={setIndex} onZoom={() => {}} />
    </div>
  );
};

export const Default = { render: Controlled };

export const ThumbnailsLeft = {
  args: { thumbnails: "left" },
  render: Controlled,
  parameters: { docs: { description: { story: "`thumbnails=\"left\"` suits wide product pages; it stacks under the image below 640px." } } },
};

export const SingleImage = {
  args: { images: [FEATURED.images[0]] },
  render: Controlled,
  parameters: { docs: { description: { story: "With one image the strip, arrows and counter are all omitted — no dead controls." } } },
};

export const KeyboardInteraction = {
  render: Controlled,
  parameters: {
    docs: {
      description: {
        story: "Tab to the selected thumbnail, then use ← → to move through the images. The focused thumbnail follows the selection.",
      },
    },
  },
};
