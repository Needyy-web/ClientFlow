import type { User } from "@/types/user";

export const userRoleConfig: Record<
  NonNullable<User["role"]>,
  { label: string; className: string }
> = {
  Owner: {
    label: "Владелец",
    className:
      "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
  },
  Admin: {
    label: "Администратор",
    className:
      "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  },
  Employee: {
    label: "Сотрудник",
    className:
      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  },
};
