import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { ROUTES, SESSION_COOKIE_NAME } from "@/lib/constants";

import { ApiError, readApiError } from "./errors";

const API_BASE_URL = (
  process.env.API_BASE_URL ?? "http://localhost:8000"
).replace(/\/$/, "");

type ServerRequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  notFoundOn404?: boolean;
};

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

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    cache: "no-store",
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
