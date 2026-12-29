import { memo } from "react";

import cx from "../../lib/cx.js";
import ProductImage from "../ProductImage/ProductImage.jsx";
import AddToCartButton from "../AddToCartButton/AddToCartButton.jsx";
import DiscountBadge from "../DiscountBadge/DiscountBadge.jsx";
import ProductPrice from "../ProductPrice/ProductPrice.jsx";
import ProductRating from "../ProductRating/ProductRating.jsx";
import StockStatus from "../StockStatus/StockStatus.jsx";
import WishlistButton from "../WishlistButton/WishlistButton.jsx";
import "../../styles/tokens.css";
import "./ProductCard.css";

/**
 * Catalogue card for a single product. Composed from the smaller commerce
 * components (price, rating, discount, stock, wishlist, add-to-cart) so a
 * product grid can stay consistent.
 *
 * `layout="grid"` is the default tile; `layout="list"` is the horizontal row
 * used on search results and the wishlist page. The title and image are links,
 * the card itself is not — that keeps the tab order predictable.
 */
function ProductCard({
  image,
  imageAlt = "",
  imageWidth,
  imageHeight,
  imageSources,
  imageLoading = "lazy",
  imageDecoding = "async",
  brand,
  title,
  href = "#",
  price,
  compareAtPrice = null,
  currency = "USD",
  locale,
  rating = null,
  reviewCount = null,
  badge = null,
  stock = "in-stock",
  stockQuantity = null,
  onAddToCart,
  addToCartLabel = "Add to cart",
  wishlistActive = false,
  onToggleWishlist,
  onQuickView,
  layout = "grid",
  className,
  ...rest
}) {
  const soldOut = stock === "out-of-stock";

  return (
    <article
      className={cx("sg-product", `sg-product--${layout}`, className)}
      /* Marks the card for the delegated hover controller (lift + image zoom).
         Spread first so a caller can override it. */
      data-motion-hover="card"
      {...rest}
    >
      <div className="sg-product__media">
        <a className="sg-product__mediaLink" href={href} tabIndex={-1} aria-hidden="true">
          <ProductImage
            className="sg-product__image"
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            sources={imageSources}
            loading={imageLoading}
            decoding={imageDecoding}
          />
        </a>

        <div className="sg-product__badges">
          {badge ? <span className="sg-product__flag">{badge}</span> : null}
          {compareAtPrice ? <DiscountBadge price={price} compareAtPrice={compareAtPrice} size="sm" /> : null}
        </div>

        {onToggleWishlist ? (
          <WishlistButton
            className="sg-product__wishlist"
            active={wishlistActive}
            onToggle={onToggleWishlist}
            size="sm"
            label={`Save ${title} to wishlist`}
            activeLabel={`Remove ${title} from wishlist`}
          />
        ) : null}

        {onQuickView ? (
          <button type="button" className="sg-product__quick" onClick={onQuickView}>
            Quick view
          </button>
        ) : null}
      </div>

      <div className="sg-product__body">
        {brand ? <p className="sg-product__brand">{brand}</p> : null}

        <h3 className="sg-product__title">
          <a className="sg-product__titleLink" href={href}>
            {title}
          </a>
        </h3>

        {rating != null ? (
          <ProductRating rating={rating} reviewCount={reviewCount} size="sm" />
        ) : null}

        <div className="sg-product__meta">
          <StockStatus status={stock} quantity={stockQuantity} showCount size="sm" />
          <ProductPrice price={price} compareAtPrice={compareAtPrice} currency={currency} locale={locale} size="md" />
        </div>

        <div className="sg-product__actions">
          <AddToCartButton
            onClick={onAddToCart}
            soldOut={soldOut}
            size="sm"
            fullWidth
          >
            {addToCartLabel}
          </AddToCartButton>
        </div>
      </div>
    </article>
  );
}

/* Memoised: a catalogue page re-renders on every filter/search keystroke, and
   these cards are pure functions of their props. Callers must keep the callback
   props referentially stable for this to pay off (see demo/ProductGrid.jsx). */
export default memo(ProductCard);
