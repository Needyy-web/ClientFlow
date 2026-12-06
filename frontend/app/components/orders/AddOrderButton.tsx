"use client";

import { useRef } from "react";
import type { FormEvent } from "react";

import FormError from "@/app/components/ui/FormError";
import { orderLabels, statusConfig } from "@/app/config/order-status";
import {
  buttonPrimaryClass,
  buttonSecondaryClass,
  dialogClass,
  formLabelClass,
  inputClass,
  textareaClass,
} from "@/app/config/ui";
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
  label = "+ Добавить заказ",
}: OrderProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { execute, isPending, error, clearError } = useApiAction();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: formString(formData, "title"),
      description: optionalFormString(formData, "description"),
      due_date: optionalFormString(formData, "deadline"),
      status: formString(formData, "status") as OrderStatus,
      assignee_id: optionalFormNumber(formData, "assignee_id"),
      client_company_id: Number(formString(formData, "client_company_id")),
    };

    await execute(() => createOrder(payload), {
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
        {label}
      </button>
      <dialog ref={dialogRef} className={dialogClass}>
        <div className="mb-5 border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Добавить заказ
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Введите данные заказа</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="title" className={formLabelClass}>
              Название заказа
            </label>
            <input
              id="title"
              type="text"
              name="title"
              className={inputClass}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className={formLabelClass}>
              Описание
            </label>
            <textarea
              id="description"
              name="description"
              className={textareaClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="status" className={formLabelClass}>
              Статус
            </label>
            <select id="status" name="status" className={inputClass}>
              {Object.entries(statusConfig).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="assignee_id" className={formLabelClass}>
              Имя исполнителя
            </label>
            <select id="assignee_id" name="assignee_id" className={inputClass}>
              <option value="">{orderLabels.unassigned}</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="client_company_id" className={formLabelClass}>
              Название компании-клиента
            </label>
            <select
              id="client_company_id"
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
            <label htmlFor="deadline" className={formLabelClass}>
              Дедлайн
            </label>
            <input
              id="deadline"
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
              Отмена
            </button>
            <button
              type="submit"
              className={buttonPrimaryClass}
              disabled={isPending}
            >
              {isPending ? "Сохранение..." : "Создать заказ"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
