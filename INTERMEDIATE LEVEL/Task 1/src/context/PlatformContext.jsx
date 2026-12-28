import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Shared application state.
 *
 * The Context API keeps two things available on every route:
 *
 *   • learner  — the signed-in learner's display name
 *   • saved    — the courses they bookmarked
 *
 * The header, the home page hero, the About page and the contact form all read
 * from the same store, so a change anywhere is visible everywhere without a
 * reload. Both slices are mirrored into localStorage so a refresh is harmless.
 */

const NAME_KEY = "skillbridge:learner";
const SAVED_KEY = "skillbridge:saved";
const DEFAULT_NAME = "Amara";

const PlatformContext = createContext(null);

function loadName() {
  try {
    const value = window.localStorage.getItem(NAME_KEY);
    return value && value.trim() ? value : DEFAULT_NAME;
  } catch {
    return DEFAULT_NAME;
  }
}

function loadSaved() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(SAVED_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function persist(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage blocked (private mode) — the session still works in memory */
  }
}

export function PlatformProvider({ children }) {
  const [learner, setLearnerState] = useState(loadName);
  const [saved, setSaved] = useState(loadSaved);

  useEffect(() => {
    persist(NAME_KEY, learner);
  }, [learner]);

  useEffect(() => {
    persist(SAVED_KEY, JSON.stringify(saved));
  }, [saved]);

  const setLearner = useCallback((value) => {
    setLearnerState(String(value ?? "").replace(/\s+/g, " ").slice(0, 40));
  }, []);

  const toggleSaved = useCallback((id) => {
    setSaved((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }, []);

  const isSaved = useCallback((id) => saved.includes(id), [saved]);

  const value = useMemo(() => {
    const firstName = learner.trim().split(" ")[0] || "";

    return {
      learner,
      setLearner,
      firstName,
      saved,
      savedCount: saved.length,
      isSaved,
      toggleSaved,
    };
  }, [learner, setLearner, saved, isSaved, toggleSaved]);

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform() {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error("usePlatform() must be called inside <PlatformProvider>.");
  }
  return context;
}
