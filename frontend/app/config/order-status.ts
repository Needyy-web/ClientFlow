import type { OrderStatus } from "@/types/order";

export type StatusConfig = {
  label: string;
  className: string;
};

export const orderLabels = {
  unassigned: "Не назначен",
  noDueDate: "Не указано",
  emptyActive: "Заказов пока нет",
  emptyArchived: "Архивных заказов нет",
} as const;

export const statusConfig: Record<OrderStatus, StatusConfig> = {
  New: {
    label: "Новый",
    className:
      "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  },
  "In Progress": {
    label: "В разработке",
    className:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  },
  Completed: {
    label: "Готов",
    className:
      "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300",
  },
  Cancelled: {
    label: "Отменен",
    className:
      "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  },
};
