import type {Order} from "@/types/order";

export type StatusConfig = {
    label: string;
    className: string;
};
export const statusConfig: Record<Order['status'], StatusConfig> = {
    New: {
        label: 'Новый',
            className: 'bg-blue-100 text-blue-700',
    },
    'In Progress': {
        label: 'В разработке',
            className: 'bg-amber-100 text-amber-700',
    },
    Completed: {
        label: 'Готов',
            className: 'bg-green-100 text-green-700',
    },
    Cancelled: {
        label: 'Отменен',
            className: 'bg-red-100 text-red-700'
    },
};