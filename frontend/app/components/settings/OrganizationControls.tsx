"use client";

import type { FormEvent } from "react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import FormError from "@/app/components/ui/FormError";
import { buttonDangerClass, buttonSecondaryClass, formLabelClass, inputClass } from "@/app/config/ui";
import { useApiAction } from "@/app/hooks/use-api-action";
import type { SettingsOrganization } from "@/lib/data/settings";
import { cancelOrganizationDeletion, renameOrganization, requestOrganizationDeletion, transferOwnership } from "@/lib/mutations/organizations";
import type { User } from "@/types/user";

export default function OrganizationControls({ organization, candidates }: { organization: SettingsOrganization; candidates: User[] }) {
  const { t } = useI18n();
  const rename = useApiAction();
  const transfer = useApiAction();
  const deletion = useApiAction();
  const pending = Boolean(organization.deletion_requested_at);

  function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("name"));
    void rename.execute(() => renameOrganization(organization.id, name));
  }

  function transferToMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (!window.confirm(t("organization.transferConfirm"))) return;
    void transfer.execute(() => transferOwnership(
      organization.id,
      Number(fields.get("member")),
      fields.get("role") === "Employee" ? "Employee" : "Admin",
    ));
  }

  return <div className="mt-5 space-y-5">
    <form onSubmit={saveName} className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
      <label className={`grid gap-1.5 ${formLabelClass}`}>{t("organization.rename")}
        <input className={inputClass} name="name" defaultValue={organization.name} maxLength={255} required />
      </label>
      <button type="submit" className={buttonSecondaryClass} disabled={rename.isPending}>{t("common.save")}</button>
      <FormError message={rename.error} />
    </form>
    {!!candidates.length && !pending && <form onSubmit={transferToMember} className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
      <h3 className="font-medium text-slate-900 dark:text-slate-100">{t("organization.transferTitle")}</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={`grid gap-1.5 ${formLabelClass}`}>{t("organization.newOwner")}
          <select className={inputClass} name="member" defaultValue="" required>
            <option disabled value="">—</option>
            {candidates.map((member) => <option key={member.id} value={member.id}>{member.name} · {member.email}</option>)}
          </select>
        </label>
        <label className={`grid gap-1.5 ${formLabelClass}`}>{t("organization.yourNextRole")}
          <select className={inputClass} name="role" defaultValue="Admin">
            <option value="Admin">{t("role.Admin")}</option>
            <option value="Employee">{t("role.Employee")}</option>
          </select>
        </label>
      </div>
      <button type="submit" className={buttonSecondaryClass} disabled={transfer.isPending}>{t("organization.transfer")}</button>
      <FormError message={transfer.error} />
    </form>}
    <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
      <p className="text-sm text-slate-600 dark:text-slate-400">{t(pending ? "organization.deletionPending" : "organization.deleteText")}</p>
      <button type="button" className={pending ? buttonSecondaryClass : buttonDangerClass} disabled={deletion.isPending} onClick={() => {
        if (pending) void deletion.execute(() => cancelOrganizationDeletion(organization.id));
        else if (window.confirm(t("organization.deleteConfirm"))) void deletion.execute(() => requestOrganizationDeletion(organization.id));
      }}>{t(pending ? "organization.cancelDeletion" : "organization.deleteButton")}</button>
      <FormError message={deletion.error} />
    </div>
  </div>;
}
