import cx from "../../lib/cx.js";
import { formatNumber } from "../../lib/format.js";
import { Star } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./ProductRating.css";

const STAR_PIXELS = { sm: 13, md: 15, lg: 18 };

/**
 * Star rating with an honest accessible name: the stars are decorative and a
 * single label reads "4.6 out of 5 stars, 1,284 reviews". Half stars are
 * rendered by clipping the filled layer, not by a separate icon.
 */
export default function ProductRating({
  rating = 0,
  reviewCount,
  max = 5,
  size = "md",
  showValue = true,
  onReviewsClick,
  className,
  ...rest
}) {
  const value = Math.max(0, Math.min(Number(rating) || 0, max));
  const percent = (value / max) * 100;
  const pixels = STAR_PIXELS[size] ?? STAR_PIXELS.md;
  const reviewLabel = reviewCount != null ? `${formatNumber(reviewCount)} reviews` : null;
  const accessibleLabel = `${value.toFixed(1)} out of ${max} stars${
    reviewLabel ? `, ${reviewLabel}` : ""
  }`;

  return (
    <div className={cx("sg-rating", `sg-rating--${size}`, className)} {...rest}>
      <span className="sg-rating__stars" role="img" aria-label={accessibleLabel}>
        <span className="sg-rating__layer sg-rating__layer--empty" aria-hidden="true">
          {Array.from({ length: max }, (_, index) => (
            <Star key={index} size={pixels} />
          ))}
        </span>
        <span
          className="sg-rating__layer sg-rating__layer--filled"
          aria-hidden="true"
          style={{ width: `${percent}%` }}
        >
          {Array.from({ length: max }, (_, index) => (
            <Star key={index} size={pixels} filled />
          ))}
        </span>
      </span>

      {showValue ? (
        <span className="sg-rating__value" aria-hidden="true">
          {value.toFixed(1)}
        </span>
      ) : null}

      {reviewLabel ? (
        onReviewsClick ? (
          <button type="button" className="sg-rating__reviews" onClick={onReviewsClick}>
            {reviewLabel}
          </button>
        ) : (
          <span className="sg-rating__reviews" aria-hidden="true">
            ({formatNumber(reviewCount)})
          </span>
        )
      ) : null}
    </div>
  );
}
