import { gsap } from "./gsapSetup.js";
import useMotionScope from "./useMotionScope.js";

/**
 * Scroll-linked parallax for the hero.
 *
 * As the hero leaves the viewport the product artwork drifts up more slowly than
 * the page and the amber glow slides down, which reads as depth without moving
 * anything the visitor is trying to read. It is scrubbed — the values follow the
 * scroll position exactly, so there is nothing to "finish" and no re-trigger.
 *
 * Deliberately transform-only (`yPercent`) and deliberately on properties the
 * entrance timeline does not own: the entrance animates the image's `scale` and
 * the glow's `opacity`/`scale`, so both tweens can coexist on the same elements
 * without fighting over a property. `overflow: hidden` on `.demo-hero__media`
 * keeps the drift inside the card.
 *
 * Skipped entirely under reduced motion.
 */
export default function useHeroParallax(ref) {
  useMotionScope(
    ref,
    ({ scope, reduced }) => {
      if (reduced) return;

      const hero = scope.querySelector(".demo-hero");
      const image = scope.querySelector('[data-hero="image"]');
      const glow = scope.querySelector('[data-hero="glow"]');
      if (!hero || !image) return;

      /* A fresh config per tween: ScrollTrigger writes back into the object it is
         given, so sharing one instance between two triggers is asking for it. */
      const scrubTrigger = () => ({
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      });

      gsap.to(image, { yPercent: 14, ease: "none", scrollTrigger: scrubTrigger() });
      if (glow) {
        gsap.to(glow, { yPercent: 60, ease: "none", scrollTrigger: scrubTrigger() });
      }
    },
    []
  );
}
