import { API_ROUTES } from "../api/endpoints";
import { serverRequest } from "../api/server";

export type SettingsUser = {
  id: number;
  name: string;
  email: string;
  pending_email: string | null;
  role: "Owner" | "Admin" | "Employee" | null;
  organization_id: number | null;
  email_verified_at: string | null;
  created_at: string;
  has_avatar: boolean;
  avatar_updated_at: string | null;
};

export type SettingsOrganization = {
  id: number;
  name: string;
  created_at: string;
  deletion_requested_at: string | null;
  owner: { id: number; name: string } | null;
};

export type SettingsCounts = {
  clients: number;
  orders: number;
  employees: number;
};

export type SettingsSummary = {
  user: SettingsUser;
  organization: SettingsOrganization | null;
  counts: SettingsCounts | null;
};

export function getSettings(): Promise<SettingsSummary> {
  return serverRequest<SettingsSummary>(API_ROUTES.settings);
}
