import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import AddOrderButton from "@/app/components/orders/AddOrderButton";
import OrdersTable from "@/app/components/orders/OrdersTable";
import { getCurrentUser } from "@/lib/data/auth";
import { getOrderFormData, getOrders } from "@/lib/data/orders";
import { getDictionary } from "@/lib/i18n";

export default async function OrdersPage({ searchParams }: PageProps<"/orders">) {
  const [orders, { users, clients }, user, filters] = await Promise.all([
    getOrders(false), getOrderFormData(), getCurrentUser(), searchParams,
  ]);
  const labels = getDictionary(user.language);
  const status = typeof filters.status === "string" ? filters.status : undefined;
  const client = typeof filters.client === "string" ? filters.client : undefined;
  const overdue = filters.overdue === "1";
  const open = filters.open === "1";

  return <PageContainer>
    <PageHeader title={labels["nav.orders"]} description={labels["order.listDescription"]} actions={<AddOrderButton users={users} clients={clients} />} />
    <OrdersTable key={JSON.stringify([status, client, overdue, open])} mode="active" orders={orders} users={users} clients={clients} dateFormat={user.date_format} initialStatus={status} initialClient={client} initialOverdue={overdue} initialOpen={open} />
  </PageContainer>;
}
