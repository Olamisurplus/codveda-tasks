import { useRef } from "react";

import { gsap } from "./gsapSetup.js";
import useMotionScope from "./useMotionScope.js";

/**
 * Reveals a block's children as it scrolls into view.
 *
 * Attach the returned ref to a container and mark the children that should
 * move with `data-reveal-item`; the container itself is the ScrollTrigger, so
 * no extra wrapper element is introduced and the existing layout is untouched.
 *
 * Only `opacity` and `translateY` are animated, and the tween is a `from`, so
 * the resting layout is exactly what the designs describe — a reveal that never
 * runs (JavaScript off, reduced motion, an old browser) leaves the content
 * fully visible and in place.
 *
 * @param {object} options
 * @param {string} [options.selector] child selector to animate
 * @param {boolean} [options.self] animate the container itself instead of children
 * @param {number} [options.stagger] seconds between children
 * @param {number} [options.y] starting offset in pixels
 * @param {string} [options.start] ScrollTrigger start
 * @param {boolean} [options.enabled] turn the reveal off for a specific block
 * @returns {import("react").MutableRefObject<HTMLElement|null>} ref for the container
 */
export default function useScrollReveal({
  selector = "[data-reveal-item]",
  self = false,
  stagger = 0.08,
  y = 26,
  start = "top 86%",
  duration = 0.65,
  once = true,
  enabled = true,
} = {}) {
  const ref = useRef(null);

  useMotionScope(
    ref,
    ({ scope, reduced }) => {
      if (reduced || !enabled) return;

      const items = self ? [scope] : Array.from(scope.querySelectorAll(selector));
      if (!items.length) return;

      gsap.from(items, {
        opacity: 0,
        y,
        duration,
        stagger: items.length > 1 ? stagger : 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: scope,
          start,
          once,
          invalidateOnRefresh: true,
        },
      });
    },
    [enabled, selector, self, stagger, start, duration, y, once]
  );

  return ref;
}
