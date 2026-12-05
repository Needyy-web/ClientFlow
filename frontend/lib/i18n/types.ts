import type { ru } from "./ru";

export type TranslationKey = keyof typeof ru;

/** Widens literal values so translations are not tied to Russian strings. */
export type Dictionary = {
  [K in TranslationKey]: string;
};
