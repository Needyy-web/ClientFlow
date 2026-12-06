export type PublicTheme = "light" | "dark";

export const PUBLIC_THEME_COOKIE = "public_theme";
export const PUBLIC_THEME_STORAGE_KEY = "clientflow:public-theme";
export const PUBLIC_THEME_MAX_AGE = 60 * 60 * 24 * 365;

export function normalizePublicTheme(value: unknown): PublicTheme {
  return value === "dark" ? "dark" : "light";
}
