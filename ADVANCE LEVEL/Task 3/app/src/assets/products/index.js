/**
 * Product artwork, imported through the bundler so Vite fingerprints every file
 * (`/assets/phone-front-a1b2c3.svg`). Fingerprinted URLs are safe to cache as
 * immutable, which is why the storefront no longer serves these from `public/`.
 *
 * All nine illustrations share a 400 × 400 viewBox, exported here as
 * `ARTWORK_SIZE` so components can emit real width/height attributes.
 */
import controller from "./controller.svg";
import earbuds from "./earbuds.svg";
import headphones from "./headphones.svg";
import laptop from "./laptop.svg";
import phoneAngle from "./phone-angle.svg";
import phoneBack from "./phone-back.svg";
import phoneFront from "./phone-front.svg";
import powerbank from "./powerbank.svg";
import watch from "./watch.svg";

export const ARTWORK_SIZE = { width: 400, height: 400 };

export const PRODUCT_IMAGES = {
  controller,
  earbuds,
  headphones,
  laptop,
  phoneAngle,
  phoneBack,
  phoneFront,
  powerbank,
  watch,
};

/**
 * The hero image is the LCP element, so its URL has to be known in `index.html`
 * for the `<link rel="preload">`. A versioned copy in `public/hero/` keeps that
 * URL stable while the filename (`…v1.svg`) still busts caches on redesign.
 */
export const HERO_IMAGE = "/hero/nova-x9-hero.v1.svg";
export const HERO_IMAGE_SIZE = { width: 400, height: 400 };
