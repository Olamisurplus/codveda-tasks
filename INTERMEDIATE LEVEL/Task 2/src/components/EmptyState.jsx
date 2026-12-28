import { Compass } from "./Icons.jsx";

const SUGGESTIONS = ["react", "python", "designer", "lagos"];

export default function EmptyState({ onPick }) {
  return (
    <div className="state">
      <span className="state__icon" aria-hidden="true">
        <Compass size={26} />
      </span>

      <h3 className="state__title">Discover developers around the world</h3>
      <p className="state__text">
        Search GitHub by name, username or technology. We pull live profiles —
        bios, locations, repositories and follower counts — straight from the
        GitHub REST API.
      </p>

      <div className="suggest">
        <p className="suggest__label">Try one of these</p>
        <ul className="suggest__list">
          {SUGGESTIONS.map((term) => (
            <li key={term}>
              <button type="button" className="suggest__chip" onClick={() => onPick(term)}>
                {term}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
