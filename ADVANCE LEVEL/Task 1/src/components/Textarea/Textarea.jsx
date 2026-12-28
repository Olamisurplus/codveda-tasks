import { forwardRef, useId } from "react";

import cx from "../../lib/cx.js";
import { Warning } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "../../styles/forms.css";
import "./Textarea.css";

/** Multi-line text field with optional live character counter. */
const Textarea = forwardRef(function Textarea(
  {
    label,
    hint,
    error,
    required = false,
    optional = false,
    size = "md",
    rows = 4,
    maxLength,
    value,
    showCounter = false,
    className,
    id,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const areaId = id || `dn-textarea-${autoId}`;
  const hintId = `${areaId}-hint`;
  const errorId = `${areaId}-error`;
  const hasError = Boolean(error);
  const describedBy =
    [error && errorId, hint && hintId].filter(Boolean).join(" ") || undefined;
  const length = typeof value === "string" ? value.length : 0;

  return (
    <div className={cx("dn-field", className)}>
      {label ? (
        <label className="dn-label" htmlFor={areaId}>
          {label}
          {required ? (
            <span className="dn-label__required" aria-hidden="true">
              *
            </span>
          ) : null}
          {optional ? <span className="dn-label__optional">(optional)</span> : null}
        </label>
      ) : null}

      <textarea
        ref={ref}
        id={areaId}
        rows={rows}
        maxLength={maxLength}
        value={value}
        className={cx(
          "dn-textarea",
          `dn-textarea--${size}`,
          hasError && "dn-textarea--invalid"
        )}
        required={required || undefined}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        {...rest}
      />

      {hasError || showCounter ? (
        <div className="dn-field__footer">
          {hasError ? (
            <p className="dn-errorText" id={errorId}>
              <Warning size={13} />
              <span>{error}</span>
            </p>
          ) : (
            <p className="dn-hint" id={hintId}>
              {hint}
            </p>
          )}
          {showCounter && maxLength ? (
            <span
              className={cx("dn-counter", length > maxLength * 0.9 && "dn-counter--over")}
              aria-hidden="true"
            >
              {length}/{maxLength}
            </span>
          ) : null}
        </div>
      ) : hint ? (
        <p className="dn-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export default Textarea;
