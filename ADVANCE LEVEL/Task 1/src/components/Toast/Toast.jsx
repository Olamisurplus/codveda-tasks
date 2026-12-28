import cx from "../../lib/cx.js";
import { CheckCircle, Close, Info, Warning } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./Toast.css";

const ICONS = { success: CheckCircle, error: Warning, warning: Warning, info: Info };

/**
 * Single toast notification. Usually rendered by `ToastProvider` (which owns the
 * live region and timing), but it is exported on its own so an app can place a
 * toast in a custom container. The close button is icon-only, so it carries a
 * visually hidden label.
 */
export default function Toast({
  title,
  children,
  variant = "success",
  onClose,
  action = null,
  className,
  ...rest
}) {
  const Glyph = ICONS[variant] || Info;

  return (
    <div className={cx("sg-toast", `sg-toast--${variant}`, className)} {...rest}>
      <span className="sg-toast__icon" aria-hidden="true">
        <Glyph size={18} />
      </span>

      <div className="sg-toast__body">
        {title ? <p className="sg-toast__title">{title}</p> : null}
        {children ? <p className="sg-toast__content">{children}</p> : null}
        {action ? <div className="sg-toast__action">{action}</div> : null}
      </div>

      {onClose ? (
        <button type="button" className="sg-toast__close" onClick={onClose} aria-label="Dismiss notification">
          <Close size={15} />
        </button>
      ) : null}
    </div>
  );
}
