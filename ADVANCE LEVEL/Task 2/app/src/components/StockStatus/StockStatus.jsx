import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./StockStatus.css";

const STATES = {
  "in-stock": { label: "In stock", tone: "success" },
  "low-stock": { label: "Low stock", tone: "warning" },
  "out-of-stock": { label: "Out of stock", tone: "danger" },
  preorder: { label: "Pre-order", tone: "info" },
  backorder: { label: "Backorder", tone: "neutral" },
};

/**
 * Availability indicator. Ships a dot *and* a word — the dot alone would be a
 * colour-only cue — and can add the remaining quantity for low stock.
 */
export default function StockStatus({
  status = "in-stock",
  quantity,
  showCount = false,
  label,
  size = "md",
  className,
  ...rest
}) {
  const state = STATES[status] || STATES["in-stock"];
  const text =
    label ||
    (showCount && quantity != null && status !== "in-stock"
      ? `${state.label} — ${quantity} left`
      : state.label);

  return (
    <span
      className={cx("sg-stock", `sg-stock--${state.tone}`, `sg-stock--${size}`, className)}
      {...rest}
    >
      <span className="sg-stock__dot" aria-hidden="true" />
      {text}
    </span>
  );
}
