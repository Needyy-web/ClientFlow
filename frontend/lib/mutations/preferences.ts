import { API_ROUTES } from "../api/endpoints";
import { clientRequest } from "../api/client";

export type Theme = "light" | "dark";
export type Language = "ru" | "en";
export type DateFormat = "DD.MM.YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";

export type Preferences = {
  theme: Theme;
  language: Language;
  date_format: DateFormat;
  notify_email: boolean;
  notify_in_app: boolean;
};

export function updatePreferences(
  payload: Partial<Preferences>,
): Promise<Preferences | undefined> {
  return clientRequest<Preferences>(API_ROUTES.userPreferences, {
    method: "PATCH",
    body: payload,
  });
}
