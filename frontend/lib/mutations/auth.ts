import { API_ROUTES } from "../api/endpoints";
import { clientRequest } from "../api/client";

type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  message: string;
  user_id: number;
};

type LogoutResponse = {
  message: string;
};

export function login(
  payload: LoginPayload,
): Promise<LoginResponse | undefined> {
  return clientRequest<LoginResponse>(API_ROUTES.auth.login, {
    method: "POST",
    body: payload,
  });
}

export function logout(): Promise<LogoutResponse | undefined> {
  return clientRequest<LogoutResponse>(API_ROUTES.auth.logout, {
    method: "POST",
  });
}
