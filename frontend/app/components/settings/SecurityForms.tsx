"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonDangerClass, buttonSecondaryClass, formLabelClass, inputClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { changePassword, logoutAll, requestEmailChange } from "@/lib/mutations/auth";
import { deleteAccount } from "@/lib/mutations/profile";

type Action = "password" | "email" | "delete";
const fieldClass = "grid gap-1.5";
const sectionClass = "space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800";

function CredentialForm({ action }: { action: Action }) {
  const { t } = useI18n();
  const router = useRouter();
  const { execute, error, isPending } = useApiAction();
  const email = action === "email";
  const deleting = action === "delete";
  const title = t(email ? "settings.emailChange" : deleting ? "settings.deleteAccount" : "settings.changePassword");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const password = String(fields.get("currentPassword"));
    const value = String(fields.get("newValue"));
    if (deleting && !window.confirm(t("settings.deleteAccountConfirm"))) return;
    void execute(async () => {
      if (email) return requestEmailChange(password, value);
      if (deleting) return deleteAccount(password);
      return changePassword(password, value);
    }, {
      refresh: email,
      onSuccess: () => {
        form.reset();
        if (!email) { router.replace(ROUTES.login); router.refresh(); }
      },
    });
  }

  return <form onSubmit={submit} className={sectionClass}>
    <h3 className="font-medium text-slate-900 dark:text-slate-100">{title}</h3>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className={`${fieldClass} ${formLabelClass}`}>{t("auth.currentPassword")}
        <input name="currentPassword" type="password" autoComplete="current-password" className={inputClass} required maxLength={128} />
      </label>
      {!deleting && <label className={`${fieldClass} ${formLabelClass}`}>{t(email ? "auth.newEmail" : "auth.newPasswordTitle")}
        <input name="newValue" className={inputClass} type={email ? "email" : "password"} autoComplete={email ? "email" : "new-password"} required minLength={email ? undefined : 8} maxLength={email ? 255 : 72} />
      </label>}
    </div>
    <FormError message={error} />
    <button type="submit" className={deleting ? buttonDangerClass : buttonSecondaryClass} disabled={isPending}>{isPending ? t("common.loading") : title}</button>
  </form>;
}

export default function SecurityForms({ pendingEmail }: { pendingEmail: string | null }) {
  const { t } = useI18n();
  const router = useRouter();
  const { execute, error, isPending } = useApiAction();
  return <div className="mt-4 space-y-5">
    {pendingEmail && <p role="status" className="break-all text-sm text-amber-800 dark:text-amber-300">{t("auth.emailChangePending")} · {pendingEmail}</p>}
    <CredentialForm action="email" />
    <CredentialForm action="password" />
    <div className={sectionClass}>
      <button type="button" className={buttonSecondaryClass} disabled={isPending} onClick={() => {
        if (window.confirm(t("settings.logoutAllConfirm"))) {
          void execute(logoutAll, { refresh: false, onSuccess: () => { router.replace(ROUTES.login); router.refresh(); } });
        }
      }}>{t("settings.logoutAll")}</button>
      <FormError message={error} />
    </div>
    <CredentialForm action="delete" />
  </div>;
}
