import { createContext, useContext, useEffect, useMemo, useState } from "react";

/**
 * UserContext — SkillBridge's shared application state.
 *
 * Holds two meaningful pieces of state:
 *   1. the learner's display name
 *   2. the courses they have bookmarked
 *
 * Both survive route changes because the provider sits above the router, and
 * both are mirrored into localStorage so a refresh keeps them.
 */

const NAME_KEY = "skillbridge:learner-name";
const SAVED_KEY = "skillbridge:saved-courses";
const DEFAULT_NAME = "Amara";

const UserContext = createContext(null);

/** Safe localStorage read (private mode can throw). */
function readStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return key === SAVED_KEY ? JSON.parse(raw) : raw;
  } catch {
    return fallback;
  }
}

function writeStored(key, value) {
  try {
    window.localStorage.setItem(
      key,
      key === SAVED_KEY ? JSON.stringify(value) : value
    );
  } catch {
    /* Storage unavailable — the app keeps working in memory */
  }
}

export function UserProvider({ children }) {
  const [name, setName] = useState(() => readStored(NAME_KEY, DEFAULT_NAME));
  const [savedCourses, setSavedCourses] = useState(() => {
    const stored = readStored(SAVED_KEY, []);
    return Array.isArray(stored) ? stored : [];
  });

  useEffect(() => {
    writeStored(NAME_KEY, name);
  }, [name]);

  useEffect(() => {
    writeStored(SAVED_KEY, savedCourses);
  }, [savedCourses]);

  const value = useMemo(
    () => ({
      name,
      setName,
      firstName: name.trim().split(" ")[0] || "friend",
      firstNameOrNull: name.trim() ? name.trim().split(" ")[0] : null,
      savedCourses,
      savedCount: savedCourses.length,
      isSaved: (id) => savedCourses.includes(id),
      toggleSaved: (id) =>
        setSavedCourses((current) =>
          current.includes(id)
            ? current.filter((courseId) => courseId !== id)
            : [...current, id]
        ),
    }),
    [name, savedCourses]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

/** Custom hook so components do not import the context object directly. */
export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used inside a <UserProvider>");
  }

  return context;
}
