"use client";

import Link from "next/link";
import { useState } from "react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import TablePagination, { useTablePagination } from "@/app/components/ui/TablePagination";
import { inputClass, tableCellClass, tableHeaderCellClass, tableWrapperClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import type { ClientCompany } from "@/types/client";

export default function ClientsTable({ clients }: { clients: ClientCompany[] }) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const filtered = clients.filter((client) =>
    [client.name, client.contact_name, client.email, client.phone].some((field) =>
      field?.toLowerCase().includes(search),
    ),
  );
  const pagination = useTablePagination(filtered);
  const headers = [t("client.company"), t("client.contact"), t("common.email"), t("client.phone")];

  return (
    <div className={tableWrapperClass}>
      <div className="p-4">
        <input type="search" className={`${inputClass} max-w-sm`} aria-label={t("client.search")} placeholder={t("client.search")} value={query} onChange={(event) => {
          setQuery(event.target.value);
          pagination.setPage(1);
        }} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px]">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>{headers.map((header) => <th scope="col" key={header} className={tableHeaderCellClass}>{header}</th>)}</tr>
          </thead>
          <tbody>
            {pagination.items.map((client) => (
              <tr key={client.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                <td className={tableCellClass}><Link className="font-medium text-indigo-700 hover:underline dark:text-indigo-300" href={`${ROUTES.clients}/${client.id}`}>{client.name}</Link></td>
                <td className={tableCellClass}>{client.contact_name ?? "—"}</td>
                <td className={tableCellClass}>{client.email ?? "—"}</td>
                <td className={tableCellClass}>{client.phone ?? "—"}</td>
              </tr>
            ))}
            {!filtered.length && <tr><td colSpan={headers.length} className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">{t(clients.length ? "common.noMatches" : "client.empty")}</td></tr>}
          </tbody>
        </table>
      </div>
      <TablePagination {...pagination} />
    </div>
  );
}
