import { cookies } from 'next/headers';
import type { Order } from '@/types/order';
import { redirect } from 'next/navigation';
import AddOrderButton from '@/app/components/orders/AddOrderButton';

export default async function OrdersPage() {
    const cookieStore = await cookies();
    const session_token = cookieStore.get('session_token')?.value;
    if (!session_token) {
        redirect('/login');
    }

    const response = await fetch(`${process.env.API_BASE_URL}/orders`, {
        cache: 'no-store',
        headers: {
            Cookie: `session_token=${session_token}`,
        },
    });
    if (response.status === 401) {
        redirect('/login');
    }
    if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
    };
    const orders: Order[] = await response.json();

    return (
        <>
        <div>
            <h2>Заказы</h2>
            <span>Управление заказами организации</span>
        </div>
            <AddOrderButton/>
        <table>
            <thead>
            <tr>
                <th>Заказ</th>
                <th>Статус заказа</th>
                <th>Имя исполнителя</th>
                <th>Имя клиента</th>
                <th>Дата создания</th>
                <th>Дедлайн</th>
            </tr>
            </thead>
            <tbody>
            {orders.map((order) => (
                <tr key={order.id}>
                    <td>{order.title}</td>
                    <td>{order.status}</td>
                    <td>{order.assignee_name ?? "Не назначен"}</td>
                    <td>{order.client_company_name}</td>
                    <td>{order.created_at}</td>
                    <td>{order.due_date ?? "Не указано"}</td>
                </tr>
            ))}
            </tbody>
        </table>
        </>
    )
}