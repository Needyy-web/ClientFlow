import { API_ROUTES } from "../api/endpoints";
import { clientRequest, clientUpload } from "../api/client";

export type ProfileUser = {
  id: number;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Employee" | null;
  organization_id: number | null;
  email_verified_at: string | null;
  created_at: string;
  has_avatar: boolean;
  avatar_updated_at: string | null;
};

export function updateProfileName(name: string) {
  return clientRequest<ProfileUser>(API_ROUTES.userMe, {
    method: "PATCH",
    body: { name },
  });
}

export function uploadAvatar(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return clientUpload<{ has_avatar: boolean; avatar_updated_at: string }>(
    API_ROUTES.userAvatar,
    formData,
  );
}

export function deleteAvatar() {
  return clientRequest<{ has_avatar: boolean }>(API_ROUTES.userAvatar, {
    method: "DELETE",
  });
}

export function deleteAccount(password: string) {
  return clientRequest<{ message: string }>(API_ROUTES.userMe, {
    method: "DELETE",
    body: { password },
  });
}
