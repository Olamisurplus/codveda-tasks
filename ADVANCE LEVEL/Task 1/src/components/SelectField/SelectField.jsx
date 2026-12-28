import { forwardRef, useId } from "react";

import cx from "../../lib/cx.js";
import { ChevronDown, Warning } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "../../styles/forms.css";
import "./SelectField.css";

/**
 * Native <select> in a styled wrapper — used for storage, colour, delivery
 * speed and sort options. Keeping the platform control means the native picker,
 * type-ahead and screen-reader behaviour all still work.
 */
const SelectField = forwardRef(function SelectField(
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
    fieldClassName,
    id,
    children,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const selectId = id || `sg-select-${autoId}`;
  const hintId = `${selectId}-hint`;
  const errorId = `${selectId}-error`;
  const hasError = Boolean(error);
  const describedBy =
    [hasError && errorId, !hasError && hint && hintId].filter(Boolean).join(" ") || undefined;
  const isEmpty = value === "" || value === undefined;

  return (
    <div className={cx("sg-field", fieldClassName)}>
      {label ? (
        <label className={cx("sg-label", hideLabel && "sg-srOnly")} htmlFor={selectId}>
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
        <select
          ref={ref}
          id={selectId}
          value={value}
          className={cx(
            "sg-select",
            `sg-select--${size}`,
            isEmpty && "sg-select--placeholder",
            hasError && "sg-select--invalid",
            className
          )}
          required={required || undefined}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...rest}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {children ||
            options.map((option) => {
              const isObject = typeof option === "object" && option !== null;
              const optionValue = isObject ? option.value : option;
              const optionLabel = isObject ? option.label : option;
              return (
                <option key={optionValue} value={optionValue} disabled={isObject && option.disabled}>
                  {optionLabel}
                </option>
              );
            })}
        </select>
        <span className="sg-select__chevron" aria-hidden="true">
          <ChevronDown size={16} />
        </span>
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

export default SelectField;
