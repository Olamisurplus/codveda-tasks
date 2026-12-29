import { useCallback, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

import cx from "../../lib/cx.js";
import { Close } from "../../lib/icons.jsx";
import { enterPanel } from "../../motion/microInteractions.js";
import "../../styles/tokens.css";
import "./Modal.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog used for quick-view, size guides, cart and confirmation.
 *
 * - Rendered in a portal, so no parent overflow can clip it.
 * - Focus moves inside on open and is trapped (Tab / Shift+Tab cycle).
 * - Escape and the close button dismiss it; focus returns to the opener.
 * - Background scroll is locked and restored.
 * - `aria-modal` + `aria-labelledby` / `aria-describedby` name the dialog and
 *   hide the rest of the page from assistive technology.
 *
 * Opening fades the backdrop and lifts the panel in. Closing is deliberately
 * instant: the dialog has to be out of the DOM before focus is handed back to
 * the opener, and a 300 ms wait on every dismissal feels broken rather than
 * polished. Under `prefers-reduced-motion` the entrance is skipped too.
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
  const backdropRef = useRef(null);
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

      /* The trap is structural: every focusable child of the panel counts, so
         it behaves the same in a browser and in a headless DOM. */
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
        initialFocusRef?.current || panelRef.current?.querySelector(FOCUSABLE) || panelRef.current;
      target?.focus?.();
    });

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = overflow;
      const node = restoreRef.current;
      if (node && typeof node.focus === "function") node.focus();
    };
  }, [open, initialFocusRef]);

  useEffect(() => {
    if (!open) return;
    enterPanel(panelRef.current, { y: 18, scale: 0.985, duration: 0.3 });
    enterPanel(backdropRef.current, { y: 0, scale: 1, duration: 0.22 });
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="sg-modal"
      ref={backdropRef}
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
        className={cx("sg-modal__panel", `sg-modal__panel--${size}`, className)}
        onKeyDown={handleKeyDown}
      >
        {title || showClose ? (
          <header className="sg-modal__header">
            <div>
              {title ? (
                <h2 className="sg-modal__title" id={titleId}>
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="sg-modal__desc" id={descId}>
                  {description}
                </p>
              ) : null}
            </div>
            {showClose ? (
              <button
                type="button"
                className="sg-modal__close"
                onClick={() => onClose?.()}
                aria-label="Close dialog"
              >
                <Close size={17} />
              </button>
            ) : null}
          </header>
        ) : null}

        <div className="sg-modal__body">{children}</div>

        {footer ? <footer className="sg-modal__footer">{footer}</footer> : null}
      </div>
    </div>,
    document.body
  );
}
