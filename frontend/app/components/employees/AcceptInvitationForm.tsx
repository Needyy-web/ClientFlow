"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import {
  buttonPrimaryClass,
  formLabelClass,
  inputClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { formString } from "@/lib/forms";
import { acceptInvitation } from "@/lib/mutations/invitations";

type AcceptInvitationFormProps = {
  token: string;
  email: string;
};

export default function AcceptInvitationForm({
  token,
  email,
}: AcceptInvitationFormProps) {
  const { t, language } = useI18n();
  const router = useRouter();
  const { execute, isPending, error } = useApiAction();
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formString(formData, "name").trim();
    const password = formString(formData, "password");
    const confirmPassword = formString(formData, "confirm-password");

    setFormError(null);

    if (password !== confirmPassword) {
      setFormError(t("auth.passwordMismatch"));
      return;
    }

    await execute(() => acceptInvitation(token, { name, password, language }), {
      refresh: false,
      onSuccess: () => { router.replace(ROUTES.dashboard); router.refresh(); },
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className={formLabelClass}>
          Email
        </label>
        <input
          id="email"
          type="email"
          readOnly
          value={email}
          className={`${inputClass} bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400`}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className={formLabelClass}>
          {t("auth.name")}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className={formLabelClass}>
          {t("auth.password")}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          minLength={8}
          required
          className={inputClass}
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">{t("auth.passwordHint")}</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirm-password" className={formLabelClass}>
          {t("auth.passwordRepeat")}
        </label>
        <input
          id="confirm-password"
          name="confirm-password"
          type="password"
          minLength={8}
          required
          className={inputClass}
        />
      </div>
      <FormError message={formError ?? error} />
      <button
        type="submit"
        disabled={isPending}
        className={`${buttonPrimaryClass} mt-2 w-full`}
      >
        {t(isPending ? "common.loading" : "auth.registerButton")}
      </button>
    </form>
  );
}
