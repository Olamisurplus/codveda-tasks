import { forwardRef, useId, useState } from "react";

import cx from "./cx.js";
import { Eye, EyeOff, Warning } from "./icons.jsx";
import "../styles/tokens.css";
import "../styles/forms.css";

/**
 * Shared input internals for TextInput / EmailInput / PasswordInput.
 * Handles label association, hint + error wiring (aria-describedby), required
 * marking and the optional password reveal button.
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
    revealable = false,
    className,
    id,
    type = "text",
    ...rest
  },
  ref
) {
  const autoId = useId();
  const inputId = id || `dn-input-${autoId}`;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const [revealed, setRevealed] = useState(false);

  const describedBy = [error && errorId, hint && hintId]
    .filter(Boolean)
    .join(" ") || undefined;

  const hasError = Boolean(error);
  const resolvedType = revealable ? (revealed ? "text" : "password") : type;

  return (
    <div className={cx("dn-field", className)}>
      {label ? (
        <label
          className={cx("dn-label", hideLabel && "dn-srOnly")}
          htmlFor={inputId}
        >
          {label}
          {required ? (
            <span className="dn-label__required" aria-hidden="true">
              *
            </span>
          ) : null}
          {optional ? <span className="dn-label__optional">(optional)</span> : null}
        </label>
      ) : null}

      <div className="dn-controlWrap">
        {leadingIcon ? (
          <span className="dn-controlWrap__leading" aria-hidden="true">
            {leadingIcon}
          </span>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          className={cx(
            "dn-input",
            `dn-input--${size}`,
            leadingIcon && "dn-input--withLeading",
            revealable && "dn-input--withTrailing",
            hasError && "dn-input--invalid"
          )}
          required={required || undefined}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...rest}
        />

        {revealable ? (
          <span className="dn-controlWrap__trailing">
            <button
              type="button"
              className="dn-inputAction"
              onClick={() => setRevealed((value) => !value)}
              aria-pressed={revealed}
            >
              {revealed ? <EyeOff size={17} /> : <Eye size={17} />}
              <span className="dn-srOnly">
                {revealed ? "Hide password" : "Show password"}
              </span>
            </button>
          </span>
        ) : null}
      </div>

      {hasError ? (
        <p className="dn-errorText" id={errorId}>
          <Warning size={13} />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="dn-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export default InputBase;
