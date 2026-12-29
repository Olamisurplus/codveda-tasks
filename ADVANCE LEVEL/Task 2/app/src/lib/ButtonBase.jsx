import { forwardRef } from "react";

import cx from "./cx.js";
import "../styles/tokens.css";
import "./button-base.css";

/**
 * Internal button used by FormButton, AddToCartButton, CheckoutButton and the
 * icon buttons throughout the library. Renders a native <button> so keyboard
 * activation, focus and form submission behave exactly as the platform defines.
 */
const ButtonBase = forwardRef(function ButtonBase(
  {
    children,
    variant = "primary",
    size = "md",
    type = "button",
    disabled = false,
    loading = false,
    fullWidth = false,
    iconLeft = null,
    iconRight = null,
    className,
    spinner = null,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        "sg-btn",
        `sg-btn--${variant}`,
        `sg-btn--${size}`,
        fullWidth && "sg-btn--block",
        className
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="sg-btn__spinner" aria-hidden="true">
          {spinner}
        </span>
      ) : iconLeft ? (
        <span className="sg-btn__icon">{iconLeft}</span>
      ) : null}

      <span className="sg-btn__label">{children}</span>

      {!loading && iconRight ? <span className="sg-btn__icon">{iconRight}</span> : null}
    </button>
  );
});

export default ButtonBase;
