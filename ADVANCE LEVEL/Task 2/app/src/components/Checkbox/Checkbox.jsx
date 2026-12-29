import { forwardRef, useEffect, useId, useRef } from "react";

import cx from "../../lib/cx.js";
import { Check } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "../../styles/forms.css";
import "./Checkbox.css";

/**
 * Checkbox built on a real <input type="checkbox"> (visually hidden, with a
 * styled proxy) so Space toggles it and the label is clickable.
 * `indeterminate` mirrors the DOM property React cannot set through props —
 * use it for "some but not all" selections such as a filter group.
 */
const Checkbox = forwardRef(function Checkbox(
  {
    label,
    description,
    indeterminate = false,
    disabled = false,
    className,
    id,
    ...rest
  },
  forwardedRef
) {
  const autoId = useId();
  const inputId = id || `sg-checkbox-${autoId}`;
  const descId = `${inputId}-desc`;
  const innerRef = useRef(null);

  useEffect(() => {
    if (innerRef.current) innerRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const setRefs = (node) => {
    innerRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  return (
    <div className={cx("sg-checkbox", disabled && "sg-checkbox--disabled", className)}>
      <input
        ref={setRefs}
        id={inputId}
        type="checkbox"
        className="sg-checkbox__input"
        disabled={disabled}
        aria-describedby={description ? descId : undefined}
        {...rest}
      />
      <span className="sg-checkbox__box" aria-hidden="true">
        <Check size={13} strokeWidth={3} />
      </span>
      {label || description ? (
        <span>
          {label ? (
            <label className="sg-checkbox__label" htmlFor={inputId}>
              {label}
            </label>
          ) : null}
          {description ? (
            <p className="sg-checkbox__description" id={descId}>
              {description}
            </p>
          ) : null}
        </span>
      ) : null}
    </div>
  );
});

export default Checkbox;
