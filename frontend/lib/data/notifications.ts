import { cache } from "react";

import { API_ROUTES } from "@/lib/api/endpoints";
import { serverRequest } from "@/lib/api/server";
import type { Notification } from "@/types/notification";

export function getNotifications() {
  return serverRequest<Notification[]>(API_ROUTES.notifications);
}

export const getUnreadNotifications = cache(() =>
  serverRequest<{ count: number }>(API_ROUTES.notificationsUnread),
);
