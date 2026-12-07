"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { useApiAction } from "@/app/hooks/use-api-action";
import {
  updateUserRole,
  type AssignableRole,
} from "@/lib/mutations/users";

type UserRoleSelectProps = {
  userId: number;
  initialRole: AssignableRole;
};

const roleOptions: AssignableRole[] = ["Admin", "Employee"];

export default function UserRoleSelect({
  userId,
  initialRole,
}: UserRoleSelectProps) {
  const { t } = useI18n();
  const { execute, isPending, error } = useApiAction();
  const [role, setRole] = useState<AssignableRole>(initialRole);

  async function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextRole = event.target.value as AssignableRole;

    if (nextRole === role) {
      return;
    }

    const previousRole = role;
    setRole(nextRole);

    const result = await execute(() => updateUserRole(userId, nextRole));

    if (result === undefined) {
      setRole(previousRole);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <select
        value={role}
        onChange={handleChange}
        disabled={isPending}
        aria-label={t("settings.role")}
        className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 text-sm text-slate-900 dark:text-slate-100 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {roleOptions.map((option) => (
          <option key={option} value={option}>
            {t(`role.${option}`)}
          </option>
        ))}
      </select>
      {error ? <FormError message={error} /> : null}
    </div>
  );
}
