"use client";

import AccountMenu from "@/app/components/layout/AccountMenu";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import type { User } from "@/types/user";

type HeaderProps = {
  user: User;
};

export default function Header({ user }: HeaderProps) {
  const { t } = useI18n();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between rounded-xl bg-white dark:bg-slate-900 px-6 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
        {t("nav.workspace")}
      </h2>
      <AccountMenu user={user} />
    </header>
  );
}
