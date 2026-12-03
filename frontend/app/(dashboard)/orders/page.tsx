import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import AddOrderButton from "@/app/components/orders/AddOrderButton";
import OrdersTable from "@/app/components/orders/OrdersTable";
import { getOrderFormData, getOrders } from "@/lib/data/orders";

export default async function OrdersPage() {
  const [orders, { users, clients }] = await Promise.all([
    getOrders(false),
    getOrderFormData(),
  ]);

  return (
    <PageContainer>
      <PageHeader
        title="Заказы"
        description="Управление заказами организации"
        actions={<AddOrderButton users={users} clients={clients} />}
      />
      <OrdersTable
        mode="active"
        orders={orders}
        users={users}
        clients={clients}
      />
    </PageContainer>
  );
}
