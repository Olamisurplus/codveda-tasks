import { useLayoutEffect } from "react";

import { gsap } from "./gsapSetup.js";
import useReducedMotion from "./useReducedMotion.js";

/**
 * The one React ↔ GSAP bridge.
 *
 * `setup` runs inside a `gsap.context()` scoped to `ref.current`, which gives us
 * three things for free:
 *
 *  1. every tween, timeline and ScrollTrigger created inside it is recorded, so
 *     `context.revert()` on unmount kills the triggers *and* undoes the inline
 *     styles they left behind (no "ghost" transforms after a section unmounts);
 *  2. selector strings are scoped to the component instead of the document, so
 *     two product grids cannot animate each other's cards;
 *  3. StrictMode's double mount / unmount / mount cycle is safe — the first
 *     mount's work is fully reverted before the second one runs.
 *
 * `useLayoutEffect` matters for the hero: it runs before the browser paints, so
 * the first frame the visitor sees is the animation's start state rather than a
 * flash of the finished layout.
 *
 * The setup callback receives `{ scope, reduced, gsap, selector }`. When
 * `reduced` is true the callback still runs (so it can opt out explicitly) and
 * `prefers-reduced-motion` is re-checked live by `useReducedMotion`.
 */
export default function useMotionScope(ref, setup, deps = []) {
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const scope = ref.current;
    /* Nothing to animate (and no DOM yet) during SSR or a detached render. */
    if (!scope || typeof window === "undefined") return undefined;

    const context = gsap.context((self) => {
      setup({ scope, reduced, gsap, selector: self.selector });
    }, scope);

    return () => context.revert();
    // `deps` is a caller-supplied dependency list on purpose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);

  return reduced;
}
