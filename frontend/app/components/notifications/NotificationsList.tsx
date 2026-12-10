"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonSecondaryClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { markAllNotificationsRead, markNotificationRead } from "@/lib/mutations/notifications";
import type { DateFormat } from "@/lib/mutations/preferences";
import type { Notification } from "@/types/notification";

export default function NotificationsList({ items, unread, format, readOnly = false }: { items: Notification[]; unread: number; format?: DateFormat; readOnly?: boolean }) {
  const { t } = useI18n();
  const router = useRouter();
  const { execute, isPending, error } = useApiAction();

  return <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
    <div className="flex flex-wrap items-center justify-between gap-3 p-4">
      <span className="text-sm text-slate-600 dark:text-slate-400">{t("notifications.unread", { count: unread })}</span>
      {!readOnly && <button className={buttonSecondaryClass} type="button" disabled={isPending || unread === 0} onClick={() => void execute(markAllNotificationsRead)}>{t("notifications.markAll")}</button>}
      <FormError message={error} />
    </div>
    {items.length === 0 ? <p className="border-t border-slate-100 p-5 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">{t("notifications.empty")}</p> : (
      <ul className="divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
        {items.map((item) => <li key={item.id} className={`flex flex-wrap items-start justify-between gap-3 p-4 ${item.read_at ? "" : "bg-indigo-50/60 dark:bg-indigo-500/10"}`}>
          <div className="min-w-0">
            <p className="font-medium text-slate-900 dark:text-slate-100">{item.type === "order_assigned" ? t("notifications.assignmentTitle") : item.title}</p>
            <p className="mt-1 break-words text-sm text-slate-600 dark:text-slate-400">{item.type === "order_assigned" && item.order_title ? t("notifications.assignmentBody", { title: item.order_title }) : item.body}</p>
            <time dateTime={item.created_at} className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{formatDate(item.created_at, format)}</time>
          </div>
          <div className="flex flex-wrap gap-2">
            {item.order_id && (readOnly || item.read_at ? (
              <Link className={buttonSecondaryClass} href={`${ROUTES.orders}/${item.order_id}`}>{t("notifications.openOrder")}</Link>
            ) : (
              <button type="button" className={buttonSecondaryClass} disabled={isPending} onClick={() => void execute(() => markNotificationRead(item.id), {
                onSuccess: () => router.push(`${ROUTES.orders}/${item.order_id}`),
              })}>{t("notifications.openOrder")}</button>
            ))}
            {!readOnly && !item.read_at && <button type="button" className={buttonSecondaryClass} disabled={isPending} onClick={() => void execute(() => markNotificationRead(item.id))}>{t("notifications.markRead")}</button>}
          </div>
        </li>)}
      </ul>
    )}
  </section>;
}
