"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import FormError from "@/app/components/ui/FormError";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import {
  buttonPrimaryClass,
  formLabelClass,
  inputClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { formString } from "@/lib/forms";
import { createOrganization } from "@/lib/mutations/organizations";

export default function NewOrganizationPage() {
  const { t } = useI18n();
  const router = useRouter();
  const { execute, isPending, error } = useApiAction();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formString(formData, "name").trim();

    await execute(() => createOrganization(name), {
      refresh: false,
      onSuccess: () => {
        router.push(ROUTES.dashboard);
        router.refresh();
      },
    });
  }

  return (
    <div className="mx-auto w-full max-w-2xl p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
          {t("organization.newTitle")}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t("organization.newDescription")}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm"
      >
        <label htmlFor="name" className={formLabelClass}>
          {t("organization.name")}
        </label>
        <input
          id="name"
          name="name"
          required
          maxLength={255}
          autoFocus
          placeholder={t("organization.namePlaceholder")}
          className={`${inputClass} mt-2`}
        />

        <FormError message={error} />

        <button
          type="submit"
          disabled={isPending}
          className={`${buttonPrimaryClass} mt-6`}
        >
          {isPending ? t("common.loading") : t("organization.create")}
        </button>
      </form>
    </div>
  );
}
