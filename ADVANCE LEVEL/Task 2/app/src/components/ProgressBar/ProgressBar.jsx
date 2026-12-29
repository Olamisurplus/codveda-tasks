import { useId } from "react";

import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./ProgressBar.css";

/**
 * Determinate or indeterminate progress — free-shipping thresholds, checkout
 * steps, order tracking. `aria-valuetext` carries the human sentence so screen
 * readers do not read a raw decimal.
 */
export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = false,
  size = "md",
  variant = "primary",
  indeterminate = false,
  hideLabel = false,
  valueText,
  className,
  ...rest
}) {
  const id = useId();
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(Number(value) || 0, 0), safeMax);
  const percent = Math.round((clamped / safeMax) * 100);
  const labelId = `${id}-label`;
  const hasLabel = Boolean(label);

  return (
    <div className={cx("sg-progress", `sg-progress--${size}`, className)} {...rest}>
      {hasLabel || showValue ? (
        <div className="sg-progress__head">
          {hasLabel ? (
            <span className={cx("sg-progress__label", hideLabel && "sg-srOnly")} id={labelId}>
              {label}
            </span>
          ) : null}
          {showValue && !indeterminate ? (
            <span className="sg-progress__value" aria-hidden="true">
              {percent}%
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        className={cx(
          "sg-progress__track",
          `sg-progress__track--${variant}`,
          indeterminate && "sg-progress__track--indeterminate"
        )}
        role="progressbar"
        aria-labelledby={hasLabel && !hideLabel ? labelId : undefined}
        aria-label={hasLabel && hideLabel ? label : !hasLabel ? "Progress" : undefined}
        aria-valuemin={indeterminate ? undefined : 0}
        aria-valuemax={indeterminate ? undefined : safeMax}
        aria-valuenow={indeterminate ? undefined : clamped}
        aria-valuetext={indeterminate ? undefined : valueText || `${percent}%`}
      >
        <div className="sg-progress__bar" style={indeterminate ? undefined : { width: `${percent}%` }} />
      </div>
    </div>
  );
}
