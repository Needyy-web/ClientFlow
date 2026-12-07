"use client";

import { useState } from "react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import { buttonSecondaryClass } from "@/app/config/ui";

const PAGE_SIZE = 20;

export function useTablePagination<T>(items: T[]) {
  const [requestedPage, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const page = Math.min(requestedPage, pages);
  return { items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), page, pages, setPage };
}

export default function TablePagination({
  page, pages, setPage,
}: {
  page: number;
  pages: number;
  setPage: (page: number) => void;
}) {
  const { t } = useI18n();
  if (pages === 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-end gap-2 px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
      <span className="mr-2" aria-live="polite">{t("common.pagePosition", { page, pages })}</span>
      <button className={buttonSecondaryClass} onClick={() => setPage(page - 1)} disabled={page === 1} type="button">{t("common.previous")}</button>
      <button className={buttonSecondaryClass} onClick={() => setPage(page + 1)} disabled={page === pages} type="button">{t("common.next")}</button>
    </div>
  );
}
