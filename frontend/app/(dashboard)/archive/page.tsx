import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import OrdersTable from "@/app/components/orders/OrdersTable";
import { getOrders } from "@/lib/data/orders";

export default async function ArchivePage() {
  const orders = await getOrders(true);

  return (
    <PageContainer>
      <PageHeader title="Архив" description="Архивные заказы организации" />
      <OrdersTable mode="archived" orders={orders} />
    </PageContainer>
  );
}
