"use client";

/**
 * Claude Publishing — theme provider.
 *
 * Reads the user's theme preference from `localStorage["cp-theme"]`,
 * falling back to the OS `prefers-color-scheme` setting when no
 * preference is stored. Applies / removes the `.dark` class on
 * `<html>` so Tailwind's `dark:` variant (configured via
 * `@custom-variant dark (&:is(.dark *))` in globals.css) works.
 *
 * FOUC prevention: the `ThemeScript` component is rendered inside
 * `<head>` in layout.tsx and runs synchronously before React hydration,
 * setting the `.dark` class immediately from localStorage.
 *
 * Compatibility: the header.tsx component already reads/writes the same
 * `cp-theme` key and toggles the same `.dark` class; this provider is
 * the canonical implementation going forward. Components can consume
 * `useTheme()` to read or change the theme without touching the DOM
 * directly.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  /** Current resolved theme ("light" | "dark"). */
  theme: Theme;
  /** Set the theme explicitly. Persists to localStorage and updates the DOM. */
  setTheme: (t: Theme) => void;
  /** Toggle between light and dark. */
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "cp-theme";

/**
 * Inline script injected into `<head>` before hydration. Reads the
 * stored theme (or `prefers-color-scheme`) and applies the `.dark`
 * class synchronously so the first paint already has the right tokens.
 *
 * Rendered as a static string — no React state — so it executes
 * before any client component mounts.
 */
export function ThemeScript() {
  const script = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
    STORAGE_KEY,
  )});if(!t){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}if(t==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

/**
 * Read the initial theme on the client. Mirrors the logic in
 * `ThemeScript` so hydration matches the pre-paint class.
 */
function readInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  } catch {
    return "light";
  }
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Start as "light" on SSR; the ThemeScript already applied the
  // correct `.dark` class to <html> pre-hydration, so the first
  // client paint matches. We sync state to the DOM after mount.
  const [theme, setThemeState] = useState<Theme>("light");

  // After mount, read the same source the inline script used so
  // React state agrees with the DOM class.
  useEffect(() => {
    const initial = readInitialTheme();
    setThemeState(initial);
    // Ensure the DOM matches in case the inline script was blocked.
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  // Keep the OS preference in sync when the user hasn't explicitly
  // chosen a theme. Once they pick one, we stop overriding it.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia == null) return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      let stored: string | null = null;
      try {
        stored = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        stored = null;
      }
      if (stored !== "light" && stored !== "dark") {
        const next: Theme = e.matches ? "dark" : "light";
        setThemeState(next);
        document.documentElement.classList.toggle("dark", next === "dark");
      }
    };
    // addEventListener is the modern API; older Safari uses addListener.
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", handler);
      return () => mql.removeEventListener("change", handler);
    }
    mql.addListener(handler);
    return () => {
      mql.removeListener(handler);
    };
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* localStorage may be unavailable (private mode) — non-fatal */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* non-fatal */
      }
      return next;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/**
 * Access the current theme and updater functions. Must be used inside
 * a `<ThemeProvider>`. Returns a no-op-safe value if used outside
 * (defensive — should not happen in practice).
 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    // Defensive fallback so consumers never crash if the provider is
    // temporarily absent (e.g. during isolated component testing).
    return {
      theme: "light",
      setTheme: () => {},
      toggleTheme: () => {},
    };
  }
  return ctx;
}

export default ThemeProvider;
