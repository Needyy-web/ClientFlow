"use client";

import { useState } from "react";
import Link from "next/link";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonPrimaryClass, buttonSecondaryClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { confirmEmailChange } from "@/lib/mutations/auth";

export default function ConfirmEmailPage({ token }: { token: string }) {
  const { t } = useI18n();
  const [confirmed, setConfirmed] = useState(false);
  const { execute, isPending, error, errorStatus } = useApiAction();
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <div className="w-full max-w-md space-y-4 rounded-xl bg-white p-8 text-center shadow-xl dark:bg-slate-900">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{t("auth.confirmEmailTitle")}</h1>
        {confirmed ? (
          <>
            <p role="status" className="text-sm text-slate-600 dark:text-slate-400">{t("auth.confirmEmailSuccess")}</p>
            <Link href={ROUTES.login} className={buttonSecondaryClass}>{t("auth.goLogin")}</Link>
          </>
        ) : (
          <>
            <FormError message={errorStatus === 400 ? t("auth.confirmEmailFailed") : error} />
            <button className={buttonPrimaryClass} type="button" disabled={isPending} onClick={() => {
              void execute(() => confirmEmailChange(token), { refresh: false, onSuccess: () => setConfirmed(true) });
            }}>{t(isPending ? "auth.confirmEmailPending" : "common.confirm")}</button>
          </>
        )}
      </div>
    </div>
  );
}
