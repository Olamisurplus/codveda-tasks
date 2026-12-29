import { useRef } from "react";

import { useMotionScope } from "../motion/index.js";

/**
 * Reading-progress bar along the top edge.
 *
 * The fill is one element scaled on the x axis — the cheapest possible way to
 * show continuous progress (no width animation, no layout, no repaint beyond the
 * compositor). It is scrubbed against the document height, so it also survives
 * the lazy sections arriving and changing that height (ScrollTrigger refreshes
 * the end value on load).
 *
 * It is an indicator, like a scrollbar, so it keeps working under
 * `prefers-reduced-motion` — only the 0.35 s smoothing is dropped, which makes
 * the bar track the scroll exactly. `aria-hidden`: the scrollbar already tells
 * assistive technology the same story.
 */
export default function ScrollProgress() {
  const ref = useRef(null);

  useMotionScope(
    ref,
    ({ scope, reduced, gsap }) => {
      const bar = scope.querySelector("[data-scroll-progress-bar]");
      if (!bar) return;

      gsap.set(bar, { scaleX: 0 });
      gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: reduced ? true : 0.35,
          invalidateOnRefresh: true,
        },
      });
    },
    []
  );

  return (
    <div className="demo-progress" ref={ref} aria-hidden="true">
      <span className="demo-progress__bar" data-scroll-progress-bar />
    </div>
  );
}
