import { createContext, useContext, useEffect, useMemo, useState } from "react";

/**
 * UserContext — the app's shared state.
 *
 * It stores the visitor's display name. Every page and component can read it
 * with useUser(), and updating it (e.g. from the About page) instantly updates
 * the navbar and the home page too — which demonstrates that Context state
 * survives route changes.
 *
 * The name is mirrored into localStorage so it survives a page refresh.
 */

const STORAGE_KEY = "taskflow:user-name";
const DEFAULT_NAME = "Ada";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [name, setName] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) || DEFAULT_NAME;
    } catch {
      return DEFAULT_NAME;
    }
  });

  /* Keep localStorage in sync whenever the name changes */
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, name);
    } catch {
      /* Private mode or storage disabled — the app still works in memory */
    }
  }, [name]);

  /* useMemo stops consumers re-rendering unless something actually changed */
  const value = useMemo(
    () => ({
      name,
      setName,
      /* Convenience values used by several components */
      firstName: name.trim().split(" ")[0] || "friend",
      initials: name
        .trim()
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join(""),
    }),
    [name]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

/** Small custom hook so components don't import the context object directly. */
export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used inside a <UserProvider>");
  }

  return context;
}
