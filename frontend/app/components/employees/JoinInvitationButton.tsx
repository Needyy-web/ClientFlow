"use client";

import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonPrimaryClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { joinInvitation } from "@/lib/mutations/invitations";

export default function JoinInvitationButton({ token }: { token: string }) {
  const { t } = useI18n();
  const router = useRouter();
  const { execute, isPending, error } = useApiAction();
  return <div className="space-y-2">
    <FormError message={error} />
    <button type="button" className={buttonPrimaryClass} disabled={isPending} onClick={() => {
      void execute(() => joinInvitation(token), {
        refresh: false,
        onSuccess: () => { router.replace(ROUTES.dashboard); router.refresh(); },
      });
    }}>{t("auth.joinInvitation")}</button>
  </div>;
}
