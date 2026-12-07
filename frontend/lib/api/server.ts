import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { ROUTES, SESSION_COOKIE_NAME } from "@/lib/constants";

import { SERVER_API_BASE_URL } from "./config";
import { ApiError, readApiError } from "./errors";

type ServerRequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  notFoundOn404?: boolean;
};

/**
 * Same as serverRequest, but returns null instead of redirecting when there
 * is no valid session. Used by public pages that adapt to an authenticated
 * visitor.
 */
export async function serverRequestOptional<T>(path: string): Promise<T | null> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionToken) {
    return null;
  }

  // A stale cookie must not make public pages unavailable during an API outage.
  const response = await fetch(`${SERVER_API_BASE_URL}${path}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
    redirect: "error",
    headers: { Cookie: `${SESSION_COOKIE_NAME}=${sessionToken}` },
  }).catch(() => null);

  if (response === null || response.status >= 500) return null;

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readApiError(response));
  }

  return (await response.json()) as T;
}

export async function serverRequest<T>(
  path: string,
  {
    method = "GET",
    body,
    notFoundOn404 = false,
  }: ServerRequestOptions = {},
): Promise<T> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionToken) {
    redirect(ROUTES.login);
  }

  const response = await fetch(`${SERVER_API_BASE_URL}${path}`, {
    method,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
    headers: {
      Cookie: `${SESSION_COOKIE_NAME}=${sessionToken}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 401) {
    redirect(ROUTES.login);
  }

  if (response.status === 404 && notFoundOn404) {
    notFound();
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readApiError(response));
  }

  return (await response.json()) as T;
}
