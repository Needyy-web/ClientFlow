"use client";

import type { FormEvent } from "react";
import { useState } from "react";

import FormError from "@/app/components/ui/FormError";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import {
  buttonPrimaryClass,
  formLabelClass,
  inputClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { formString } from "@/lib/forms";
import { updateProfileName } from "@/lib/mutations/profile";

type ProfileNameFormProps = {
  name: string;
};

export default function ProfileNameForm({ name }: ProfileNameFormProps) {
  const { t } = useI18n();
  const { execute, isPending, error } = useApiAction();
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const nextName = formString(formData, "name").trim();

    await execute(() => updateProfileName(nextName), {
      onSuccess: () => setMessage(t("common.saved")),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <label htmlFor="profile-name" className={formLabelClass}>
        {t("settings.displayName")}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="profile-name"
          name="name"
          type="text"
          required
          maxLength={255}
          defaultValue={name}
          autoComplete="name"
          className={`${inputClass} sm:max-w-sm`}
        />
        <button
          type="submit"
          className={buttonPrimaryClass}
          disabled={isPending}
        >
          {isPending ? t("common.saving") : t("common.save")}
        </button>
      </div>
      <FormError message={error} />
      {message ? (
        <p className="text-sm text-emerald-700 dark:text-emerald-400" role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
