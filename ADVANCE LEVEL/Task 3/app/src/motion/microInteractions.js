import { gsap, prefersReducedMotion } from "./gsapSetup.js";

/**
 * One-shot feedback for a single interaction (a click, a toggle, a save).
 *
 * These are deliberately imperative: they are triggered by an event that has
 * already happened, they never own React state, and they clean up after
 * themselves. Everything is guarded by `prefers-reduced-motion` and by the
 * presence of the target, so a caller never has to check first.
 *
 * The overlay nodes are appended to `<body>` with `position: fixed` and
 * `pointer-events: none`: the animated element is never the control itself, so
 * a burst can never swallow the next click.
 */

const LAYER_ATTR = "data-sg-motion-layer";
const LAYER_Z = 2147483000;

function canRun() {
  return typeof document !== "undefined" && document.body && !prefersReducedMotion();
}

function rectOf(target) {
  if (!target) return null;
  if (typeof target.getBoundingClientRect === "function") return target.getBoundingClientRect();
  return null;
}

function mountOverlay(styles) {
  const node = document.createElement("div");
  node.setAttribute(LAYER_ATTR, "");
  Object.assign(node.style, {
    position: "fixed",
    pointerEvents: "none",
    zIndex: String(LAYER_Z),
    willChange: "transform, opacity",
    ...styles,
  });
  document.body.appendChild(node);
  return node;
}

/** A ring that expands out of a control — used when something is added. */
export function burst({ target, color = "#16A34A", size = 56, duration = 0.55 } = {}) {
  const rect = rectOf(target);
  if (!canRun() || !rect) return null;

  const ring = mountOverlay({
    left: `${rect.left + rect.width / 2 - size / 2}px`,
    top: `${rect.top + rect.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "999px",
    border: `2px solid ${color}`,
    opacity: "0.55",
    boxSizing: "border-box",
  });

  return gsap
    .timeline({ onComplete: () => ring.remove() })
    .fromTo(ring, { scale: 0.35, opacity: 0.55 }, { scale: 1.45, opacity: 0, duration, ease: "power2.out" }, 0);
}

/** Quick scale "give" on press — transform only, so nothing moves around it. */
export function press(target, { scale = 0.97, duration = 0.18 } = {}) {
  if (!canRun() || !target) return null;

  return gsap
    .timeline()
    .to(target, { scale, duration: duration * 0.45, ease: "power2.out" })
    .to(target, { scale: 1, duration: duration * 0.8, ease: "back.out(2.4)" });
}

/** A single pop, used for the wishlist heart and for counters. */
export function pop(target, { scale = 1.3, duration = 0.34 } = {}) {
  if (!canRun() || !target) return null;

  return gsap.fromTo(
    target,
    { scale: 1 },
    { scale, duration: duration * 0.45, yoyo: true, repeat: 1, ease: "power2.inOut" }
  );
}

/**
 * The product image flies from the card into the cart button, and the cart
 * counter pops when it lands. Two tweens on separate axes give the arc without
 * needing MotionPathPlugin.
 */
export function flyToCart({ from, to, imageSrc, imageAlt = "" } = {}) {
  const start = rectOf(from);
  const end = rectOf(to);
  if (!canRun() || !start || !end) return null;

  const size = 48;
  const chip = mountOverlay({
    left: `${start.left + start.width / 2 - size / 2}px`,
    top: `${start.top + start.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "999px",
    background: "#ffffff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, 0.22)",
    display: "grid",
    placeItems: "center",
    overflow: "hidden",
  });

  if (imageSrc) {
    const img = document.createElement("img");
    img.src = imageSrc;
    img.alt = imageAlt;
    img.setAttribute("aria-hidden", "true");
    Object.assign(img.style, { width: "78%", height: "78%", objectFit: "contain" });
    chip.appendChild(img);
  }

  const dx = end.left + end.width / 2 - (start.left + start.width / 2);
  const dy = end.top + end.height / 2 - (start.top + start.height / 2);

  const timeline = gsap.timeline({
    onComplete: () => {
      chip.remove();
      const badge = document.querySelector("[data-motion-cart-count]");
      pop(badge, { scale: 1.4 });
    },
  });

  /* x runs linearly, y eases out first and accelerates at the end: the chip
     lifts, then drops into the cart. */
  timeline.to(chip, { x: dx, duration: 0.72, ease: "none" }, 0);
  timeline.to(chip, { y: dy, duration: 0.72, ease: "power1.inOut" }, 0);
  timeline.to(chip, { scale: 0.35, opacity: 0.35, duration: 0.72, ease: "power2.in" }, 0);

  return timeline;
}

/** Fade a freshly mounted panel in (dialogs, dropdowns, toasts). */
export function enterPanel(target, { y = 12, opacity = 0, scale = 1, duration = 0.32, delay = 0 } = {}) {
  if (!canRun() || !target) return null;

  return gsap.fromTo(
    target,
    { opacity, y, scale },
    { opacity: 1, y: 0, scale: 1, duration, delay, ease: "power3.out", overwrite: "auto" }
  );
}

/** Fade in a list with a slight stagger (dropdown options, menu items). */
export function enterList(items, { y = 6, stagger = 0.04, duration = 0.28 } = {}) {
  if (!canRun() || !items || !items.length) return null;

  return gsap.fromTo(
    items,
    { opacity: 0, y },
    { opacity: 1, y: 0, duration, stagger, ease: "power2.out", overwrite: "auto" }
  );
}
