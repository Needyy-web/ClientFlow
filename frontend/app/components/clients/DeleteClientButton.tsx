"use client";

import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonDangerClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { deleteClientCompany } from "@/lib/mutations/clients";
import type { ClientCompany } from "@/types/client";

export default function DeleteClientButton({ company }: { company: ClientCompany }) {
  const { t } = useI18n();
  const router = useRouter();
  const { execute, error, errorStatus, isPending } = useApiAction();
  return (
    <div>
      <button className={buttonDangerClass} type="button" disabled={isPending} onClick={() => {
        if (window.confirm(t("client.deleteConfirm", { name: company.name }))) {
          void execute(() => deleteClientCompany(company.id), {
            refresh: false,
            onSuccess: () => { router.replace(ROUTES.clients); router.refresh(); },
          });
        }
      }}>{t("common.delete")}</button>
      <FormError message={errorStatus === 409 ? t("client.linkedOrders") : error} />
    </div>
  );
}
