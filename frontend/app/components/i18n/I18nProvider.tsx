"use client";

import { createContext, useContext, useEffect, useMemo } from "react";
import type { ReactNode } from "react";

import {
  DEFAULT_LANGUAGE,
  getDictionary,
  translate,
  type Dictionary,
  type Language,
  type TranslationKey,
} from "@/lib/i18n";

type I18nContextValue = {
  language: Language;
  dictionary: Dictionary;
  t: (
    key: TranslationKey,
    variables?: Record<string, string | number>,
  ) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

type I18nProviderProps = {
  children: ReactNode;
  language?: Language;
  dictionary?: Dictionary;
};

export default function I18nProvider({
  children,
  language = DEFAULT_LANGUAGE,
  dictionary,
}: I18nProviderProps) {
  const value = useMemo<I18nContextValue>(() => {
    const activeDictionary = dictionary ?? getDictionary(language);

    return {
      language,
      dictionary: activeDictionary,
      t: (key, variables) => translate(activeDictionary, key, variables),
    };
  }, [dictionary, language]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider");
  }

  return context;
}
