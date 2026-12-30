import { useCallback, useEffect } from "react";
import { THEME_STORAGE_KEY } from "../constants/todoConstants";
import { useLocalStorage } from "./useLocalStorage";

function getPreferredTheme() {
  if (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

/**
 * Persists and applies the active color theme on the document root.
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage(THEME_STORAGE_KEY, getPreferredTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, [setTheme]);

  return { theme, isDark: theme === "dark", toggleTheme };
}
