export function formString(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

export function optionalFormString(
  data: FormData,
  name: string,
): string | null {
  const value = formString(data, name);
  return value === "" ? null : value;
}

export function optionalFormNumber(
  data: FormData,
  name: string,
): number | null {
  const value = formString(data, name);
  return value === "" ? null : Number(value);
}
