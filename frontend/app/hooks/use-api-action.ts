"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import { ROUTES } from "@/lib/constants";
import { ApiError, getErrorMessage } from "@/lib/api/errors";

type ExecuteOptions<T> = {
  refresh?: boolean;
  onSuccess?: (result: T) => void;
};

export function useApiAction() {
  const router = useRouter();
  const pathname = usePathname();
  const { language } = useI18n();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);

  async function execute<T>(
    action: () => Promise<T>,
    { refresh = true, onSuccess }: ExecuteOptions<T> = {},
  ): Promise<T | undefined> {
    if (isPending) {
      return undefined;
    }

    setIsPending(true);
    setError(null);
    setErrorStatus(null);

    try {
      const result = await action();
      onSuccess?.(result);
      if (refresh) {
        router.refresh();
      }
      return result;
    } catch (cause) {
      setError(getErrorMessage(cause, language));
      if (
        cause instanceof ApiError && cause.status === 401 &&
        [ROUTES.dashboard, ROUTES.settings, ROUTES.clients, ROUTES.orders, ROUTES.employees, ROUTES.archive, ROUTES.notifications, ROUTES.organizationNew]
          .some((route) => pathname === route || pathname.startsWith(`${route}/`))
      ) router.replace(ROUTES.login);
      setErrorStatus(cause instanceof ApiError ? cause.status : null);
      return undefined;
    } finally {
      setIsPending(false);
    }
  }

  function clearError() {
    setError(null);
    setErrorStatus(null);
  }

  return { execute, isPending, error, errorStatus, clearError };
}
