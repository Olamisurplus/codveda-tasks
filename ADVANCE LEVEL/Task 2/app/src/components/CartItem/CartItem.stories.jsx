import { useState } from "react";

import CartItem from "./CartItem.jsx";
import { CART_SEED, PRODUCTS } from "../../data/products.js";

const line = CART_SEED[0];

export default {
  title: "Components/Shopping/CartItem",
  component: CartItem,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "One cart line: thumbnail, brand, product link, chosen variant, a quantity stepper and a remove button.\n\nThe line total is labelled (\"Line total $1,199\") so a screen reader does not just hear a number, and remove spells out which product it removes. Out-of-stock lines explain what to do instead of silently failing at checkout.",
      },
    },
  },
  args: {
    image: line.image,
    imageAlt: line.images[0].alt,
    brand: line.brand,
    title: line.title,
    variant: line.variant,
    price: line.price,
    quantity: 1,
    currency: "USD",
    href: "#product",
  },
  argTypes: {
    image: { control: "text" },
    brand: { control: "text" },
    title: { control: "text" },
    variant: { control: "text" },
    price: { control: "number" },
    quantity: { control: { type: "number", min: 1, max: 10 } },
    maxQuantity: { control: "number" },
    stock: { control: "inline-radio", options: ["in-stock", "low-stock", "out-of-stock"] },
    onQuantityChange: { action: "quantity changed" },
    onRemove: { action: "removed" },
    disabled: { control: "boolean" },
  },
};

export const Default = {};

export const WithQuantity = {
  args: { quantity: 2 },
  parameters: { docs: { description: { story: "The line total is `price × quantity` and updates as the stepper changes." } } },
};

const earbuds = PRODUCTS[7];

export const OutOfStock = {
  args: {
    image: earbuds.image,
    imageAlt: earbuds.images[0].alt,
    brand: earbuds.brand,
    title: earbuds.title,
    variant: "Cloud White",
    price: earbuds.price,
    stock: "out-of-stock",
    quantity: 1,
  },
  parameters: { docs: { description: { story: "Out-of-stock text sits above the controls so the shopper knows to remove it before checkout." } } },
};

export const Disabled = {
  args: { disabled: true, quantity: 1 },
  parameters: { docs: { description: { story: "Used while an order is being edited server-side — controls are disabled, copy stays readable." } } },
};

export const CartList = {
  render: () => {
    const [lines, setLines] = useState(CART_SEED.map((entry) => ({ ...entry })));
    return (
      <div style={{ display: "grid", gap: 12, maxWidth: 720 }}>
        {lines.map((entry) => (
          <CartItem
            key={entry.id}
            image={entry.image}
            imageAlt={entry.images[0].alt}
            brand={entry.brand}
            title={entry.title}
            variant={entry.variant}
            price={entry.price}
            currency={entry.currency}
            quantity={entry.quantity}
            onQuantityChange={(next) =>
              setLines((current) => current.map((item) => (item.id === entry.id ? { ...item, quantity: next } : item)))
            }
            onRemove={() => setLines((current) => current.filter((item) => item.id !== entry.id))}
          />
        ))}
      </div>
    );
  },
  parameters: { docs: { description: { story: "A working two-line cart: change quantities or remove a line." } } },
};
