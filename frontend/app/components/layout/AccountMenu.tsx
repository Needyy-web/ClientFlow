"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Settings, X } from "lucide-react";

import FormError from "@/app/components/ui/FormError";
import Avatar from "@/app/components/ui/Avatar";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import {
  buttonSecondaryClass,
  dialogClass,
} from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { logout } from "@/lib/mutations/auth";
import type { User } from "@/types/user";

type AccountMenuProps = {
  user: User;
};

export default function AccountMenu({ user }: AccountMenuProps) {
  const { t } = useI18n();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { execute, isPending, error } = useApiAction();

  const roleLabel = user.role ? t(`role.${user.role}`) : t("role.none");

  async function handleLogout() {
    await execute(() => logout(), {
      refresh: false,
      onSuccess: () => {
        dialogRef.current?.close();
        router.replace(ROUTES.home);
        router.refresh();
      },
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1 text-left outline-none transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-indigo-100"
        aria-haspopup="dialog"
      >
        <Avatar
          name={user.name}
          hasAvatar={user.has_avatar}
          updatedAt={user.avatar_updated_at}
        />

        <span className="flex flex-col">
          <span className="max-w-40 truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
            {user.name}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">{roleLabel}</span>
        </span>
      </button>

      <dialog ref={dialogRef} className={dialogClass}>
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <Avatar
              name={user.name}
              hasAvatar={user.has_avatar}
              updatedAt={user.avatar_updated_at}
              size={48}
            />
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold text-slate-900 dark:text-slate-100">
                {user.name}
              </h2>
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-lg p-1 text-slate-400 dark:text-slate-500 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200"
            aria-label={t("common.close")}
          >
            <X size={18} />
          </button>
        </div>

        <dl className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">{t("settings.role")}</dt>
            <dd className="font-medium text-slate-900 dark:text-slate-100">{roleLabel}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">{t("settings.organizationName")}</dt>
            <dd className="truncate font-medium text-slate-900 dark:text-slate-100">
              {user.organization_name ?? t("settings.noOrganization")}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">{t("settings.registeredAt")}</dt>
            <dd className="font-medium text-slate-900 dark:text-slate-100">
              {formatDate(user.created_at, user.date_format)}
            </dd>
          </div>
        </dl>

        <FormError message={error} />

        <div className="mt-6 flex flex-col gap-2 border-t border-slate-200 dark:border-slate-800 pt-4">
          <Link
            href={ROUTES.settings}
            onClick={() => dialogRef.current?.close()}
            className={`${buttonSecondaryClass} w-full`}
          >
            <Settings size={16} />
            {t("settings.openSettings")}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isPending}
            className={`${buttonSecondaryClass} w-full`}
          >
            <LogOut size={16} />
            {isPending ? t("common.loading") : t("nav.logout")}
          </button>
        </div>
      </dialog>
    </>
  );
}
