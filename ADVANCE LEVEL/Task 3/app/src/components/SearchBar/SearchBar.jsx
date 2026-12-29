import { useEffect, useId, useRef, useState } from "react";

import cx from "../../lib/cx.js";
import { Close, Search } from "../../lib/icons.jsx";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner.jsx";
import { enterList, enterPanel } from "../../motion/microInteractions.js";
import "../../styles/tokens.css";
import "./SearchBar.css";

/**
 * Product search field. Submitting works with Enter (a real <form>, so no JS
 * key handlers needed), and suggestions are exposed as a labelled list of
 * buttons rather than an ARIA combobox — simpler, and every option is reachable
 * with Tab.
 *
 * The suggestion panel drops in under the field with a short stagger. It is a
 * normal DOM mount, so it is announced and reachable immediately; the animation
 * is 0.2 s of opacity and 6 px of travel, and it is skipped entirely when the
 * visitor prefers reduced motion.
 */
export default function SearchBar({
  value,
  onChange,
  onSubmit,
  onClear,
  onSuggestionSelect,
  suggestions = [],
  placeholder = "Search phones, laptops, audio…",
  label = "Search products",
  hideLabel = true,
  size = "md",
  loading = false,
  disabled = false,
  submitLabel = "Search",
  className,
  ...rest
}) {
  const id = useId();
  const inputId = `sg-search-${id}`;
  const listId = `${inputId}-suggestions`;
  const [focused, setFocused] = useState(false);
  const showSuggestions = focused && suggestions.length > 0 && !disabled;
  const suggestionsRef = useRef(null);

  useEffect(() => {
    const node = suggestionsRef.current;
    if (!showSuggestions || !node) return;
    enterPanel(node, { y: -6, duration: 0.22 });
    enterList(node.querySelectorAll("li"), { y: 4, stagger: 0.03, duration: 0.22 });
  }, [showSuggestions]);

  return (
    <div className={cx("sg-search", `sg-search--${size}`, className)} {...rest}>
      <form
        className="sg-search__form"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit?.(value);
          setFocused(false);
        }}
      >
        <label className={cx("sg-label", hideLabel && "sg-srOnly")} htmlFor={inputId}>
          {label}
        </label>

        <div className="sg-search__control">
          <span className="sg-search__icon" aria-hidden="true">
            <Search size={size === "lg" ? 19 : 17} />
          </span>

          <input
            id={inputId}
            className="sg-search__input"
            type="search"
            role="searchbox"
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete="off"
            aria-describedby={suggestions.length ? listId : undefined}
            onChange={(event) => onChange?.(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              /* Delay so a click on a suggestion still registers. */
              setTimeout(() => setFocused(false), 120);
            }}
          />

          {value ? (
            <button
              type="button"
              className="sg-search__clear"
              onClick={() => {
                onChange?.("");
                onClear?.();
              }}
            >
              <Close size={14} />
              <span className="sg-srOnly">Clear search</span>
            </button>
          ) : null}

          <button type="submit" className="sg-search__submit" disabled={disabled || loading}>
            {loading ? <LoadingSpinner size="xs" tone="inherit" label={null} /> : <Search size={16} />}
            <span className="sg-srOnly">{submitLabel}</span>
          </button>
        </div>
      </form>

      {showSuggestions ? (
        <div className="sg-search__suggestions" id={listId} ref={suggestionsRef}>
          <p className="sg-search__suggestionsLabel">Popular right now</p>
          <ul>
            {suggestions.map((suggestion) => {
              const text = typeof suggestion === "string" ? suggestion : suggestion.label;
              const term = typeof suggestion === "string" ? suggestion : suggestion.value || text;
              return (
                <li key={text}>
                  <button
                    type="button"
                    className="sg-search__suggestion"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      onSuggestionSelect?.(term);
                      onChange?.(term);
                      setFocused(false);
                    }}
                  >
                    <Search size={14} />
                    {text}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
