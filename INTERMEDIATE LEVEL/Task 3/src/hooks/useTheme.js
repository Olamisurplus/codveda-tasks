import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "skillbridge:theme";

/** Saved choice → OS preference → light. */
function initialTheme() {
  if (typeof window === "undefined") return "light";

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* storage can be blocked — fall through to the OS preference */
  }

  if (typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  return "light";
}

/**
 * Light / dark theme for the dashboard.
 *
 * Two attributes go on <html>:
 *   data-bs-theme  Bootstrap 5.3's own colour-mode switch
 *   data-theme     the brand token switch in index.css
 */
export default function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-bs-theme", theme);
    root.setAttribute("data-theme", theme);

    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* private mode / storage disabled — the theme still works for this visit */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  return { theme, isDark: theme === "dark", toggleTheme };
}
