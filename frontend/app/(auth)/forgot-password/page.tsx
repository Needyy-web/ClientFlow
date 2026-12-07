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
import { requestPasswordReset } from "@/lib/mutations/auth";

export default function ForgotPasswordPage() {
  const { t } = useI18n();
  const { execute, isPending, error } = useApiAction();
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formString(formData, "email").trim();

    await execute(() => requestPasswordReset(email), {
      refresh: false,
      onSuccess: () => setSent(true),
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl dark:bg-slate-900">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {t("auth.resetTitle")}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t("auth.resetSubtitle")}
          </p>
        </div>

        {sent ? (
          <div className="text-center">
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
              {t("auth.resetSent")}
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
              <label htmlFor="email" className={formLabelClass}>
                {t("auth.email")}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={inputClass}
              />
            </div>

            <FormError message={error} />

            <button
              type="submit"
              disabled={isPending}
              className={`${buttonPrimaryClass} mt-4 w-full`}
            >
              {isPending ? t("common.loading") : t("auth.resetButton")}
            </button>

            <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
              <Link
                href={ROUTES.login}
                className="font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                {t("auth.goLogin")}
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
