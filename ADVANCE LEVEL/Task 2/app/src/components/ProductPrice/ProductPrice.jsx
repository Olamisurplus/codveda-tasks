import cx from "../../lib/cx.js";
import { discountPercent, formatPrice } from "../../lib/format.js";
import "../../styles/tokens.css";
import "./ProductPrice.css";

/**
 * Price display: current price, optional struck-through "was" price and the
 * derived saving. The old price is wrapped in <s> so assistive tech announces
 * it as no-longer-current, and the saving is plain text rather than colour-only.
 */
export default function ProductPrice({
  price,
  compareAtPrice = null,
  currency = "USD",
  locale,
  size = "md",
  showDiscount = true,
  inStock = true,
  freeShipping = false,
  className,
  ...rest
}) {
  const percent = discountPercent(price, compareAtPrice);
  const onSale = percent > 0;

  return (
    <div className={cx("sg-price", `sg-price--${size}`, className)} {...rest}>
      <span className="sg-price__row">
        <span className={cx("sg-price__amount", onSale && "sg-price__amount--sale")}>
          {formatPrice(price, currency, locale)}
        </span>
        {onSale ? (
          <s className="sg-price__compare">
            <span className="sg-srOnly">Was </span>
            {formatPrice(compareAtPrice, currency, locale)}
          </s>
        ) : null}
        {onSale && showDiscount ? (
          <span className="sg-price__saving">Save {percent}%</span>
        ) : null}
      </span>

      {!inStock || freeShipping ? (
        <span className="sg-price__meta">
          {!inStock ? "Out of stock" : "Free delivery"}
        </span>
      ) : null}
    </div>
  );
}
