import Link from "next/link";
import { notFound } from "next/navigation";

import AddClientButton from "@/app/components/clients/AddClientButton";
import DeleteClientButton from "@/app/components/clients/DeleteClientButton";
import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import { buttonSecondaryClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { getCurrentUser } from "@/lib/data/auth";
import { getClientCompany } from "@/lib/data/clients";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary } from "@/lib/i18n";

export default async function ClientPage({ params }: { params: Promise<{ clientId: string }> }) {
  const { clientId } = await params;
  const id = Number(clientId);
  if (!/^[1-9]\d*$/.test(clientId) || id > 2147483647) notFound();
  const [company, user] = await Promise.all([getClientCompany(id), getCurrentUser()]);
  const labels = getDictionary(user.language);
  const fields = [
    [labels["client.contact"], company.contact_name],
    [labels["common.email"], company.email],
    [labels["client.phone"], company.phone],
    [labels["client.notes"], company.notes],
  ];

  return (
    <PageContainer>
      <Link className="mb-4 inline-block text-sm font-medium text-indigo-700 dark:text-indigo-300" href={ROUTES.clients}>{labels["nav.clients"]}</Link>
      <PageHeader title={company.name} actions={isDemoMode() ? undefined : <div className="flex flex-wrap gap-2"><AddClientButton key={JSON.stringify(company)} company={company} /><DeleteClientButton company={company} /></div>} />
      <dl className="grid gap-5 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
        {fields.map(([label, value]) => <div key={label} className="min-w-0">
          <dt className="text-sm text-slate-500 dark:text-slate-400">{label}</dt>
          <dd className="mt-1 whitespace-pre-wrap break-words text-slate-900 dark:text-slate-100">{value ?? "—"}</dd>
        </div>)}
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href={`${ROUTES.orders}?client=${id}`} className={buttonSecondaryClass}>{labels["client.orders"]}</Link>
        <Link href={`${ROUTES.archive}?client=${id}`} className={buttonSecondaryClass}>{labels["nav.archive"]}</Link>
      </div>
    </PageContainer>
  );
}
