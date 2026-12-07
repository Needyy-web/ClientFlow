import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import PageContainer from "@/app/components/layout/PageContainer";
import ArchiveOrderButton from "@/app/components/orders/ArchiveOrderButton";
import DeleteOrderButton from "@/app/components/orders/DeleteOrderButton";
import { getCurrentUser } from "@/lib/data/auth";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary, translate } from "@/lib/i18n";
import EditOrderButton from "@/app/components/orders/EditOrderButton";
import { statusConfig } from "@/app/config/order-status";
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

  if (!/^[1-9]\d*$/.test(orders_id) || orderId > 2147483647) {
    notFound();
  }

  const [order, user] = await Promise.all([getOrderById(orderId), getCurrentUser()]);
  const labels = getDictionary(user.language);
  const demoMode = isDemoMode();
  const formData = demoMode || order.is_archived ? null : await getOrderFormData();
  const backHref = order.is_archived ? ROUTES.archive : ROUTES.orders;
  const backLabel = labels[order.is_archived ? "nav.archive" : "dashboard.openOrders"];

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
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{translate(labels, "order.reference", { id: order.id })}</p>
            <h1 className="mt-1 text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {order.title}
            </h1>
            <div className="mt-3 flex items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${statusConfig[order.status].className}`}
              >
                {labels[`order.status.${order.status}`]}
              </span>
              {order.is_archived ? (
                <span className="inline-flex items-center rounded-full bg-slate-200 dark:bg-slate-700 px-3 py-1 text-xs font-medium whitespace-nowrap text-slate-700 dark:text-slate-300">
                  {labels["nav.archive"]}
                </span>
              ) : null}
              <time
                dateTime={order.created_at}
                className="text-sm text-slate-500 dark:text-slate-400"
              >
                {labels["order.createdAt"]} · {formatDate(order.created_at, user.date_format)}
              </time>
            </div>
          </div>
          {!demoMode && (formData ? (
            <EditOrderButton
              order={order}
              clients={formData.clients}
              users={formData.users}
            />
          ) : <div className="flex flex-wrap gap-2"><ArchiveOrderButton orderId={order.id} isArchived />{(user.role === "Owner" || user.role === "Admin") && <DeleteOrderButton orderId={order.id} returnToArchive />}</div>)}
        </div>
      </header>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {labels["order.description"]}
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-700 dark:text-slate-300">
            {order.description ?? labels["order.emptyDescription"]}
          </p>
        </section>
        <aside className="flex flex-col gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{labels["order.details"]}</h2>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500 dark:text-slate-400">{labels["order.company"]}</dt>
            <dd className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Link href={`${ROUTES.clients}/${order.client_company_id}`} className="text-indigo-700 underline dark:text-indigo-300">{order.client_company_name}</Link>
            </dd>
          </dl>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500 dark:text-slate-400">{labels["order.assignee"]}</dt>
            <dd className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {order.assignee_name ?? labels["order.unassigned"]}
            </dd>
          </dl>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500 dark:text-slate-400">{labels["order.dueDate"]}</dt>
            <dd className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {formatDueDate(order.due_date, "—", user.date_format)}
            </dd>
          </dl>
        </aside>
      </div>
    </PageContainer>
  );
}
