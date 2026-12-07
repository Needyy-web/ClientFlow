import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import OrdersTable from "@/app/components/orders/OrdersTable";
import { getCurrentUser } from "@/lib/data/auth";
import { getOrders } from "@/lib/data/orders";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary } from "@/lib/i18n";

export default async function ArchivePage({ searchParams }: PageProps<"/archive">) {
  const [orders, user, filters] = await Promise.all([getOrders(true), getCurrentUser(), searchParams]);
  const labels = getDictionary(user.language);
  const client = typeof filters.client === "string" ? filters.client : undefined;
  return <PageContainer>
    <PageHeader title={labels["nav.archive"]} description={labels["order.archiveDescription"]} />
    <OrdersTable key={client} mode="archived" readOnly={isDemoMode()} orders={orders} dateFormat={user.date_format} initialClient={client} canDelete={user.role === "Owner" || user.role === "Admin"} />
  </PageContainer>;
}
