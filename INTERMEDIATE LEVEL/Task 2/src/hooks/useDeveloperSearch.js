import { useCallback, useEffect, useRef, useState } from "react";

import { searchDevelopers } from "../api/github.js";

export const DEBOUNCE_MS = 500;
export const MIN_LENGTH = 2;

/**
 * All of the search behaviour in one place: debouncing, submitting, cancelling,
 * retrying and clearing.
 *
 * Statuses: idle · short · loading · success · empty · error
 *  - idle     nothing searched yet (the empty state)
 *  - short    one character typed, not worth a request yet
 *  - loading  request in flight (skeletons)
 *  - success  results on screen
 *  - empty    GitHub returned no matches
 *  - error    the request failed (network, HTTP error or rate limit)
 */
export default function useDeveloperSearch() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("idle");
  const [developers, setDevelopers] = useState([]);
  const [total, setTotal] = useState(0);
  const [searchedTerm, setSearchedTerm] = useState("");
  const [error, setError] = useState(null);

  const controllerRef = useRef(null);
  const requestRef = useRef(0);
  const activeTermRef = useRef("");
  const statusRef = useRef("idle");
  const timerRef = useRef(null);

  const setPhase = useCallback((next) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const reset = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    requestRef.current += 1;
    activeTermRef.current = "";
    clearTimeout(timerRef.current);

    setQuery("");
    setDevelopers([]);
    setTotal(0);
    setSearchedTerm("");
    setError(null);
    setPhase("idle");
  }, [setPhase]);

  const run = useCallback(
    async (rawTerm, { force = false } = {}) => {
      const term = rawTerm.trim();
      if (!term) {
        reset();
        return;
      }

      if (!force && term === activeTermRef.current && statusRef.current === "success") {
        return;
      }

      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;

      const requestId = requestRef.current + 1;
      requestRef.current = requestId;
      activeTermRef.current = term;

      setSearchedTerm(term);
      setError(null);
      setPhase("loading");

      try {
        const { total: count, developers: results } = await searchDevelopers(
          term,
          controller.signal
        );

        /* A newer search started while this one was in flight — drop the result. */
        if (requestId !== requestRef.current) return;

        setTotal(count);
        setDevelopers(results);
        setPhase(results.length ? "success" : "empty");
      } catch (caught) {
        if (caught?.name === "AbortError" || controller.signal.aborted) return;
        if (requestId !== requestRef.current) return;

        setError(caught);
        setDevelopers([]);
        setTotal(0);
        setPhase("error");
      }
    },
    [reset, setPhase]
  );

  /* Debounced search while typing. */
  useEffect(() => {
    clearTimeout(timerRef.current);
    const term = query.trim();

    if (!term) {
      if (statusRef.current !== "idle") reset();
      else setPhase("idle");
      return undefined;
    }

    if (term.length < MIN_LENGTH) {
      setPhase("short");
      return undefined;
    }

    if (term === activeTermRef.current) return undefined;

    timerRef.current = setTimeout(() => run(term), DEBOUNCE_MS);
    return () => clearTimeout(timerRef.current);
  }, [query, run, reset, setPhase]);

  /* Abort anything in flight when the component goes away. */
  useEffect(() => () => controllerRef.current?.abort(), []);

  /** Enter, the search button and suggestion chips: skip the debounce. */
  const submit = useCallback(
    (value) => {
      const term = (value ?? query).trim();
      clearTimeout(timerRef.current);
      if (!term) return;
      run(term, { force: term === activeTermRef.current });
    },
    [query, run]
  );

  const retry = useCallback(() => {
    if (activeTermRef.current) run(activeTermRef.current, { force: true });
  }, [run]);

  const pick = useCallback(
    (term) => {
      setQuery(term);
      clearTimeout(timerRef.current);
      run(term, { force: true });
    },
    [run]
  );

  return {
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
    isBusy: status === "loading",
  };
}
