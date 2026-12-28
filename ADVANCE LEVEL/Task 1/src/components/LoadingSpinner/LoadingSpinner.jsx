import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./LoadingSpinner.css";

const SIZE = { xs: 12, sm: 15, md: 20, lg: 30, xl: 40 };

/**
 * Indeterminate loading indicator. The ring is decorative; role="status" is a
 * polite live region so the label is announced once, not per animation frame.
 * Use `overlay` for a full-panel blocking state.
 */
export default function LoadingSpinner({
  size = "md",
  tone = "primary",
  label = "Loading",
  inline = false,
  overlay = false,
  className,
  ...rest
}) {
  const pixels = SIZE[size] ?? SIZE.md;

  const spinner = (
    <span
      className={cx(
        "sg-spinner",
        `sg-spinner--${size}`,
        `sg-spinner--${tone}`,
        inline && "sg-spinner--inline",
        className
      )}
      role="status"
      {...rest}
    >
      <span
        className="sg-spinner__ring"
        style={{ width: pixels, height: pixels }}
        aria-hidden="true"
      />
      {label ? <span className="sg-srOnly">{label}</span> : null}
    </span>
  );

  if (!overlay) return spinner;

  return (
    <div className="sg-spinnerOverlay">
      <div className="sg-spinnerOverlay__card">{spinner}</div>
    </div>
  );
}
