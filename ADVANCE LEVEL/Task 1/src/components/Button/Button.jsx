import { forwardRef } from "react";

import cx from "../../lib/cx.js";
import Spinner from "../Spinner/Spinner.jsx";
import "../../styles/tokens.css";
import "./Button.css";

/**
 * DevNest UI button.
 *
 * Renders a native <button>, so keyboard activation, focus and form submission
 * all behave as browsers define them. `loading` swaps the leading slot for a
 * spinner and disables the button without losing its width.
 */
const Button = forwardRef(function Button(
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
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        "dn-btn",
        `dn-btn--${variant}`,
        `dn-btn--${size}`,
        fullWidth && "dn-btn--block",
        className
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <Spinner size="sm" tone="inherit" label={null} className="dn-btn__spinner" />
      ) : iconLeft ? (
        <span className="dn-btn__icon">{iconLeft}</span>
      ) : null}

      <span className="dn-btn__label">{children}</span>

      {!loading && iconRight ? (
        <span className="dn-btn__icon">{iconRight}</span>
      ) : null}
    </button>
  );
});

export default Button;
