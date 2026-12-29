import { useEffect, useState } from "react";

import { REDUCED_MOTION_QUERY, prefersReducedMotion } from "./gsapSetup.js";

/**
 * Live `prefers-reduced-motion` flag.
 *
 * Every animation in the app reads this hook instead of the media query
 * directly, so flipping the OS setting takes effect without a reload — and the
 * animations that were already running are reverted by their `gsap.context`.
 */
export default function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;

    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = (event) => setReduced(event.matches);

    setReduced(query.matches || prefersReducedMotion());
    /* Safari < 14 only has the deprecated addListener API. */
    if (query.addEventListener) {
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    }
    query.addListener(onChange);
    return () => query.removeListener(onChange);
  }, []);

  return reduced;
}
