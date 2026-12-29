import cx from "../../lib/cx.js";
import { CheckCircle, CreditCard, Package, Truck } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./OrderStatusBadge.css";

const STATUS = {
  pending: { label: "Payment pending", tone: "neutral", icon: CreditCard },
  processing: { label: "Processing", tone: "info", icon: Package },
  packed: { label: "Packed", tone: "info", icon: Package },
  shipped: { label: "Shipped", tone: "accent", icon: Truck },
  "out-for-delivery": { label: "Out for delivery", tone: "accent", icon: Truck },
  delivered: { label: "Delivered", tone: "success", icon: CheckCircle },
  cancelled: { label: "Cancelled", tone: "danger", icon: null },
  refunded: { label: "Refunded", tone: "neutral", icon: null },
};

/**
 * Order lifecycle marker for account and tracking screens. The icon repeats the
 * meaning of the colour, and the label always states the status in words.
 */
export default function OrderStatusBadge({
  status = "processing",
  label,
  size = "md",
  showIcon = true,
  className,
  ...rest
}) {
  const state = STATUS[status] || STATUS.processing;
  const Icon = state.icon;

  return (
    <span
      className={cx("sg-orderStatus", `sg-orderStatus--${state.tone}`, `sg-orderStatus--${size}`, className)}
      {...rest}
    >
      {showIcon && Icon ? <Icon size={size === "sm" ? 12 : 14} /> : <span className="sg-orderStatus__dot" aria-hidden="true" />}
      {label || state.label}
    </span>
  );
}
