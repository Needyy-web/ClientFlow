import type { User } from "@/types/user";

export const userRoleConfig: Record<
  NonNullable<User["role"]>,
  { label: string; className: string }
> = {
  Owner: {
    label: "Владелец",
    className: "bg-indigo-50 text-indigo-700",
  },
  Admin: {
    label: "Администратор",
    className: "bg-amber-50 text-amber-700",
  },
  Employee: {
    label: "Сотрудник",
    className: "bg-slate-100 text-slate-700",
  },
};
