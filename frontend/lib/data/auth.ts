import type { User } from "@/types/user";

import { API_ROUTES } from "../api/endpoints";
import { serverRequest, serverRequestOptional } from "../api/server";

export function getCurrentUser(): Promise<User> {
  return serverRequest<User>(API_ROUTES.auth.me);
}

export function getCurrentUserOptional(): Promise<User | null> {
  return serverRequestOptional<User>(API_ROUTES.auth.me);
}
