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

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 401) {
      return "Неверные данные для входа или истекла сессия";
    }
    return error.message;
  }
  return "Не удалось выполнить запрос";
}
