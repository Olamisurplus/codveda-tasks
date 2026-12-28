import { Search } from "./Icons.jsx";

export default function NoResults({ term, onClear }) {
  return (
    <div className="state">
      <span className="state__icon" aria-hidden="true">
        <Search size={24} />
      </span>

      <h3 className="state__title">No developers found for “{term}”</h3>
      <p className="state__text">
        GitHub returned no accounts. Check the spelling, try a broader term, or
        search for a technology instead of a person.
      </p>

      <div className="state__actions">
        <button type="button" className="btn btn--ghost" onClick={onClear}>
          Clear search
        </button>
      </div>
    </div>
  );
}
