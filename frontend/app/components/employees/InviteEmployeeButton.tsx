"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Check, Copy } from "lucide-react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import {
  buttonPrimaryClass,
  buttonSecondaryClass,
  dialogClass,
  formLabelClass,
  inputClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { invitationRegisterPath } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { formString } from "@/lib/forms";
import type { DateFormat } from "@/lib/mutations/preferences";
import { createInvitation } from "@/lib/mutations/invitations";
import type { InvitationCreated } from "@/types/invitation";

export default function InviteEmployeeButton({ dateFormat }: { dateFormat?: DateFormat }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { t } = useI18n();
  const { execute, isPending, error, clearError } = useApiAction();
  const [created, setCreated] = useState<InvitationCreated | null>(null);
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  function reset() {
    setCreated(null);
    setLink("");
    setCopied(false);
    setCopyError(null);
    clearError();
  }

  function openDialog() {
    reset();
    dialogRef.current?.setAttribute("closedby", "any");
    dialogRef.current?.showModal();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formString(formData, "email").trim();

    await execute(() => createInvitation({ email }), {
      onSuccess: (invitation) => {
        if (!invitation) {
          return;
        }
        setCreated(invitation);
        setLink(
          `${window.location.origin}${invitationRegisterPath(invitation.token)}`,
        );
      },
    });
  }

  async function copyLink() {
    setCopyError(null);

    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setCopyError(t("employee.inviteCopyError"));
    }
  }

  return (
    <>
      <button type="button" onClick={openDialog} className={buttonPrimaryClass}>
        {t("employee.invite")}
      </button>
      <dialog ref={dialogRef} className={dialogClass} onClose={reset}>
        <div className="mb-5 border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            {t("employee.invite")}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t(created ? "employee.inviteCopyHint" : "employee.inviteEmailHint")}
          </p>
        </div>
        {created ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 dark:bg-emerald-500/10 p-3 text-sm text-emerald-800 dark:text-emerald-300">
              {t("employee.inviteCreated", { email: created.email, date: formatDate(created.expires_at, dateFormat) })}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="invitation-link" className={formLabelClass}>
                {t("employee.inviteLink")}
              </label>
              <input
                id="invitation-link"
                type="text"
                readOnly
                value={link}
                onFocus={(event) => event.currentTarget.select()}
                className={inputClass}
              />
            </div>
            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
              {t("employee.inviteOnce")}
            </p>
            {copied ? (
              <p className="flex items-center gap-1.5 text-sm text-emerald-700 dark:text-emerald-400">
                <Check size={16} strokeWidth={1.8} />
                {t("employee.inviteCopied")}
              </p>
            ) : null}
            <FormError message={copyError} />
            <div className="flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className={buttonSecondaryClass}
              >
                {t("common.close")}
              </button>
              <button
                type="button"
                onClick={copyLink}
                className={buttonPrimaryClass}
              >
                <Copy size={16} strokeWidth={1.8} />
                {t("employee.inviteCopy")}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="invite-email" className={formLabelClass}>
                {t("employee.inviteEmail")}
              </label>
              <input
                id="invite-email"
                name="email"
                type="email"
                required
                className={inputClass}
              />
              <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                {t("employee.inviteRules")}
              </p>
            </div>
            <FormError message={error} />
            <div className="flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className={buttonSecondaryClass}
              >
                {t("common.cancel")}
              </button>
              <button
                type="submit"
                disabled={isPending}
                className={buttonPrimaryClass}
              >
                {t(isPending ? "common.loading" : "employee.inviteCreate")}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
