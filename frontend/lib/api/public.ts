import { SERVER_API_BASE_URL } from "./config";
import { ApiError, readApiError } from "./errors";

export async function publicRequest<T>(path: string): Promise<T> {
  const response = await fetch(`${SERVER_API_BASE_URL}${path}`, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new ApiError(response.status, await readApiError(response));
  }

  return (await response.json()) as T;
}
