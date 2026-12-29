import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";

import Breadcrumbs from "./components/Breadcrumbs/Breadcrumbs.jsx";
import DiscountBadge from "./components/DiscountBadge/DiscountBadge.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Pagination from "./components/Pagination/Pagination.jsx";
import ProductCard from "./components/ProductCard/ProductCard.jsx";
import ProductPrice from "./components/ProductPrice/ProductPrice.jsx";
import ProductRating from "./components/ProductRating/ProductRating.jsx";
import SearchBar from "./components/SearchBar/SearchBar.jsx";
import StockStatus from "./components/StockStatus/StockStatus.jsx";
import ToastProvider, { useToast } from "./components/Toast/ToastProvider.jsx";
import Tooltip from "./components/Tooltip/Tooltip.jsx";
import WishlistButton from "./components/WishlistButton/WishlistButton.jsx";
import cx from "./lib/cx.js";
import { formatPrice } from "./lib/format.js";
import { FEATURED, HEADPHONES, LAPTOP, PRODUCTS, SEARCH_SUGGESTIONS, WATCH } from "./data/products.js";
import { HERO_IMAGE, HERO_IMAGE_SIZE } from "./assets/products/index.js";
import DeferredSection from "./demo/DeferredSection.jsx";
import ProductGrid from "./demo/ProductGrid.jsx";
import ScrollProgress from "./demo/ScrollProgress.jsx";
import { CheckCircle, ChevronRight, Package, Shield, Truck } from "./lib/icons.jsx";
import { Panel, SectionHeading } from "./sections/SectionKit.jsx";
import {
  buildCartConfirmationTimeline,
  burst,
  flyToCart,
  useCountUp,
  useHeroEntrance,
  useHeroParallax,
  useHoverMotion,
} from "./motion/index.js";
import "./styles/demo.css";

/* Split points: everything below the first viewport arrives as its own chunk. */
const ProductDetailSection = lazy(() => import("./sections/ProductDetailSection.jsx"));
const CartSection = lazy(() => import("./sections/CartSection.jsx"));
const FormsSection = lazy(() => import("./sections/FormsSection.jsx"));
const FeedbackSection = lazy(() => import("./sections/FeedbackSection.jsx"));
const TokensSection = lazy(() => import("./sections/TokensSection.jsx"));
const Modals = lazy(() => import("./sections/Modals.jsx"));

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "navigation", label: "Navigation" },
  { id: "product-cards", label: "Product cards" },
  { id: "product-detail", label: "Product detail" },
  { id: "cart-checkout", label: "Cart & checkout" },
  { id: "forms", label: "Forms & input" },
  { id: "feedback", label: "Feedback & overlays" },
  { id: "tokens", label: "Design tokens" },
];

const BRAND = (
  <>
    <span className="demo-logo" aria-hidden="true">
      <span className="demo-logo__dot" />
    </span>
    <span className="demo-logo__text">
      surplus <span className="demo-logo__gd">Gd</span>
    </span>
  </>
);

