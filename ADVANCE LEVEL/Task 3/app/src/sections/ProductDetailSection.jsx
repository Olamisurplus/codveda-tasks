import { memo } from "react";

import AddToCartButton from "../components/AddToCartButton/AddToCartButton.jsx";
import Breadcrumbs from "../components/Breadcrumbs/Breadcrumbs.jsx";
import DiscountBadge from "../components/DiscountBadge/DiscountBadge.jsx";
import ProductImageGallery from "../components/ProductImageGallery/ProductImageGallery.jsx";
import ProductPrice from "../components/ProductPrice/ProductPrice.jsx";
import ProductRating from "../components/ProductRating/ProductRating.jsx";
import ProgressBar from "../components/ProgressBar/ProgressBar.jsx";
import QuantitySelector from "../components/QuantitySelector/QuantitySelector.jsx";
import StockStatus from "../components/StockStatus/StockStatus.jsx";
import Tooltip from "../components/Tooltip/Tooltip.jsx";
import WishlistButton from "../components/WishlistButton/WishlistButton.jsx";
import cx from "../lib/cx.js";
import { FEATURED } from "../data/products.js";
import { SectionHeading, Panel } from "./SectionKit.jsx";
import useScrollReveal from "../motion/useScrollReveal.js";

function ProductDetailSection({ cart, wishlist, galleryIndex, setGalleryIndex, detailQty, setDetailQty, setModal, saving, saved, addToCart, toggleWishlist }) {
  /* One reveal for the buy box as a whole: the gallery and the info column are
     two halves of the same object, so they arrive together. */
  const detailRef = useScrollReveal({ self: true, y: 24, start: "top 88%" });

  return (
    <>
    <SectionHeading
      id="product-detail"
      eyebrow="Product detail"
      title="Gallery, quantity & add to cart"
      description="The buy box: an accessible image gallery, live price with the saving worked out, delivery note, quantity stepper and the primary commerce action."
    />

    <div className="demo-detail" ref={detailRef}>
      <ProductImageGallery
        images={FEATURED.images}
        activeIndex={galleryIndex}
        onChange={setGalleryIndex}
        onZoom={() => setModal("size-guide")}
      />

      <div className="demo-detail__info">
        <Breadcrumbs
          size="sm"
          items={[
            { label: "Home", href: "#overview" },
            { label: "Smartphones", href: "#product-cards" },
            { label: FEATURED.title },
          ]}
        />

        <div>
          <p className="demo-detail__brand">{FEATURED.brand}</p>
          <h3 className="demo-detail__title">{FEATURED.title}</h3>
        </div>

        <div className="demo-row demo-row--center">
          <ProductRating rating={FEATURED.rating} reviewCount={FEATURED.reviewCount} />
          <StockStatus status={FEATURED.stock} />
          <DiscountBadge price={FEATURED.price} compareAtPrice={FEATURED.compareAtPrice} />
        </div>

        <ProductPrice
          price={FEATURED.price}
          compareAtPrice={FEATURED.compareAtPrice}
          size="xl"
          freeShipping
        />

        <p className="demo-detail__copy">
          A 6.7-inch LTPO display, triple 48MP camera system and the new A-series chip — in a
          titanium frame that weighs less than last year's model.
        </p>

        <div className="demo-detail__option">
          <p className="demo-detail__optionLabel">Capacity</p>
          <div className="demo-row">
            {["256GB", "512GB", "1TB"].map((capacity, index) => (
              <button
                key={capacity}
                type="button"
                className={cx("demo-chipBtn", index === 1 && "is-active")}
                aria-pressed={index === 1}
              >
                {capacity}
              </button>
            ))}
          </div>
        </div>

        <ProgressBar
          label="Free delivery unlocks at $500"
          value={FEATURED.price}
          max={500}
          variant="success"
          showValue
          valueText="Delivery is free on this order"
        />

        <div className="demo-detail__buy">
          <QuantitySelector
            value={detailQty}
            max={5}
            onChange={setDetailQty}
            label="Quantity"
            hideLabel
          />
          <AddToCartButton
            size="lg"
            fullWidth
            onClick={() => addToCart(FEATURED, detailQty)}
          >
            Add {detailQty > 1 ? `${detailQty} ` : ""}to cart
          </AddToCartButton>
          <WishlistButton
            active={wishlist.includes(FEATURED.id)}
            onToggle={() => toggleWishlist(FEATURED)}
            size="lg"
            label={`Save ${FEATURED.title} to wishlist`}
          />
        </div>

        <div className="demo-row demo-row--center demo-detail__links">
          <Tooltip content="Price includes VAT and recycling fees">
            <button type="button" className="demo-textBtn">
              Price details
            </button>
          </Tooltip>
          <button type="button" className="demo-textBtn" onClick={() => setModal("size-guide")}>
            Delivery & returns
          </button>
        </div>
      </div>
    </div>

    <div className="demo-grid demo-grid--2">
      <Panel title="Quantity selector" note="Clamps to the allowed range and announces changes.">
        <div className="demo-row demo-row--center">
          <QuantitySelector value={1} onChange={() => {}} size="sm" />
          <QuantitySelector value={3} onChange={() => {}} />
          <QuantitySelector value={2} onChange={() => {}} size="lg" />
          <QuantitySelector value={1} onChange={() => {}} disabled />
        </div>
      </Panel>

      <Panel title="Wishlist button" note="aria-pressed toggle; saved state is not colour-only.">
        <div className="demo-row demo-row--center">
          <WishlistButton active={false} onToggle={() => {}} />
          <WishlistButton active onToggle={() => {}} />
          <WishlistButton active={false} onToggle={() => {}} variant="labelled" />
          <WishlistButton active onToggle={() => {}} variant="labelled" size="sm" />
          <WishlistButton active={false} onToggle={() => {}} variant="ghost" />
        </div>
      </Panel>
    </div>
    </>
  );
}

export default memo(ProductDetailSection);
