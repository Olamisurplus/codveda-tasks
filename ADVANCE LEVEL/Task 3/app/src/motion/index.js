/* Public surface of the motion layer. */
import "./motion.css";

export { gsap, ScrollTrigger, prefersReducedMotion, REDUCED_MOTION_QUERY } from "./gsapSetup.js";
export { default as useReducedMotion } from "./useReducedMotion.js";
export { default as useMotionScope } from "./useMotionScope.js";
export { default as useScrollReveal } from "./useScrollReveal.js";
export { default as useHeroEntrance } from "./useHeroEntrance.js";
export { default as useHoverMotion } from "./useHoverMotion.js";
export { default as useHeroParallax } from "./useHeroParallax.js";
export { default as useCountUp } from "./useCountUp.js";
export { buildHeroTimeline, buildCartConfirmationTimeline, replay } from "./timelines.js";
export { burst, pop, press, flyToCart, enterPanel, enterList } from "./microInteractions.js";
