import Link from "next/link";
import {
  Archive,
  ArrowRight,
  BookText,
  Building2,
  Plus,
  User,
  Users,
} from "lucide-react";

import AddOrderButton from "@/app/components/orders/AddOrderButton";
import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import { statusConfig } from "@/app/config/order-status";
import { buttonPrimaryClass, buttonSecondaryClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { getCurrentUser } from "@/lib/data/auth";
import { getDashboardSummary } from "@/lib/data/dashboard";
import { getOrderFormData } from "@/lib/data/orders";
import { formatDate, formatDueDate } from "@/lib/format";
import type { User as UserModel } from "@/types/user";

export const instant = false;

function Onboarding({ user }: { user: UserModel }) {
  return (
    <PageContainer>
      <PageHeader
        title={`Здравствуйте, ${user.name}`}
        description="С чего начнём?"
      />
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
        <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-indigo-50 dark:bg-indigo-500/10" />
        <div className="relative max-w-2xl">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Building2 size={24} />
          </span>
          <h2 className="mt-5 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Организация ещё не создана
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Создайте организацию, чтобы добавлять клиентов, заказы и
            сотрудников. Если вас пригласили, откройте ссылку из письма — аккаунт
            присоединится к команде автоматически.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={ROUTES.organizationNew}
              className={buttonPrimaryClass}
            >
              <Plus size={18} />
              Создать организацию
            </Link>
            <Link
              href={ROUTES.settingsProfile}
              className={buttonSecondaryClass}
            >
              Настройки профиля
            </Link>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (user.organization_id === null) {
    return <Onboarding user={user} />;
  }

  const [summary, { users, clients }] = await Promise.all([
    getDashboardSummary(),
    getOrderFormData(),
  ]);
  const { counts, recent_orders: recentOrders, organization } = summary;

  const cards = [
    {
      label: "Клиенты",
      value: counts.clients,
      href: ROUTES.clients,
      icon: User,
    },
    {
      label: "Активные заказы",
      value: counts.active_orders,
      href: ROUTES.orders,
      icon: BookText,
    },
    {
      label: "В архиве",
      value: counts.archived_orders,
      href: ROUTES.archive,
      icon: Archive,
    },
    {
      label: "Сотрудники",
      value: counts.employees,
      href: ROUTES.employees,
      icon: Users,
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        title={organization.name}
        description="Обзор рабочего пространства организации"
        actions={
          <AddOrderButton
            users={users}
            clients={clients}
            label="Новый заказ"
          />
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition-colors hover:border-indigo-200 dark:hover:border-indigo-500/40"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">{card.label}</span>
              <span className="flex size-9 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:group-hover:bg-indigo-500/10 dark:group-hover:text-indigo-300">
                <card.icon size={18} />
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Последние заказы
          </h2>
          <Link
            href={ROUTES.orders}
            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
          >
            Все заказы
            <ArrowRight size={16} />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
            Заказов пока нет
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentOrders.map((order) => {
              const status = statusConfig[order.status];
              return (
                <Link
                  key={order.id}
                  href={`${ROUTES.orders}/${order.id}`}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900 dark:text-slate-100">
                      {order.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {order.client_company_name}
                      {order.assignee_name
                        ? ` · ${order.assignee_name}`
                        : ""}
                      {order.due_date
                        ? ` · до ${formatDueDate(order.due_date)}`
                        : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {formatDate(order.created_at)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </PageContainer>
  );
}
