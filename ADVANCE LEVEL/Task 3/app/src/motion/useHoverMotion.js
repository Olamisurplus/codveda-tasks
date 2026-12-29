import { useEffect } from "react";

import { gsap } from "./gsapSetup.js";
import useReducedMotion from "./useReducedMotion.js";
import { press } from "./microInteractions.js";

/**
 * Delegated hover / focus / press motion for a whole region.
 *
 * One set of listeners on the page root drives every `[data-motion-hover]`
 * target, so a grid of twenty-four cards costs three listeners rather than
 * seventy-two, and cards that are added later (lazy sections, filtered results)
 * inherit the behaviour without re-registering anything.
 *
 * Rules that keep it from getting in the way:
 *  - `pointerover`/`pointerout` are used instead of enter/leave (they bubble, so
 *    one listener per page) with a `relatedTarget` guard, so moving between a
 *    card's children does not restart the hover;
 *  - touch pointers are ignored — a tap that scrolls must not leave a card
 *    stuck in its hover state;
 *  - `focusin`/`focusout` run the same lift, so keyboard users get the same
 *    affordance the mouse gets;
 *  - only `transform`, `opacity` and `background-size` are animated.
 */

const CARD = "[data-motion-hover='card']";
const LIFT = "[data-motion-hover='lift']";
const LINK = "[data-motion-hover='link']";
const PRESS = "[data-motion-press]";

const LINK_REST = "0% 1.5px";
const LINK_HOVER = "100% 1.5px";

export default function useHoverMotion(ref) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    /* Reduced motion turns the hover choreography off entirely; the CSS
       transitions (colour, border, shadow) still give the affordance. */
    if (!root || reduced) return undefined;

    const tweens = new Set();
    const track = (tween) => {
      if (!tween) return;
      tweens.add(tween);
      tween.eventCallback("onComplete", () => tweens.delete(tween));
    };

    const isFinePointer = (event) => !event.pointerType || event.pointerType === "mouse";

    const enterCard = (card) => {
      track(gsap.to(card, { y: -4, duration: 0.35, ease: "power2.out", overwrite: "auto" }));
      const image = card.querySelector(".sg-product__image");
      if (image) {
        track(gsap.to(image, { scale: 1.05, duration: 0.5, ease: "power2.out", overwrite: "auto" }));
      }
    };

    const leaveCard = (card) => {
      track(gsap.to(card, { y: 0, duration: 0.4, ease: "power2.out", overwrite: "auto" }));
      const image = card.querySelector(".sg-product__image");
      if (image) {
        track(gsap.to(image, { scale: 1, duration: 0.45, ease: "power2.out", overwrite: "auto" }));
      }
    };

    const enterLift = (node) => {
      track(gsap.to(node, { y: -3, duration: 0.32, ease: "power2.out", overwrite: "auto" }));
    };

    const leaveLift = (node) => {
      track(gsap.to(node, { y: 0, duration: 0.36, ease: "power2.out", overwrite: "auto" }));
    };

    const enterLink = (link) => {
      track(gsap.to(link, { backgroundSize: LINK_HOVER, duration: 0.3, ease: "power2.out", overwrite: "auto" }));
    };

    const leaveLink = (link) => {
      track(gsap.to(link, { backgroundSize: LINK_REST, duration: 0.26, ease: "power2.out", overwrite: "auto" }));
    };

    const handleOver = (event) => {
      if (!isFinePointer(event)) return;
      const target = event.target?.closest?.(`${CARD}, ${LIFT}, ${LINK}`);
      if (!target || !root.contains(target)) return;
      if (event.relatedTarget && target.contains(event.relatedTarget)) return;

      if (target.matches(CARD)) enterCard(target);
      else if (target.matches(LIFT)) enterLift(target);
      else enterLink(target);
    };

    const handleOut = (event) => {
      if (!isFinePointer(event)) return;
      const target = event.target?.closest?.(`${CARD}, ${LIFT}, ${LINK}`);
      if (!target || !root.contains(target)) return;
      if (event.relatedTarget && target.contains(event.relatedTarget)) return;

      if (target.matches(CARD)) leaveCard(target);
      else if (target.matches(LIFT)) leaveLift(target);
      else leaveLink(target);
    };

    /* Keyboard parity: tabbing into a card raises it exactly like hovering. */
    const handleFocusIn = (event) => {
      const card = event.target?.closest?.(CARD);
      if (card && root.contains(card)) enterCard(card);
    };
    const handleFocusOut = (event) => {
      const card = event.target?.closest?.(CARD);
      if (!card || !root.contains(card)) return;
      if (event.relatedTarget && card.contains(event.relatedTarget)) return;
      leaveCard(card);
    };

    const handlePress = (event) => {
      const target = event.target?.closest?.(PRESS);
      if (!target || !root.contains(target) || target.disabled) return;
      track(press(target));
    };

    root.addEventListener("pointerover", handleOver);
    root.addEventListener("pointerout", handleOut);
    root.addEventListener("focusin", handleFocusIn);
    root.addEventListener("focusout", handleFocusOut);
    root.addEventListener("pointerdown", handlePress);

    return () => {
      root.removeEventListener("pointerover", handleOver);
      root.removeEventListener("pointerout", handleOut);
      root.removeEventListener("focusin", handleFocusIn);
      root.removeEventListener("focusout", handleFocusOut);
      root.removeEventListener("pointerdown", handlePress);
      tweens.forEach((tween) => tween.kill());
      tweens.clear();
    };
  }, [reduced]);

  return reduced;
}
