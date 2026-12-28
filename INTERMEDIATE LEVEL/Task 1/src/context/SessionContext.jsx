import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Session-wide state, shared through React Context.
 *
 *   learner — the display name used across the header, hero and About page
 *   saved   — bookmarked course ids, surfaced as a header counter and a list
 *
 * Both are persisted to localStorage (guarded) so a refresh keeps them, and both
 * are visible from every route without passing props through the tree.
 */

const NAME_KEY = "skillbridge:learner-name";
const SAVED_KEY = "skillbridge:saved-courses";
const FALLBACK = "Amara";

const SessionContext = createContext(null);

function read(key, parse) {
  try {
    const raw = window.localStorage.getItem(key);
    return parse(raw);
  } catch {
    return parse(null);
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage blocked — session state still works in memory */
  }
}

export function SessionProvider({ children }) {
  const [learner, setLearnerState] = useState(() =>
    read(NAME_KEY, (raw) => (raw && raw.trim() ? raw : FALLBACK))
  );
  const [saved, setSaved] = useState(() =>
    read(SAVED_KEY, (raw) => {
      try {
        const parsed = JSON.parse(raw || "[]");
        return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
      } catch {
        return [];
      }
    })
  );

  useEffect(() => {
    write(NAME_KEY, learner);
  }, [learner]);

  useEffect(() => {
    write(SAVED_KEY, JSON.stringify(saved));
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

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession() must be used within <SessionProvider>.");
  return context;
}
