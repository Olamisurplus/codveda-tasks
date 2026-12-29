import { cloneElement, isValidElement, useId, useRef, useState } from "react";

import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./Tooltip.css";

/**
 * Tooltip for short, supplementary hints (delivery estimate, stock note, icon
 * meanings). It opens on pointer hover *and* keyboard focus, so the hint is
 * never mouse-only, and Escape dismisses it. The trigger keeps its own
 * semantics; the tooltip only contributes aria-describedby.
 *
 * Never place interactive content or essential information in a tooltip.
 */
export default function Tooltip({
  children,
  content,
  position = "top",
  delay = 120,
  disabled = false,
  className,
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef(null);

  if (!isValidElement(children) || !content) return children;

  const show = () => {
    if (disabled) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  };

  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  const trigger = cloneElement(children, {
    "aria-describedby": open ? id : children.props["aria-describedby"],
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: (event) => {
      show();
      children.props.onFocus?.(event);
    },
    onBlur: (event) => {
      hide();
      children.props.onBlur?.(event);
    },
    onKeyDown: (event) => {
      if (event.key === "Escape" && open) {
        event.stopPropagation();
        hide();
      }
      children.props.onKeyDown?.(event);
    },
  });

  return (
    <span className={cx("sg-tooltip", `sg-tooltip--${position}`, className)} onMouseLeave={hide}>
      {trigger}
      <span
        id={id}
        role="tooltip"
        className="sg-tooltip__bubble"
        data-open={open ? "true" : "false"}
        aria-hidden={open ? undefined : "true"}
      >
        {content}
      </span>
    </span>
  );
}
