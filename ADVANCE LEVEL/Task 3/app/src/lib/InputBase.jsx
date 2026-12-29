import { forwardRef, useId, useState } from "react";

import cx from "./cx.js";
import { Eye, EyeOff, Warning } from "./icons.jsx";
import "../styles/tokens.css";
import "../styles/forms.css";

/**
 * Shared internals for InputField (and any single-line text input).
 * Handles label association, hint/error wiring through aria-describedby,
 * the required marker and the optional password reveal button.
 */
const InputBase = forwardRef(function InputBase(
  {
    label,
    hideLabel = false,
    hint,
    error,
    required = false,
    optional = false,
    size = "md",
    leadingIcon = null,
    trailing = null,
    revealable = false,
    className,
    fieldClassName,
    id,
    type = "text",
    ...rest
  },
  ref
) {
  const autoId = useId();
  const inputId = id || `sg-input-${autoId}`;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const [revealed, setRevealed] = useState(false);

  const hasError = Boolean(error);
  const resolvedType = revealable ? (revealed ? "text" : "password") : type;
  const describedBy =
    [hasError && errorId, !hasError && hint && hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cx("sg-field", fieldClassName)}>
      {label ? (
        <label className={cx("sg-label", hideLabel && "sg-srOnly")} htmlFor={inputId}>
          {label}
          {required ? (
            <span className="sg-label__required" aria-hidden="true">
              *
            </span>
          ) : null}
          {optional ? <span className="sg-label__optional">(optional)</span> : null}
        </label>
      ) : null}

      <div className="sg-controlWrap">
        {leadingIcon ? (
          <span className="sg-controlWrap__leading" aria-hidden="true">
            {leadingIcon}
          </span>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          className={cx(
            "sg-input",
            `sg-input--${size}`,
            leadingIcon && "sg-input--withLeading",
            (revealable || trailing) && "sg-input--withTrailing",
            hasError && "sg-input--invalid",
            className
          )}
          required={required || undefined}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...rest}
        />

        {revealable ? (
          <span className="sg-controlWrap__trailing">
            <button
              type="button"
              className="sg-inputAction"
              onClick={() => setRevealed((value) => !value)}
              aria-pressed={revealed}
            >
              {revealed ? <EyeOff size={17} /> : <Eye size={17} />}
              <span className="sg-srOnly">{revealed ? "Hide password" : "Show password"}</span>
            </button>
          </span>
        ) : trailing ? (
          <span className="sg-controlWrap__trailing">{trailing}</span>
        ) : null}
      </div>

      {hasError ? (
        <p className="sg-errorText" id={errorId}>
          <Warning size={13} />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="sg-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export default InputBase;
