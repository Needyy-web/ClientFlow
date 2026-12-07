import type { DateFormat } from "@/lib/mutations/preferences";

export function formatDate(value: string, format: DateFormat = "DD.MM.YYYY"): string {
  // PostgreSQL dates and timestamp prefixes both use ISO calendar dates.
  const parts = /^(\d{4})-(\d{2})-(\d{2})(?:$|T| )/.exec(value);
  if (!parts) return "—";
  const [, year, month, day] = parts;
  if (format === "YYYY-MM-DD") return `${year}-${month}-${day}`;
  if (format === "MM/DD/YYYY") return `${month}/${day}/${year}`;
  return `${day}.${month}.${year}`;
}

export function formatDueDate(
  value: string | null,
  fallback = "Не указано",
  format?: DateFormat,
): string {
  return value ? formatDate(value, format) : fallback;
}
