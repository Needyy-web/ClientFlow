import { getDictionary, type Language, type TranslationKey } from "@/lib/i18n";

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function readApiError(response: Response): Promise<string> {
  try {
    const payload: unknown = await response.json();

    if (
      typeof payload === "object" &&
      payload !== null &&
      "detail" in payload
    ) {
      const detail = payload.detail;

      if (typeof detail === "string") {
        return detail;
      }

      if (Array.isArray(detail)) {
        const messages = detail
          .map((item) => {
            if (
              typeof item === "object" &&
              item !== null &&
              "msg" in item &&
              typeof item.msg === "string"
            ) {
              return item.msg;
            }
            return null;
          })
          .filter((message): message is string => message !== null);

        if (messages.length > 0) {
          return messages.join("; ");
        }
      }
    }
  } catch {
    // FastAPI обычно возвращает JSON; если тело другое, показываем статус.
  }

  return response.statusText || `Ошибка запроса (${response.status})`;
}

const ERROR_LABELS: Record<string, TranslationKey> = {
  "Company has linked orders": "client.linkedOrders",
  "Order has linked records": "error.orderLinked",
  "Email already registered": "error.emailRegistered",
  "Email already in use": "error.emailTaken",
  "Password is incorrect": "error.password",
  "Current password is incorrect": "error.password",
  "Transfer ownership or delete the organization before deleting the owner account": "error.deleteOwner",
  "Email delivery is not configured": "error.emailDelivery",
  "Token is invalid or expired": "auth.verifyFailed",
  "Email is not verified": "auth.emailNotVerified",
};

const STATUS_LABELS: Record<number, TranslationKey> = {
  400: "error.invalidInput",
  403: "error.forbidden",
  404: "error.notFound",
  409: "error.conflict",
  422: "error.invalidInput",
  429: "error.rateLimit",
};

export function getErrorMessage(error: unknown, language?: Language): string {
  const labels = getDictionary(language);
  if (error instanceof ApiError) {
    if (error.status === 401) {
      return labels[error.message === "Incorrect email or password" ? "auth.invalidCredentials" : "error.session"];
    }
    return labels[ERROR_LABELS[error.message] ?? STATUS_LABELS[error.status] ?? "error.network"];
  }
  return labels[error instanceof TypeError || error instanceof DOMException ? "error.network" : "error.generic"];
}
