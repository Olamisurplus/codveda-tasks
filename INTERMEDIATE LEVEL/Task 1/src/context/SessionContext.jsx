import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Session-wide state, shared through React Context.
 *
 *   learner — the display name used across the header, hero and About page
 *   saved   — bookmarked course ids, surfaced as a header counter and a list
 *   theme   — "light" or "dark", written to <html data-theme> for the CSS
 *
 * Both are persisted to localStorage (guarded) so a refresh keeps them, and both
 * are visible from every route without passing props through the tree.
 */

const NAME_KEY = "skillbridge:learner-name";
const SAVED_KEY = "skillbridge:saved-courses";
const THEME_KEY = "skillbridge:theme";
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

function initialTheme() {
  /* The inline script in index.html has already resolved the theme, so read it
     back from the document to avoid a flash or a mismatch on first render. */
  if (typeof document !== "undefined") {
    const applied = document.documentElement.getAttribute("data-theme");
    if (applied === "dark" || applied === "light") return applied;
  }

  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    /* ignore */
  }

  if (typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  return "light";
}

export function SessionProvider({ children }) {
  const [learner, setLearnerState] = useState(() =>
    read(NAME_KEY, (raw) => (raw && raw.trim() ? raw : FALLBACK))
  );
  const [theme, setTheme] = useState(initialTheme);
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

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    write(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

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
      theme,
      isDark: theme === "dark",
      toggleTheme,
    };
  }, [learner, setLearner, saved, isSaved, toggleSaved, theme, toggleTheme]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession() must be used within <SessionProvider>.");
  return context;
}
