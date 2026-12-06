import AddClientButton from "@/app/components/clients/AddClientButton";
import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import {
  tableCellClass,
  tableHeaderCellClass,
  tableWrapperClass,
} from "@/app/config/ui";
import { getClientCompanies } from "@/lib/data/clients";

const tableHeaders = [
  "Имя",
  "Контактное лицо",
  "Email",
  "Телефон",
  "Заметки",
];

export default async function ClientsPage() {
  const clients = await getClientCompanies();

  return (
    <PageContainer>
      <PageHeader
        title="Клиенты"
        description="Управление клиентскими компаниями"
        actions={<AddClientButton />}
      />
      <div className={tableWrapperClass}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                {tableHeaders.map((header) => (
                  <th key={header} className={tableHeaderCellClass}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {clients.length > 0 ? (
                clients.map((client) => (
                  <tr
                    key={client.id}
                    className="transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <td className={tableCellClass}>{client.name}</td>
                    <td className={tableCellClass}>
                      {client.contact_name ?? "—"}
                    </td>
                    <td className={tableCellClass}>{client.email ?? "—"}</td>
                    <td className={tableCellClass}>{client.phone ?? "—"}</td>
                    <td className={tableCellClass}>{client.notes ?? "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={tableHeaders.length}
                    className="p-8 text-center text-sm text-slate-500 dark:text-slate-400"
                  >
                    Клиентов пока нет
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PageContainer>
  );
}
