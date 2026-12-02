"use client";

import { useRef } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AddClientButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const companyName = formData.get("company-name");
    const contactName = formData.get("contact-name");
    const email = formData.get("email");
    const tel = formData.get("tel");
    const notes = formData.get("notes");

    const clientData = {
      name: companyName,
      contact_name: contactName,
      email: email,
      phone: tel,
      notes: notes,
    };

    const response = await fetch("http://localhost:8000/client_companies", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(clientData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    router.refresh();
    dialogRef.current?.close();
    console.log(data);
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
        + Добавить клиента
      </button>
      <dialog
        ref={dialogRef}
        className="mx-auto my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-2xl backdrop:bg-black/50"
      >
        <div className="mb-5 border-b border-slate-200 pb-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Добавить клиента
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Введите данные клиентской компании
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="company-name"
              className="text-sm font-medium text-slate-700"
            >
              Название компании
            </label>
            <input
              id="company-name"
              type="text"
              name="company-name"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="text-sm font-medium text-slate-700"
            >
              Контактное лицо
            </label>
            <input
              id="contact-name"
              type="text"
              name="contact-name"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              Электронная почта
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tel" className="text-sm font-medium text-slate-700">
              Телефон
            </label>
            <input
              id="tel"
              type="tel"
              name="tel"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="notes"
              className="text-sm font-medium text-slate-700"
            >
              Примечания
            </label>
            <textarea
              id="notes"
              name="notes"
              className="min-h-24 max-h-48 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors field-sizing-content focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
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
              Создать клиента
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
