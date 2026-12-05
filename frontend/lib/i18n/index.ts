import { en } from "./en";
import { ru } from "./ru";
import type { Dictionary, TranslationKey } from "./types";

export type Language = "ru" | "en";

export type { Dictionary, TranslationKey };

export const DEFAULT_LANGUAGE: Language = "ru";

export const dictionaries: Record<Language, Dictionary> = { ru, en };

export function getDictionary(language: Language = DEFAULT_LANGUAGE): Dictionary {
  return dictionaries[language] ?? dictionaries[DEFAULT_LANGUAGE];
}

export function normalizeLanguage(value: unknown): Language {
  return value === "en" ? "en" : DEFAULT_LANGUAGE;
}

export function translate(
  dictionary: Dictionary,
  key: TranslationKey,
  variables?: Record<string, string | number>,
): string {
  const template = dictionary[key] ?? key;

  if (!variables) {
    return template;
  }

  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = variables[name];
    return value === undefined ? match : String(value);
  });
}
