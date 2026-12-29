import { memo, useCallback } from "react";

import ProductCard from "../components/ProductCard/ProductCard.jsx";
import { ARTWORK_SIZE } from "../assets/products/index.js";
import useScrollReveal from "../motion/useScrollReveal.js";

/**
 * A catalogue tile with its click handlers bound once.
 *
 * `ProductCard` is memoised, but an inline `() => addToCart(product)` arrow would
 * still hand it a new function on every parent render and defeat the memo. Doing
 * the binding here — inside a component that only re-renders when its own
 * product or wishlist flag changes — keeps the card's props referentially stable,
 * so typing in the search box no longer re-renders eight product cards.
 */
const ProductTile = memo(function ProductTile({
  product,
  wishlistActive,
  href,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) {
  /* The DOM event travels with the call so the page can fly the product image
     into the cart button; consumers that only want the product can ignore it. */
  const handleAdd = useCallback((event) => onAddToCart(product, 1, event), [onAddToCart, product]);
  const handleWishlist = useCallback((_, event) => onToggleWishlist(product, event), [onToggleWishlist, product]);
  const handleQuickView = useCallback((event) => onQuickView(product, event), [onQuickView, product]);

  return (
    <ProductCard
      image={product.image}
      imageAlt={product.images[0].alt}
      imageWidth={product.images[0].width ?? ARTWORK_SIZE.width}
      imageHeight={product.images[0].height ?? ARTWORK_SIZE.height}
      brand={product.brand}
      title={product.title}
      price={product.price}
      compareAtPrice={product.compareAtPrice}
      rating={product.rating}
      reviewCount={product.reviewCount}
      badge={product.badge}
      stock={product.stock}
      stockQuantity={product.stockQuantity}
      wishlistActive={wishlistActive}
      onToggleWishlist={handleWishlist}
      onAddToCart={handleAdd}
      onQuickView={onQuickView ? handleQuickView : undefined}
      href={href}
    />
  );
});

/** The four-card catalogue grid used by the product-cards section. */
function ProductGrid({ products, wishlist, href, onAddToCart, onToggleWishlist, onQuickView }) {
  /* Cards stagger in when the grid first scrolls into view. The grid itself is
     the ScrollTrigger, so no wrapper element is added to the layout. */
  const gridRef = useScrollReveal({ selector: "[data-motion-hover='card']", y: 28, stagger: 0.09, start: "top 88%" });

  return (
    <div className="demo-grid demo-grid--products" ref={gridRef}>
      {products.map((product) => (
        <ProductTile
          key={product.id}
          product={product}
          wishlistActive={wishlist.includes(product.id)}
          href={href}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
}

export default memo(ProductGrid);
