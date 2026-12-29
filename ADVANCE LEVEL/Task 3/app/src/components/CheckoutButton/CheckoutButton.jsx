import ButtonBase from "../../lib/ButtonBase.jsx";
import { formatPrice } from "../../lib/format.js";
import { CreditCard } from "../../lib/icons.jsx";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner.jsx";
import "../../styles/tokens.css";
import "./CheckoutButton.css";

/**
 * High-emphasis checkout CTA that carries the order total. The total is part of
 * the accessible name ("Checkout securely, $2,398.00") so the button is
 * unambiguous when a screen reader lists the controls on the page.
 */
export default function CheckoutButton({
  total,
  currency = "USD",
  locale,
  children = "Checkout securely",
  loading = false,
  disabled = false,
  fullWidth = true,
  size = "lg",
  note = "Taxes and delivery calculated at checkout",
  className,
  ...rest
}) {
  const amount = total == null ? null : formatPrice(total, currency, locale);
  const accessibleLabel = amount ? `${children}, ${amount}` : children;

  return (
    <div className={className ? `sg-checkout ${className}` : "sg-checkout"}>
      <ButtonBase
        variant="secondary"
        size={size}
        fullWidth={fullWidth}
        loading={loading}
        disabled={disabled}
        iconLeft={<CreditCard size={18} />}
        spinner={<LoadingSpinner size="sm" tone="inherit" label={null} />}
        aria-label={accessibleLabel}
        {...rest}
      >
        <span className="sg-checkout__text">{children}</span>
        {amount ? <span className="sg-checkout__amount">{amount}</span> : null}
      </ButtonBase>
      {note ? <p className="sg-checkout__note">{note}</p> : null}
    </div>
  );
}
