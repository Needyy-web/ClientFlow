"use client";

import { useRef } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import { statusConfig } from "@/app/config/order-status";
import type { ClientCompany } from "@/types/client";
import type { User } from "@/types/user";

type OrderProps = {
  users: User[];
  clients: ClientCompany[];
};

export default function AddOrderButton({ users, clients }: OrderProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = formData.get("title");
    const description = formData.get("description");
    const deadline = formData.get("deadline");
    const status = formData.get("status");
    const assigneeId = formData.get("assignee_id");
    const clientCompanyId = formData.get("client_company_id");

    const ordersData = {
      title: title,
      description: description ? description : null,
      due_date: deadline ? deadline : null,
      status: status,
      assignee_id: assigneeId ? Number(assigneeId) : null,
      client_company_id: Number(clientCompanyId),
    };

    const response = await fetch("http://localhost:8000/orders", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(ordersData),
    });
    if (!response.ok) {
      throw new Error(`Failed to add order with id ${response.status}`);
    }
    const order = await response.json();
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
      >
        + Добавить заказ
      </button>
      <dialog
        ref={dialogRef}
        className="mx-auto my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-2xl backdrop:bg-black/50"
      >
        <div className="mb-5 border-b border-slate-200 pb-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Добавить заказ
          </h2>
          <p className="mt-1 text-sm text-slate-500">Введите данные заказа</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="title"
              className="text-sm font-medium text-slate-700"
            >
              Название заказа
            </label>
            <input
              id="title"
              type="text"
              name="title"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="description"
              className="text-sm font-medium text-slate-700"
            >
              Описание
            </label>
            <textarea
              id="description"
              name="description"
              className="min-h-24 max-h-48 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors field-sizing-content focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="status"
              className="text-sm font-medium text-slate-700"
            >
              Статус
            </label>
            <select
              id="status"
              name="status"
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
              htmlFor="assignee_id"
              className="text-sm font-medium text-slate-700"
            >
              Имя исполнителя
            </label>
            <select
              id="assignee_id"
              name="assignee_id"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">Не назначен</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="client_company_id"
              className="text-sm font-medium text-slate-700"
            >
              Название компании-клиента
            </label>
            <select
              id="client_company_id"
              name="client_company_id"
              required
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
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
            <label
              htmlFor="deadline"
              className="text-sm font-medium text-slate-700"
            >
              Дедлайн
            </label>
            <input
              id="deadline"
              type="date"
              name="deadline"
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
              Создать заказ
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
