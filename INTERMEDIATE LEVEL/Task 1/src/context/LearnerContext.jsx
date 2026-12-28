import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * SkillBridge shared state.
 *
 * Two pieces of state live here and are available on every route:
 *   1. the learner's display name  — greets them in the masthead, the About page
 *      and the contact success message;
 *   2. the courses they bookmarked — a badge in the masthead and a summary card
 *      on the About page read the same array.
 *
 * Both are mirrored into localStorage so they survive a refresh, not just a
 * route change. Storage access is wrapped because private-mode browsers throw.
 */

const NAME_KEY = "skillbridge:learner-name";
const SAVED_KEY = "skillbridge:saved-courses";
const FALLBACK_NAME = "Amara";

const LearnerContext = createContext(null);

function readName() {
  try {
    const stored = window.localStorage.getItem(NAME_KEY);
    return stored && stored.trim() ? stored : FALLBACK_NAME;
  } catch {
    return FALLBACK_NAME;
  }
}

function readSaved() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(SAVED_KEY) || "[]");
    return Array.isArray(stored) ? stored.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable — state still works for this session */
  }
}

export function LearnerProvider({ children }) {
  const [name, setNameState] = useState(readName);
  const [savedCourses, setSavedCourses] = useState(readSaved);

  useEffect(() => {
    write(NAME_KEY, name);
  }, [name]);

  useEffect(() => {
    write(SAVED_KEY, JSON.stringify(savedCourses));
  }, [savedCourses]);

  const setName = useCallback((next) => {
    setNameState(String(next ?? "").replace(/\s+/g, " ").slice(0, 40));
  }, []);

  const toggleSaved = useCallback((courseId) => {
    setSavedCourses((current) =>
      current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId]
    );
  }, []);

  const isSaved = useCallback(
    (courseId) => savedCourses.includes(courseId),
    [savedCourses]
  );

  const value = useMemo(() => {
    const firstName = name.trim().split(" ")[0] || "";

    return {
      name,
      setName,
      firstName,
      savedCourses,
      savedCount: savedCourses.length,
      isSaved,
      toggleSaved,
    };
  }, [name, setName, savedCourses, isSaved, toggleSaved]);

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

export function useLearner() {
  const context = useContext(LearnerContext);
  if (!context) {
    throw new Error("useLearner() must be used inside a <LearnerProvider>.");
  }
  return context;
}
