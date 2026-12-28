import { forwardRef, useId } from "react";

import cx from "../../lib/cx.js";
import { ChevronDown, Warning } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "../../styles/forms.css";
import "./Select.css";

/**
 * Native <select> with a styled chevron. Keeps the platform picker (and its
 * accessibility for free) instead of rebuilding a listbox in JavaScript.
 */
const Select = forwardRef(function Select(
  {
    label,
    hideLabel = false,
    hint,
    error,
    required = false,
    optional = false,
    size = "md",
    placeholder,
    options = [],
    value,
    className,
    id,
    children,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const selectId = id || `dn-select-${autoId}`;
  const hintId = `${selectId}-hint`;
  const errorId = `${selectId}-error`;
  const hasError = Boolean(error);
  const describedBy =
    [error && errorId, hint && hintId].filter(Boolean).join(" ") || undefined;
  const isEmpty = value === "" || value === undefined;

  return (
    <div className={cx("dn-field", className)}>
      {label ? (
        <label
          className={cx("dn-label", hideLabel && "dn-srOnly")}
          htmlFor={selectId}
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
        <select
          ref={ref}
          id={selectId}
          value={value}
          className={cx(
            "dn-select",
            `dn-select--${size}`,
            isEmpty && "dn-select--placeholder",
            hasError && "dn-select--invalid"
          )}
          required={required || undefined}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...rest}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {children
            ? children
            : options.map((option) => {
                const isObject = typeof option === "object";
                const optionValue = isObject ? option.value : option;
                const optionLabel = isObject ? option.label : option;
                return (
                  <option key={optionValue} value={optionValue}>
                    {optionLabel}
                  </option>
                );
              })}
        </select>
        <span className="dn-select__chevron" aria-hidden="true">
          <ChevronDown size={16} />
        </span>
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

export default Select;
