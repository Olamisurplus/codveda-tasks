import cx from "../../lib/cx.js";
import { discountPercent } from "../../lib/format.js";
import "../../styles/tokens.css";
import "./DiscountBadge.css";

/**
 * Sale marker. Either pass an explicit `percent`/`label`, or a `price` +
 * `compareAtPrice` pair and the percentage is derived. The wording carries the
 * meaning, so the amber colour is only a secondary cue.
 */
export default function DiscountBadge({
  percent,
  price,
  compareAtPrice,
  label,
  variant = "accent",
  size = "md",
  className,
  ...rest
}) {
  const derived = percent ?? discountPercent(price, compareAtPrice);
  const text = label || (derived > 0 ? `-${derived}%` : "Sale");

  return (
    <span
      className={cx("sg-discount", `sg-discount--${variant}`, `sg-discount--${size}`, className)}
      {...rest}
    >
      {variant === "accent" ? <span className="sg-srOnly">Sale: </span> : null}
      {text}
    </span>
  );
}
