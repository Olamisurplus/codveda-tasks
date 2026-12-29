import { useEffect, useRef } from "react";

import cx from "../../lib/cx.js";
import { CheckCircle, Close, Info, Warning } from "../../lib/icons.jsx";
import { enterPanel } from "../../motion/microInteractions.js";
import { gsap, prefersReducedMotion } from "../../motion/gsapSetup.js";
import "../../styles/tokens.css";
import "./Toast.css";

const ICONS = { success: CheckCircle, error: Warning, warning: Warning, info: Info };

/**
 * Single toast notification. Usually rendered by `ToastProvider` (which owns the
 * live region and timing), but it is exported on its own so an app can place a
 * toast in a custom container. The close button is icon-only, so it carries a
 * visually hidden label.
 *
 * Toasts slide in on mount and slide back out when `leaving` is set (the
 * provider sets it, then removes the toast from state once `onExited` fires).
 * With reduced motion both steps are instant, so `onExited` still runs.
 */
export default function Toast({
  title,
  children,
  variant = "success",
  onClose,
  action = null,
  className,
  leaving = false,
  onExited,
  ...rest
}) {
  const Glyph = ICONS[variant] || Info;
  const ref = useRef(null);
  const exitedRef = useRef(false);

  const finish = () => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    onExited?.();
  };

  useEffect(() => {
    enterPanel(ref.current, { y: 14, scale: 0.98, duration: 0.3 });
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const node = ref.current;
    if (!node || prefersReducedMotion()) {
      finish();
      return;
    }
    gsap.to(node, {
      opacity: 0,
      y: 10,
      scale: 0.98,
      duration: 0.2,
      ease: "power2.in",
      onComplete: finish,
    });
    // `finish` only depends on refs and the callback.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving]);

  return (
    <div ref={ref} className={cx("sg-toast", `sg-toast--${variant}`, className)} {...rest}>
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
