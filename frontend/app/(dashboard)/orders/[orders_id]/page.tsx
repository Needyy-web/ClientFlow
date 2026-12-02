import { cookies } from "next/headers";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import EditOrderButton from "@/app/components/orders/EditOrderButton";
import { statusConfig } from "@/app/config/order-status";
import type { ClientCompany } from "@/types/client";
import type { Order } from "@/types/order";
import type { User } from "@/types/user";

export default async function OrdersById({
  params,
}: {
  params: Promise<{ orders_id: string }>;
}) {
  const { orders_id } = await params;
  const cookieStore = await cookies();
  const session_token = cookieStore.get("session_token")?.value;

  const response = await fetch(
    `${process.env.API_BASE_URL}/orders/${orders_id}`,
    {
      cache: "no-store",
      headers: {
        Cookie: `session_token=${session_token}`,
      },
    },
  );
  if (response.status === 401) {
    redirect("/login");
  }
  if (response.status === 404) {
    notFound();
  }
  if (!response.ok) {
    throw new Error(`Error fetching orders: ${response.status}`);
  }
  const data: Order = await response.json();

  const getUsers = await fetch(`${process.env.API_BASE_URL}/users`, {
    cache: "no-store",
    headers: {
      Cookie: `session_token=${session_token}`,
    },
  });
  if (getUsers.status === 401) {
    redirect("/login");
  }
  if (!getUsers.ok) {
    throw new Error(`Server error: ${getUsers.status}`);
  }
  const users: User[] = await getUsers.json();

  const getClientCompanies = await fetch(
    `${process.env.API_BASE_URL}/client_companies`,
    {
      cache: "no-store",
      headers: {
        Cookie: `session_token=${session_token}`,
      },
    },
  );
  if (getClientCompanies.status === 401) {
    redirect("/login");
  }
  if (!getClientCompanies.ok) {
    throw new Error(`Server error: ${getClientCompanies.status}`);
  }
  const clients: ClientCompany[] = await getClientCompanies.json();

  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">
      <header className="mb-6">
        <Link
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
          href="/orders"
        >
          <ArrowLeft size={18} strokeWidth={1.8} />
          Все заказы
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Заказ №{data.id}</p>
            <h1 className="mt-1 text-3xl font-semibold text-slate-900">
              {data.title}
            </h1>
            <div className="mt-3 flex items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${statusConfig[data.status].className}`}
              >
                {statusConfig[data.status].label}
              </span>
              <time
                dateTime={data.created_at}
                className="text-sm text-slate-500"
              >
                Создан {new Date(data.created_at).toLocaleDateString("ru-RU")}
              </time>
            </div>
          </div>
          <EditOrderButton order={data} clients={clients} users={users} />
        </div>
      </header>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Описание заказа
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-700">
            {data.description ?? "Описание отсутствует"}
          </p>
        </section>
        <aside className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Информация</h2>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500">Компания</dt>
            <dd className="text-sm font-semibold text-slate-900">
              {data.client_company_name}
            </dd>
          </dl>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500">Исполнитель</dt>
            <dd className="text-sm font-semibold text-slate-900">
              {data.assignee_name ?? "Не назначен"}
            </dd>
          </dl>
          <dl className="flex flex-col gap-1">
            <dt className="text-sm text-slate-500">Дата выполнения</dt>
            <dd className="text-sm font-semibold text-slate-900">
              {data.due_date
                ? new Date(data.due_date).toLocaleDateString("ru-RU", {
                    timeZone: "UTC",
                  })
                : "Не назначена"}
            </dd>
          </dl>
        </aside>
      </div>
    </div>
  );
}
