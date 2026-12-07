"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import { buttonSecondaryClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { confirmEmailChange } from "@/lib/mutations/auth";

export default function ConfirmEmailPage({ token }: { token: string }) {
  const { t } = useI18n();
  const started = useRef(false);
  const [status, setStatus] = useState<"pending" | "success" | "error">(
    "pending",
  );

  useEffect(() => {
    if (started.current) {
      return;
    }
    started.current = true;

    confirmEmailChange(token)
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }, [token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-xl dark:bg-slate-900">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          {t("auth.confirmEmailTitle")}
        </h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          {status === "pending"
            ? t("auth.confirmEmailPending")
            : status === "success"
              ? t("auth.confirmEmailSuccess")
              : t("auth.confirmEmailFailed")}
        </p>

        {status !== "pending" ? (
          <Link
            href={ROUTES.login}
            className={`${buttonSecondaryClass} mt-6`}
          >
            {t("auth.goLogin")}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
