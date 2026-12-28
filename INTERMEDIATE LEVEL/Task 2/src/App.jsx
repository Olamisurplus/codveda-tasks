import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import SearchBar from "./components/SearchBar.jsx";
import ResultsHeader from "./components/ResultsHeader.jsx";
import DeveloperCard from "./components/DeveloperCard.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import EmptyState from "./components/EmptyState.jsx";
import NoResults from "./components/NoResults.jsx";
import useDeveloperSearch from "./hooks/useDeveloperSearch.js";

export default function App() {
  const {
    query,
    setQuery,
    status,
    developers,
    total,
    searchedTerm,
    error,
    submit,
    retry,
    reset,
    pick,
    isBusy,
  } = useDeveloperSearch();

  const hasResults = status === "success" && developers.length > 0;
  const showResults = isBusy || hasResults || status === "empty" || status === "error";

  return (
    <div className="app" id="top">
      <Header />

      <main>
        <section className="hero">
          <div className="shell hero__inner">
            <p className="tag">SkillBridge · Explore Developers</p>
            <h1 className="hero__title">Discover Developers Around the World</h1>
            <p className="hero__text">
              Search GitHub for people who build in a language, a city or a
              discipline. Every card below is a live profile fetched from the
              GitHub REST API — no sample data, no mock records.
            </p>
          </div>
        </section>

        <section className="searchWrap" id="explore">
          <div className="shell">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={submit}
              onClear={reset}
              busy={isBusy}
              hasResults={hasResults}
            />
          </div>
        </section>

        <section className="results shell" aria-live="polite">
          {status === "idle" ? <EmptyState onPick={pick} /> : null}

          {status === "short" ? (
            <p className="results__hint">
              Keep typing — a search needs at least two characters.
            </p>
          ) : null}

          {isBusy ? <LoadingState /> : null}

          {status === "error" ? (
            <ErrorMessage error={error} term={searchedTerm} onRetry={retry} />
          ) : null}

          {status === "empty" ? <NoResults term={searchedTerm} onClear={reset} /> : null}

          {hasResults ? (
            <>
              <ResultsHeader
                count={developers.length}
                total={total}
                term={searchedTerm}
                onClear={reset}
              />
              <div className="grid">
                {developers.map((developer) => (
                  <DeveloperCard developer={developer} key={developer.login} />
                ))}
              </div>
            </>
          ) : null}

          {!showResults && status === "idle" ? null : null}
        </section>

        <section className="tips shell" id="tips">
          <h2 className="tips__title">How the search behaves</h2>
          <ul className="tips__list">
            <li>
              <strong>Debounced by 500ms.</strong> Typing pauses the request until
              you stop, so GitHub is not hit on every keystroke.
            </li>
            <li>
              <strong>Press Enter</strong> (or the Search button) to skip the wait
              and search immediately.
            </li>
            <li>
              <strong>Stale results are discarded.</strong> Each new search aborts
              the previous request with an <code>AbortController</code>, so an old
              response can never overwrite a newer one.
            </li>
            <li>
              <strong>Rate limits are respected.</strong> Unauthenticated GitHub
              requests are capped; if the cap is hit, the app explains when the
              limit resets.
            </li>
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
