/* Demo catalogue for the showcase and Storybook stories.
   These are fictional products with realistic gadget pricing — not live data.
   Artwork is imported so the bundler fingerprints it; every file is 400 × 400. */

import { ARTWORK_SIZE, PRODUCT_IMAGES } from "../assets/products/index.js";

export const PRODUCTS = [
  {
    id: "nova-x9-pro",
    brand: "Nova",
    title: "Nova X9 Pro 5G · 512GB",
    price: 1199,
    compareAtPrice: 1349,
    currency: "USD",
    rating: 4.8,
    reviewCount: 1284,
    badge: "New",
    stock: "in-stock",
    image: PRODUCT_IMAGES.phoneFront,
    images: [
      { src: PRODUCT_IMAGES.phoneFront, ...ARTWORK_SIZE, alt: "Nova X9 Pro, front view showing the display" },
      { src: PRODUCT_IMAGES.phoneBack, ...ARTWORK_SIZE, alt: "Nova X9 Pro, back view showing the triple camera module" },
      { src: PRODUCT_IMAGES.phoneAngle, ...ARTWORK_SIZE, alt: "Nova X9 Pro held at an angle" },
    ],
  },
  {
    id: "aerobook-air-14",
    brand: "Aero",
    title: 'AeroBook Air 14" · M3 · 16GB',
    price: 1099,
    rating: 4.7,
    reviewCount: 842,
    badge: "Best seller",
    stock: "in-stock",
    image: PRODUCT_IMAGES.laptop,
    images: [{ src: PRODUCT_IMAGES.laptop, ...ARTWORK_SIZE, alt: "AeroBook Air 14-inch laptop, open" }],
  },
  {
    id: "pulse-studio-anc",
    brand: "Pulse",
    title: "Pulse Studio ANC Headphones",
    price: 399,
    compareAtPrice: 449,
    rating: 4.9,
    reviewCount: 2310,
    stock: "low-stock",
    stockQuantity: 6,
    image: PRODUCT_IMAGES.headphones,
    images: [{ src: PRODUCT_IMAGES.headphones, ...ARTWORK_SIZE, alt: "Pulse Studio over-ear noise-cancelling headphones" }],
  },
  {
    id: "orbit-watch-9",
    brand: "Orbit",
    title: "Orbit Watch Series 9 · 45mm",
    price: 429,
    rating: 4.6,
    reviewCount: 968,
    stock: "in-stock",
    image: PRODUCT_IMAGES.watch,
    images: [{ src: PRODUCT_IMAGES.watch, ...ARTWORK_SIZE, alt: "Orbit Watch Series 9 with a blue watch face" }],
  },
  {
    id: "titan-pad-pro",
    brand: "Titan",
    title: 'Titan Pad Pro 13" · 256GB',
    price: 1299,
    compareAtPrice: 1399,
    rating: 4.8,
    reviewCount: 521,
    badge: "Studio pick",
    stock: "in-stock",
    image: PRODUCT_IMAGES.phoneAngle,
    images: [{ src: PRODUCT_IMAGES.phoneAngle, ...ARTWORK_SIZE, alt: "Titan Pad Pro tablet at an angle" }],
  },
  {
    id: "strike-pro-controller",
    brand: "Strike",
    title: "Strike Pro Wireless Controller",
    price: 129.99,
    rating: 4.5,
    reviewCount: 3176,
    stock: "in-stock",
    image: PRODUCT_IMAGES.controller,
    images: [{ src: PRODUCT_IMAGES.controller, ...ARTWORK_SIZE, alt: "Strike Pro wireless gaming controller" }],
  },
  {
    id: "volt-737-powerbank",
    brand: "Volt",
    title: "Volt 737 Power Bank · 24 000mAh",
    price: 149.99,
    compareAtPrice: 179.99,
    rating: 4.7,
    reviewCount: 4402,
    stock: "in-stock",
    image: PRODUCT_IMAGES.powerbank,
    images: [{ src: PRODUCT_IMAGES.powerbank, ...ARTWORK_SIZE, alt: "Volt 737 power bank with USB-C cable" }],
  },
  {
    id: "echo-buds-pro-2",
    brand: "Echo",
    title: "Echo Buds Pro 2",
    price: 249,
    rating: 4.6,
    reviewCount: 1893,
    badge: "Back in stock",
    stock: "low-stock",
    stockQuantity: 3,
    image: PRODUCT_IMAGES.earbuds,
    images: [{ src: PRODUCT_IMAGES.earbuds, ...ARTWORK_SIZE, alt: "Echo Buds Pro 2 wireless earbuds in a charging case" }],
  },
];

export const FEATURED = PRODUCTS[0];
export const HEADPHONES = PRODUCTS[2];
export const LAPTOP = PRODUCTS[1];
export const WATCH = PRODUCTS[3];
export const CONTROLLER = PRODUCTS[5];

export const CART_SEED = [
  { ...FEATURED, quantity: 1, variant: "Natural Titanium · 512GB" },
  { ...HEADPHONES, quantity: 2, variant: "Midnight Black" },
];

export const RECENT_ORDERS = [
  { id: "SG-48213", placed: "24 Dec 2025", total: 1598, status: "shipped", items: 2 },
  { id: "SG-47998", placed: "12 Dec 2025", total: 429, status: "delivered", items: 1 },
  { id: "SG-47540", placed: "28 Nov 2025", total: 149.99, status: "processing", items: 1 },
];

export const SEARCH_SUGGESTIONS = [
  "Nova X9 Pro",
  "AeroBook Air 14",
  "Noise-cancelling headphones",
  "Smartwatches under $500",
];

export const CATEGORIES = [
  { id: "phones", label: "Smartphones & tablets", count: 128 },
  { id: "laptops", label: "Laptops & computers", count: 74 },
  { id: "audio", label: "Headphones & speakers", count: 156 },
  { id: "wearables", label: "Smartwatches", count: 42 },
  { id: "gaming", label: "Gaming accessories", count: 98 },
  { id: "accessories", label: "Chargers & cables", count: 211 },
];
