import { useEffect, useMemo, useState } from "react";

import {
  AddToCartButton,
  Alert,
  Breadcrumbs,
  CartItem,
  CartSummary,
  Checkbox,
  CheckoutButton,
  DiscountBadge,
  FormButton,
  InputField,
  LoadingSpinner,
  Modal,
  Navbar,
  OrderStatusBadge,
  Pagination,
  ProductCard,
  ProductImageGallery,
  ProductPrice,
  ProductRating,
  ProgressBar,
  QuantitySelector,
  SearchBar,
  SelectField,
  StockStatus,
  Toast,
  ToastProvider,
  Tooltip,
  WishlistButton,
  cx,
  formatPrice,
  useToast,
} from "./index.js";
import {
  CATEGORIES,
  FEATURED,
  HEADPHONES,
  LAPTOP,
  PRODUCTS,
  RECENT_ORDERS,
  SEARCH_SUGGESTIONS,
  WATCH,
} from "./data/products.js";
import { CheckCircle, ChevronRight, Package, Shield, Truck } from "./lib/icons.jsx";
import "./styles/demo.css";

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

function SectionHeading({ id, eyebrow, title, description, children }) {
  return (
    <div className="demo-heading">
      <div>
        <p className="demo-heading__eyebrow">{eyebrow}</p>
        <h2 className="demo-heading__title" id={`${id}-heading`}>
          {title}
        </h2>
        {description ? <p className="demo-heading__desc">{description}</p> : null}
      </div>
      {children ? <div className="demo-heading__aside">{children}</div> : null}
    </div>
  );
}

function Panel({ title, note, children, className }) {
  return (
    <div className={cx("demo-panel", className)}>
      <div className="demo-panel__head">
        <h3 className="demo-panel__title">{title}</h3>
        {note ? <p className="demo-panel__note">{note}</p> : null}
      </div>
      {children}
    </div>
  );
}

