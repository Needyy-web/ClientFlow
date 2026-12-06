"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

import { buttonPrimaryClass } from "@/app/config/ui";

type EmployeesErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function EmployeesError({
  error,
  retry,
}: EmployeesErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">
      <div className="rounded-xl border border-red-200 dark:border-red-900 bg-white dark:bg-slate-900 p-10 text-center shadow-sm">
        <AlertTriangle className="mx-auto text-red-500" size={32} />
        <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
          Не удалось загрузить сотрудников
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Проверьте соединение с сервером и попробуйте снова.
        </p>
        <button
          type="button"
          onClick={retry}
          className={`${buttonPrimaryClass} mt-6`}
        >
          Повторить
        </button>
      </div>
    </div>
  );
}
