"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { getErrorMessage } from "@/lib/api/errors";

type ExecuteOptions<T> = {
  refresh?: boolean;
  onSuccess?: (result: T) => void;
};

export function useApiAction() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function execute<T>(
    action: () => Promise<T>,
    { refresh = true, onSuccess }: ExecuteOptions<T> = {},
  ): Promise<T | undefined> {
    if (isPending) {
      return undefined;
    }

    setIsPending(true);
    setError(null);

    try {
      const result = await action();
      onSuccess?.(result);
      if (refresh) {
        router.refresh();
      }
      return result;
    } catch (cause) {
      setError(getErrorMessage(cause));
      return undefined;
    } finally {
      setIsPending(false);
    }
  }

  function clearError() {
    setError(null);
  }

  return { execute, isPending, error, clearError };
}
