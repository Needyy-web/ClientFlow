"use client";

import { useRef } from "react";
import { Trash2 } from "lucide-react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import {
  buttonDangerClass,
  buttonSecondaryClass,
  dialogClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { deleteUser } from "@/lib/mutations/users";

type DeleteUserButtonProps = {
  userId: number;
  userName: string;
};

export default function DeleteUserButton({
  userId,
  userName,
}: DeleteUserButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { t } = useI18n();
  const { execute, isPending, error, clearError } = useApiAction();

  function openDialog() {
    clearError();
    dialogRef.current?.setAttribute("closedby", "any");
    dialogRef.current?.showModal();
  }

  async function handleDelete() {
    await execute(() => deleteUser(userId), {
      onSuccess: () => dialogRef.current?.close(),
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className={buttonDangerClass}
      >
        <Trash2 size={16} strokeWidth={1.8} />
        {t("common.delete")}
      </button>
      <dialog ref={dialogRef} className={dialogClass}>
        <div className="mb-5 border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            {t("employee.deleteTitle")}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t("employee.deleteConfirm", { name: userName })}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
            {t("employee.deleteHelp")}
          </p>
          <FormError message={error} />
          <div className="flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={buttonSecondaryClass}
            >
              {t("common.cancel")}
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={isPending}
              className={buttonDangerClass}
            >
              <Trash2 size={16} strokeWidth={1.8} />
              {t(isPending ? "common.loading" : "common.delete")}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
