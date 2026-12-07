import { clientRequest } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/endpoints";

export function markNotificationRead(id: number) {
  return clientRequest<{ id: number; read_at: string }>(API_ROUTES.notificationRead(id), { method: "POST" });
}

export function markAllNotificationsRead() {
  return clientRequest<{ marked: number }>(API_ROUTES.notificationsReadAll, { method: "POST" });
}
