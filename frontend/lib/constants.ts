export const SESSION_COOKIE_NAME = "session_token";

export const ROUTES = {
  login: "/login",
  dashboard: "/dashboard",
  clients: "/clients",
  orders: "/orders",
  archive: "/archive",
  employees: "/employees",
  settings: "/settings",
  register: "/register",
} as const;

export function invitationRegisterPath(token: string): string {
  return `${ROUTES.register}/${encodeURIComponent(token)}`;
}

export const DATE_LOCALE = "ru-RU";
