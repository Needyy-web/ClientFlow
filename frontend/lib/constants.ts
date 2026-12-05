export const SESSION_COOKIE_NAME = "session_token";

export const ROUTES = {
  home: "/",
  login: "/login",
  dashboard: "/dashboard",
  clients: "/clients",
  orders: "/orders",
  archive: "/archive",
  employees: "/employees",
  settings: "/settings",
  settingsProfile: "/settings/profile",
  settingsSecurity: "/settings/security",
  settingsAppearance: "/settings/appearance",
  settingsOrganization: "/settings/organization",
  register: "/register",
  organizationNew: "/organizations/new",
  forgotPassword: "/forgot-password",
  verifyEmail: "/verify-email",
} as const;

export function invitationRegisterPath(token: string): string {
  return `${ROUTES.register}/${encodeURIComponent(token)}`;
}

export function verifyEmailPath(token: string): string {
  return `${ROUTES.verifyEmail}/${encodeURIComponent(token)}`;
}

export function resetPasswordPath(token: string): string {
  return `/reset-password/${encodeURIComponent(token)}`;
}

export const DATE_LOCALE = "ru-RU";
