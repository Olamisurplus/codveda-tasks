import { Warn } from "./Icons.jsx";

function clock(date) {
  if (!date) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ErrorMessage({ error, onRetry, term }) {
  const rateLimited = Boolean(error?.rateLimited);

  return (
    <div className="state state--error" role="alert">
      <span className="state__icon state__icon--error" aria-hidden="true">
        <Warn size={24} />
      </span>

      <h3 className="state__title">
        {rateLimited ? "GitHub's rate limit is in the way" : "That search did not work"}
      </h3>

      <p className="state__text">
        {rateLimited
          ? `Unauthenticated requests are limited by GitHub. ${
              error?.resetAt ? `The limit resets at ${clock(error.resetAt)}.` : "Try again in a minute."
            }`
          : error?.message || "Something went wrong while contacting GitHub."}
      </p>

      {term ? <p className="state__meta">Search term: “{term}”</p> : null}

      <div className="state__actions">
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          Try again
        </button>
        <a
          className="btn btn--ghost"
          href="https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api"
          target="_blank"
          rel="noreferrer"
        >
          About rate limits
        </a>
      </div>
    </div>
  );
}
