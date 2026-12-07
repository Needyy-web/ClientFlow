"use client";

import NotificationsLink from "@/app/components/notifications/NotificationsLink";
import AccountMenu from "@/app/components/layout/AccountMenu";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import type { User } from "@/types/user";

type HeaderProps = {
  user: User;
  unread: number;
};

export default function Header({ user, unread }: HeaderProps) {
  const { t } = useI18n();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between rounded-xl bg-white px-4 dark:bg-slate-900 sm:px-6 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
        {t("nav.workspace")}
      </h2>
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        {user.organization_id !== null && <NotificationsLink unread={unread} />}
        <AccountMenu user={user} />
      </div>
    </header>
  );
}
