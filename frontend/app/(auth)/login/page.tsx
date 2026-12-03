"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import FormError from "@/app/components/ui/FormError";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { formString } from "@/lib/forms";
import { login } from "@/lib/mutations/auth";

export default function Login() {
  const router = useRouter();
  const { execute, isPending, error } = useApiAction();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formString(formData, "email");
    const password = formString(formData, "password");

    await execute(() => login({ email, password }), {
      refresh: false,
      onSuccess: () => router.push(ROUTES.clients),
    });
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md rounded-xl p-8 shadow-xl"
      >
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">
            Вход в аккаунт
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Войдите в рабочее пространство ClientFlow
          </p>
        </div>
        <div className="flex flex-col gap-1.5 mb-4">
          <label
            htmlFor="email"
            className="text-sm font-medium text-slate-700"
          >
            Логин
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full h-11 border border-slate-300 rounded-lg bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
        <div className="flex flex-col gap-1.5 mb-6">
          <label
            htmlFor="password"
            className="text-sm font-medium text-slate-700"
          >
            Пароль
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full h-11 border border-slate-300 rounded-lg bg-white px-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
        <FormError message={error} />
        <button
          className="mt-4 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Вход..." : "Войти"}
        </button>
      </form>
    </div>
  );
}
