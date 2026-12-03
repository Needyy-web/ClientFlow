import { DATE_LOCALE } from "./constants";

type DateFormatOptions = {
  utc?: boolean;
};

export function formatDate(
  value: string,
  { utc = false }: DateFormatOptions = {},
): string {
  return new Date(value).toLocaleDateString(
    DATE_LOCALE,
    utc ? { timeZone: "UTC" } : undefined,
  );
}

export function formatDueDate(
  value: string | null,
  fallback = "Не указано",
): string {
  return value ? formatDate(value, { utc: true }) : fallback;
}
