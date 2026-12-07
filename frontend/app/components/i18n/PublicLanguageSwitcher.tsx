"use client";

import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import { LANGUAGE_COOKIE } from "@/lib/constants";
import type { Language } from "@/lib/i18n";

const MAX_AGE = 60 * 60 * 24 * 365;

export default function PublicLanguageSwitcher() {
  const { language, t } = useI18n();
  const router = useRouter();

  function switchLanguage(nextLanguage: Language) {
    if (nextLanguage === language) {
      return;
    }

    document.cookie = `${LANGUAGE_COOKIE}=${nextLanguage}; path=/; max-age=${MAX_AGE}; samesite=lax`;
    document.documentElement.lang = nextLanguage;
    router.refresh();
  }

  return (
    <div
      className="flex items-center rounded-lg border border-slate-200 p-0.5 dark:border-slate-800"
      aria-label={t("language.switcherAria")}
      role="group"
    >
      {(["ru", "en"] as const).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => switchLanguage(value)}
          aria-pressed={language === value}
          className={`h-8 cursor-pointer rounded-md px-2.5 text-xs font-medium uppercase transition-colors ${
            language === value
              ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
              : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          }`}
        >
          {value}
        </button>
      ))}
    </div>
  );
}
