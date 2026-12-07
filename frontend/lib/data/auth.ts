import { cache } from "react";

import type { User } from "@/types/user";

import { API_ROUTES } from "../api/endpoints";
import { serverRequest, serverRequestOptional } from "../api/server";

export const getCurrentUser = cache(() =>
  serverRequest<User>(API_ROUTES.auth.me),
);

export function getCurrentUserOptional(): Promise<User | null> {
  return serverRequestOptional<User>(API_ROUTES.auth.me);
}
