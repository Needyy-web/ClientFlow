import AddClientButton from "@/app/components/clients/AddClientButton";
import ClientsTable from "@/app/components/clients/ClientsTable";
import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import { getCurrentUser } from "@/lib/data/auth";
import { getClientCompanies } from "@/lib/data/clients";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary } from "@/lib/i18n";

export default async function ClientsPage() {
  const [clients, user] = await Promise.all([getClientCompanies(), getCurrentUser()]);
  const labels = getDictionary(user.language);
  return (
    <PageContainer>
      <PageHeader title={labels["nav.clients"]} description={labels["client.description"]} actions={isDemoMode() ? undefined : <AddClientButton />} />
      <ClientsTable clients={clients} />
    </PageContainer>
  );
}
