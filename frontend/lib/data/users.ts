import type { User } from "@/types/user";

import { API_ROUTES } from "../api/endpoints";
import { serverRequest } from "../api/server";

export function getUsers(): Promise<User[]> {
  return serverRequest<User[]>(API_ROUTES.users);
}
