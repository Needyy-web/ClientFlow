import RevokeInvitationButton from "@/app/components/employees/RevokeInvitationButton";
import {
  tableCellClass,
  tableHeaderCellClass,
  tableWrapperClass,
} from "@/app/config/ui";
import { formatDate } from "@/lib/format";
import type { Invitation } from "@/types/invitation";

type InvitationsPanelProps = {
  invitations: Invitation[];
};

const tableHeaders = [
  "Email",
  "Создано",
  "Действует до",
  "Статус",
  "Действия",
];

export default function InvitationsPanel({
  invitations,
}: InvitationsPanelProps) {
  return (
    <section className="mt-8">
      <div className="mb-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Активные приглашения
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Ссылка действует 7 дней и срабатывает один раз. Приглашённый получает
          роль «Сотрудник».
        </p>
      </div>
      {invitations.length > 0 ? (
        <div className={tableWrapperClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px]">
              <thead className="bg-slate-100">
                <tr>
                  {tableHeaders.map((header) => (
                    <th key={header} className={tableHeaderCellClass}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {invitations.map((invitation) => (
                  <tr
                    key={invitation.id}
                    className="transition-colors duration-150 hover:bg-slate-50"
                  >
                    <td className={tableCellClass}>{invitation.email}</td>
                    <td className={tableCellClass}>
                      {formatDate(invitation.created_at)}
                    </td>
                    <td className={tableCellClass}>
                      {formatDate(invitation.expires_at)}
                    </td>
                    <td className={tableCellClass}>
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${
                          invitation.is_expired
                            ? "bg-red-50 text-red-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {invitation.is_expired ? "Истекло" : "Активно"}
                      </span>
                    </td>
                    <td className={tableCellClass}>
                      <RevokeInvitationButton invitationId={invitation.id} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
          <p className="text-sm text-slate-500">
            Активных приглашений нет
          </p>
        </div>
      )}
    </section>
  );
}
