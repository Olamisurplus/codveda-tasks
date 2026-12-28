import { useRef } from "react";

import { Cross, Search } from "./Icons.jsx";
import { MIN_LENGTH } from "../hooks/useDeveloperSearch.js";

export default function SearchBar({ value, onChange, onSubmit, onClear, busy, hasResults }) {
  const inputRef = useRef(null);
  const trimmed = value.trim();
  const tooShort = trimmed.length > 0 && trimmed.length < MIN_LENGTH;
  const canSearch = trimmed.length >= MIN_LENGTH;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canSearch) {
      inputRef.current?.focus();
      return;
    }
    onSubmit(value);
  };

  const handleClear = () => {
    onClear();
    inputRef.current?.focus();
  };

  return (
    <form className="search" onSubmit={handleSubmit} role="search">
      <div className="search__field">
        <span className="search__icon" aria-hidden="true">
          <Search size={19} />
        </span>

        <input
          ref={inputRef}
          id="developer-search"
          className="search__input"
          type="search"
          name="q"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              if (canSearch) onSubmit(event.currentTarget.value);
            }
          }}
          placeholder="Search a name, username or technology — try “react”"
          aria-label="Search GitHub developers"
          aria-describedby="search-hint"
          autoComplete="off"
          spellCheck="false"
        />

        {value ? (
          <button
            type="button"
            className="search__clear"
            onClick={handleClear}
            aria-label="Clear search and results"
          >
            <Cross size={16} />
          </button>
        ) : null}
      </div>

      <div className="search__buttons">
        <button className="btn btn--primary" type="submit" disabled={!canSearch || busy}>
          <Search size={17} />
          {busy ? "Searching…" : "Search"}
        </button>

        <button
          className="btn btn--ghost"
          type="button"
          onClick={handleClear}
          disabled={!value && !hasResults}
        >
          Clear
        </button>
      </div>

      <p className="search__hint" id="search-hint">
        {tooShort
          ? `Keep typing — at least ${MIN_LENGTH} characters.`
          : "Results update as you type (0.5s pause). Press Enter to search immediately."}
      </p>
    </form>
  );
}
