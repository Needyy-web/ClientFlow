"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import DemoLoginButton from "@/app/components/auth/DemoLoginButton";
import FormError from "@/app/components/ui/FormError";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import {
  buttonPrimaryClass,
  buttonSecondaryClass,
  formLabelClass,
  inputClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { formString } from "@/lib/forms";
import { login, resendVerification } from "@/lib/mutations/auth";

export default function LoginForm({ demoMode }: { demoMode: boolean }) {
  const { t } = useI18n();
  const router = useRouter();
  const { execute, isPending, error, errorStatus } = useApiAction();
  const resend = useApiAction();
  const [email, setEmail] = useState("");
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const credentials = {
      email: formString(formData, "email").trim(),
      password: formString(formData, "password"),
    };
    setEmail(credentials.email);
    setResendMessage(null);

    await execute(() => login(credentials), {
      refresh: false,
      onSuccess: () => {
        router.push(ROUTES.dashboard);
        router.refresh();
      },
    });
  }

  async function handleResend() {
    setResendMessage(null);
    await resend.execute(() => resendVerification(email), {
      refresh: false,
      onSuccess: () => setResendMessage(t("auth.resendSuccess")),
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl dark:bg-slate-900"
      >
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {t("auth.loginTitle")}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t("auth.loginSubtitle")}
          </p>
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
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="mb-2 flex flex-col gap-1.5">
          <label htmlFor="password" className={formLabelClass}>
            {t("auth.password")}
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className={inputClass}
          />
        </div>

        {!demoMode && <div className="mb-6 text-right">
          <Link
            href={ROUTES.forgotPassword}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {t("auth.forgotPassword")}
          </Link>
        </div>}

        {!demoMode && errorStatus === 403 && error === t("auth.emailNotVerified") ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-950/60">
            <p className="text-sm text-amber-800 dark:text-amber-200">
              {t("auth.emailNotVerified")}
            </p>
            <button
              type="button"
              onClick={handleResend}
              disabled={resend.isPending || !email}
              className={`${buttonSecondaryClass} mt-3 w-full`}
            >
              {resend.isPending ? t("common.loading") : t("auth.resend")}
            </button>
            {resendMessage ? (
              <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">{resendMessage}</p>
            ) : null}
            <FormError message={resend.error} />
          </div>
        ) : (
          <FormError message={error} />
        )}

        <button
          className={`${buttonPrimaryClass} mt-4 w-full`}
          type="submit"
          disabled={isPending}
        >
          {isPending ? t("common.loading") : t("auth.loginButton")}
        </button>

        {demoMode ? (
          <div className="mt-6 space-y-2 text-center">
            <DemoLoginButton className="w-full" />
            <p className="text-sm text-slate-500 dark:text-slate-400">{t("auth.demoReadOnly")}</p>
          </div>
        ) : <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("auth.noAccount")}{" "}
          <Link
            href={ROUTES.register}
            className="font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {t("auth.goRegister")}
          </Link>
        </p>}
      </form>
    </div>
  );
}
