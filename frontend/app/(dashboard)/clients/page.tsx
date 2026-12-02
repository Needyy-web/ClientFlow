import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import AddClientButton from "@/app/components/clients/AddClientButton";
import type { ClientCompany } from "@/types/client";

export default async function ClientsPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token")?.value;
  if (!sessionToken) {
    redirect("/login");
  }

  const response = await fetch(`${process.env.API_BASE_URL}/client_companies`, {
    cache: "no-store",
    headers: {
      Cookie: `session_token=${sessionToken}`,
    },
  });
  if (response.status === 401) {
    redirect("/login");
  }
  if (!response.ok) {
    throw new Error("API response failed.");
  }
  const data: ClientCompany[] = await response.json();

  return (
    <div className="p-8 w-full max-w-[1100px] mx-auto">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Клиенты</h1>
          <p className="mt-1 text-sm text-slate-500">
            Управление клиентскими компаниями
          </p>
        </div>
        <AddClientButton />
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead className="bg-slate-100">
              <tr>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Имя
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Контактное лицо
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Email
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Телефон
                </th>
                <th className="border-b border-slate-200 p-4 text-left text-sm font-semibold text-slate-700">
                  Заметки
                </th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((client) => (
                  <tr
                    key={client.id}
                    className="transition-colors duration-150 hover:bg-slate-50"
                  >
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {client.name}
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {client.contact_name ?? "—"}
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {client.email ?? "—"}
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {client.phone ?? "—"}
                    </td>
                    <td className="border-b border-slate-100 p-4 text-sm text-slate-700">
                      {client.notes ?? "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="p-8 text-center text-sm text-slate-500"
                  >
                    Клиентов пока нет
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
