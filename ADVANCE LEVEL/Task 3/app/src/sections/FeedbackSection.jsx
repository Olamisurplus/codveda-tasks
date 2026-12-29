import { memo } from "react";

import AddToCartButton from "../components/AddToCartButton/AddToCartButton.jsx";
import Alert from "../components/Alert/Alert.jsx";
import LoadingSpinner from "../components/LoadingSpinner/LoadingSpinner.jsx";
import ProgressBar from "../components/ProgressBar/ProgressBar.jsx";
import Toast from "../components/Toast/Toast.jsx";
import Tooltip from "../components/Tooltip/Tooltip.jsx";
import { PRODUCTS } from "../data/products.js";
import { SectionHeading, Panel } from "./SectionKit.jsx";

function FeedbackSection({ toast, cart, wishlist, setModal, addToCart }) {
  return (
    <>
    <SectionHeading
      id="feedback"
      eyebrow="Feedback"
      title="Alerts, toasts, dialogs & loading states"
      description="Everything that tells the shopper what just happened: inline alerts, a toast queue with a live region, accessible dialogs, tooltips and progress."
    />

    <div className="demo-grid demo-grid--2">
      <div className="demo-stack">
        <Alert variant="info" title="Delivery is running on time" dismissible>
          Orders placed before 4pm ship the same working day.
        </Alert>
        <Alert variant="success" title="Payment received" dismissible>
          Your invoice is in your inbox and the order is being packed.
        </Alert>
        <Alert
          variant="warning"
          title="Only 3 left in stock"
          action={
            <button type="button" className="demo-textBtn" onClick={() => addToCart(PRODUCTS[7])}>
              Add Echo Buds Pro 2 to cart
            </button>
          }
        >
          This colourway sells out quickly — reserve yours now.
        </Alert>
        <Alert variant="danger" title="Card declined">
          The card ending 4242 was declined. Update your payment method to keep the order.
        </Alert>
      </div>

      <div className="demo-stack">
        <Panel title="Toast notifications" note="Announced through a polite live region; auto-dismiss after 4.5s.">
          <div className="demo-row">
            <button
              type="button"
              className="demo-btnLink demo-btnLink--primary demo-btnLink--sm"
              onClick={() => toast.success("Added to cart", "Nova X9 Pro 5G · 1 × $1,199")}
            >
              Success toast
            </button>
            <button
              type="button"
              className="demo-btnLink demo-btnLink--sm"
              onClick={() => toast.error("Payment failed", "Check the card details and try again.")}
            >
              Error toast
            </button>
            <button
              type="button"
              className="demo-btnLink demo-btnLink--sm"
              onClick={() => toast.warning("Low stock", "Only 3 units of this colourway remain.")}
            >
              Warning toast
            </button>
            <button
              type="button"
              className="demo-btnLink demo-btnLink--sm"
              onClick={() => toast.info("Price drop", "Volt 737 Power Bank is now $149.99.")}
            >
              Info toast
            </button>
          </div>
          <div className="demo-toastPreview">
            <Toast
              variant="success"
              title="Added to cart"
              onClose={() => {}}
            >
              Nova X9 Pro 5G · 1 × $1,199
            </Toast>
          </div>
        </Panel>

        <Panel title="Dialogs" note="Focus is trapped, Escape closes, focus returns to the trigger.">
          <div className="demo-row">
            <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal("size-guide")}>
              Delivery & returns
            </button>
            <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal("cart")}>
              Cart dialog
            </button>
            <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal("order-placed")}>
              Order confirmation
            </button>
            <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal("wishlist")}>
              Wishlist
            </button>
          </div>
        </Panel>

        <Panel title="Tooltips" note="Hover or focus. Escape dismisses.">
          <div className="demo-row demo-row--center">
            <Tooltip content="Free next-day delivery">
              <span className="demo-tooltipTarget" tabIndex={0}>Delivery</span>
            </Tooltip>
            <Tooltip content="2-year surplus Gd warranty" position="bottom">
              <span className="demo-tooltipTarget" tabIndex={0}>Warranty</span>
            </Tooltip>
            <Tooltip content="Returns accepted for 14 days" position="left">
              <span className="demo-tooltipTarget" tabIndex={0}>Returns</span>
            </Tooltip>
          </div>
        </Panel>
      </div>
    </div>

    <div className="demo-grid demo-grid--2">
      <Panel title="Loading states" note="The ring is decorative; role=status announces the label once.">
        <div className="demo-row demo-row--center">
          <LoadingSpinner size="sm" label="Loading small" />
          <LoadingSpinner size="md" label="Loading medium" />
          <LoadingSpinner size="lg" label="Loading large" />
          <span className="demo-darkChip">
            <LoadingSpinner tone="inverse" label="Loading on navy" />
          </span>
        </div>
        <div className="demo-stack demo-stack--tight demo-row--spaced">
          <LoadingSpinner overlay label="Checking stock levels" />
          <AddToCartButton loading>Adding to cart</AddToCartButton>
        </div>
      </Panel>

      <Panel title="Progress" note="Free-delivery threshold, checkout steps and an indeterminate state.">
        <div className="demo-stack">
          <ProgressBar label="Free delivery threshold" value={749} max={1000} showValue />
          <ProgressBar
            label="Order status"
            value={5}
            max={6}
            variant="success"
            valueText="Step 5 of 6 — out for delivery"
            showValue
          />
          <ProgressBar label="Warranty registration" value={100} variant="primary" showValue valueText="Registration complete" />
          <ProgressBar label="Syncing stock…" indeterminate variant="accent" />
          <ProgressBar label="Storage used" value={92} variant="danger" size="sm" showValue valueText="92% of storage used" />
        </div>
      </Panel>
    </div>
    </>
  );
}

export default memo(FeedbackSection);
