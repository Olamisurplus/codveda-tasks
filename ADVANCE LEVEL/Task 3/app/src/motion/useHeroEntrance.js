import useMotionScope from "./useMotionScope.js";
import { buildHeroTimeline } from "./timelines.js";

/**
 * Plays the homepage entrance once, on mount.
 *
 * The timeline is built inside a `gsap.context`, so unmounting the page (or
 * switching the OS to reduced motion, which re-runs the effect) reverts every
 * inline style it set.
 */
export default function useHeroEntrance(ref) {
  useMotionScope(ref, ({ scope, reduced }) => {
    if (reduced) return;

    const timeline = buildHeroTimeline(scope);
    if (!timeline) return;

    /* Reloading halfway down the page means the hero is off-screen: jump to the
       finished state instead of animating content nobody can see. */
    if (typeof window !== "undefined" && window.scrollY > 320) {
      timeline.progress(1).pause();
    }
  }, []);
}
