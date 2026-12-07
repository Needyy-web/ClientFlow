"use client";

import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonDangerClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { deleteOrder } from "@/lib/mutations/orders";

export default function DeleteOrderButton({ orderId, returnToArchive = false }: { orderId: number; returnToArchive?: boolean }) {
  const { t } = useI18n();
  const router = useRouter();
  const { error, execute, isPending } = useApiAction();
  return <div>
    <button type="button" className={buttonDangerClass} disabled={isPending} onClick={() => {
      if (window.confirm(t("order.deleteConfirm"))) {
        void execute(() => deleteOrder(orderId), {
          onSuccess: returnToArchive ? () => router.replace(ROUTES.archive) : undefined,
        });
      }
    }}>{t("common.delete")}</button>
    <FormError message={error} />
  </div>;
}
