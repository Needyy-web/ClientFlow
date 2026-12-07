import { ApiError, readApiError } from "./errors";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000"
).replace(/\/$/, "");

type ClientRequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
};

export async function clientUpload<T>(
  path: string,
  formData: FormData,
  method: "POST" | "PUT" = "PUT",
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(25000),
    credentials: "include",
    body: formData,
  });

  if (!response.ok) {
    throw new ApiError(response.status, await readApiError(response));
  }

  return (await response.json()) as T;
}

export async function clientRequest<T>(
  path: string,
  { method = "GET", body }: ClientRequestOptions = {},
): Promise<T | undefined> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(25000),
    credentials: "include",
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    throw new ApiError(response.status, await readApiError(response));
  }

  if (response.status === 204) {
    return undefined;
  }

  return (await response.json()) as T;
}
