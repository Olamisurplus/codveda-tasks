import { useState } from "react";

import cx from "../../lib/cx.js";
import { CheckCircle, Close, Info, Warning } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./Alert.css";

const ICONS = {
  info: Info,
  success: CheckCircle,
  warning: Warning,
  danger: Warning,
};

/**
 * Inline status message. Uses role="status" for politely-announced variants and
 * role="alert" only for danger, which is assertive. The dismiss button gets an
 * explicit accessible name because it is an icon-only control.
 */
export default function Alert({
  children,
  title = null,
  variant = "info",
  dismissible = false,
  onDismiss,
  action = null,
  icon,
  className,
  ...rest
}) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const Glyph = ICONS[variant] || Info;

  const handleDismiss = (event) => {
    setVisible(false);
    onDismiss?.(event);
  };

  return (
    <div
      className={cx("dn-alert", `dn-alert--${variant}`, className)}
      role={variant === "danger" ? "alert" : "status"}
      {...rest}
    >
      <span className="dn-alert__icon" aria-hidden="true">
        {icon || <Glyph size={18} />}
      </span>

      <div className="dn-alert__body">
        {title ? <p className="dn-alert__title">{title}</p> : null}
        {children ? <div className="dn-alert__content">{children}</div> : null}
        {action ? <div className="dn-alert__action">{action}</div> : null}
      </div>

      {dismissible ? (
        <button
          type="button"
          className="dn-alert__close"
          onClick={handleDismiss}
          aria-label="Dismiss message"
        >
          <Close size={15} />
        </button>
      ) : null}
    </div>
  );
}
