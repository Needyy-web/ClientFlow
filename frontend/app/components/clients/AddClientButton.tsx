"use client";

import { useId, useRef } from "react";
import type { FormEvent } from "react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import type { ClientCompany } from "@/types/client";
import FormError from "@/app/components/ui/FormError";
import {
  buttonPrimaryClass,
  buttonSecondaryClass,
  dialogClass,
  formLabelClass,
  inputClass,
  textareaClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { formString, optionalFormString } from "@/lib/forms";
import { createClientCompany, updateClientCompany } from "@/lib/mutations/clients";

export default function AddClientButton({ company }: { company?: ClientCompany }) {
  const { t } = useI18n();
  const id = useId();
  const title = t(company ? "common.edit" : "client.add");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { execute, isPending, error, clearError } = useApiAction();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formString(formData, "company-name"),
      contact_name: optionalFormString(formData, "contact-name"),
      email: optionalFormString(formData, "email"),
      phone: optionalFormString(formData, "tel"),
      notes: optionalFormString(formData, "notes"),
    };

    await execute(() => company ? updateClientCompany(company.id, payload) : createClientCompany(payload), {
      onSuccess: () => {
        dialogRef.current?.close();
        if (!company) form.reset();
      },
    });
  }

  return (
    <>
      <button
        onClick={() => {
          dialogRef.current?.setAttribute("closedby", "any");
          clearError();
          dialogRef.current?.showModal();
        }}
        className={buttonPrimaryClass}
        type="button"
      >
        {title}
      </button>
      <dialog ref={dialogRef} className={dialogClass} aria-labelledby={`${id}-title`}>
        <div className="mb-5 border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 id={`${id}-title`} className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-company-name`} className={formLabelClass}>
              {t("client.company")}
            </label>
            <input
              id={`${id}-company-name`}
              type="text"
              name="company-name" defaultValue={company?.name ?? ""} maxLength={255}
              className={inputClass}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-contact-name`} className={formLabelClass}>
              {t("client.contact")}
            </label>
            <input
              id={`${id}-contact-name`}
              type="text"
              name="contact-name" defaultValue={company?.contact_name ?? ""} maxLength={255}
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-email`} className={formLabelClass}>
              {t("common.email")}
            </label>
            <input
              id={`${id}-email`}
              type="email"
              name="email" defaultValue={company?.email ?? ""} maxLength={255}
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-tel`} className={formLabelClass}>
              {t("client.phone")}
            </label>
            <input id={`${id}-tel`} type="tel" name="tel" defaultValue={company?.phone ?? ""} maxLength={255} className={inputClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-notes`} className={formLabelClass}>
              {t("client.notes")}
            </label>
            <textarea id={`${id}-notes`} name="notes" defaultValue={company?.notes ?? ""} maxLength={10000} className={textareaClass} />
          </div>
          <FormError message={error} />
          <div className="flex justify-end items-center gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={buttonSecondaryClass}
            >
              {t("common.cancel")}
            </button>
            <button
              type="submit"
              className={buttonPrimaryClass}
              disabled={isPending}
            >
              {t(isPending ? "common.saving" : "common.save")}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
