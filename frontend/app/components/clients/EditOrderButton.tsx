"use client";

import {useRef} from 'react';
import {redirect} from 'next/navigation';
import type {Order} from '@/types/order';
import type {ClientCompany} from '@/types/client';
import type {User} from '@/types/user';
import {statusConfig} from "@/app/config/order-status";

type EditClientButtonProps = {
    order: Order;
    clients: ClientCompany[];
    users: User[];
}

export default function EditOrderButton(props: EditClientButtonProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    return (
        <>
            <button onClick={() => {
                dialogRef.current?.setAttribute('closedby', 'any');
                dialogRef.current?.showModal();
            }}
                    type="button"
            >
                Редактировать
            </button>
            <dialog ref={dialogRef}>
                <h2>Редактировать заказ</h2>
                <form>
                    <div>
                        <label htmlFor="title">Название</label>
                        <input
                            id="title"
                            name="title"
                            defaultValue={props.order.title}/>
                    </div>
                    <div>
                        <label htmlFor="description">Описание</label>
                        <textarea
                            id="description"
                            name="description"
                            defaultValue={props.order.description ?? ""}/>
                    </div>
                    <div>
                        <label htmlFor="client_company_id">Клиент</label>
                        <select
                            id="client_company_id"
                            name="client_company_id"
                            defaultValue={props.order.client_company_id}>
                            {props.clients.map((client) => (
                                <option key={client.id} value={client.id}>{client.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="assignee_id">Исполнитель</label>
                        <select
                            id="assignee_id"
                            name="assignee_id"
                            defaultValue={props.order.assignee_id ?? ""}>
                            <option value="">Не назначено</option>
                            {props.users.map((user) => (
                                <option key={user.id} value={user.id}>{user.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="status">Статус</label>
                        <select
                            id="status"
                            name="status"
                            defaultValue={props.order.status}>
                            {Object.entries(statusConfig).map(([key, value]) => (
                                <option key={key} value={key}>
                                    {value.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="due_date">Срок выполнения</label>
                        <input type="date"
                               id="due_date"
                               name="due_date"
                               defaultValue={props.order.due_date ?? ""}/>
                    </div>
                    <button type="button" onClick={() => dialogRef.current?.close()}>Закрыть</button>
                    <button type="submit">Сохранить</button>
                </form>
            </dialog>
        </>
    )
}