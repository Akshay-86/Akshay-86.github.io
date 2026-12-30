"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

export const VALID_STYLES = [
  "material3",
  "minimal",
  "bento",
  "glass",
  "cyber",
  "terminal",
];

const DEFAULT_STYLE = "material3";
const DEFAULT_MODE = "dark";

const ThemeContext = createContext(null);

function isValidStyle(value) {
  return typeof value === "string" && VALID_STYLES.includes(value);
}

/**
 * Shared theme and UI architecture provider mounted at the root layout.
 * Manages `currentStyle` ("portfolio-style") and `themeMode` ("portfolio-mode")
 * consistently across all routes without hydration mismatches or FOUC.
 */
export function ThemeProvider({ children, currentStyle: controlledStyle }) {
  const [style, setStyleState] = useState(() =>
    isValidStyle(controlledStyle) ? controlledStyle : DEFAULT_STYLE
  );
  const [themeMode, setThemeModeState] = useState(DEFAULT_MODE);
  const [bootPref, setBootPrefState] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedStyle = localStorage.getItem("portfolio-style");
    if (isValidStyle(savedStyle)) {
      setStyleState(savedStyle);
    }

    const savedMode = localStorage.getItem("portfolio-mode");
    const resolvedMode =
      savedMode === "light" || savedMode === "dark" ? savedMode : DEFAULT_MODE;
    setThemeModeState(resolvedMode);
    document.documentElement.classList.toggle("dark", resolvedMode === "dark");

    const savedBoot = localStorage.getItem("portfolio-boot");
    if (savedBoot) {
      setBootPrefState(savedBoot);
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", themeMode === "dark");
    localStorage.setItem("portfolio-mode", themeMode);
  }, [themeMode, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("portfolio-style", style);
  }, [style, mounted]);

  const setStyle = useCallback((nextOrUpdater) => {
    setStyleState((prev) => {
      const resolved =
        typeof nextOrUpdater === "function" ? nextOrUpdater(prev) : nextOrUpdater;
      if (!isValidStyle(resolved)) return prev;
      if (typeof window !== "undefined") {
        localStorage.setItem("portfolio-style", resolved);
      }
      return resolved;
    });
  }, []);

  const setThemeMode = useCallback((nextOrUpdater) => {
    setThemeModeState((prev) => {
      const resolved =
        typeof nextOrUpdater === "function" ? nextOrUpdater(prev) : nextOrUpdater;
      const validMode = resolved === "light" ? "light" : "dark";
      if (typeof window !== "undefined") {
        document.documentElement.classList.toggle("dark", validMode === "dark");
        localStorage.setItem("portfolio-mode", validMode);
      }
      return validMode;
    });
  }, []);

  const setBootPref = useCallback((pref) => {
    setBootPrefState(pref || null);
    if (typeof window !== "undefined") {
      if (pref) {
        localStorage.setItem("portfolio-boot", pref);
      } else {
        localStorage.removeItem("portfolio-boot");
      }
    }
  }, []);

  const activeStyle = isValidStyle(controlledStyle) ? controlledStyle : style;

  const value = useMemo(
    () => ({
      style: activeStyle,
      currentStyle: activeStyle,
      setStyle,
      setCurrentStyle: setStyle,
      changeStyle: setStyle,
      themeMode,
      setThemeMode,
      validStyles: VALID_STYLES,
      bootPref,
      setBootPref,
      mounted,
      _hasProvider: true,
    }),
    [activeStyle, setStyle, themeMode, setThemeMode, bootPref, setBootPref, mounted]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div style={{ visibility: mounted ? "visible" : "hidden", display: "contents" }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

const FALLBACK_THEME = {
  style: DEFAULT_STYLE,
  currentStyle: DEFAULT_STYLE,
  setStyle: () => {},
  setCurrentStyle: () => {},
  changeStyle: () => {},
  themeMode: DEFAULT_MODE,
  setThemeMode: () => {},
  validStyles: VALID_STYLES,
  bootPref: null,
  setBootPref: () => {},
  mounted: false,
  _hasProvider: false,
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  return ctx || FALLBACK_THEME;
}
