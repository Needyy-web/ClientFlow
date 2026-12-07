import type { Language } from "@/lib/i18n";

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
  language?: Language;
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

export function loginToDemo(): Promise<LoginResponse | undefined> {
  return clientRequest<LoginResponse>(API_ROUTES.auth.demoLogin, { method: "POST" });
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
  password: string,
): Promise<{ message: string; user_id: number } | undefined> {
  return clientRequest<{ message: string; user_id: number }>(
    API_ROUTES.auth.registerConfirm,
    {
      method: "POST",
      body: { token, password },
    },
  );
}

export function requestPasswordReset(
  email: string,
): Promise<MessageResponse | undefined> {
  return clientRequest<MessageResponse>(API_ROUTES.auth.passwordResetRequest, {
    method: "POST",
    body: { email },
  });
}

export function confirmPasswordReset(
  token: string,
  newPassword: string,
): Promise<MessageResponse | undefined> {
  return clientRequest<MessageResponse>(API_ROUTES.auth.passwordResetConfirm, {
    method: "POST",
    body: { token, new_password: newPassword },
  });
}

export function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<MessageResponse | undefined> {
  return clientRequest<MessageResponse>(API_ROUTES.auth.passwordChange, {
    method: "POST",
    body: {
      current_password: currentPassword,
      new_password: newPassword,
    },
  });
}

export function checkEmailAvailability(
  email: string,
): Promise<{ email: string; available: boolean } | undefined> {
  return clientRequest<{ email: string; available: boolean }>(
    API_ROUTES.auth.emailChangeAvailability(email),
  );
}

export function requestEmailChange(
  currentPassword: string,
  newEmail: string,
): Promise<{ message: string; new_email: string } | undefined> {
  return clientRequest<{ message: string; new_email: string }>(
    API_ROUTES.auth.emailChangeRequest,
    {
      method: "POST",
      body: {
        current_password: currentPassword,
        new_email: newEmail,
      },
    },
  );
}

export function confirmEmailChange(
  token: string,
): Promise<MessageResponse | undefined> {
  return clientRequest<MessageResponse>(API_ROUTES.auth.emailChangeConfirm, {
    method: "POST",
    body: { token },
  });
}

export function logoutAll(): Promise<MessageResponse | undefined> {
  return clientRequest<MessageResponse>(API_ROUTES.auth.logoutAll, {
    method: "POST",
  });
}
