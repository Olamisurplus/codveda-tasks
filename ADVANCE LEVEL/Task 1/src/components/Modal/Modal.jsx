import { useCallback, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

import cx from "../../lib/cx.js";
import { Close } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./Modal.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog.
 *
 * - Renders in a portal so it is never clipped by a parent's overflow.
 * - Traps Tab / Shift+Tab inside the panel while open.
 * - Closes on Escape (and on backdrop click, unless disabled).
 * - Locks background scroll and moves focus into the dialog on open, then
 *   restores focus to the element that opened it on close.
 * - `aria-modal` + `aria-labelledby` give it a name and hide siblings from AT.
 */
export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer = null,
  size = "md",
  closeOnBackdrop = true,
  showClose = true,
  initialFocusRef,
  labelledBy,
  className,
}) {
  const panelRef = useRef(null);
  const restoreRef = useRef(null);
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose?.();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      /* Every focusable child of the panel is part of the loop. Filtering on
         layout (offsetParent / client rects) would silently drop nodes in
         non-visual environments, so the trap is purely structural. */
      const nodes = Array.from(panelRef.current.querySelectorAll(FOCUSABLE));
      if (nodes.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return undefined;

    restoreRef.current = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const raf = requestAnimationFrame(() => {
      const target =
        initialFocusRef?.current ||
        panelRef.current?.querySelector(FOCUSABLE) ||
        panelRef.current;
      target?.focus?.();
    });

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = overflow;
      const node = restoreRef.current;
      if (node && typeof node.focus === "function") {
        node.focus();
      }
    };
  }, [open, initialFocusRef]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="dn-modal"
      onMouseDown={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) onClose?.();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : labelledBy}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cx("dn-modal__panel", `dn-modal__panel--${size}`, className)}
        onKeyDown={handleKeyDown}
      >
        {title || showClose ? (
          <header className="dn-modal__header">
            <div>
              {title ? (
                <h2 className="dn-modal__title" id={titleId}>
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="dn-modal__desc" id={descId}>
                  {description}
                </p>
              ) : null}
            </div>
            {showClose ? (
              <button
                type="button"
                className="dn-modal__close"
                onClick={() => onClose?.()}
                aria-label="Close dialog"
              >
                <Close size={17} />
              </button>
            ) : null}
          </header>
        ) : null}

        <div className="dn-modal__body">{children}</div>

        {footer ? <footer className="dn-modal__footer">{footer}</footer> : null}
      </div>
    </div>,
    document.body
  );
}
