"use client";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import type { User } from "@/types/user";

type HeaderProps = {
  user: User;
};

export default function Header({ user }: HeaderProps) {
  const { t } = useI18n();
  const roleLabel = user.role ? t(`role.${user.role}`) : t("role.none");

  return (
    <header className="flex h-16 shrink-0 items-center justify-between rounded-xl bg-white px-6 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">
        {t("nav.workspace")}
      </h2>

      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-semibold text-slate-900">
            {user.name}
          </span>
          <span className="text-xs text-slate-500">{roleLabel}</span>
        </div>
      </div>
    </header>
  );
}
