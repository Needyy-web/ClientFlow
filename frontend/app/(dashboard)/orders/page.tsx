import {cookies} from 'next/headers';
import type {Order} from '@/types/order';
import type {User} from '@/types/user';
import type {ClientCompany} from '@/types/client';
import {redirect} from 'next/navigation';
import AddOrderButton from '@/app/components/orders/AddOrderButton';
import {statusConfig} from '@/app/config/order-status';
import Link from 'next/link';

export default async function OrdersPage() {
    const cookieStore = await cookies();
    const session_token = cookieStore.get('session_token')?.value;
    if (!session_token) {
        redirect('/login');
    }

    const getOrder = await fetch(`${process.env.API_BASE_URL}/orders`, {
        cache: 'no-store',
        headers: {
            Cookie: `session_token=${session_token}`,
        },
    });
    if (getOrder.status === 401) {
        redirect('/login');
    }
    if (!getOrder.ok) {
        throw new Error(`Server error: ${getOrder.status}`);
    }
    ;
    const orders: Order[] = await getOrder.json();

    const getUser = await fetch(`${process.env.API_BASE_URL}/users`,
        {
            cache: 'no-store',
            headers: {
                Cookie: `session_token=${session_token}`,
            },
        });
    if (getUser.status === 401) {
        redirect('/login');
    }
    ;
    if (!getUser.ok) {
        throw new Error(`Server error: ${getUser.status}`);
    }
    ;
    const users: User[] = await getUser.json();

    const getClientCompany = await fetch(`${process.env.API_BASE_URL}/client_companies`, {
        cache: 'no-store',
        headers: {
            Cookie: `session_token=${session_token}`,
        }
    });
    if (getClientCompany.status === 401) {
        redirect('/login');
    }
    if (!getClientCompany.ok) {
        throw new Error(`Server error: ${getClientCompany.status}`);
    }
    ;
    const clients: ClientCompany[] = await getClientCompany.json();

    return (
        <div className="p-8 w-full max-w-[1100px] mx-auto">
            <div className="mb-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-semibold text-slate-900">Заказы</h1>
                    <AddOrderButton users={users} clients={clients}/>
                </div>
                <span>Управление заказами организации</span>
            </div>
            <div className="rounded-xl border border-slate-200 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-100">
                    <tr className="font-bold">
                        <th className="border-b border-slate-100 p-4 text-sm text-left">Заказ</th>
                        <th className="border-b border-slate-100 p-4 text-sm text-left">Статус заказа</th>
                        <th className="border-b border-slate-100 p-4 text-sm text-left">Имя исполнителя</th>
                        <th className="border-b border-slate-100 p-4 text-sm text-left">Имя клиента</th>
                        <th className="border-b border-slate-100 p-4 text-sm text-left">Дата создания</th>
                        <th className="border-b border-slate-100 p-4 text-sm text-left">Дедлайн</th>
                    </tr>
                    </thead>
                    <tbody>
                    {orders.length > 0 ?
                        orders.map((order) => (
                            <tr key={order.id} className="duration-150 hover:bg-slate-100 transition-colors">
                                <td
                                    className="border-b border-slate-200 p-4"
                                >
                                    <Link
                                        className="inline-flex px-2 py-1 rounded-md font-medium hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                                        href={`/orders/${order.id}`}
                                    >
                                        {order.title}
                                    </Link>
                                </td>
                                <td className="border-b border-slate-200 p-4">
                                    <span
                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${statusConfig[order.status].className}`}>
                                        {statusConfig[order.status].label}
                                    </span>
                                </td>
                                <td className="border-b border-slate-200 p-4">{order.assignee_name ?? "Не назначен"}</td>
                                <td className="border-b border-slate-200 p-4">{order.client_company_name}</td>
                                <td className="border-b border-slate-200 p-4">{new Date(order.created_at).toLocaleDateString('ru-RU')}</td>
                                <td className="border-b border-slate-200 p-4">{order.due_date ? new Date(order.due_date).toLocaleDateString('ru-RU', {timeZone: 'UTC'}) : "Не указано"}</td>
                            </tr>
                        )) :
                        <tr>
                            <td colSpan={6} className="border-b border-slate-200 p-4 py-12 text-center"> Заказов пока
                                нет
                            </td>
                        </tr>}
                    </tbody>
                </table>
            </div>
        </div>
    )
}