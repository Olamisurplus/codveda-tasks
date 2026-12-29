import { memo } from "react";

import Alert from "../components/Alert/Alert.jsx";
import CartItem from "../components/CartItem/CartItem.jsx";
import CartSummary from "../components/CartSummary/CartSummary.jsx";
import CheckoutButton from "../components/CheckoutButton/CheckoutButton.jsx";
import OrderStatusBadge from "../components/OrderStatusBadge/OrderStatusBadge.jsx";
import { formatPrice } from "../lib/format.js";
import { RECENT_ORDERS } from "../data/products.js";
import { SectionHeading, Panel } from "./SectionKit.jsx";

function CartSection({ cart, setCart, checkoutLoading, saving, cartLines, subtotal, itemCount, shipping, discount, tax, removeFromCart, handleCheckout }) {
  return (
    <>
    <SectionHeading
      id="cart-checkout"
      eyebrow="Shopping"
      title="Cart, totals & order status"
      description="Line items with quantity steppers, an order summary that owns the maths, a checkout CTA carrying the total, and status badges for order history."
    />

    <div className="demo-cart">
      <div className="demo-stack">
        {cartLines.length ? (
          cartLines.map((line) => (
            <CartItem
              key={line.id}
              image={line.image}
              imageAlt={line.images[0].alt}
              brand={line.brand}
              title={line.title}
              price={line.price}
              quantity={line.quantity}
              currency={line.currency}
              variant={line.variant}
              onQuantityChange={(next) =>
                setCart((current) =>
                  current.map((entry) => (entry.id === line.id ? { ...entry, quantity: next } : entry))
                )
              }
              onRemove={() => removeFromCart(line)}
              href="#product-detail"
            />
          ))
        ) : (
          <Alert variant="info" title="Your cart is empty">
            Add a gadget from the product cards above to see the cart components in action.
          </Alert>
        )}

        <Panel title="Order history" note="OrderStatusBadge covers the whole lifecycle — click a status to cycle examples.">
          <ul className="demo-orders">
            {RECENT_ORDERS.map((order) => (
              <li key={order.id} className="demo-orders__row">
                <div>
                  <p className="demo-orders__id">{order.id}</p>
                  <p className="demo-orders__meta">
                    {order.placed} · {order.items} {order.items === 1 ? "item" : "items"}
                  </p>
                </div>
                <span className="demo-orders__total">{formatPrice(order.total)}</span>
                <OrderStatusBadge status={order.status} />
              </li>
            ))}
          </ul>
          <div className="demo-row demo-row--spaced">
            {["pending", "processing", "packed", "shipped", "out-for-delivery", "delivered", "refunded", "cancelled"].map(
              (status) => (
                <OrderStatusBadge key={status} status={status} size="sm" />
              )
            )}
          </div>
        </Panel>
      </div>

      <div className="demo-stack">
        <CartSummary
          itemCount={itemCount}
          subtotal={subtotal}
          discount={discount}
          shipping={shipping}
          tax={tax}
          currency="USD"
          note={
            discount > 0
              ? "Bundle saving applied: $60 off orders over $1,000."
              : "Spend $1,000 to unlock a $60 bundle saving."
          }
          onCheckout={handleCheckout}
          checkoutLoading={checkoutLoading}
        />

        <Panel title="Checkout button" note="The total is part of the accessible name.">
          <div className="demo-stack demo-stack--tight">
            <CheckoutButton total={subtotal} onClick={handleCheckout} note={null} />
            <CheckoutButton total={subtotal} size="md" loading note={null} />
            <CheckoutButton total={subtotal} size="md" disabled />
          </div>
        </Panel>
      </div>
    </div>
    </>
  );
}

export default memo(CartSection);
