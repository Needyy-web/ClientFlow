import { cookies } from "next/headers";

import { SERVER_API_BASE_URL } from "@/lib/api/config";
import { SESSION_COOKIE_NAME } from "@/lib/constants";

/**
 * Same-origin proxy for the current user's avatar.
 *
 * The backend avatar endpoint requires the session cookie, which lives on the
 * frontend origin. Proxying keeps the cookie out of cross-origin image
 * requests and lets the browser cache the image by URL version.
 */
export async function GET(request: Request) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionToken) {
    return new Response(null, { status: 401 });
  }

  const url = new URL(request.url);
  const version = url.searchParams.get("v") ?? "";

  const response = await fetch(`${SERVER_API_BASE_URL}/users/me/avatar`, {
    cache: "no-store",
    headers: {
      Cookie: `${SESSION_COOKIE_NAME}=${sessionToken}`,
    },
  });

  if (!response.ok) {
    return new Response(null, { status: response.status });
  }

  const body = await response.arrayBuffer();

  return new Response(body, {
    headers: {
      "Content-Type": response.headers.get("content-type") ?? "image/jpeg",
      "Cache-Control": "private, max-age=300",
      ETag: version,
    },
  });
}
