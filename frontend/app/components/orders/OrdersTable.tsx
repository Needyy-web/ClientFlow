import Link from "next/link";

import ArchiveOrderButton from "@/app/components/orders/ArchiveOrderButton";
import EditOrderButton from "@/app/components/orders/EditOrderButton";
import { orderLabels, statusConfig } from "@/app/config/order-status";
import {
  tableCellClass,
  tableHeaderCellClass,
  tableWrapperClass,
} from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { formatDate, formatDueDate } from "@/lib/format";
import type { ClientCompany } from "@/types/client";
import type { Order } from "@/types/order";
import type { User } from "@/types/user";

type ActiveOrdersTableProps = {
  mode: "active";
  orders: Order[];
  users: User[];
  clients: ClientCompany[];
};

type ArchivedOrdersTableProps = {
  mode: "archived";
  orders: Order[];
};

type OrdersTableProps = ActiveOrdersTableProps | ArchivedOrdersTableProps;

const tableHeaders = [
  "Заказ",
  "Статус заказа",
  "Имя исполнителя",
  "Имя клиента",
  "Дата создания",
  "Дедлайн",
  "Действия",
];

export default function OrdersTable(props: OrdersTableProps) {
  const { orders } = props;
  const activeProps = props.mode === "active" ? props : null;
  const emptyLabel =
    props.mode === "archived"
      ? orderLabels.emptyArchived
      : orderLabels.emptyActive;

  return (
    <div className={tableWrapperClass}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px]">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              {tableHeaders.map((header) => (
                <th key={header} className={tableHeaderCellClass}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  <td className={tableCellClass}>
                    <Link
                      className="inline-flex rounded-md px-2 py-1 font-medium text-slate-900 dark:text-slate-100 transition-colors hover:bg-indigo-50 hover:text-indigo-700 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                      href={`${ROUTES.orders}/${order.id}`}
                    >
                      {order.title}
                    </Link>
                  </td>
                  <td className={tableCellClass}>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${statusConfig[order.status].className}`}
                    >
                      {statusConfig[order.status].label}
                    </span>
                  </td>
                  <td className={tableCellClass}>
                    {order.assignee_name ?? orderLabels.unassigned}
                  </td>
                  <td className={tableCellClass}>
                    {order.client_company_name}
                  </td>
                  <td className={tableCellClass}>
                    {formatDate(order.created_at)}
                  </td>
                  <td className={tableCellClass}>
                    {formatDueDate(order.due_date)}
                  </td>
                  <td className={tableCellClass}>
                    <div className="flex flex-wrap items-center gap-2">
                      {activeProps ? (
                        <EditOrderButton
                          order={order}
                          clients={activeProps.clients}
                          users={activeProps.users}
                        />
                      ) : null}
                      <ArchiveOrderButton
                        orderId={order.id}
                        isArchived={props.mode === "archived"}
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={tableHeaders.length}
                  className="p-8 text-center text-sm text-slate-500 dark:text-slate-400"
                >
                  {emptyLabel}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
