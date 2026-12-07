"use client";

import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonPrimaryClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { loginToDemo } from "@/lib/mutations/auth";

export default function DemoLoginButton({ className = "" }: { className?: string }) {
  const router = useRouter();
  const { t } = useI18n();
  const { execute, isPending, error } = useApiAction();

  return <div>
    <button
      type="button"
      className={`${buttonPrimaryClass} ${className}`}
      disabled={isPending}
      onClick={() => void execute(loginToDemo, {
        refresh: false,
        onSuccess: () => {
          router.replace(ROUTES.dashboard);
          router.refresh();
        },
      })}
    >
      {t(isPending ? "common.loading" : "auth.tryDemo")}
    </button>
    <FormError message={error} />
  </div>;
}