function Showcase() {
  const toast = useToast();

  /* One ref for the whole page: the entrance timeline is scoped to it and the
     delegated hover controller listens on it, so no component needs its own
     listeners for either. */
  const pageRef = useRef(null);
  useHeroEntrance(pageRef);
  useHeroParallax(pageRef);
  useHoverMotion(pageRef);
  useCountUp(pageRef);

  /* ---------------- storefront state ---------------- */
  const [cart, setCart] = useState([{ id: FEATURED.id, quantity: 1 }, { id: HEADPHONES.id, quantity: 1 }]);
  const [wishlist, setWishlist] = useState([WATCH.id]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(2);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [detailQty, setDetailQty] = useState(1);
  const [modal, setModal] = useState(null);
  const [quickView, setQuickView] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  /* ---------------- form state ---------------- */
  const [form, setForm] = useState({ email: "", name: "", address: "", city: "", delivery: "express", updates: true, terms: false });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const cartLines = useMemo(
    () =>
      cart
        .map((line) => ({ ...PRODUCTS.find((product) => product.id === line.id), quantity: line.quantity }))
        .filter((line) => line.id),
    [cart]
  );

  const subtotal = cartLines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const itemCount = cartLines.reduce((sum, line) => sum + line.quantity, 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 19;
  const discount = subtotal > 1000 ? 60 : 0;
  const tax = Number((subtotal * 0.075).toFixed(2));

  const addToCart = useCallback((product, quantity = 1, event) => {
    setCart((current) => {
      const existing = current.find((line) => line.id === product.id);
      if (existing) {
        return current.map((line) =>
          line.id === product.id ? { ...line, quantity: Math.min(line.quantity + quantity, 10) } : line
        );
      }
      return [...current, { id: product.id, quantity }];
    });
    toast.success("Added to cart", `${product.title} · ${quantity} × ${formatPrice(product.price)}`);

    /* Click feedback: the product's own artwork flies into the cart button and
       the button gives a green ring. Both helpers no-op under reduced motion,
       and both fall back to the button itself when the click came from a place
       without a product image (a modal, the cart summary). */
    const source = event?.currentTarget ?? null;
    const card = source?.closest?.("[data-motion-hover='card']") ?? null;
    const image = card?.querySelector(".sg-product__image") ?? null;
    const cartButton = document.querySelector("[data-motion-cart]");

    flyToCart({ from: image ?? source, to: cartButton, imageSrc: image?.currentSrc || image?.src });
    if (source) burst({ target: source });
  }, [toast]);

  const removeFromCart = useCallback((product) => {
    setCart((current) => current.filter((line) => line.id !== product.id));
    toast.info("Removed from cart", product.title);
  }, [toast]);

  /* Reading the current list from a ref keeps this callback referentially stable
     (so memoised product tiles skip re-rendering) while still firing exactly one
     toast per click — the side effect stays out of the state updater, which React
     would otherwise run during render. */
  const wishlistRef = useRef(wishlist);
  wishlistRef.current = wishlist;

  const toggleWishlist = useCallback((product) => {
    const has = wishlistRef.current.includes(product.id);
    setWishlist((current) =>
      current.includes(product.id)
        ? current.filter((id) => id !== product.id)
        : [...current, product.id]
    );
    toast[has ? "info" : "success"](
      has ? "Removed from wishlist" : "Saved to wishlist",
      product.title
    );
  }, [toast]);

  const openQuickView = useCallback((product) => {
    setQuickView(product);
    setModal("quick-view");
  }, []);

  const handleCheckout = useCallback(() => {
    setCheckoutLoading(true);
    setTimeout(() => {
      setCheckoutLoading(false);
      setModal("order-placed");
      toast.success("Order confirmed", "A receipt is on its way to your inbox.");

      /* One timeline coordinates the two things the visitor is looking at when
         the order lands: the cart button recoils and its counter pops. */
      const cartButton = document.querySelector("[data-motion-cart]");
      buildCartConfirmationTimeline({
        cartButton,
        badge: cartButton?.querySelector("[data-motion-cart-count]"),
      });
    }, 1100);
  }, [toast]);

  const submitForm = useCallback((event) => {
    event.preventDefault();
    const next = {};
    if (!form.email.includes("@")) next.email = "Enter a valid email address.";
    if (!form.name.trim()) next.name = "Add the name for the delivery.";
    if (!form.address.trim()) next.address = "Street address is required.";
    setErrors(next);
    setSaved(false);
    if (Object.keys(next).length) return;

    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      toast.success("Delivery details saved", "We will use these for your next order.");
    }, 900);
  }, [form, toast]);

  const submitSearch = useCallback(
    (term) => toast.info("Search submitted", term ? `Results for “${term}”` : "Showing everything"),
    [toast]
  );
  const selectSuggestion = useCallback((term) => toast.info("Suggestion chosen", term), [toast]);

  /* ---------------- scroll spy ---------------- */
  const [activeSection, setActiveSection] = useState("overview");
  useEffect(() => {
    const nodes = SECTIONS.map((section) => document.getElementById(section.id)).filter(Boolean);
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="demo">
      <ScrollProgress />

      <a className="demo-skip" href="#main">
        Skip to content
      </a>

      <Navbar
        announcement="Free next-day delivery over $500 · 14-day free returns · 2-year warranty"
        brand={BRAND}
        brandHref="#overview"
        activeHref="#overview"
        links={[
          { label: "New in", href: "#product-cards" },
          { label: "Phones", href: "#product-detail" },
          { label: "Laptops", href: "#product-cards" },
          { label: "Audio", href: "#product-cards" },
          { label: "Offers", href: "#cart-checkout", badge: "-40%" },
        ]}
        search={
          <SearchBar
            value={search}
            onChange={setSearch}
            onSubmit={submitSearch}
            onSuggestionSelect={selectSuggestion}
            suggestions={SEARCH_SUGGESTIONS}
            size="sm"
            placeholder="Search gadgets…"
          />
        }
        actions={
          <>
            <Tooltip content="Wishlist" position="bottom">
              <button
                type="button"
                className="demo-iconBtn"
                aria-label={`Wishlist, ${wishlist.length} items`}
                data-motion-press
              >
                ♥<span className="demo-iconBtn__count">{wishlist.length}</span>
              </button>
            </Tooltip>
            <Tooltip content="Cart" position="bottom">
              <button
                type="button"
                className="demo-iconBtn"
                onClick={() => setModal("cart")}
                aria-label={`Cart, ${itemCount} items`}
                data-motion-cart
                data-motion-press
              >
                <Package size={17} />
                <span className="demo-iconBtn__count" data-motion-cart-count>{itemCount}</span>
              </button>
            </Tooltip>
          </>
        }
      />

      <div className="demo-shell">
        <aside className="demo-sidebar" aria-label="Showcase sections">
          <button
            type="button"
            className="demo-sidebar__toggle"
            aria-expanded={menuOpen}
            aria-controls="demo-sections"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span>Sections</span>
            <span aria-hidden="true">{menuOpen ? "–" : "+"}</span>
          </button>

          <nav id="demo-sections" className="demo-sidebar__nav" data-open={menuOpen ? "true" : "false"}>
            <p className="demo-sidebar__label">Library</p>
            <ul>
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    className={cx("demo-sidebar__link", activeSection === section.id && "demo-sidebar__link--active")}
                    href={`#${section.id}`}
                    aria-current={activeSection === section.id ? "true" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="demo-sidebar__meta">
              <p className="demo-sidebar__label">Package</p>
              <ul>
                <li><code>surplus-gd-ui@0.1.0</code></li>
                <li>27 components</li>
                <li>Not published — local build only</li>
              </ul>
            </div>
          </nav>
        </aside>

        <main id="main" className="demo-main" ref={pageRef}>
          {/* ------------------------------------------------------ overview */}
          <section id="overview" className="demo-section demo-hero" aria-labelledby="hero-title">
            <div className="demo-hero__text">
              <p className="demo-hero__eyebrow" data-hero="eyebrow">
                <span className="demo-hero__dot" aria-hidden="true" />
                Codveda internship · Advanced Level · Task 1
              </p>
              <h1 className="demo-hero__title" id="hero-title" data-hero="title">
                Premium gadget commerce, built from reusable components.
              </h1>
              <p className="demo-hero__lede" data-hero="lede">
                <strong>surplus Gd UI</strong> is the component library behind the surplus Gd storefront:
                27 documented React components for product discovery, product detail, cart, checkout and
                feedback — all driven by one token file.
              </p>

              <div className="demo-hero__actions" data-hero="actions">
                <a className="demo-btnLink demo-btnLink--primary" href="#product-cards" data-motion-press>
                  Browse the components
                  <ChevronRight size={16} />
                </a>
                <a className="demo-btnLink" href="#tokens" data-motion-press>
                  Design tokens
                </a>
              </div>

              <dl className="demo-stats">
                <div data-hero="stat">
                  <dt>Components</dt>
                  <dd data-count-to="28">28</dd>
                </div>
                <div data-hero="stat">
                  <dt>Tokens</dt>
                  <dd data-count-to="90">90+</dd>
                </div>
                <div data-hero="stat">
                  <dt>Stories</dt>
                  <dd data-count-to="150">150+</dd>
                </div>
                <div data-hero="stat">
                  <dt>Runtime deps</dt>
                  <dd>0</dd>
                </div>
              </dl>
            </div>

            <div className="demo-hero__media" data-hero="media">
              <div className="demo-hero__glow" aria-hidden="true" data-hero="glow" />
              <img
                className="demo-hero__image"
                src={HERO_IMAGE}
                alt={FEATURED.images[0].alt}
                width={HERO_IMAGE_SIZE.width}
                height={HERO_IMAGE_SIZE.height}
                loading="eager"
                decoding="sync"
                fetchpriority="high"
                data-hero="image"
              />
              <div className="demo-hero__badge" data-hero="badge">
                <DiscountBadge price={FEATURED.price} compareAtPrice={FEATURED.compareAtPrice} />
                <div>
                  <p className="demo-hero__badgeTitle">{FEATURED.title}</p>
                  <ProductPrice
                    price={FEATURED.price}
                    compareAtPrice={FEATURED.compareAtPrice}
                    size="sm"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="demo-section demo-strip" aria-label="Storefront highlights">
            {[
              { icon: <Truck size={18} />, title: "Free next-day delivery", copy: "On every order above $500" },
              { icon: <Shield size={18} />, title: "2-year warranty", copy: "Covered by surplus Gd" },
              { icon: <CheckCircle size={18} />, title: "Genuine stock only", copy: "Sealed, region-free units" },
            ].map((item) => (
              <div className="demo-strip__item" key={item.title} data-hero="strip-item" data-motion-hover="lift">
                <span className="demo-strip__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <div>
                  <p className="demo-strip__title">{item.title}</p>
                  <p className="demo-strip__copy">{item.copy}</p>
                </div>
              </div>
            ))}
          </section>

          {/* ---------------------------------------------------- navigation */}
          <section id="navigation" className="demo-section" aria-labelledby="navigation-heading">
            <SectionHeading
              id="navigation"
              eyebrow="Navigation"
              title="Navbar, search, breadcrumbs & pagination"
              description="The discovery layer: a responsive storefront header with search, a breadcrumb trail for category pages, and pagination for catalogue results."
            />

            <Panel title="Navbar" note="Sticky header with promo strip, inline search and cart / wishlist actions. Collapses to a menu below 900px.">
              <div className="demo-frame">
                <Navbar
                  announcement="Summer tech event — up to 40% off audio"
                  brand={<span className="demo-frameBrand">surplus Gd</span>}
                  links={[
                    { label: "New in", href: "#navigation", active: true },
                    { label: "Phones", href: "#navigation" },
                    { label: "Laptops", href: "#navigation" },
                    { label: "Audio", href: "#navigation" },
                  ]}
                  actions={<span className="demo-frameAction">Cart (2)</span>}
                />
              </div>
              <div className="demo-frame demo-frame--tight">
                <Navbar
                  variant="dark"
                  sticky={false}
                  brand={<span className="demo-frameBrand">surplus Gd</span>}
                  links={[
                    { label: "Store", href: "#navigation" },
                    { label: "Support", href: "#navigation" },
                    { label: "Track order", href: "#navigation" },
                  ]}
                  actions={<span className="demo-frameAction">Sign in</span>}
                />
              </div>
            </Panel>

            <div className="demo-grid demo-grid--2">
              <Panel title="Search bar" note="Enter submits, suggestions are real buttons. Try typing “nova”.">
                <div className="demo-stack demo-stack--tight">
                  <SearchBar
                    value={search}
                    onChange={setSearch}
                    onSubmit={() => toast.info("Search", search || "Everything")}
                    onSuggestionSelect={(term) => {
                      setSearch(term);
                      toast.info("Suggestion chosen", term);
                    }}
                    suggestions={SEARCH_SUGGESTIONS}
                  />
                  <SearchBar value="" onChange={() => {}} size="sm" placeholder="Small — inside a header" />
                  <SearchBar value="charging cable" onChange={() => {}} size="lg" loading />
                </div>
              </Panel>

              <div className="demo-stack">
                <Panel title="Breadcrumbs" note="Current page is marked aria-current and is not a link.">
                  <div className="demo-stack demo-stack--tight">
                    <Breadcrumbs
                      items={[
                        { label: "Home", href: "#navigation" },
                        { label: "Audio", href: "#navigation" },
                        { label: "Headphones", href: "#navigation" },
                        { label: "Pulse Studio ANC" },
                      ]}
                    />
                    <Breadcrumbs
                      size="sm"
                      maxItems={3}
                      items={[
                        { label: "Home", href: "#navigation" },
                        { label: "Computers", href: "#navigation" },
                        { label: "Laptops", href: "#navigation" },
                        { label: "14-inch", href: "#navigation" },
                        { label: "AeroBook Air" },
                      ]}
                    />
                  </div>
                </Panel>

                <Panel title="Pagination" note="Catalogue results — 48 products across 6 pages.">
                  <Pagination page={page} pageCount={6} onChange={setPage} showFirstLast />
                  <p className="demo-panel__note demo-panel__note--mt">
                    Page {page} · showing {page * 8 - 7}–{page * 8} of 48 products
                  </p>
                </Panel>
              </div>
            </div>
          </section>

          {/* -------------------------------------------------- product cards */}
          <section id="product-cards" className="demo-section" aria-labelledby="product-cards-heading">
            <SectionHeading
              id="product-cards"
              eyebrow="Product"
              title="Product cards"
              description="One component covers the catalogue: price, discount, rating, stock, wishlist and add-to-cart are composed from their own small components."
            >
              <WishlistButton
                variant="labelled"
                active={wishlist.length > 0}
                label={`${wishlist.length} saved`}
                activeLabel={`${wishlist.length} saved`}
                onToggle={() => setModal("wishlist")}
              />
            </SectionHeading>

            <ProductGrid
              products={PRODUCTS.slice(0, 4)}
              wishlist={wishlist}
              href="#product-detail"
              onAddToCart={addToCart}
              onToggleWishlist={toggleWishlist}
              onQuickView={openQuickView}
            />

            <Panel title="List layout" note="Same component with layout=&quot;list&quot; for search results and the wishlist page.">
              <div className="demo-stack">
                <ProductCard
                  layout="list"
                  image={LAPTOP.image}
                  imageAlt={LAPTOP.images[0].alt}
                  imageWidth={LAPTOP.images[0].width}
                  imageHeight={LAPTOP.images[0].height}
                  brand={LAPTOP.brand}
                  title={LAPTOP.title}
                  price={LAPTOP.price}
                  rating={LAPTOP.rating}
                  reviewCount={LAPTOP.reviewCount}
                  badge={LAPTOP.badge}
                  stock={LAPTOP.stock}
                  wishlistActive={wishlist.includes(LAPTOP.id)}
                  onToggleWishlist={() => toggleWishlist(LAPTOP)}
                  onAddToCart={() => addToCart(LAPTOP)}
                />
                <ProductCard
                  layout="list"
                  image={PRODUCTS[7].image}
                  imageAlt={PRODUCTS[7].images[0].alt}
                  imageWidth={PRODUCTS[7].images[0].width}
                  imageHeight={PRODUCTS[7].images[0].height}
                  brand={PRODUCTS[7].brand}
                  title={PRODUCTS[7].title}
                  price={PRODUCTS[7].price}
                  rating={PRODUCTS[7].rating}
                  reviewCount={PRODUCTS[7].reviewCount}
                  stock={PRODUCTS[7].stock}
                  stockQuantity={PRODUCTS[7].stockQuantity}
                  onAddToCart={() => addToCart(PRODUCTS[7])}
                  onToggleWishlist={() => toggleWishlist(PRODUCTS[7])}
                  wishlistActive={wishlist.includes(PRODUCTS[7].id)}
                />
              </div>
            </Panel>

            <div className="demo-grid demo-grid--3">
              <Panel title="Price & discount">
                <div className="demo-stack demo-stack--tight">
                  <ProductPrice price={1199} compareAtPrice={1349} size="lg" />
                  <ProductPrice price={429} size="md" freeShipping />
                  <ProductPrice price={249} size="sm" inStock={false} />
                  <div className="demo-row">
                    <DiscountBadge percent={15} />
                    <DiscountBadge percent={40} variant="danger" />
                    <DiscountBadge label="Deal of the day" variant="subtle" />
                  </div>
                </div>
              </Panel>

              <Panel title="Ratings">
                <div className="demo-stack demo-stack--tight">
                  <ProductRating rating={4.9} reviewCount={2310} size="lg" />
                  <ProductRating rating={4.2} reviewCount={86} />
                  <ProductRating rating={3.5} reviewCount={12} size="sm" />
                  <ProductRating rating={5} reviewCount={4} showValue={false} />
                </div>
              </Panel>

              <Panel title="Stock status">
                <div className="demo-stack demo-stack--tight">
                  <StockStatus status="in-stock" />
                  <StockStatus status="low-stock" quantity={6} showCount />
                  <StockStatus status="out-of-stock" />
                  <StockStatus status="preorder" label="Pre-order · ships 12 Jan" />
                  <StockStatus status="backorder" size="sm" />
                </div>
              </Panel>
            </div>
          </section>

          {/* ------------------------------------------------- product detail */}
          <section id="product-detail" className="demo-section" aria-labelledby="product-detail-heading">
            <DeferredSection id="product-detail" label="product detail">
              <ProductDetailSection cart={cart} wishlist={wishlist} galleryIndex={galleryIndex} setGalleryIndex={setGalleryIndex} detailQty={detailQty} setDetailQty={setDetailQty} setModal={setModal} saving={saving} saved={saved} addToCart={addToCart} toggleWishlist={toggleWishlist} />
            </DeferredSection>
          </section>

          {/* -------------------------------------------------- cart/checkout */}
          <section id="cart-checkout" className="demo-section" aria-labelledby="cart-checkout-heading">
            <DeferredSection id="cart-checkout" label="cart">
              <CartSection cart={cart} setCart={setCart} checkoutLoading={checkoutLoading} saving={saving} cartLines={cartLines} subtotal={subtotal} itemCount={itemCount} shipping={shipping} discount={discount} tax={tax} removeFromCart={removeFromCart} handleCheckout={handleCheckout} />
            </DeferredSection>
          </section>

          {/* --------------------------------------------------------- forms */}
          <section id="forms" className="demo-section" aria-labelledby="forms-heading">
            <DeferredSection id="forms" label="forms">
              <FormsSection form={form} setForm={setForm} errors={errors} setErrors={setErrors} saving={saving} saved={saved} submitForm={submitForm} />
            </DeferredSection>
          </section>

          {/* ------------------------------------------------------ feedback */}
          <section id="feedback" className="demo-section" aria-labelledby="feedback-heading">
            <DeferredSection id="feedback" label="feedback">
              <FeedbackSection toast={toast} cart={cart} wishlist={wishlist} setModal={setModal} addToCart={addToCart} />
            </DeferredSection>
          </section>

          {/* -------------------------------------------------------- tokens */}
          <section id="tokens" className="demo-section" aria-labelledby="tokens-heading">
            <DeferredSection id="tokens" label="design tokens">
              <TokensSection  />
            </DeferredSection>
          </section>

          <footer className="demo-footer">
            <p>
              <strong>surplus Gd UI</strong> · Codveda internship, Advanced Level Task 1 · React, Vite and
              Storybook.
            </p>
            <p className="demo-footer__fine">
              The package is prepared for npm locally and <strong>has not been published</strong>. Run
              <code> npm run build:lib</code> to produce the distributable, and
              <code> npm run storybook</code> for the full component documentation.
            </p>
          </footer>
        </main>
      </div>

      {/* ---------------------------------------------------------- dialogs */}
      {modal !== null ? (
        <Suspense fallback={null}>
          <Modals cart={cart} setCart={setCart} wishlist={wishlist} modal={modal} setModal={setModal} quickView={quickView} saved={saved} cartLines={cartLines} subtotal={subtotal} itemCount={itemCount} shipping={shipping} discount={discount} tax={tax} addToCart={addToCart} removeFromCart={removeFromCart} handleCheckout={handleCheckout} />
        </Suspense>
      ) : null}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider position="bottom-right">
      <Showcase />
    </ToastProvider>
  );
}
