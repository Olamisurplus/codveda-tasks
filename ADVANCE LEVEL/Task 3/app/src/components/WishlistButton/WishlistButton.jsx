import { useEffect, useRef } from "react";

import cx from "../../lib/cx.js";
import { Heart } from "../../lib/icons.jsx";
import { burst, pop } from "../../motion/microInteractions.js";
import "../../styles/tokens.css";
import "./WishlistButton.css";

/**
 * Save-to-wishlist toggle. Uses aria-pressed on a real button and a visible
 * label in `labelled` mode; in `icon` mode the accessible name comes from
 * visually hidden text, which is why the icon itself is decorative.
 *
 * Saving pops the heart and rings the button. The animation is decoration: the
 * state change is already announced by `aria-pressed` and the live toast, and
 * everything is skipped under `prefers-reduced-motion`.
 */
export default function WishlistButton({
  active = false,
  onToggle,
  label = "Save to wishlist",
  activeLabel = "Saved to wishlist",
  size = "md",
  variant = "icon",
  className,
  ...rest
}) {
  const text = active ? activeLabel : label;
  const buttonRef = useRef(null);
  const mounted = useRef(false);

  useEffect(() => {
    /* Skip the first render: a card that is already saved should not pop on
       mount, only when the visitor actually toggles it. */
    if (!mounted.current) {
      mounted.current = true;
      return;
    }

    const icon = buttonRef.current?.querySelector("svg");
    pop(icon, { scale: 1.35 });
    if (active) burst({ target: buttonRef.current, color: "#DC2626", size: 44 });
  }, [active]);

  return (
    <button
      type="button"
      ref={buttonRef}
      className={cx(
        "sg-wishlist",
        `sg-wishlist--${variant}`,
        `sg-wishlist--${size}`,
        active && "is-active",
        className
      )}
      aria-pressed={active}
      onClick={(event) => onToggle?.(!active, event)}
      {...rest}
    >
      <Heart size={size === "sm" ? 15 : 18} />
      {variant === "labelled" ? (
        <span>{text}</span>
      ) : (
        <span className="sg-srOnly">{text}</span>
      )}
    </button>
  );
}
