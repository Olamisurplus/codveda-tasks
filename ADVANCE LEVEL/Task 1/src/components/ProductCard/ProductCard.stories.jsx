import { useState } from "react";

import ProductCard from "./ProductCard.jsx";
import { FEATURED, PRODUCTS } from "../../data/products.js";

const base = PRODUCTS[0];

export default {
  title: "Components/Product/ProductCard",
  component: ProductCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The catalogue card. It composes `ProductPrice`, `ProductRating`, `DiscountBadge`, `StockStatus`, `WishlistButton` and `AddToCartButton`, so a product grid stays consistent without repeating markup.\n\n`layout=\"grid\"` is the tile used in category pages; `layout=\"list\"` is the row used on search results and the wishlist. The title and image are links and the card itself is not — that keeps the tab order predictable (title → wishlist → add to cart).",
      },
    },
  },
  args: {
    image: base.image,
    imageAlt: base.images[0].alt,
    brand: base.brand,
    title: base.title,
    href: "#product",
    price: base.price,
    compareAtPrice: base.compareAtPrice,
    rating: base.rating,
    reviewCount: base.reviewCount,
    badge: base.badge,
    stock: base.stock,
    stockQuantity: base.stockQuantity,
    layout: "grid",
    wishlistActive: false,
  },
  argTypes: {
    image: { control: "text" },
    imageAlt: { control: "text" },
    brand: { control: "text" },
    title: { control: "text" },
    price: { control: "number" },
    compareAtPrice: { control: "number" },
    currency: { control: "text" },
    rating: { control: { type: "range", min: 0, max: 5, step: 0.1 } },
    reviewCount: { control: "number" },
    badge: { control: "text" },
    stock: { control: "inline-radio", options: ["in-stock", "low-stock", "out-of-stock", "preorder"] },
    stockQuantity: { control: "number" },
    layout: { control: "inline-radio", options: ["grid", "list"] },
    wishlistActive: { control: "boolean" },
    onAddToCart: { action: "add to cart" },
    onToggleWishlist: { action: "toggle wishlist" },
    onQuickView: { action: "quick view" },
  },
};

export const Default = {
  decorators: [(Story) => <div style={{ maxWidth: 280 }}><Story /></div>],
};

export const Grid = {
  render: () => (
    <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
      {PRODUCTS.slice(0, 4).map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          imageAlt={product.images[0].alt}
          brand={product.brand}
          title={product.title}
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          rating={product.rating}
          reviewCount={product.reviewCount}
          badge={product.badge}
          stock={product.stock}
          stockQuantity={product.stockQuantity}
          onAddToCart={() => {}}
          onToggleWishlist={() => {}}
        />
      ))}
    </div>
  ),
  parameters: { docs: { description: { story: "Four live catalogue entries — realistic prices, ratings, badges and stock states." } } },
};

export const ListLayout = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 760 }}>
      {[PRODUCTS[1], PRODUCTS[7]].map((product) => (
        <ProductCard
          key={product.id}
          layout="list"
          image={product.image}
          imageAlt={product.images[0].alt}
          brand={product.brand}
          title={product.title}
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          rating={product.rating}
          reviewCount={product.reviewCount}
          stock={product.stock}
          stockQuantity={product.stockQuantity}
          onAddToCart={() => {}}
          onToggleWishlist={() => {}}
        />
      ))}
    </div>
  ),
  parameters: { docs: { description: { story: "`layout=\"list\"` stacks the media beside the details for search results and wishlists." } } },
};

export const OutOfStock = {
  args: {
    image: PRODUCTS[2].image,
    imageAlt: PRODUCTS[2].images[0].alt,
    brand: PRODUCTS[2].brand,
    title: PRODUCTS[2].title,
    price: PRODUCTS[2].price,
    compareAtPrice: null,
    rating: PRODUCTS[2].rating,
    reviewCount: PRODUCTS[2].reviewCount,
    badge: null,
    stock: "out-of-stock",
  },
  decorators: [(Story) => <div style={{ maxWidth: 280 }}><Story /></div>],
  parameters: { docs: { description: { story: "Out of stock swaps the add-to-cart button for a disabled \"Sold out\" state instead of hiding the action." } } },
};

export const WithWishlist = {
  render: () => {
    const [saved, setSaved] = useState(true);
    return (
      <div style={{ maxWidth: 280 }}>
        <ProductCard
          image={FEATURED.image}
          imageAlt={FEATURED.images[0].alt}
          brand={FEATURED.brand}
          title={FEATURED.title}
          price={FEATURED.price}
          compareAtPrice={FEATURED.compareAtPrice}
          rating={FEATURED.rating}
          reviewCount={FEATURED.reviewCount}
          badge={FEATURED.badge}
          stock={FEATURED.stock}
          wishlistActive={saved}
          onToggleWishlist={() => setSaved((value) => !value)}
          onAddToCart={() => {}}
          onQuickView={() => {}}
        />
      </div>
    );
  },
  parameters: { docs: { description: { story: "Wishlist state is a real toggle: `aria-pressed` flips and the heart fills. Quick view appears on hover or keyboard focus." } } },
};

export const SkeletonFreeGrid = {
  render: () => (
    <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
      {PRODUCTS.slice(4).map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          imageAlt={product.images[0].alt}
          brand={product.brand}
          title={product.title}
          price={product.price}
          rating={product.rating}
          reviewCount={product.reviewCount}
          stock={product.stock}
          stockQuantity={product.stockQuantity}
          onAddToCart={() => {}}
          onToggleWishlist={() => {}}
        />
      ))}
    </div>
  ),
};
