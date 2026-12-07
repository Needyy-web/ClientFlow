"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonPrimaryClass, formLabelClass, inputClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { confirmRegistration } from "@/lib/mutations/auth";

export default function VerifyEmailPage({ token }: { token: string }) {
  const { t } = useI18n();
  const router = useRouter();
  const { execute, isPending, error, errorStatus } = useApiAction();

  function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    void execute(() => confirmRegistration(token, password), {
      refresh: false,
      onSuccess: () => { router.replace(ROUTES.dashboard); router.refresh(); },
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <form onSubmit={verify} className="w-full max-w-md space-y-4 rounded-xl bg-white p-8 shadow-xl dark:bg-slate-900">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{t("auth.verifyTitle")}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t("auth.verifyPasswordHint")}</p>
        <label className={`grid gap-1.5 ${formLabelClass}`}>{t("auth.password")}
          <input name="password" type="password" autoComplete="current-password" className={inputClass} maxLength={128} required />
        </label>
        <FormError message={errorStatus === 400 ? t("auth.verifyInvalid") : error} />
        <button className={buttonPrimaryClass} type="submit" disabled={isPending}>{t(isPending ? "auth.verifyPending" : "common.confirm")}</button>
        <Link href={ROUTES.register} className="ml-3 text-sm font-medium text-indigo-700 dark:text-indigo-300">{t("auth.goRegister")}</Link>
      </form>
    </div>
  );
}
