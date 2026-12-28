import { useState } from "react";

import CartSummary from "./CartSummary.jsx";

export default {
  title: "Components/Shopping/CartSummary",
  component: CartSummary,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Order totals panel for the cart and checkout pages. The storefront owns the maths and passes the amounts in; the summary renders them in a definition list so each label is announced with its value.\n\nRows are conditional — a discount row only appears when there is a discount, delivery shows **Free** when `freeShipping` is set, and the total row is emphasised with size and weight, not colour. The checkout CTA carries the total in its accessible name.",
      },
    },
  },
  args: {
    itemCount: 3,
    subtotal: 1997,
    discount: 60,
    shipping: 0,
    tax: 145.28,
    currency: "USD",
    note: "Bundle saving applied: $60 off orders over $1,000.",
    checkoutLoading: false,
  },
  argTypes: {
    itemCount: { control: "number" },
    subtotal: { control: "number" },
    discount: { control: "number" },
    shipping: { control: "number" },
    tax: { control: "number" },
    total: { control: "number", description: "Optional override — otherwise computed from the rows." },
    currency: { control: "text" },
    freeShipping: { control: "boolean" },
    showCheckout: { control: "boolean" },
    assurance: { control: "boolean" },
    onCheckout: { action: "checkout clicked" },
  },
};

export const Default = {
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
};

export const WithShipping = {
  args: { subtotal: 429, discount: 0, shipping: 19, tax: 33.6, itemCount: 1, note: undefined },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
  parameters: { docs: { description: { story: "Below the free-delivery threshold the delivery row shows the actual charge." } } },
};

export const FreeShipping = {
  args: { subtotal: 1199, discount: 0, shipping: 0, tax: 89.93, itemCount: 1, freeShipping: true, note: undefined },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
};

export const EmptyCart = {
  args: { itemCount: 0, subtotal: 0, discount: 0, shipping: 0, tax: 0, note: undefined, assurance: false },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
  parameters: { docs: { description: { story: "An empty summary still renders a zero total, so the layout does not collapse." } } },
};

export const CheckingOut = {
  args: { checkoutLoading: true },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
};

export const Interactive = {
  render: () => {
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    return (
      <div style={{ maxWidth: 380 }}>
        <CartSummary
          itemCount={2}
          subtotal={1777}
          discount={60}
          shipping={0}
          tax={128.78}
          note={done ? "Order placed — thank you!" : undefined}
          checkoutLoading={loading}
          onCheckout={() => {
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
              setDone(true);
            }, 1200);
          }}
        />
      </div>
    );
  },
};
