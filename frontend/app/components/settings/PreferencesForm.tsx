"use client";

import type { FormEvent } from "react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonPrimaryClass, formLabelClass, inputClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { updatePreferences, type DateFormat, type Language } from "@/lib/mutations/preferences";
import type { User } from "@/types/user";

const dates = ["DD.MM.YYYY", "MM/DD/YYYY", "YYYY-MM-DD"] as const;

export default function PreferencesForm({ user }: { user: User }) {
  const { t } = useI18n();
  const { execute, error, isPending } = useApiAction();

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    void execute(() => updatePreferences({
      language: fields.get("language") as Language,
      date_format: fields.get("date_format") as DateFormat,
      notify_email: fields.has("notify_email"),
      notify_in_app: fields.has("notify_in_app"),
    }));
  }

  return <form onSubmit={save} className="mt-5 space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
    <div className="grid gap-4 sm:grid-cols-2">
      <label className={formLabelClass}>{t("settings.language")}
        <select name="language" defaultValue={user.language ?? "ru"} className={`${inputClass} mt-1`}>
          <option value="ru">{t("settings.languageRu")}</option>
          <option value="en">{t("settings.languageEn")}</option>
        </select>
      </label>
      <label className={formLabelClass}>{t("settings.dateFormat")}
        <select name="date_format" defaultValue={user.date_format ?? dates[0]} className={`${inputClass} mt-1`}>
          {dates.map((date) => <option key={date}>{date}</option>)}
        </select>
      </label>
    </div>
    <label className={`flex items-center gap-2 ${formLabelClass}`}><input type="checkbox" name="notify_email" defaultChecked={user.notify_email ?? true} />{t("settings.notificationsEmail")}</label>
    <label className={`flex items-center gap-2 ${formLabelClass}`}><input type="checkbox" name="notify_in_app" defaultChecked={user.notify_in_app ?? true} />{t("settings.notificationsInApp")}</label>
    <FormError message={error} />
    <button type="submit" className={buttonPrimaryClass} disabled={isPending}>{t(isPending ? "common.saving" : "common.save")}</button>
  </form>;
}
