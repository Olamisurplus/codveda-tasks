import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./Spinner.css";

const SIZE = { sm: 14, md: 20, lg: 30 };

/**
 * Loading indicator. The visual ring is decorative; role="status" is a polite
 * live region, so screen readers hear the label once — not on every animation
 * frame.
 */
export default function Spinner({
  size = "md",
  tone = "primary",
  label = "Loading",
  inline = false,
  className,
  ...rest
}) {
  const pixels = SIZE[size] ?? SIZE.md;

  return (
    <span
      className={cx(
        "dn-spinner",
        `dn-spinner--${size}`,
        `dn-spinner--${tone}`,
        inline && "dn-spinner--inline",
        className
      )}
      role="status"
      {...rest}
    >
      <span
        className="dn-spinner__ring"
        style={{ width: pixels, height: pixels }}
        aria-hidden="true"
      />
      {label ? <span className="dn-srOnly">{label}</span> : null}
    </span>
  );
}
