"use client";

import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { useId, useRef } from "react";
import type { FormEvent } from "react";

import FormError from "@/app/components/ui/FormError";
import { statusConfig } from "@/app/config/order-status";
import {
  buttonPrimaryClass,
  buttonSecondaryClass,
  dialogClass,
  formLabelClass,
  inputClass,
  textareaClass,
} from "@/app/config/ui";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import { useApiAction } from "@/app/hooks/use-api-action";
import {
  formString,
  optionalFormNumber,
  optionalFormString,
} from "@/lib/forms";
import { createOrder } from "@/lib/mutations/orders";
import type { ClientCompany } from "@/types/client";
import type { OrderStatus } from "@/types/order";
import type { User } from "@/types/user";

type OrderProps = {
  users: User[];
  clients: ClientCompany[];
  label?: string;
};

export default function AddOrderButton({
  users,
  clients,
  label,
}: OrderProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const { t } = useI18n();
  const { execute, isPending, error, clearError } = useApiAction();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      title: formString(formData, "title"),
      description: optionalFormString(formData, "description"),
      due_date: optionalFormString(formData, "deadline"),
      status: formString(formData, "status") as OrderStatus,
      assignee_id: optionalFormNumber(formData, "assignee_id"),
      client_company_id: Number(formString(formData, "client_company_id")),
    };

    await execute(() => createOrder(payload), {
      onSuccess: () => { dialogRef.current?.close(); form.reset(); },
    });
  }

  if (clients.length === 0) {
    return <Link href={ROUTES.clients} className={buttonSecondaryClass}>{t("client.add")}</Link>;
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
        {label ?? t("dashboard.newOrder")}
      </button>
      <dialog ref={dialogRef} className={dialogClass} aria-labelledby={`${dialogId}-title`}>
        <div className="mb-5 border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 id={`${dialogId}-title`} className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            {t("dashboard.newOrder")}
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${dialogId}-title`} className={formLabelClass}>
              {t("order.title")}
            </label>
            <input
              id={`${dialogId}-title`}
              type="text"
              name="title"
              className={inputClass}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${dialogId}-description`} className={formLabelClass}>
              {t("order.description")}
            </label>
            <textarea
              id={`${dialogId}-description`}
              name="description"
              className={textareaClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${dialogId}-status`} className={formLabelClass}>
              {t("order.status")}
            </label>
            <select id={`${dialogId}-status`} name="status" className={inputClass}>
              {Object.keys(statusConfig).map((key) => (
                <option key={key} value={key}>
                  {t(`order.status.${key as OrderStatus}`)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${dialogId}-assignee_id`} className={formLabelClass}>
              {t("order.assignee")}
            </label>
            <select id={`${dialogId}-assignee_id`} name="assignee_id" className={inputClass}>
              <option value="">{t("order.unassigned")}</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${dialogId}-client_company_id`} className={formLabelClass}>
              {t("order.company")}
            </label>
            <select
              id={`${dialogId}-client_company_id`}
              name="client_company_id"
              required
              className={inputClass}
            >
              <option value=""></option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${dialogId}-deadline`} className={formLabelClass}>
              {t("order.dueDate")}
            </label>
            <input
              id={`${dialogId}-deadline`}
              type="date"
              name="deadline"
              className={inputClass}
            />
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