function Showcase() {
  const toast = useToast();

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

  const addToCart = (product, quantity = 1) => {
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
  };

  const removeFromCart = (product) => {
    setCart((current) => current.filter((line) => line.id !== product.id));
    toast.info("Removed from cart", product.title);
  };

  const toggleWishlist = (product) => {
    setWishlist((current) => {
      const has = current.includes(product.id);
      toast[has ? "info" : "success"](
        has ? "Removed from wishlist" : "Saved to wishlist",
        product.title
      );
      return has ? current.filter((id) => id !== product.id) : [...current, product.id];
    });
  };

  const handleCheckout = () => {
    setCheckoutLoading(true);
    setTimeout(() => {
      setCheckoutLoading(false);
      setModal("order-placed");
      toast.success("Order confirmed", "A receipt is on its way to your inbox.");
    }, 1100);
  };

  const submitForm = (event) => {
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
  };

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
            onSubmit={(term) => toast.info("Search submitted", term ? `Results for “${term}”` : "Showing everything")}
            onSuggestionSelect={(term) => toast.info("Suggestion chosen", term)}
            suggestions={SEARCH_SUGGESTIONS}
            size="sm"
            placeholder="Search gadgets…"
          />
        }
        actions={
          <>
            <Tooltip content="Wishlist" position="bottom">
              <button type="button" className="demo-iconBtn" aria-label={`Wishlist, ${wishlist.length} items`}>
                ♥<span className="demo-iconBtn__count">{wishlist.length}</span>
              </button>
            </Tooltip>
            <Tooltip content="Cart" position="bottom">
              <button type="button" className="demo-iconBtn" onClick={() => setModal("cart")} aria-label={`Cart, ${itemCount} items`}>
                <Package size={17} />
                <span className="demo-iconBtn__count">{itemCount}</span>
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

        <main id="main" className="demo-main">
          {/* ------------------------------------------------------ overview */}
          <section id="overview" className="demo-section demo-hero" aria-labelledby="hero-title">
            <div className="demo-hero__text">
              <p className="demo-hero__eyebrow">
                <span className="demo-hero__dot" aria-hidden="true" />
                Codveda internship · Advanced Level · Task 1
              </p>
              <h1 className="demo-hero__title" id="hero-title">
                Premium gadget commerce, built from reusable components.
              </h1>
              <p className="demo-hero__lede">
                <strong>surplus Gd UI</strong> is the component library behind the surplus Gd storefront:
                27 documented React components for product discovery, product detail, cart, checkout and
                feedback — all driven by one token file.
              </p>

              <div className="demo-hero__actions">
                <a className="demo-btnLink demo-btnLink--primary" href="#product-cards">
                  Browse the components
                  <ChevronRight size={16} />
                </a>
                <a className="demo-btnLink" href="#tokens">
                  Design tokens
                </a>
              </div>

              <dl className="demo-stats">
                <div>
                  <dt>Components</dt>
                  <dd>28</dd>
                </div>
                <div>
                  <dt>Tokens</dt>
                  <dd>90+</dd>
                </div>
                <div>
                  <dt>Stories</dt>
                  <dd>150+</dd>
                </div>
                <div>
                  <dt>Runtime deps</dt>
                  <dd>0</dd>
                </div>
              </dl>
            </div>

            <div className="demo-hero__media">
              <div className="demo-hero__glow" aria-hidden="true" />
              <img src={FEATURED.images[0].src} alt={FEATURED.images[0].alt} className="demo-hero__image" />
              <div className="demo-hero__badge">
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
              <div className="demo-strip__item" key={item.title}>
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

            <div className="demo-grid demo-grid--products">
              {PRODUCTS.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  image={product.image}
                  imageAlt={product.images[0].alt}
                  brand={product.brand}
                  title={product.title}
                  price={product.price}
                  compareAtPrice={product.compareAtPrice}
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                  badge={product.badge}
                  stock={product.stock}
                  stockQuantity={product.stockQuantity}
                  wishlistActive={wishlist.includes(product.id)}
                  onToggleWishlist={() => toggleWishlist(product)}
                  onAddToCart={() => addToCart(product)}
                  onQuickView={() => {
                    setQuickView(product);
                    setModal("quick-view");
                  }}
                  href="#product-detail"
                />
              ))}
            </div>

            <Panel title="List layout" note="Same component with layout=&quot;list&quot; for search results and the wishlist page.">
              <div className="demo-stack">
                <ProductCard
                  layout="list"
                  image={LAPTOP.image}
                  imageAlt={LAPTOP.images[0].alt}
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
            <SectionHeading
              id="product-detail"
              eyebrow="Product detail"
              title="Gallery, quantity & add to cart"
              description="The buy box: an accessible image gallery, live price with the saving worked out, delivery note, quantity stepper and the primary commerce action."
            />

            <div className="demo-detail">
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
          </section>

          {/* -------------------------------------------------- cart/checkout */}
          <section id="cart-checkout" className="demo-section" aria-labelledby="cart-checkout-heading">
            <SectionHeading
              id="cart-checkout"
              eyebrow="Shopping"
              title="Cart, totals & order status"
              description="Line items with quantity steppers, an order summary that owns the maths, a checkout CTA carrying the total, and status badges for order history."
            />

            <div className="demo-cart">
              <div className="demo-stack">
                {cartLines.length ? (
                  cartLines.map((line) => (
                    <CartItem
                      key={line.id}
                      image={line.image}
                      imageAlt={line.images[0].alt}
                      brand={line.brand}
                      title={line.title}
                      price={line.price}
                      quantity={line.quantity}
                      currency={line.currency}
                      variant={line.variant}
                      onQuantityChange={(next) =>
                        setCart((current) =>
                          current.map((entry) => (entry.id === line.id ? { ...entry, quantity: next } : entry))
                        )
                      }
                      onRemove={() => removeFromCart(line)}
                      href="#product-detail"
                    />
                  ))
                ) : (
                  <Alert variant="info" title="Your cart is empty">
                    Add a gadget from the product cards above to see the cart components in action.
                  </Alert>
                )}

                <Panel title="Order history" note="OrderStatusBadge covers the whole lifecycle — click a status to cycle examples.">
                  <ul className="demo-orders">
                    {RECENT_ORDERS.map((order) => (
                      <li key={order.id} className="demo-orders__row">
                        <div>
                          <p className="demo-orders__id">{order.id}</p>
                          <p className="demo-orders__meta">
                            {order.placed} · {order.items} {order.items === 1 ? "item" : "items"}
                          </p>
                        </div>
                        <span className="demo-orders__total">{formatPrice(order.total)}</span>
                        <OrderStatusBadge status={order.status} />
                      </li>
                    ))}
                  </ul>
                  <div className="demo-row demo-row--spaced">
                    {["pending", "processing", "packed", "shipped", "out-for-delivery", "delivered", "refunded", "cancelled"].map(
                      (status) => (
                        <OrderStatusBadge key={status} status={status} size="sm" />
                      )
                    )}
                  </div>
                </Panel>
              </div>

              <div className="demo-stack">
                <CartSummary
                  itemCount={itemCount}
                  subtotal={subtotal}
                  discount={discount}
                  shipping={shipping}
                  tax={tax}
                  currency="USD"
                  note={
                    discount > 0
                      ? "Bundle saving applied: $60 off orders over $1,000."
                      : "Spend $1,000 to unlock a $60 bundle saving."
                  }
                  onCheckout={handleCheckout}
                  checkoutLoading={checkoutLoading}
                />

                <Panel title="Checkout button" note="The total is part of the accessible name.">
                  <div className="demo-stack demo-stack--tight">
                    <CheckoutButton total={subtotal} onClick={handleCheckout} note={null} />
                    <CheckoutButton total={subtotal} size="md" loading note={null} />
                    <CheckoutButton total={subtotal} size="md" disabled />
                  </div>
                </Panel>
              </div>
            </div>
          </section>

          {/* --------------------------------------------------------- forms */}
          <section id="forms" className="demo-section" aria-labelledby="forms-heading">
            <SectionHeading
              id="forms"
              eyebrow="Forms"
              title="Account, delivery & payment fields"
              description="Every field has a real label, hints and errors are wired through aria-describedby, and invalid inputs announce themselves."
            />

            <div className="demo-grid demo-grid--form">
              <Panel title="Delivery details" note="Submit empty to see validation; submit filled to see the success path.">
                <form className="demo-form" onSubmit={submitForm} noValidate>
                  <InputField
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    hint="For the order receipt and delivery updates."
                    value={form.email}
                    onChange={(event) => {
                      setForm({ ...form, email: event.target.value });
                      setErrors({ ...errors, email: undefined });
                    }}
                    error={errors.email}
                    required
                    autoComplete="email"
                  />

                  <InputField
                    label="Full name"
                    placeholder="Adeola Balogun"
                    value={form.name}
                    onChange={(event) => {
                      setForm({ ...form, name: event.target.value });
                      setErrors({ ...errors, name: undefined });
                    }}
                    error={errors.name}
                    required
                    autoComplete="name"
                  />

                  <InputField
                    label="Street address"
                    placeholder="14 Admiralty Way, Lekki Phase 1"
                    value={form.address}
                    onChange={(event) => {
                      setForm({ ...form, address: event.target.value });
                      setErrors({ ...errors, address: undefined });
                    }}
                    error={errors.address}
                    required
                    autoComplete="street-address"
                  />

                  <div className="demo-form__row">
                    <SelectField
                      label="Delivery speed"
                      value={form.delivery}
                      onChange={(event) => setForm({ ...form, delivery: event.target.value })}
                      options={[
                        { value: "standard", label: "Standard — 3–5 days (free over $500)" },
                        { value: "express", label: "Express — next day ($19)" },
                        { value: "pickup", label: "Collect in store" },
                      ]}
                      hint="Express orders placed before 4pm ship the same day."
                    />
                    <InputField
                      label="City"
                      placeholder="Lagos"
                      value={form.city}
                      onChange={(event) => setForm({ ...form, city: event.target.value })}
                      autoComplete="address-level2"
                      optional
                    />
                  </div>

                  <fieldset className="demo-fieldset">
                    <legend className="demo-legend">Preferences</legend>
                    <Checkbox
                      label="Email me order updates"
                      description="Delivery windows, delays and receipts."
                      checked={form.updates}
                      onChange={(event) => setForm({ ...form, updates: event.target.checked })}
                    />
                    <Checkbox
                      label="Save these details for next time"
                      checked={form.terms}
                      onChange={(event) => setForm({ ...form, terms: event.target.checked })}
                    />
                    <Checkbox label="Gift wrap (+$8)" description="Unavailable for pre-orders." disabled />
                  </fieldset>

                  <div className="demo-form__actions">
                    <FormButton loading={saving} loadingLabel="Saving details">
                      Save delivery details
                    </FormButton>
                    <FormButton type="button" variant="ghost" onClick={() => setForm({ email: "", name: "", address: "", city: "", delivery: "express", updates: true, terms: false })}>
                      Clear
                    </FormButton>
                  </div>

                  {saved ? (
                    <Alert variant="success" title="Delivery details saved" dismissible>
                      These will be used for your next surplus Gd order.
                    </Alert>
                  ) : null}
                </form>
              </Panel>

              <div className="demo-stack">
                <Panel title="Field states">
                  <div className="demo-stack demo-stack--tight">
                    <InputField label="Small field" size="sm" placeholder="size=sm" />
                    <InputField label="With leading icon" placeholder="Search orders" leadingIcon={<Package size={16} />} />
                    <InputField label="Error" value="not-an-email" readOnly error="Enter a valid email address." />
                    <InputField label="Success hint" value="ada@surplusgd.com" readOnly hint="Verified — order updates are on." />
                    <InputField label="Password" type="password" revealable defaultValue="gadget2026" hint="Use the eye button to check it." />
                    <InputField label="Disabled" value="Locked by your account" disabled />
                  </div>
                </Panel>

                <Panel title="Select fields">
                  <div className="demo-stack demo-stack--tight">
                    <SelectField
                      label="Storage"
                      placeholder="Choose storage"
                      options={[
                        { value: "256", label: "256GB" },
                        { value: "512", label: "512GB" },
                        { value: "1024", label: "1TB — +$200" },
                      ]}
                    />
                    <SelectField label="Error state" placeholder="Choose a colour" error="Pick a colour to continue." />
                    <SelectField
                      label="Out of stock option"
                      defaultValue="black"
                      options={[
                        { value: "black", label: "Midnight Black" },
                        { value: "silver", label: "Silver — sold out", disabled: true },
                      ]}
                    />
                  </div>
                </Panel>

                <Panel title="Checkboxes">
                  <div className="demo-stack demo-stack--tight">
                    <Checkbox label="In stock only" defaultChecked />
                    <Checkbox label="On sale" />
                    <Checkbox label="Some brands selected" indeterminate />
                    <Checkbox label="Include pre-orders" description="Ships in 2–3 weeks." />
                    <Checkbox label="Discontinued items" disabled />
                  </div>
                </Panel>
              </div>
            </div>
          </section>

          {/* ------------------------------------------------------ feedback */}
          <section id="feedback" className="demo-section" aria-labelledby="feedback-heading">
            <SectionHeading
              id="feedback"
              eyebrow="Feedback"
              title="Alerts, toasts, dialogs & loading states"
              description="Everything that tells the shopper what just happened: inline alerts, a toast queue with a live region, accessible dialogs, tooltips and progress."
            />

            <div className="demo-grid demo-grid--2">
              <div className="demo-stack">
                <Alert variant="info" title="Delivery is running on time" dismissible>
                  Orders placed before 4pm ship the same working day.
                </Alert>
                <Alert variant="success" title="Payment received" dismissible>
                  Your invoice is in your inbox and the order is being packed.
                </Alert>
                <Alert
                  variant="warning"
                  title="Only 3 left in stock"
                  action={
                    <button type="button" className="demo-textBtn" onClick={() => addToCart(PRODUCTS[7])}>
                      Add Echo Buds Pro 2 to cart
                    </button>
                  }
                >
                  This colourway sells out quickly — reserve yours now.
                </Alert>
                <Alert variant="danger" title="Card declined">
                  The card ending 4242 was declined. Update your payment method to keep the order.
                </Alert>
              </div>

              <div className="demo-stack">
                <Panel title="Toast notifications" note="Announced through a polite live region; auto-dismiss after 4.5s.">
                  <div className="demo-row">
                    <button
                      type="button"
                      className="demo-btnLink demo-btnLink--primary demo-btnLink--sm"
                      onClick={() => toast.success("Added to cart", "Nova X9 Pro 5G · 1 × $1,199")}
                    >
                      Success toast
                    </button>
                    <button
                      type="button"
                      className="demo-btnLink demo-btnLink--sm"
                      onClick={() => toast.error("Payment failed", "Check the card details and try again.")}
                    >
                      Error toast
                    </button>
                    <button
                      type="button"
                      className="demo-btnLink demo-btnLink--sm"
                      onClick={() => toast.warning("Low stock", "Only 3 units of this colourway remain.")}
                    >
                      Warning toast
                    </button>
                    <button
                      type="button"
                      className="demo-btnLink demo-btnLink--sm"
                      onClick={() => toast.info("Price drop", "Volt 737 Power Bank is now $149.99.")}
                    >
                      Info toast
                    </button>
                  </div>
                  <div className="demo-toastPreview">
                    <Toast
                      variant="success"
                      title="Added to cart"
                      onClose={() => {}}
                    >
                      Nova X9 Pro 5G · 1 × $1,199
                    </Toast>
                  </div>
                </Panel>

                <Panel title="Dialogs" note="Focus is trapped, Escape closes, focus returns to the trigger.">
                  <div className="demo-row">
                    <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal("size-guide")}>
                      Delivery & returns
                    </button>
                    <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal("cart")}>
                      Cart dialog
                    </button>
                    <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal("order-placed")}>
                      Order confirmation
                    </button>
                    <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal("wishlist")}>
                      Wishlist
                    </button>
                  </div>
                </Panel>

                <Panel title="Tooltips" note="Hover or focus. Escape dismisses.">
                  <div className="demo-row demo-row--center">
                    <Tooltip content="Free next-day delivery">
                      <span className="demo-tooltipTarget" tabIndex={0}>Delivery</span>
                    </Tooltip>
                    <Tooltip content="2-year surplus Gd warranty" position="bottom">
                      <span className="demo-tooltipTarget" tabIndex={0}>Warranty</span>
                    </Tooltip>
                    <Tooltip content="Returns accepted for 14 days" position="left">
                      <span className="demo-tooltipTarget" tabIndex={0}>Returns</span>
                    </Tooltip>
                  </div>
                </Panel>
              </div>
            </div>

            <div className="demo-grid demo-grid--2">
              <Panel title="Loading states" note="The ring is decorative; role=status announces the label once.">
                <div className="demo-row demo-row--center">
                  <LoadingSpinner size="sm" label="Loading small" />
                  <LoadingSpinner size="md" label="Loading medium" />
                  <LoadingSpinner size="lg" label="Loading large" />
                  <span className="demo-darkChip">
                    <LoadingSpinner tone="inverse" label="Loading on navy" />
                  </span>
                </div>
                <div className="demo-stack demo-stack--tight demo-row--spaced">
                  <LoadingSpinner overlay label="Checking stock levels" />
                  <AddToCartButton loading>Adding to cart</AddToCartButton>
                </div>
              </Panel>

              <Panel title="Progress" note="Free-delivery threshold, checkout steps and an indeterminate state.">
                <div className="demo-stack">
                  <ProgressBar label="Free delivery threshold" value={749} max={1000} showValue />
                  <ProgressBar
                    label="Order status"
                    value={5}
                    max={6}
                    variant="success"
                    valueText="Step 5 of 6 — out for delivery"
                    showValue
                  />
                  <ProgressBar label="Warranty registration" value={100} variant="primary" showValue valueText="Registration complete" />
                  <ProgressBar label="Syncing stock…" indeterminate variant="accent" />
                  <ProgressBar label="Storage used" value={92} variant="danger" size="sm" showValue valueText="92% of storage used" />
                </div>
              </Panel>
            </div>
          </section>

          {/* -------------------------------------------------------- tokens */}
          <section id="tokens" className="demo-section" aria-labelledby="tokens-heading">
            <SectionHeading
              id="tokens"
              eyebrow="Foundation"
              title="Brand design system"
              description="The palette, type scale, spacing, radii and elevation that every component reads from. All 90+ values are CSS custom properties in tokens.css."
            />

            <Panel title="Palette">
              <ul className="demo-swatches">
                {[
                  ["Primary", "#172554", "var(--sg-primary)", "#fff"],
                  ["Secondary", "#2563EB", "var(--sg-secondary)", "#fff"],
                  ["Accent", "#F59E0B", "var(--sg-accent)", "#172554"],
                  ["Background", "#F8FAFC", "var(--sg-bg)", "#0F172A"],
                  ["White", "#FFFFFF", "var(--sg-white)", "#0F172A"],
                  ["Text", "#0F172A", "var(--sg-text)", "#fff"],
                  ["Muted", "#64748B", "var(--sg-muted)", "#fff"],
                  ["Success", "#16A34A", "var(--sg-success)", "#fff"],
                  ["Danger", "#DC2626", "var(--sg-danger)", "#fff"],
                ].map(([name, hex, token, ink]) => (
                  <li key={name} className="demo-swatch">
                    <span className="demo-swatch__chip" style={{ background: hex, color: ink }} aria-hidden="true">
                      Aa
                    </span>
                    <div>
                      <p className="demo-swatch__name">{name}</p>
                      <p className="demo-swatch__hex">{hex}</p>
                      <code className="demo-swatch__token">{token}</code>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="demo-panel__note demo-panel__note--mt">
                Muted copy at 15px and below uses <code>--sg-muted-strong</code> (#475569) for 7:1 contrast;
                filled success and danger buttons use their darker <code>-strong</code> variants.
              </p>
            </Panel>

            <div className="demo-grid demo-grid--2">
              <Panel title="Type scale" note="Manrope for display, Inter for UI copy, JetBrains Mono for code.">
                <div className="demo-type">
                  <p className="demo-type__xl">Manrope 48 / Display</p>
                  <p className="demo-type__lg">Manrope 38 / Page title</p>
                  <p className="demo-type__md">Manrope 24 / Section</p>
                  <p className="demo-type__sm">Manrope 17 / Card title</p>
                  <p className="demo-type__body">Inter 15 / Body — the reading size across the library.</p>
                  <p className="demo-type__tiny">Inter 12 / Meta, timestamps, captions</p>
                </div>
              </Panel>

              <Panel title="Radius & elevation">
                <div className="demo-tiles">
                  {[
                    ["xs 8", "var(--sg-radius-xs)"],
                    ["sm 10", "var(--sg-radius-sm)"],
                    ["md 14", "var(--sg-radius-md)"],
                    ["lg 20", "var(--sg-radius-lg)"],
                    ["pill", "var(--sg-radius-pill)"],
                  ].map(([label, radius]) => (
                    <div key={label} className="demo-tile" style={{ borderRadius: radius }}>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <div className="demo-shadows">
                  {["xs", "sm", "md", "lg"].map((shadow) => (
                    <div key={shadow} className="demo-shadow" style={{ boxShadow: `var(--sg-shadow-${shadow})` }}>
                      shadow-{shadow}
                    </div>
                  ))}
                </div>
              </Panel>
            </div>

            <Panel title="Categories in use" note="The demo data behind the cards, filters and breadcrumbs.">
              <ul className="demo-categories">
                {CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <span>{category.label}</span>
                    <span className="demo-categories__count">{category.count}</span>
                  </li>
                ))}
              </ul>
            </Panel>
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
      <Modal
        open={modal === "quick-view"}
        onClose={() => setModal(null)}
        size="lg"
        title={quickView?.title}
        description={quickView ? `${quickView.brand} · ${quickView.rating} stars from ${quickView.reviewCount} reviews` : undefined}
        footer={
          <>
            <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal(null)}>
              Keep browsing
            </button>
            <AddToCartButton
              onClick={() => {
                if (quickView) addToCart(quickView);
                setModal(null);
              }}
            >
              Add to cart
            </AddToCartButton>
          </>
        }
      >
        {quickView ? (
          <div className="demo-quickView">
            <img src={quickView.image} alt={quickView.images[0].alt} className="demo-quickView__image" />
            <div>
              <ProductPrice
                price={quickView.price}
                compareAtPrice={quickView.compareAtPrice}
                size="lg"
              />
              <div className="demo-row demo-row--center demo-row--spaced">
                <StockStatus status={quickView.stock} quantity={quickView.stockQuantity} showCount />
                <DiscountBadge price={quickView.price} compareAtPrice={quickView.compareAtPrice} />
              </div>
              <p className="demo-quickView__copy">
                Sealed retail unit with full surplus Gd warranty. Free next-day delivery, 14-day returns and
                a 2-year plan included.
              </p>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={modal === "cart"}
        onClose={() => setModal(null)}
        size="lg"
        title="Your cart"
        description={`${itemCount} ${itemCount === 1 ? "item" : "items"} · free delivery over $500`}
        footer={
          <>
            <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal(null)}>
              Continue shopping
            </button>
            <CheckoutButton total={subtotal + shipping + tax - discount} note={null} fullWidth={false} onClick={handleCheckout} />
          </>
        }
      >
        <div className="demo-stack">
          {cartLines.length ? (
            cartLines.map((line) => (
              <CartItem
                key={line.id}
                image={line.image}
                imageAlt={line.images[0].alt}
                brand={line.brand}
                title={line.title}
                price={line.price}
                quantity={line.quantity}
                variant={line.variant}
                onQuantityChange={(next) =>
                  setCart((current) =>
                    current.map((entry) => (entry.id === line.id ? { ...entry, quantity: next } : entry))
                  )
                }
                onRemove={() => removeFromCart(line)}
              />
            ))
          ) : (
            <p>Your cart is empty.</p>
          )}
        </div>
      </Modal>

      <Modal
        open={modal === "size-guide"}
        onClose={() => setModal(null)}
        title="Delivery & returns"
        description="What to expect after you place an order."
        footer={
          <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal(null)}>
            Got it
          </button>
        }
      >
        <ul className="demo-list">
          <li>Express orders placed before 4pm ship the same working day.</li>
          <li>Free next-day delivery on orders above $500; $19 below that.</li>
          <li>Returns accepted within 14 days in the original packaging.</li>
          <li>Every device includes a 2-year surplus Gd warranty.</li>
        </ul>
      </Modal>

      <Modal
        open={modal === "order-placed"}
        onClose={() => setModal(null)}
        size="sm"
        title="Order confirmed"
        description="Order SG-48322 · arriving tomorrow"
        footer={
          <button type="button" className="demo-btnLink demo-btnLink--primary demo-btnLink--sm" onClick={() => setModal(null)}>
            Done
          </button>
        }
      >
        <div className="demo-stack">
          <div className="demo-confirmIcon" aria-hidden="true">
            <CheckCircle size={30} />
          </div>
          <p style={{ margin: 0 }}>
            A receipt is on its way to your inbox. You can track the delivery from your account at any time.
          </p>
          <OrderStatusBadge status="packed" />
        </div>
      </Modal>

      <Modal
        open={modal === "wishlist"}
        onClose={() => setModal(null)}
        title="Wishlist"
        description={`${wishlist.length} saved ${wishlist.length === 1 ? "product" : "products"}`}
        footer={
          <button type="button" className="demo-btnLink demo-btnLink--sm" onClick={() => setModal(null)}>
            Close
          </button>
        }
      >
        {wishlist.length ? (
          <ul className="demo-list">
            {wishlist.map((id) => {
              const product = PRODUCTS.find((entry) => entry.id === id);
              if (!product) return null;
              return (
                <li key={id}>
                  <strong>{product.title}</strong> — {formatPrice(product.price)}
                </li>
              );
            })}
          </ul>
        ) : (
          <p style={{ margin: 0 }}>Nothing saved yet. Use the heart on any product card.</p>
        )}
      </Modal>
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
