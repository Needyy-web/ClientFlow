"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import FormError from "@/app/components/ui/FormError";
import {
  buttonPrimaryClass,
  buttonSecondaryClass,
  formLabelClass,
  inputClass,
} from "@/app/config/ui";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { formString } from "@/lib/forms";
import { register, resendVerification } from "@/lib/mutations/auth";

export default function RegisterPage() {
  const { t, language } = useI18n();
  const { execute, isPending, error } = useApiAction();
  const resend = useApiAction();
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formString(formData, "name").trim(),
      email: formString(formData, "email").trim(),
      password: formString(formData, "password"),
    };

    await execute(() => register({ ...payload, language }), {
      refresh: false,
      onSuccess: () => setSentEmail(payload.email),
    });
  }

  async function handleResend() {
    if (!sentEmail) {
      return;
    }

    setResendMessage(null);
    await resend.execute(() => resendVerification(sentEmail), {
      refresh: false,
      onSuccess: () => setResendMessage(t("auth.resendSuccess")),
    });
  }

  if (sentEmail) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl dark:bg-slate-900">
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {t("auth.checkEmailTitle")}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {t("auth.checkEmailText")}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              {sentEmail}
            </p>
          </div>

          <FormError message={resend.error} />
          {resendMessage ? (
            <p className="mt-4 text-center text-sm text-emerald-700 dark:text-emerald-400">
              {resendMessage}
            </p>
          ) : null}

          <button
            type="button"
            onClick={handleResend}
            disabled={resend.isPending}
            className={`${buttonSecondaryClass} mt-6 w-full`}
          >
            {resend.isPending ? t("common.loading") : t("auth.resend")}
          </button>
          <Link
            href={ROUTES.login}
            className="mt-4 block text-center text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {t("auth.goLogin")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl dark:bg-slate-900"
      >
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {t("auth.registerTitle")}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t("auth.registerSubtitle")}
          </p>
        </div>

        <div className="mb-4 flex flex-col gap-1.5">
          <label htmlFor="name" className={formLabelClass}>
            {t("auth.name")}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={255}
            autoComplete="name"
            className={inputClass}
          />
        </div>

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
            placeholder={t("auth.emailPlaceholder")}
            className={inputClass}
          />
        </div>

        <div className="mb-6 flex flex-col gap-1.5">
          <label htmlFor="password" className={formLabelClass}>
            {t("auth.password")}
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            className={inputClass}
          />
          <p className="text-xs text-slate-500 dark:text-slate-400">{t("auth.passwordHint")}</p>
        </div>

        <FormError message={error} />

        <button
          type="submit"
          disabled={isPending}
          className={`${buttonPrimaryClass} mt-4 w-full`}
        >
          {isPending ? t("common.loading") : t("auth.registerButton")}
        </button>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("auth.haveAccount")}{" "}
          <Link
            href={ROUTES.login}
            className="font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {t("auth.goLogin")}
          </Link>
        </p>
      </form>
    </div>
  );
}
