"use client";

import { Moon, Sun } from "lucide-react";

import { usePublicTheme } from "@/app/components/theme/PublicThemeProvider";

type PublicThemeToggleProps = {
  switchToLightLabel: string;
  switchToDarkLabel: string;
};

export default function PublicThemeToggle({
  switchToLightLabel,
  switchToDarkLabel,
}: PublicThemeToggleProps) {
  const { theme, setTheme } = usePublicTheme();
  const isDark = theme === "dark";
  const label = isDark ? switchToLightLabel : switchToDarkLabel;

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
    >
      {isDark ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
    </button>
  );
}
