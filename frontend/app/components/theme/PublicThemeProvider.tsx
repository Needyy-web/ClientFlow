"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  PUBLIC_THEME_COOKIE,
  PUBLIC_THEME_MAX_AGE,
  PUBLIC_THEME_STORAGE_KEY,
  type PublicTheme,
} from "@/lib/theme/shared";

type PublicThemeContextValue = {
  theme: PublicTheme;
  setTheme: (theme: PublicTheme) => void;
};

const PublicThemeContext = createContext<PublicThemeContextValue | null>(null);

type PublicThemeProviderProps = {
  initialTheme: PublicTheme;
  children: ReactNode;
};

export default function PublicThemeProvider({
  initialTheme,
  children,
}: PublicThemeProviderProps) {
  const [theme, setThemeState] = useState<PublicTheme>(initialTheme);

  // Public pages never share the account theme. A dashboard navigation can
  // leave `theme-dark` on <html>, so remove it before the public wrapper takes
  // over and keep native controls in sync.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("theme-dark");
    root.style.colorScheme = theme;
  }, [theme]);

  function setTheme(nextTheme: PublicTheme) {
    setThemeState(nextTheme);
    document.cookie = `${PUBLIC_THEME_COOKIE}=${nextTheme}; path=/; max-age=${PUBLIC_THEME_MAX_AGE}; samesite=lax`;
    try {
      window.localStorage.setItem(PUBLIC_THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Storage can be unavailable in private mode; the cookie still persists.
    }
  }

  return (
    <PublicThemeContext.Provider value={{ theme, setTheme }}>
      <div className={theme === "dark" ? "theme-dark contents" : "contents"}>
        {children}
      </div>
    </PublicThemeContext.Provider>
  );
}

export function usePublicTheme(): PublicThemeContextValue {
  const context = useContext(PublicThemeContext);

  if (!context) {
    throw new Error("usePublicTheme must be used inside PublicThemeProvider");
  }

  return context;
}
