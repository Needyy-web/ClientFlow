"use client";

import { useRef } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import { statusConfig } from "@/app/config/order-status";
import type { ClientCompany } from "@/types/client";
import type { Order } from "@/types/order";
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
  const router = useRouter();
  const fieldId = (name: string) => `edit-order-${order.id}-${name}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const description = formData.get("description");
    const assigneeId = formData.get("assignee_id");
    const dueDate = formData.get("due_date");

    const orderData = {
      title: formData.get("title"),
      description: description ? description : null,
      client_company_id: Number(formData.get("client_company_id")),
      assignee_id: assigneeId ? Number(assigneeId) : null,
      status: formData.get("status"),
      due_date: dueDate ? dueDate : null,
    };

    const response = await fetch(`http://localhost:8000/orders/${order.id}`, {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });
    if (!response.ok) {
      throw new Error(`Failed to edit order: ${response.status}`);
    }
    router.refresh();
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        onClick={() => {
          dialogRef.current?.setAttribute("closedby", "any");
          dialogRef.current?.showModal();
        }}
        className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-indigo-600 px-4 text-white transition-colors duration-150 hover:bg-indigo-700"
        type="button"
      >
        Редактировать
      </button>
      <dialog
        ref={dialogRef}
        className="mx-auto my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-2xl backdrop:bg-black/50"
      >
        <div className="mb-5 border-b border-slate-200 pb-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Редактировать заказ
          </h2>
          <p className="mt-1 text-sm text-slate-500">Измените данные заказа</p>
        </div>
        <form
          key={`${order.title}|${order.description}|${order.status}|${order.client_company_id}|${order.assignee_id}|${order.due_date}`}
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("title")}
              className="text-sm font-medium text-slate-700"
            >
              Название
            </label>
            <input
              id={fieldId("title")}
              type="text"
              name="title"
              defaultValue={order.title}
              required
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("description")}
              className="text-sm font-medium text-slate-700"
            >
              Описание
            </label>
            <textarea
              id={fieldId("description")}
              name="description"
              defaultValue={order.description ?? ""}
              className="min-h-24 max-h-48 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors field-sizing-content focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("client_company_id")}
              className="text-sm font-medium text-slate-700"
            >
              Клиент
            </label>
            <select
              id={fieldId("client_company_id")}
              name="client_company_id"
              defaultValue={order.client_company_id}
              required
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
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
              className="text-sm font-medium text-slate-700"
            >
              Исполнитель
            </label>
            <select
              id={fieldId("assignee_id")}
              name="assignee_id"
              defaultValue={order.assignee_id ?? ""}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">Не назначено</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("status")}
              className="text-sm font-medium text-slate-700"
            >
              Статус
            </label>
            <select
              id={fieldId("status")}
              name="status"
              defaultValue={order.status}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            >
              {Object.entries(statusConfig).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("due_date")}
              className="text-sm font-medium text-slate-700"
            >
              Срок выполнения
            </label>
            <input
              type="date"
              id={fieldId("due_date")}
              name="due_date"
              defaultValue={order.due_date ?? ""}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div className="flex justify-end items-center gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 px-4 text-slate-700 transition-colors duration-150 hover:bg-slate-100"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 text-white transition-colors duration-150 hover:bg-indigo-700"
            >
              Сохранить
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
