/* GSAP setup — the single place the plugin is registered and the defaults live.
   Everything else imports `gsap` from here, so ScrollTrigger is always
   registered exactly once no matter which module is loaded first. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* House style: 1 unit = 1 second, ease-out, short. Kept in sync with the
   --sg-duration-* / --sg-ease design tokens so motion and CSS transitions feel
   like the same system. */
gsap.defaults({ duration: 0.6, ease: "power3.out" });

/* Mobile browsers resize the viewport when the URL bar collapses; refreshing
   every ScrollTrigger on that resize is wasted work and can re-fire reveals. */
ScrollTrigger.config({ ignoreMobileResize: true });

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * True when the visitor asked the OS for reduced motion (safe during SSR).
 *
 * `?motion=off` forces the same code path. It is a testing aid: it lets the
 * animation layer be measured against an identical build with the choreography
 * switched off, and it is handy for demoing the reduced-motion design.
 */
export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;

  try {
    if (window.location.search.includes("motion=off")) return true;
  } catch {
    /* opaque-origin windows can throw on `location.search` */
  }

  if (typeof window.matchMedia !== "function") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export { gsap, ScrollTrigger };
