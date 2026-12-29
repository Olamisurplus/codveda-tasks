import { gsap } from "./gsapSetup.js";
import useMotionScope from "./useMotionScope.js";

/**
 * Counts a number up when it scrolls into view.
 *
 * Mark the element with `data-count-to="28"`; the number is read from the
 * attribute and any non-digit text around it ("90+", "150+") is preserved, so
 * the final state is exactly the sentence the markup already contained. The
 * count is written to `textContent` on each frame, and the figures are
 * tabular (`font-variant-numeric: tabular-nums`), so the label never reflows.
 *
 * Under reduced motion nothing runs: the markup's own value is the answer.
 */
export default function useCountUp(ref, { delay = 0.15, duration = 1.05 } = {}) {
  useMotionScope(
    ref,
    ({ scope, reduced }) => {
      if (reduced) return;

      const nodes = Array.from(scope.querySelectorAll("[data-count-to]"));
      if (!nodes.length) return;

      nodes.forEach((node) => {
        const target = Number(node.dataset.countTo);
        if (!Number.isFinite(target)) return;

        const finalText = (node.textContent || "").trim();
        const match = finalText.match(/^(\d+)(.*)$/);
        const suffix = match ? match[2] : "";

        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration,
          delay,
          ease: "power2.out",
          snap: { value: 1 },
          onUpdate: () => {
            node.textContent = String(counter.value) + suffix;
          },
          onComplete: () => {
            node.textContent = finalText;
          },
          scrollTrigger: {
            trigger: node,
            start: "top 94%",
            once: true,
          },
        });
      });
    },
    [delay, duration]
  );
}
