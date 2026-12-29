import { useState } from "react";

import cx from "../../lib/cx.js";
import { CheckCircle, Close, Info, Warning } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./Alert.css";

const ICONS = { info: Info, success: CheckCircle, warning: Warning, danger: Warning };

/**
 * Inline message for the page flow — delivery notices, stock warnings, payment
 * errors. `info`/`success`/`warning` use role="status" (polite); `danger` uses
 * role="alert" (assertive) because it usually reports a failed action.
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

  return (
    <div
      className={cx("sg-alert", `sg-alert--${variant}`, className)}
      role={variant === "danger" ? "alert" : "status"}
      {...rest}
    >
      <span className="sg-alert__icon" aria-hidden="true">
        {icon || <Glyph size={18} />}
      </span>

      <div className="sg-alert__body">
        {title ? <p className="sg-alert__title">{title}</p> : null}
        {children ? <div className="sg-alert__content">{children}</div> : null}
        {action ? <div className="sg-alert__action">{action}</div> : null}
      </div>

      {dismissible ? (
        <button
          type="button"
          className="sg-alert__close"
          aria-label="Dismiss message"
          onClick={(event) => {
            setVisible(false);
            onDismiss?.(event);
          }}
        >
          <Close size={15} />
        </button>
      ) : null}
    </div>
  );
}
