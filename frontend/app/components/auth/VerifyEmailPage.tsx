"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import { buttonSecondaryClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { confirmRegistration } from "@/lib/mutations/auth";

export default function VerifyEmailPage({ token }: { token: string }) {
  const { t } = useI18n();
  const router = useRouter();
  const started = useRef(false);
  const [status, setStatus] = useState<"pending" | "success" | "error">(
    "pending",
  );

  useEffect(() => {
    if (started.current) {
      return;
    }
    started.current = true;

    confirmRegistration(token)
      .then(() => {
        setStatus("success");
        router.replace(ROUTES.dashboard);
        router.refresh();
      })
      .catch(() => setStatus("error"));
  }, [router, token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-xl">
        <h1 className="text-2xl font-semibold text-slate-900">
          {t("auth.verifyTitle")}
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          {status === "pending"
            ? t("auth.verifyPending")
            : status === "success"
              ? t("auth.verifySuccess")
              : t("auth.verifyFailed")}
        </p>

        {status === "error" ? (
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
