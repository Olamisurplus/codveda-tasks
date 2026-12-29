import { useId } from "react";

import cx from "../../lib/cx.js";
import { formatPrice } from "../../lib/format.js";
import { Shield, Truck } from "../../lib/icons.jsx";
import CheckoutButton from "../CheckoutButton/CheckoutButton.jsx";
import "../../styles/tokens.css";
import "./CartSummary.css";

/**
 * Order totals panel for the cart and checkout pages.
 *
 * Amounts are passed in (the storefront owns the maths) and rendered in a
 * definition list, so the label/value pairs are announced together. Discounts
 * render as negative values, and the total row is emphasised with type as well
 * as size — not colour alone.
 */
export default function CartSummary({
  itemCount,
  subtotal,
  discount = 0,
  shipping = 0,
  tax = 0,
  total,
  currency = "USD",
  locale,
  title = "Order summary",
  shippingLabel = "Delivery",
  freeShipping = false,
  taxLabel = "VAT",
  note,
  onCheckout,
  checkoutLabel = "Checkout securely",
  checkoutLoading = false,
  showCheckout = true,
  assurance = true,
  children,
  className,
  ...rest
}) {
  const summaryId = `sg-cart-summary-title-${useId()}`;
  const money = (value) => formatPrice(value, currency, locale);
  const computedTotal =
    total ?? (Number(subtotal) || 0) - (Number(discount) || 0) + (Number(shipping) || 0) + (Number(tax) || 0);

  return (
    <section className={cx("sg-cartSummary", className)} aria-labelledby={summaryId} {...rest}>
      <div className="sg-cartSummary__head">
        <h2 className="sg-cartSummary__title" id={summaryId}>
          {title}
        </h2>
        {itemCount != null ? (
          <span className="sg-cartSummary__count">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        ) : null}
      </div>

      <dl className="sg-cartSummary__rows">
        <div className="sg-cartSummary__row">
          <dt>Subtotal</dt>
          <dd>{money(subtotal)}</dd>
        </div>

        {discount > 0 ? (
          <div className="sg-cartSummary__row sg-cartSummary__row--discount">
            <dt>Discount</dt>
            <dd>{`−${money(discount)}`}</dd>
          </div>
        ) : null}

        <div className="sg-cartSummary__row">
          <dt>{shippingLabel}</dt>
          <dd>{freeShipping || Number(shipping) === 0 ? "Free" : money(shipping)}</dd>
        </div>

        {Number(tax) > 0 ? (
          <div className="sg-cartSummary__row">
            <dt>{taxLabel}</dt>
            <dd>{money(tax)}</dd>
          </div>
        ) : null}

        <div className="sg-cartSummary__row sg-cartSummary__row--total">
          <dt>Total</dt>
          <dd>{money(computedTotal)}</dd>
        </div>
      </dl>

      {note ? <p className="sg-cartSummary__note">{note}</p> : null}

      {children}

      {showCheckout ? (
        <CheckoutButton
          total={computedTotal}
          currency={currency}
          locale={locale}
          loading={checkoutLoading}
          onClick={onCheckout}
          note={null}
        >
          {checkoutLabel}
        </CheckoutButton>
      ) : null}

      {assurance ? (
        <ul className="sg-cartSummary__assurance">
          <li>
            <Shield size={14} />
            2-year surplus Gd warranty
          </li>
          <li>
            <Truck size={14} />
            Free returns within 14 days
          </li>
        </ul>
      ) : null}
    </section>
  );
}
