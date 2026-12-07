"use client";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import type { DateFormat } from "@/lib/mutations/preferences";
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
  dateFormat?: DateFormat;
};

export default function InvitationsPanel({ invitations, dateFormat }: InvitationsPanelProps) {
  const { t } = useI18n();
  const tableHeaders = [t("common.email"), t("order.createdAt"), t("employee.inviteExpires"), t("order.status"), t("common.actions")];
  return (
    <section className="mt-8">
      <div className="mb-3">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {t("employee.inviteList")}
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t("employee.inviteRules")}
        </p>
      </div>
      {invitations.length > 0 ? (
        <div className={tableWrapperClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px]">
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
                {invitations.map((invitation) => (
                  <tr
                    key={invitation.id}
                    className="transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <td className={tableCellClass}>{invitation.email}</td>
                    <td className={tableCellClass}>
                      {formatDate(invitation.created_at, dateFormat)}
                    </td>
                    <td className={tableCellClass}>
                      {formatDate(invitation.expires_at, dateFormat)}
                    </td>
                    <td className={tableCellClass}>
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${
                          invitation.is_expired
                            ? "bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400"
                            : "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        }`}
                      >
                        {t(invitation.is_expired ? "employee.inviteExpired" : "employee.inviteActive")}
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
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center shadow-sm">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t("employee.inviteEmpty")}
          </p>
        </div>
      )}
    </section>
  );
}
