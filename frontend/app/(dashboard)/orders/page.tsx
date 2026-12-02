import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

import AddOrderButton from "@/app/components/orders/AddOrderButton";
import EditOrderButton from "@/app/components/orders/EditOrderButton";
import { statusConfig } from "@/app/config/order-status";
import type { ClientCompany } from "@/types/client";
import type { Order } from "@/types/order";
import type { User } from "@/types/user";

export default async function OrdersPage() {
  const cookieStore = await cookies();
  const session_token = cookieStore.get("session_token")?.value;
  if (!session_token) {
    redirect("/login");
  }

  const getOrder = await fetch(`${process.env.API_BASE_URL}/orders`, {
    cache: "no-store",
    headers: {
      Cookie: `session_token=${session_token}`,
    },
  });
  if (getOrder.status === 401) {
    redirect("/login");
  }
  if (!getOrder.ok) {
    throw new Error(`Server error: ${getOrder.status}`);
  }
  const orders: Order[] = await getOrder.json();

  const getUser = await fetch(`${process.env.API_BASE_URL}/users`, {
    cache: "no-store",
    headers: {
      Cookie: `session_token=${session_token}`,
    },
  });
  if (getUser.status === 401) {
    redirect("/login");
  }
  if (!getUser.ok) {
    throw new Error(`Server error: ${getUser.status}`);
  }
  const users: User[] = await getUser.json();

  const getClientCompany = await fetch(
    `${process.env.API_BASE_URL}/client_companies`,
    {
      cache: "no-store",
      headers: {
        Cookie: `session_token=${session_token}`,
      },
    },
  );
  if (getClientCompany.status === 401) {
    redirect("/login");
  }
  if (!getClientCompany.ok) {
    throw new Error(`Server error: ${getClientCompany.status}`);
  }
  const clients: ClientCompany[] = await getClientCompany.json();

  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Заказы</h1>
          <p className="mt-1 text-sm text-slate-500">
            Управление заказами организации
          </p>
        </div>
        <AddOrderButton users={users} clients={clients} />
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px]">
            <thead className="bg-slate-100">
              <tr>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Заказ
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Статус заказа
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Имя исполнителя
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Имя клиента
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Дата создания
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Дедлайн
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition-colors duration-150 hover:bg-slate-50"
                  >
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      <Link
                        className="inline-flex rounded-md px-2 py-1 font-medium text-slate-900 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                        href={`/orders/${order.id}`}
                      >
                        {order.title}
                      </Link>
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${statusConfig[order.status].className}`}
                      >
                        {statusConfig[order.status].label}
                      </span>
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {order.assignee_name ?? "Не назначен"}
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {order.client_company_name}
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {new Date(order.created_at).toLocaleDateString("ru-RU")}
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {order.due_date
                        ? new Date(order.due_date).toLocaleDateString("ru-RU", {
                            timeZone: "UTC",
                          })
                        : "Не указано"}
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      <EditOrderButton
                        order={order}
                        clients={clients}
                        users={users}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="p-8 text-center text-sm text-slate-500"
                  >
                    Заказов пока нет
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
