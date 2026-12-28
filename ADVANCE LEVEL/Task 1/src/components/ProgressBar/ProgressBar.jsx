import { useId } from "react";

import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./ProgressBar.css";

/**
 * Determinate or indeterminate progress. When a visible label is supplied the
 * bar is labelled by it; otherwise it takes an aria-label. `aria-valuetext`
 * carries the human-readable percentage so screen readers do not read "0.42".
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
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percent = Math.round((clamped / safeMax) * 100);
  const labelId = `${id}-label`;

  return (
    <div className={cx("dn-progress", `dn-progress--${size}`, className)} {...rest}>
      {label || showValue ? (
        <div className="dn-progress__head">
          {label ? (
            <span
              className={cx("dn-progress__label", hideLabel && "dn-srOnly")}
              id={labelId}
            >
              {label}
            </span>
          ) : null}
          {showValue && !indeterminate ? (
            <span className="dn-progress__value" aria-hidden="true">
              {percent}%
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        className={cx(
          "dn-progress__track",
          `dn-progress__track--${variant}`,
          indeterminate && "dn-progress__track--indeterminate"
        )}
        role="progressbar"
        aria-labelledby={label && !hideLabel ? labelId : undefined}
        aria-label={label && hideLabel ? label : !label ? "Progress" : undefined}
        aria-valuemin={indeterminate ? undefined : 0}
        aria-valuemax={indeterminate ? undefined : safeMax}
        aria-valuenow={indeterminate ? undefined : clamped}
        aria-valuetext={indeterminate ? undefined : valueText || `${percent}%`}
      >
        <div
          className="dn-progress__bar"
          style={indeterminate ? undefined : { width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
