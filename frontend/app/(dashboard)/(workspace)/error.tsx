"use client";

import { AlertTriangle } from "lucide-react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import { buttonPrimaryClass } from "@/app/config/ui";

export default function WorkspaceError({ retry }: { error: Error; retry: () => void }) {
  const { t } = useI18n();
  return <section className="mx-auto max-w-2xl p-8 text-center">
    <AlertTriangle className="mx-auto text-amber-600" aria-hidden />
    <h2 className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">{t("error.workspace")}</h2>
    <button type="button" className={`${buttonPrimaryClass} mt-4`} onClick={retry}>{t("common.retry")}</button>
  </section>;
}
