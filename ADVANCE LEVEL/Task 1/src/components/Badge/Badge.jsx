import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./Badge.css";

/**
 * Small status label. Rendered as a <span> so it can sit inside headings,
 * buttons or table cells without breaking their semantics.
 */
export default function Badge({
  children,
  variant = "neutral",
  size = "md",
  dot = false,
  pill = true,
  className,
  ...rest
}) {
  return (
    <span
      className={cx(
        "dn-badge",
        `dn-badge--${variant}`,
        `dn-badge--${size}`,
        pill && "dn-badge--pill",
        className
      )}
      {...rest}
    >
      {dot ? <span className="dn-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
