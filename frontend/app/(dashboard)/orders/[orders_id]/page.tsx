import { cookies } from 'next/headers';

export default async function OrdersById({ params }: {
    params: Promise<{ orders_id: string }>
}) {
    const { orders_id } = await params;
    const cookieStore = await cookies()
    const session_token = cookieStore.get('session_token')?.value;


    const response = await fetch(`${process.env.API_BASE_URL}/orders/${orders_id}`,
        {
            headers: {
                Cookie: `session_token=${session_token}`,
            }
        });
    if (!response.ok) {
        throw new Error(`Error fetching orders: ${response.status}`);
    }
    const data = await response.json();

    return (

    )
}