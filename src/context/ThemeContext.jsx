import React, { createContext, useContext, useState, useEffect } from "react";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../hooks/api";

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(
    // ensure boolean default
    (() => {
      const stored = loadFromStorage(STORAGE_KEYS.THEME, null);
      if (stored !== null) return !!stored;
      // fallback to system preference
      try {
        return (
          window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
        );
      } catch {
        return false;
      }
    })(),
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.THEME, dark);
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
  }, [dark]);
  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};

export default ThemeContext;
