import { useId } from "react";

import cx from "../../lib/cx.js";
import { Minus, Plus } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./QuantitySelector.css";

/**
 * Stepper for item quantity. Built from two real buttons and a number input, so
 * it works with the keyboard (including the spinner arrows), and clamps to
 * [min, max]. `aria-live` on the value announces changes made by the buttons.
 */
export default function QuantitySelector({
  value = 1,
  min = 1,
  max = 99,
  step = 1,
  onChange,
  size = "md",
  disabled = false,
  label = "Quantity",
  hideLabel = false,
  className,
  ...rest
}) {
  const id = useId();
  const inputId = `sg-qty-${id}`;
  const current = Number(value) || min;
  const clamp = (next) => Math.min(Math.max(next, min), max);
  const setValue = (next) => {
    const clamped = clamp(next);
    if (clamped !== current) onChange?.(clamped);
  };

  return (
    <div
      className={cx("sg-qty", `sg-qty--${size}`, disabled && "sg-qty--disabled", className)}
      {...rest}
    >
      <label className={cx("sg-label", "sg-qty__label", hideLabel && "sg-srOnly")} htmlFor={inputId}>
        {label}
      </label>

      <div className="sg-qty__control">
        <button
          type="button"
          className="sg-qty__btn"
          onClick={() => setValue(current - step)}
          disabled={disabled || current <= min}
        >
          <Minus size={14} />
          <span className="sg-srOnly">Decrease quantity</span>
        </button>

        <input
          id={inputId}
          className="sg-qty__input"
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          value={current}
          disabled={disabled}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (!Number.isNaN(next)) onChange?.(clamp(next));
          }}
        />

        <button
          type="button"
          className="sg-qty__btn"
          onClick={() => setValue(current + step)}
          disabled={disabled || current >= max}
        >
          <Plus size={14} />
          <span className="sg-srOnly">Increase quantity</span>
        </button>
      </div>

      <span className="sg-srOnly" aria-live="polite">
        {`${label}: ${current}`}
      </span>
    </div>
  );
}
