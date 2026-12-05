import type { User } from "@/types/user";

import { clientRequest } from "../api/client";
import { API_ROUTES } from "../api/endpoints";

export type AssignableRole = "Admin" | "Employee";

export function updateUserRole(
  userId: number,
  role: AssignableRole,
): Promise<User | undefined> {
  return clientRequest<User>(API_ROUTES.userRole(userId), {
    method: "PATCH",
    body: { role },
  });
}

export function deleteUser(
  userId: number,
): Promise<{ id: number } | undefined> {
  return clientRequest<{ id: number }>(API_ROUTES.user(userId), {
    method: "DELETE",
  });
}
