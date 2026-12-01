import {cookies} from 'next/headers';
import {redirect, notFound} from 'next/navigation';
import type {Order} from '@/types/order';
import Link from 'next/link';
import {ArrowLeft} from 'lucide-react';
import {statusConfig} from '@/app/config/order-status';

export default async function OrdersById({params}: {
    params: Promise<{ orders_id: string }>
}) {
    const {orders_id} = await params;
    const cookieStore = await cookies()
    const session_token = cookieStore.get('session_token')?.value;


    const response = await fetch(`${process.env.API_BASE_URL}/orders/${orders_id}`,
        {
            headers: {
                Cookie: `session_token=${session_token}`,
            }
        });
    if (response.status === 401) {
        redirect('/login');
    }
    if (response.status === 404) {
        notFound();
    }
    if (!response.ok) {
        throw new Error(`Error fetching orders: ${response.status}`);
    }
    const data: Order = await response.json();

    return (
        <div className="p-4 mx-auto max-w-6xl">
            <header className="grid mb-4">

                <Link
                    className="flex gap-2 pb-2"

                    href='/orders'
                >
                    <ArrowLeft size={18} strokeWidth={1.8}/>
                    Все заказы
                </Link>

                <p className="text-sm font-light">Заказ №{data.id}</p>
                <h1 className="text-2xl font-semibold">{data.title}</h1>
                <div className="flex gap-3 items-center">
                    <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap  ${statusConfig[data.status].className}`}
                    >
                        {statusConfig[data.status].label}</span>
                    <time
                        dateTime={data.created_at}
                        className="text-sm font-light"
                    >
                        Создан {new Date(data.created_at).toLocaleDateString('ru-RU')}
                    </time>
                </div>
            </header>
            <div className="grid grid-cols-[2fr_1fr] items-stretch gap-4">
                <section className="flex flex-col border bg-white border-slate-200 shadow gap-4 p-6 rounded-lg">
                    <h2 className="font-semibold text-xl">Описание заказа</h2>
                    <p className="text-sm">
                        {data.description ?? 'Описание отсутствует'}
                    </p>
                </section>
                <aside className="flex flex-col border bg-white border-slate-200 shadow gap-4 p-6 rounded-lg">
                    <h2 className="font-semibold text-xl">Информация</h2>
                    <dl>
                        <dt className="font-medium text-sm text-slate-500">Компания</dt>
                        <dd className="font-semibold text-sm">{data.client_company_name}</dd>
                    </dl>
                    <dl>
                        <dt className="font-medium text-sm text-slate-500">Исполнитель</dt>
                        <dd className="font-semibold text-sm">{data.assignee_name ?? 'Не назначен'}</dd>
                    </dl>
                    <dl>
                        <dt className="font-medium text-sm text-slate-500">Дата выполнения</dt>
                        <dd className="font-semibold text-sm">{new Date(data.due_date).toLocaleDateString('ru-RU') ?? 'Не назначена'}</dd>
                    </dl>
                </aside>
            </div>
        </div>
    )
}