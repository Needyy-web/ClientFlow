"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";

import { getErrorMessage } from "@/lib/api/errors";
import {
  updatePreferences,
  type Theme,
} from "@/lib/mutations/preferences";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isPending: boolean;
  error: string | null;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  initialTheme: Theme;
  children: ReactNode;
};

export default function ThemeProvider({
  initialTheme,
  children,
}: ThemeProviderProps) {
  const router = useRouter();
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [syncedTheme, setSyncedTheme] = useState<Theme>(initialTheme);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // A server refresh can return a different value (another tab or a rollback).
  // Adjusting state during render is the React-recommended way to follow a
  // prop without an extra effect pass.
  if (initialTheme !== syncedTheme) {
    setSyncedTheme(initialTheme);
    setThemeState(initialTheme);
  }

  // The wrapper below applies the theme during server rendering (no flash),
  // while the root class keeps native scrollbars and form controls in sync.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("theme-dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  async function setTheme(nextTheme: Theme) {
    if (nextTheme === theme || isPending) {
      return;
    }

    const previousTheme = theme;
    setThemeState(nextTheme);
    setIsPending(true);
    setError(null);

    try {
      await updatePreferences({ theme: nextTheme });
      router.refresh();
    } catch (cause) {
      setThemeState(previousTheme);
      setError(getErrorMessage(cause));
    } finally {
      setIsPending(false);
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isPending, error }}>
      <div className={theme === "dark" ? "theme-dark contents" : "contents"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
