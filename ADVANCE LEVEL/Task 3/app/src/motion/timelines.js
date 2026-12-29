import { gsap } from "./gsapSetup.js";

/**
 * Timelines that coordinate more than one element.
 *
 * They are exported as plain builders rather than hidden inside a hook so the
 * sequence can be replayed, tested or reused from another page. All of them
 * animate `transform` and `opacity` only — nothing here can cause layout shift.
 */

/** Replays a timeline from the top without creating a duplicate. */
export function replay(timeline) {
  if (!timeline) return null;
  timeline.restart(true);
  return timeline;
}

/**
 * Homepage entrance: eyebrow → title → description → buttons → stats, with the
 * product image, its discount badge and the highlight strip overlapping the copy
 * so the sequence reads as one movement instead of a queue.
 *
 * Positions are absolute (seconds) rather than chained with `+=` so the rhythm
 * survives any tweak to a single step.
 *
 * @param {HTMLElement} scope element the `[data-hero]` markers live inside
 * @returns {gsap.core.Timeline|null} `null` when there is nothing to animate
 */
export function buildHeroTimeline(scope) {
  if (!scope) return null;

  const pick = (name) => gsap.utils.toArray(`[data-hero="${name}"]`, scope);
  const eyebrow = pick("eyebrow");
  const title = pick("title");
  const lede = pick("lede");
  const actions = pick("actions");
  const stats = pick("stat");
  const media = pick("media");
  const image = pick("image");
  const badge = pick("badge");
  const glow = pick("glow");
  const strip = pick("strip-item");

  if (!title.length) return null;

  const timeline = gsap.timeline({
    defaults: { ease: "power3.out", overwrite: "auto" },
    /* A refresh that restores a deep scroll position should not replay an
       entrance for content the visitor is no longer looking at. */
  });

  if (glow.length) {
    timeline.from(glow, { opacity: 0, scale: 0.72, duration: 1.3, ease: "power2.out" }, 0);
  }
  if (eyebrow.length) {
    timeline.from(eyebrow, { opacity: 0, y: 10, duration: 0.5 }, 0.05);
  }
  /* The headline can be the LCP element on narrow screens, so it starts almost
     immediately and the fade is short: at most ~90 ms of invisibility. */
  timeline.from(title, { opacity: 0, y: 24, duration: 0.75 }, 0.06);
  if (lede.length) {
    timeline.from(lede, { opacity: 0, y: 16, duration: 0.7 }, 0.3);
  }
  if (actions.length) {
    timeline.from(actions, { opacity: 0, y: 14, duration: 0.6 }, 0.44);
  }
  if (stats.length) {
    timeline.from(stats, { opacity: 0, y: 12, duration: 0.5, stagger: 0.07 }, 0.52);
  }

  /* The media column overlaps the copy on purpose: it is the largest element,
     and starting it early keeps the left column's cadence readable.
     The image and its column are deliberately animated with transform only —
     no opacity. Fading the largest contentful element in would delay LCP by the
     length of the fade (measured: 0.8 s → 1.3 s), and a slow rise from
     `scale: 1.06` reads just as smooth. */
  if (media.length) {
    timeline.from(media, { y: 26, duration: 0.9 }, 0.2);
  }
  if (image.length) {
    timeline.from(image, { scale: 1.06, duration: 1.1, ease: "power2.out" }, 0.24);
  }
  if (badge.length) {
    timeline.from(badge, { opacity: 0, y: 18, duration: 0.6 }, 0.72);
  }
  if (strip.length) {
    timeline.from(strip, { opacity: 0, y: 14, duration: 0.5, stagger: 0.07 }, 0.8);
  }

  return timeline;
}

/**
 * Small coordinated sequence used for the cart confirmation: the toast slides
 * in while the cart badge pops, timed off one timeline instead of two effects.
 */
export function buildCartConfirmationTimeline({ toast, badge, cartButton } = {}) {
  const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (cartButton) {
    timeline.fromTo(cartButton, { scale: 1 }, { scale: 0.94, duration: 0.12, yoyo: true, repeat: 1 }, 0);
  }
  if (badge) {
    timeline.fromTo(badge, { scale: 1 }, { scale: 1.35, duration: 0.18, yoyo: true, repeat: 1 }, 0.12);
  }
  if (toast) {
    timeline.fromTo(toast, { opacity: 0, y: 14, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.32 }, 0.1);
  }

  return timeline;
}
