import cx from "../../lib/cx.js";
import { Trash } from "../../lib/icons.jsx";
import { formatPrice } from "../../lib/format.js";
import QuantitySelector from "../QuantitySelector/QuantitySelector.jsx";
import "../../styles/tokens.css";
import "./CartItem.css";

/**
 * One line in the cart. The product name is a link, quantity is a real stepper
 * with a label, and remove is a labelled button — nothing here depends on
 * pointer-only interaction. The line total is announced with its label so a
 * screen reader does not just hear a bare number.
 */
export default function CartItem({
  image,
  imageAlt = "",
  imageWidth,
  imageHeight,
  brand,
  title,
  href = "#",
  variant,
  price,
  quantity = 1,
  maxQuantity = 10,
  currency = "USD",
  locale,
  stock = "in-stock",
  onQuantityChange,
  onRemove,
  disabled = false,
  className,
  ...rest
}) {
  const lineTotal = (Number(price) || 0) * (Number(quantity) || 0);

  return (
    <article className={cx("sg-cartItem", disabled && "sg-cartItem--disabled", className)} {...rest}>
      <a className="sg-cartItem__media" href={href} tabIndex={-1} aria-hidden="true">
        <img
          src={image}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          loading="lazy"
          decoding="async"
        />
      </a>

      <div className="sg-cartItem__info">
        {brand ? <p className="sg-cartItem__brand">{brand}</p> : null}
        <h3 className="sg-cartItem__title">
          <a href={href}>{title}</a>
        </h3>
        {variant ? <p className="sg-cartItem__variant">{variant}</p> : null}
        {stock === "out-of-stock" ? (
          <p className="sg-cartItem__warning">Out of stock — remove or save for later.</p>
        ) : null}

        <div className="sg-cartItem__controls">
          <QuantitySelector
            value={quantity}
            min={1}
            max={maxQuantity}
            size="sm"
            disabled={disabled}
            label={`Quantity for ${title}`}
            hideLabel
            onChange={(next) => onQuantityChange?.(next)}
          />
          <button
            type="button"
            className="sg-cartItem__remove"
            onClick={onRemove}
            disabled={disabled}
          >
            <Trash size={14} />
            <span>Remove</span>
            <span className="sg-srOnly">{title} from cart</span>
          </button>
        </div>
      </div>

      <div className="sg-cartItem__pricing">
        <span className="sg-cartItem__unit">{formatPrice(price, currency, locale)} each</span>
        <span className="sg-cartItem__total">
          <span className="sg-srOnly">Line total </span>
          {formatPrice(lineTotal, currency, locale)}
        </span>
      </div>
    </article>
  );
}
