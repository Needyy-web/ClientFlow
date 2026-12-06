"use client";

import { Moon, Sun } from "lucide-react";

import FormError from "@/app/components/ui/FormError";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import { useTheme } from "@/app/components/theme/ThemeProvider";

const options = [
  { value: "light", labelKey: "settings.themeLight", icon: Sun },
  { value: "dark", labelKey: "settings.themeDark", icon: Moon },
] as const;

export default function ThemeToggle() {
  const { t } = useI18n();
  const { theme, setTheme, isPending, error } = useTheme();

  return (
    <div>
      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {t("settings.theme")}
      </p>

      <div className="mt-3 grid max-w-sm grid-cols-2 gap-3">
        {options.map((option) => {
          const isActive = theme === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              disabled={isPending}
              onClick={() => setTheme(option.value)}
              className={`flex h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                isActive
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-500/10 dark:text-indigo-300"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              }`}
            >
              <option.icon size={22} />
              {t(option.labelKey)}
            </button>
          );
        })}
      </div>

      <FormError message={error} />
    </div>
  );
}
