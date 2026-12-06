import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import PageContainer from "@/app/components/layout/PageContainer";
import EditOrderButton from "@/app/components/orders/EditOrderButton";
import { orderLabels, statusConfig } from "@/app/config/order-status";
import { ROUTES } from "@/lib/constants";
import { getOrderById, getOrderFormData } from "@/lib/data/orders";
import { formatDate, formatDueDate } from "@/lib/format";

export default async function OrdersById({
  params,
}: {
  params: Promise<{ orders_id: string }>;
}) {
  const { orders_id } = await params;
  const orderId = Number(orders_id);

  if (!Number.isInteger(orderId) || orderId <= 0) {
    notFound();
  }

  const order = await getOrderById(orderId);
  const formData = order.is_archived ? null : await getOrderFormData();
  const backHref = order.is_archived ? ROUTES.archive : ROUTES.orders;
  const backLabel = order.is_archived ? "Архив" : "Все заказы";

  return (
    <PageContainer>
      <header className="mb-6">
        <Link
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-slate-100"
          href={backHref}
        >
          <ArrowLeft size={18} strokeWidth={1.8} />
          {backLabel}
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Заказ №{order.id}</p>
            <h1 className="mt-1 text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {order.title}
            </h1>
            <div className="mt-3 flex items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${statusConfig[order.status].className}`}
              >
                {statusConfig[order.status].label}
              </span>
              {order.is_archived ? (
                <span className="inline-flex items-center rounded-full bg-slate-200 dark:bg-slate-700 px-3 py-1 text-xs font-medium whitespace-nowrap text-slate-700 dark:text-slate-300">
                  В архиве
                </span>
              ) : null}
              <time
                dateTime={order.created_at}
                className="text-sm text-slate-500 dark:text-slate-400"
              >
                Создан {formatDate(order.created_at)}
              </time>
            </div>
          </div>
          {formData ? (
            <EditOrderButton
              order={order}
              clients={formData.clients}
              users={formData.users}
            />
          ) : null}
        </div>
      </header>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Описание заказа
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-700 dark:text-slate-300">
            {order.description ?? "Описание отсутствует"}
          </p>
        </section>
        <aside className="flex flex-col gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Информация</h2>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500 dark:text-slate-400">Компания</dt>
            <dd className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {order.client_company_name}
            </dd>
          </dl>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500 dark:text-slate-400">Исполнитель</dt>
            <dd className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {order.assignee_name ?? orderLabels.unassigned}
            </dd>
          </dl>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500 dark:text-slate-400">Дата выполнения</dt>
            <dd className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {formatDueDate(order.due_date, "Не назначена")}
            </dd>
          </dl>
        </aside>
      </div>
    </PageContainer>
  );
}
