export type UserRole = "Owner" | "Admin" | "Employee";

export type User = {
  id: number;
  name: string;
  role: UserRole | null;
  email: string;
  email_verified_at: string | null;
  organization_id: number | null;
  organization_joined_at?: string | null;
  organization_name: string | null;
  created_at: string;
  deletion_requested_at?: string | null;
  has_avatar?: boolean;
  avatar_updated_at?: string | null;
  theme?: "light" | "dark";
  language?: "ru" | "en";
  date_format?: "DD.MM.YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";
  notify_email?: boolean;
  notify_in_app?: boolean;
};
