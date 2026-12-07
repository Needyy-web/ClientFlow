"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import FormError from "@/app/components/ui/FormError";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import {
  buttonPrimaryClass,
  formLabelClass,
  inputClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { formString } from "@/lib/forms";
import { confirmPasswordReset } from "@/lib/mutations/auth";

export default function ResetPasswordPage({ token }: { token: string }) {
  const { t } = useI18n();
  const { execute, isPending, error } = useApiAction();
  const [localError, setLocalError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = formString(formData, "password");
    const repeat = formString(formData, "repeat");

    if (password !== repeat) {
      setLocalError(t("auth.passwordMismatch"));
      return;
    }

    setLocalError(null);
    await execute(() => confirmPasswordReset(token, password), {
      refresh: false,
      onSuccess: () => setDone(true),
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl dark:bg-slate-900">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {t("auth.newPasswordTitle")}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t("auth.passwordHint")}
          </p>
        </div>

        {done ? (
          <div className="text-center">
            <p className="text-sm leading-6 text-emerald-700 dark:text-emerald-400">
              {t("auth.passwordChanged")}
            </p>
            <Link
              href={ROUTES.login}
              className={`${buttonPrimaryClass} mt-6 w-full`}
            >
              {t("auth.goLogin")}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4 flex flex-col gap-1.5">
              <label htmlFor="password" className={formLabelClass}>
                {t("auth.newPasswordTitle")}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                className={inputClass}
              />
            </div>

            <div className="mb-4 flex flex-col gap-1.5">
              <label htmlFor="repeat" className={formLabelClass}>
                {t("auth.passwordRepeat")}
              </label>
              <input
                id="repeat"
                name="repeat"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                className={inputClass}
              />
            </div>

            <FormError message={localError ?? error} />

            <button
              type="submit"
              disabled={isPending}
              className={`${buttonPrimaryClass} mt-4 w-full`}
            >
              {isPending ? t("common.loading") : t("auth.newPasswordButton")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
