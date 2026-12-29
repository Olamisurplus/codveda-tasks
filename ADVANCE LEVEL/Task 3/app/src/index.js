/* surplus Gd UI — public entry point.
   Every component is exported by name; tokens and shared styles ship in
   dist/surplus-gd-ui.css (also re-exported as ./styles.css). */

import "./styles/tokens.css";
import "./styles/forms.css";

/* Navigation */
export { default as Navbar } from "./components/Navbar/Navbar.jsx";
export { default as SearchBar } from "./components/SearchBar/SearchBar.jsx";
export { default as Breadcrumbs } from "./components/Breadcrumbs/Breadcrumbs.jsx";
export { default as Pagination } from "./components/Pagination/Pagination.jsx";

/* Product */
export { default as ProductCard } from "./components/ProductCard/ProductCard.jsx";
export { default as ProductImage } from "./components/ProductImage/ProductImage.jsx";
export { default as ProductImageGallery } from "./components/ProductImageGallery/ProductImageGallery.jsx";
export { default as ProductPrice } from "./components/ProductPrice/ProductPrice.jsx";
export { default as DiscountBadge } from "./components/DiscountBadge/DiscountBadge.jsx";
export { default as ProductRating } from "./components/ProductRating/ProductRating.jsx";
export { default as StockStatus } from "./components/StockStatus/StockStatus.jsx";
export { default as AddToCartButton } from "./components/AddToCartButton/AddToCartButton.jsx";
export { default as QuantitySelector } from "./components/QuantitySelector/QuantitySelector.jsx";

/* Shopping */
export { default as CartItem } from "./components/CartItem/CartItem.jsx";
export { default as CartSummary } from "./components/CartSummary/CartSummary.jsx";
export { default as WishlistButton } from "./components/WishlistButton/WishlistButton.jsx";
export { default as CheckoutButton } from "./components/CheckoutButton/CheckoutButton.jsx";
export { default as OrderStatusBadge } from "./components/OrderStatusBadge/OrderStatusBadge.jsx";

/* Forms & feedback */
export { default as InputField } from "./components/InputField/InputField.jsx";
export { default as SelectField } from "./components/SelectField/SelectField.jsx";
export { default as Checkbox } from "./components/Checkbox/Checkbox.jsx";
export { default as FormButton } from "./components/FormButton/FormButton.jsx";
export { default as Alert } from "./components/Alert/Alert.jsx";
export { default as Toast } from "./components/Toast/Toast.jsx";
export { default as ToastProvider, useToast } from "./components/Toast/ToastProvider.jsx";
export { default as Modal } from "./components/Modal/Modal.jsx";
export { default as Tooltip } from "./components/Tooltip/Tooltip.jsx";
export { default as LoadingSpinner } from "./components/LoadingSpinner/LoadingSpinner.jsx";
export { default as ProgressBar } from "./components/ProgressBar/ProgressBar.jsx";

/* Motion — the GSAP layer the components use, exported so an application can
   build its own sequences on the same ticker and ScrollTrigger instance. */
export {
  gsap,
  ScrollTrigger,
  useReducedMotion,
  useMotionScope,
  useScrollReveal,
  useHeroEntrance,
  useHoverMotion,
  buildHeroTimeline,
  buildCartConfirmationTimeline,
  burst,
  pop,
  press,
  flyToCart,
  enterPanel,
  enterList,
} from "./motion/index.js";

/* Helpers */
export { default as cx } from "./lib/cx.js";
export { formatPrice, formatNumber, formatCount, discountPercent } from "./lib/format.js";
export const version = "0.1.0";
