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

type MessageResponse = {
  message: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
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

export function register(
  payload: RegisterPayload,
): Promise<MessageResponse | undefined> {
  return clientRequest<MessageResponse>(API_ROUTES.auth.register, {
    method: "POST",
    body: payload,
  });
}

export function resendVerification(
  email: string,
): Promise<MessageResponse | undefined> {
  return clientRequest<MessageResponse>(API_ROUTES.auth.registerResend, {
    method: "POST",
    body: { email },
  });
}

export function confirmRegistration(
  token: string,
): Promise<{ message: string; user_id: number } | undefined> {
  return clientRequest<{ message: string; user_id: number }>(
    API_ROUTES.auth.registerConfirm,
    {
      method: "POST",
      body: { token },
    },
  );
}
