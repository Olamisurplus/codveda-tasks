const number = new Intl.NumberFormat("en");

export default function ResultsHeader({ count, total, term, onClear }) {
  return (
    <div className="results__head">
      <p className="results__count">
        Showing <strong>{count}</strong> of{" "}
        <strong>{number.format(total)}</strong> developers for “{term}”
      </p>

      <button type="button" className="results__clear" onClick={onClear}>
        Clear results
      </button>
    </div>
  );
}
