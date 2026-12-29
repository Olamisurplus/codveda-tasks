import { useEffect, useRef, useState } from "react";

import ButtonBase from "../../lib/ButtonBase.jsx";
import { Cart, Check } from "../../lib/icons.jsx";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner.jsx";
import "../../styles/tokens.css";
import "./AddToCartButton.css";

/**
 * Primary commerce action. Three real states: idle, busy (`loading`) and
 * sold out (disabled with "Notify me" wording). `addedFeedback` briefly swaps
 * the label to a confirmation so the click has a visible result, and the
 * button exposes that state politely rather than only through colour.
 */
export default function AddToCartButton({
  children = "Add to cart",
  addedLabel = "Added to cart",
  soldOutLabel = "Sold out",
  onClick,
  loading = false,
  soldOut = false,
  addedFeedback = true,
  feedbackDuration = 1800,
  size = "md",
  variant = "primary",
  fullWidth = false,
  className,
  ...rest
}) {
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented || !addedFeedback) return;
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), feedbackDuration);
  };

  return (
    <ButtonBase
      variant={soldOut ? "outline" : variant}
      size={size}
      fullWidth={fullWidth}
      loading={loading}
      disabled={soldOut || added}
      onClick={handleClick}
      spinner={<LoadingSpinner size="sm" tone="inherit" label={null} />}
      iconLeft={soldOut ? null : added ? <Check size={16} /> : <Cart size={16} />}
      className={className}
      {...rest}
    >
      {soldOut ? soldOutLabel : added ? addedLabel : children}
      <span className="sg-srOnly" aria-live="polite">
        {added ? addedLabel : ""}
      </span>
    </ButtonBase>
  );
}
