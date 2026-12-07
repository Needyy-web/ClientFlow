import Link from "next/link";
import { Archive, ArrowRight, BookText, Building2, Check, Clock3, ListTodo, Plus, User, Users } from "lucide-react";

import AddOrderButton from "@/app/components/orders/AddOrderButton";
import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import { statusConfig } from "@/app/config/order-status";
import { buttonPrimaryClass, buttonSecondaryClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { getCurrentUser } from "@/lib/data/auth";
import { getDashboardSummary, type DashboardOrder } from "@/lib/data/dashboard";
import { getOrderFormData } from "@/lib/data/orders";
import { formatDate } from "@/lib/format";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary, translate, type TranslationKey } from "@/lib/i18n";
import type { DateFormat } from "@/lib/mutations/preferences";

export const instant = false;

function OrderSection({
  title, orders, empty, allOrders, dateFormat, t, showCreated = false,
}: {
  title: string;
  orders: DashboardOrder[];
  empty: string;
  allOrders?: string;
  dateFormat?: DateFormat;
  t: (key: TranslationKey) => string;
  showCreated?: boolean;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h2 className="font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
        {allOrders && <Link href={ROUTES.orders} className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 dark:text-indigo-300">{allOrders}<ArrowRight size={16} /></Link>}
      </div>
      {orders.length === 0 ? <p className="px-5 py-8 text-sm text-slate-600 dark:text-slate-400">{empty}</p> : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {orders.map((order) => (
            <li key={order.id}>
              <Link href={`${ROUTES.orders}/${order.id}`} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/60">
                <div className="min-w-0">
                  <p className="break-words font-medium text-slate-900 dark:text-slate-100">{order.title}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {order.client_company_name}{order.assignee_name ? ` · ${order.assignee_name}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className={`rounded-full px-2.5 py-1 font-medium ${statusConfig[order.status].className}`}>{t(`order.status.${order.status}`)}</span>
                  {showCreated && <time dateTime={order.created_at}>{formatDate(order.created_at, dateFormat)}</time>}
                  {!showCreated && order.due_date && <time dateTime={order.due_date}>{formatDate(order.due_date, dateFormat)}</time>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const dictionary = getDictionary(user.language);
  const t = (key: TranslationKey, values?: Record<string, string>) => translate(dictionary, key, values);

  const demoMode = isDemoMode();

  if (user.organization_id === null) {
    return <PageContainer>
      <PageHeader title={t("dashboard.greeting", { name: user.name })} />
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <Building2 size={24} className="text-indigo-600 dark:text-indigo-300" />
        <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">{t("dashboard.onboardingTitle")}</h2>
        <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">{t("dashboard.onboardingText")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={ROUTES.organizationNew} className={buttonPrimaryClass}><Plus size={17} />{t("dashboard.createOrganization")}</Link>
          <Link href={ROUTES.settings} className={buttonSecondaryClass}>{t("nav.settings")}</Link>
        </div>
      </section>
    </PageContainer>;
  }

  const [summary, { users, clients }] = await Promise.all([getDashboardSummary(), demoMode ? Promise.resolve({ users: [], clients: [] }) : getOrderFormData()]);
  const { counts, organization } = summary;
  const cards = [
    { label: t("dashboard.clients"), value: counts.clients, href: ROUTES.clients, icon: User },
    { label: t("dashboard.activeOrders"), value: counts.active_orders, href: `${ROUTES.orders}?open=1`, icon: BookText },
    { label: t("dashboard.inProgress"), value: counts.in_progress_orders, href: `${ROUTES.orders}?status=In%20Progress`, icon: ListTodo },
    { label: t("dashboard.completed"), value: counts.completed_orders, href: `${ROUTES.orders}?status=Completed`, icon: Check },
    { label: t("dashboard.overdue"), value: counts.overdue_orders, href: `${ROUTES.orders}?overdue=1`, icon: Clock3 },
    { label: t("dashboard.archivedOrders"), value: counts.archived_orders, href: ROUTES.archive, icon: Archive },
    { label: t("dashboard.employees"), value: counts.employees, href: ROUTES.employees, icon: Users },
  ];

  return (
    <PageContainer>
      <PageHeader title={organization.name} description={t("dashboard.description")} actions={
        demoMode ? undefined : <AddOrderButton users={users} clients={clients} label={t("dashboard.newOrder")} />
      } />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map(({ label, value, href, icon: Icon }) => (
          <Link key={href} href={href} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500">
            <span className="flex items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-400">
              {label}<Icon size={17} className="shrink-0 text-indigo-600 dark:text-indigo-300" aria-hidden />
            </span>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">{value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid items-start gap-4 xl:grid-cols-2">
        <OrderSection title={t("dashboard.recentOrders")} orders={summary.recent_orders} empty={t("dashboard.noOrders")} allOrders={t("dashboard.openOrders")} dateFormat={user.date_format} showCreated t={t} />
        <OrderSection title={t("dashboard.assigned")} orders={summary.assigned_orders} empty={t("dashboard.noAssigned")} dateFormat={user.date_format} t={t} />
      </div>
    </PageContainer>
  );
}
