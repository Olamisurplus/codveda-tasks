/** Skeleton cards shown while a search is in flight. */
export default function LoadingState({ count = 8 }) {
  return (
    <div className="state" aria-live="polite" aria-busy="true">
      <p className="state__label">
        <span className="spinner" aria-hidden="true" />
        Searching GitHub…
      </p>

      <div className="grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <article className="dev dev--skeleton" key={index}>
            <div className="dev__head">
              <span className="skel skel--avatar" />
              <div className="dev__id">
                <span className="skel skel--line skel--title" />
                <span className="skel skel--line skel--short" />
              </div>
            </div>
            <span className="skel skel--line" />
            <span className="skel skel--line" />
            <span className="skel skel--line skel--short" />
            <div className="dev__stats">
              <span className="skel skel--pill" />
              <span className="skel skel--pill" />
              <span className="skel skel--pill" />
            </div>
            <span className="skel skel--button" />
          </article>
        ))}
      </div>
    </div>
  );
}
