"use client";

import { useRef } from "react";
import type { FormEvent } from "react";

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
import { createClientCompany } from "@/lib/mutations/clients";

export default function AddClientButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { execute, isPending, error, clearError } = useApiAction();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formString(formData, "company-name"),
      contact_name: optionalFormString(formData, "contact-name"),
      email: optionalFormString(formData, "email"),
      phone: optionalFormString(formData, "tel"),
      notes: optionalFormString(formData, "notes"),
    };

    await execute(() => createClientCompany(payload), {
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
        + Добавить клиента
      </button>
      <dialog ref={dialogRef} className={dialogClass}>
        <div className="mb-5 border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Добавить клиента
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Введите данные клиентской компании
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="company-name" className={formLabelClass}>
              Название компании
            </label>
            <input
              id="company-name"
              type="text"
              name="company-name"
              className={inputClass}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className={formLabelClass}>
              Контактное лицо
            </label>
            <input
              id="contact-name"
              type="text"
              name="contact-name"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className={formLabelClass}>
              Электронная почта
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tel" className={formLabelClass}>
              Телефон
            </label>
            <input id="tel" type="tel" name="tel" className={inputClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="notes" className={formLabelClass}>
              Примечания
            </label>
            <textarea id="notes" name="notes" className={textareaClass} />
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
              {isPending ? "Сохранение..." : "Создать клиента"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
