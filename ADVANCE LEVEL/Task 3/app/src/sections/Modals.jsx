import { memo } from "react";

import AddToCartButton from "../components/AddToCartButton/AddToCartButton.jsx";
import CartItem from "../components/CartItem/CartItem.jsx";
import CheckoutButton from "../components/CheckoutButton/CheckoutButton.jsx";
import DiscountBadge from "../components/DiscountBadge/DiscountBadge.jsx";
import Modal from "../components/Modal/Modal.jsx";
import OrderStatusBadge from "../components/OrderStatusBadge/OrderStatusBadge.jsx";
import ProductPrice from "../components/ProductPrice/ProductPrice.jsx";
import StockStatus from "../components/StockStatus/StockStatus.jsx";
import { formatPrice } from "../lib/format.js";
import { PRODUCTS } from "../data/products.js";
import { CheckCircle } from "../lib/icons.jsx";

function Modals({ cart, setCart, wishlist, modal, setModal, quickView, saved, cartLines, subtotal, itemCount, shipping, discount, tax, addToCart, removeFromCart, handleCheckout }) {
  return (
    <>
      <Modal
open={modal === "quick-view"}
onClose={() => setModal(null)}
size="lg"
title={quickView?.title}
description={quickView ? `${quickView.brand} · ${quickView.rating} stars from ${quickView.reviewCount} reviews` : undefined}
footer={
  <>
    <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal(null)}>
      Keep browsing
    </button>
    <AddToCartButton
      onClick={() => {
        if (quickView) addToCart(quickView);
        setModal(null);
      }}
    >
      Add to cart
    </AddToCartButton>
  </>
}
      >
{quickView ? (
  <div className="demo-quickView">
    <img src={quickView.image} alt={quickView.images[0].alt} className="demo-quickView__image" />
    <div>
      <ProductPrice
        price={quickView.price}
        compareAtPrice={quickView.compareAtPrice}
        size="lg"
      />
      <div className="demo-row demo-row--center demo-row--spaced">
        <StockStatus status={quickView.stock} quantity={quickView.stockQuantity} showCount />
        <DiscountBadge price={quickView.price} compareAtPrice={quickView.compareAtPrice} />
      </div>
      <p className="demo-quickView__copy">
        Sealed retail unit with full surplus Gd warranty. Free next-day delivery, 14-day returns and
        a 2-year plan included.
      </p>
    </div>
  </div>
) : null}
      </Modal>

      <Modal
open={modal === "cart"}
onClose={() => setModal(null)}
size="lg"
title="Your cart"
description={`${itemCount} ${itemCount === 1 ? "item" : "items"} · free delivery over $500`}
footer={
  <>
    <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal(null)}>
      Continue shopping
    </button>
    <CheckoutButton total={subtotal + shipping + tax - discount} note={null} fullWidth={false} onClick={handleCheckout} />
  </>
}
      >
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
        variant={line.variant}
        onQuantityChange={(next) =>
          setCart((current) =>
            current.map((entry) => (entry.id === line.id ? { ...entry, quantity: next } : entry))
          )
        }
        onRemove={() => removeFromCart(line)}
      />
    ))
  ) : (
    <p>Your cart is empty.</p>
  )}
</div>
      </Modal>

      <Modal
open={modal === "size-guide"}
onClose={() => setModal(null)}
title="Delivery & returns"
description="What to expect after you place an order."
footer={
  <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal(null)}>
    Got it
  </button>
}
      >
<ul className="demo-list">
  <li>Express orders placed before 4pm ship the same working day.</li>
  <li>Free next-day delivery on orders above $500; $19 below that.</li>
  <li>Returns accepted within 14 days in the original packaging.</li>
  <li>Every device includes a 2-year surplus Gd warranty.</li>
</ul>
      </Modal>

      <Modal
open={modal === "order-placed"}
onClose={() => setModal(null)}
size="sm"
title="Order confirmed"
description="Order SG-48322 · arriving tomorrow"
footer={
  <button type="button" className="demo-btnLink demo-btnLink--primary demo-btnLink--sm" onClick={() => setModal(null)}>
    Done
  </button>
}
      >
<div className="demo-stack">
  <div className="demo-confirmIcon" aria-hidden="true">
    <CheckCircle size={30} />
  </div>
  <p style={{ margin: 0 }}>
    A receipt is on its way to your inbox. You can track the delivery from your account at any time.
  </p>
  <OrderStatusBadge status="packed" />
</div>
      </Modal>

      <Modal
open={modal === "wishlist"}
onClose={() => setModal(null)}
title="Wishlist"
description={`${wishlist.length} saved ${wishlist.length === 1 ? "product" : "products"}`}
footer={
  <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal(null)}>
    Close
  </button>
}
      >
{wishlist.length ? (
  <ul className="demo-list">
    {wishlist.map((id) => {
      const product = PRODUCTS.find((entry) => entry.id === id);
      if (!product) return null;
      return (
        <li key={id}>
          <strong>{product.title}</strong> — {formatPrice(product.price)}
        </li>
      );
    })}
  </ul>
) : (
  <p style={{ margin: 0 }}>Nothing saved yet. Use the heart on any product card.</p>
)}
      </Modal>
    </>
  );
}

export default memo(Modals);
