"use client";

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
import { updateOrder } from "@/lib/mutations/orders";
import type { ClientCompany } from "@/types/client";
import type { Order, OrderStatus } from "@/types/order";
import type { User } from "@/types/user";

type EditOrderButtonProps = {
  order: Order;
  clients: ClientCompany[];
  users: User[];
};

export default function EditOrderButton({
  order,
  clients,
  users,
}: EditOrderButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const { t } = useI18n();
  const { execute, isPending, error, clearError } = useApiAction();
  const fieldId = (name: string) => `edit-order-${order.id}-${name}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: formString(formData, "title"),
      description: optionalFormString(formData, "description"),
      client_company_id: Number(formString(formData, "client_company_id")),
      assignee_id: optionalFormNumber(formData, "assignee_id"),
      status: formString(formData, "status") as OrderStatus,
      due_date: optionalFormString(formData, "due_date"),
    };

    await execute(() => updateOrder(order.id, payload), {
      onSuccess: () => dialogRef.current?.close(),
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
        {t("common.edit")}
      </button>
      <dialog ref={dialogRef} className={dialogClass} aria-labelledby={`${dialogId}-title`}>
        <div className="mb-5 border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 id={`${dialogId}-title`} className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            {t("common.edit")}
          </h2>
        </div>
        <form
          key={`${order.title}|${order.description}|${order.status}|${order.client_company_id}|${order.assignee_id}|${order.due_date}`}
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor={fieldId("title")} className={formLabelClass}>
              {t("order.title")}
            </label>
            <input
              id={fieldId("title")}
              type="text"
              name="title"
              defaultValue={order.title}
              required
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={fieldId("description")} className={formLabelClass}>
              {t("order.description")}
            </label>
            <textarea
              id={fieldId("description")}
              name="description"
              defaultValue={order.description ?? ""}
              className={textareaClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("client_company_id")}
              className={formLabelClass}
            >
              {t("order.company")}
            </label>
            <select
              id={fieldId("client_company_id")}
              name="client_company_id"
              defaultValue={order.client_company_id}
              required
              className={inputClass}
            >
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("assignee_id")}
              className={formLabelClass}
            >
              {t("order.assignee")}
            </label>
            <select
              id={fieldId("assignee_id")}
              name="assignee_id"
              defaultValue={order.assignee_id ?? ""}
              className={inputClass}
            >
              <option value="">{t("order.unassigned")}</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={fieldId("status")} className={formLabelClass}>
              {t("order.status")}
            </label>
            <select
              id={fieldId("status")}
              name="status"
              defaultValue={order.status}
              className={inputClass}
            >
              {Object.keys(statusConfig).map((key) => (
                <option key={key} value={key}>
                  {t(`order.status.${key as OrderStatus}`)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={fieldId("due_date")} className={formLabelClass}>
              {t("order.dueDate")}
            </label>
            <input
              type="date"
              id={fieldId("due_date")}
              name="due_date"
              defaultValue={order.due_date ?? ""}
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
