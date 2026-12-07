"use client";

import Link from "next/link";
import { useState } from "react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import ArchiveOrderButton from "@/app/components/orders/ArchiveOrderButton";
import DeleteOrderButton from "@/app/components/orders/DeleteOrderButton";
import EditOrderButton from "@/app/components/orders/EditOrderButton";
import TablePagination, { useTablePagination } from "@/app/components/ui/TablePagination";
import { statusConfig } from "@/app/config/order-status";
import { inputClass, tableCellClass, tableHeaderCellClass, tableWrapperClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import type { DateFormat } from "@/lib/mutations/preferences";
import type { ClientCompany } from "@/types/client";
import type { Order, OrderStatus } from "@/types/order";
import type { User } from "@/types/user";

type OrdersTableProps = {
  orders: Order[];
  initialStatus?: string;
  initialClient?: string;
  initialOverdue?: boolean;
  initialOpen?: boolean;
  dateFormat?: DateFormat;
  readOnly?: boolean;
} & ({
  mode: "active";
  users: User[];
  clients: ClientCompany[];
} | {
  mode: "archived";
  canDelete: boolean;
});

const states = Object.keys(statusConfig) as OrderStatus[];

export default function OrdersTable(props: OrdersTableProps) {
  const { t } = useI18n();
  const { orders, dateFormat } = props;
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(states.includes(props.initialStatus as OrderStatus) ? props.initialStatus : "");
  const [client, setClient] = useState(props.initialClient ?? "");
  const [open, setOpen] = useState(props.initialOpen ?? false);
  const [overdue, setOverdue] = useState(props.initialOverdue ?? false);
  const companies = new Map(orders.map((order) => [String(order.client_company_id), order.client_company_name]));
  const today = new Date().toISOString().slice(0, 10);
  const search = query.trim().toLowerCase();
  const filtered = orders.filter((order) =>
    (!status || order.status === status)
    && (!open || order.status === "New" || order.status === "In Progress")
    && (!client || String(order.client_company_id) === client)
    && (!overdue || (order.due_date !== null && order.due_date < today && (order.status === "New" || order.status === "In Progress")))
    && [order.title, order.client_company_name, order.assignee_name].some((field) => field?.toLowerCase().includes(search)),
  );
  const pagination = useTablePagination(filtered);
  const headers = [t("nav.orders"), t("order.status"), t("order.assignee"), t("order.company"), t("order.createdAt"), t("order.dueDate")];
  if (!props.readOnly) headers.push(t("common.actions"));

  return (
    <div className={tableWrapperClass}>
      <div className="flex flex-wrap items-center gap-3 p-4">
        <input type="search" className={`${inputClass} sm:max-w-[22rem]`} aria-label={t("order.search")} placeholder={t("order.search")} value={query} onChange={(event) => { setQuery(event.target.value); pagination.setPage(1); }} />
        <select className={`${inputClass} sm:w-auto`} aria-label={t("order.status")} value={status ?? ""} onChange={(event) => { setStatus(event.target.value); setOpen(false); pagination.setPage(1); }}>
          <option value="">{t("order.allStatuses")}</option>
          {states.map((state) => <option key={state} value={state}>{t(`order.status.${state}`)}</option>)}
        </select>
        {open && <button className="rounded-md px-2 py-1 text-sm text-indigo-700 underline dark:text-indigo-300" type="button" onClick={() => { setOpen(false); pagination.setPage(1); }}>{t("dashboard.activeOrders")} ×</button>}
        {client && <button className="rounded-md px-2 py-1 text-sm text-indigo-700 underline dark:text-indigo-300" type="button" onClick={() => { setClient(""); pagination.setPage(1); }}>{t("order.company")} · {companies.get(client) ?? client} ×</button>}
        {props.mode === "active" && <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input type="checkbox" checked={overdue} onChange={(event) => { setOverdue(event.target.checked); pagination.setPage(1); }} />
          {t("dashboard.overdue")}
        </label>}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px]">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>{headers.map((header) => <th scope="col" key={header} className={tableHeaderCellClass}>{header}</th>)}</tr>
          </thead>
          <tbody>
            {pagination.items.map((order) => <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
              <td className={tableCellClass}><Link className="font-medium text-indigo-700 hover:underline dark:text-indigo-300" href={`${ROUTES.orders}/${order.id}`}>{order.title}</Link></td>
              <td className={tableCellClass}><span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${statusConfig[order.status].className}`}>{t(`order.status.${order.status}`)}</span></td>
              <td className={tableCellClass}>{order.assignee_name ?? t("order.unassigned")}</td>
              <td className={tableCellClass}><Link className="hover:underline" href={`${ROUTES.clients}/${order.client_company_id}`}>{order.client_company_name}</Link></td>
              <td className={tableCellClass}>{formatDate(order.created_at, dateFormat)}</td>
              <td className={tableCellClass}>{order.due_date ? formatDate(order.due_date, dateFormat) : "—"}</td>
              {!props.readOnly && <td className={tableCellClass}><div className="flex flex-wrap items-start gap-2">
                {props.mode === "active" && <EditOrderButton order={order} clients={props.clients} users={props.users} />}
                <ArchiveOrderButton orderId={order.id} isArchived={props.mode === "archived"} />
                {props.mode === "archived" && props.canDelete && <DeleteOrderButton orderId={order.id} />}
              </div></td>}
            </tr>)}
            {!filtered.length && <tr><td colSpan={headers.length} className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">{t(orders.length ? "common.noMatches" : props.mode === "archived" ? "order.emptyArchive" : "dashboard.noOrders")}</td></tr>}
          </tbody>
        </table>
      </div>
      <TablePagination {...pagination} />
    </div>
  );
}
