"use client";

import {useRef} from 'react';
import type {FormEvent} from 'react';
import { useRouter } from 'next/navigation';

export default function AddOrderButton() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const router = useRouter();

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const title = formData.get('title');
        const description = formData.get('description');
        const dueDate = formData.get('due-date');
        const status = formData.get('status');
        const assigneeName = formData.get('assignee-name');
        const clientCompanyName = formData.get('client-company_name');

        const ordersData = {
            title: title,
            description: description,
            due_date: dueDate,
            status: status,
            assignee_name: assigneeName,
            client_company_name: clientCompanyName,
        };

        const response = await fetch('http://localhost:8000/orders', {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(ordersData),
        });
        if (!response.ok) {
            throw new Error(`Failed to add order with id ${response.status}`);
        }
        const order = await response.json();
        router.refresh();
        dialogRef.current?.close()
    }

    return (
        <>
            <button
                onClick={() => {
                    dialogRef.current?.setAttribute('closedby', 'any')
                    dialogRef.current?.showModal()}}
                className="cursor-pointer inline-flex items-center justify-center bg-indigo-600 h-10 px-4 rounded-lg transition-colors duration-150 hover:bg-indigo-900 text-white"
            >+ Добавить заказ
            </button>
            <dialog ref={dialogRef}
                    className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl backdrop:bg-black/50 mx-auto my-auto"
            >
                <div className="mb-5 border-b border-slate-200 pb-4">
                    <h2 className="text-xl font-semibold text-slate-900">Добавить заказ</h2>
                    <p className="text-sm text-slate-500 mt-1">Введите данные заказа</p>
                </div>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="title">Название заказа</label>
                        <input id="title" type="text" name="title"
                               className="border border-slate-300 rounded-lg h-10 px-3 text-sm outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-colors"
                               required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="description"
                               className="text-sm font-medium text-slate-700"
                        >Описание</label>
                        <input id="description" type="text" name="description"
                               className="border border-slate-300 rounded-lg h-10 px-3 text-sm outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-colors"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="status"
                               className="text-sm font-medium text-slate-700"
                        >Статус</label>
                        <input id="status" type="email" name="status"
                               className="border border-slate-300 rounded-lg h-10 px-3 text-sm outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-colors"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="assignee-id"
                               className="text-sm font-medium text-slate-700"
                        >Имя исполнителя</label>
                        <input id="assignee-id" type="tel" name="assignee-id"
                               className="border border-slate-300 rounded-lg h-10 px-3 text-sm outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-colors"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="client-company-name"
                               className="text-sm font-medium text-slate-700"
                        >Название компании-клиента</label>
                        <textarea id="client-company-name" name="client-company-name"
                                  className="border border-slate-300 rounded-lg px-3 text-sm outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-colors field-sizing-content py-2 resize-none min-h-24 max-h-48"
                        />
                    </div>
                    <div className="flex  justify-end items-center gap-3 border-t border-slate-200 pt-4">
                        <button
                            type="button"
                            onClick={() => dialogRef.current?.close()}
                            className="border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-lg h-10 px-4"
                        >Отмена
                        </button>
                        <button
                            type="submit"
                            className="inline-flex items-center justify-center bg-indigo-600 h-10 px-4 rounded-lg transition-colors duration-150 hover:bg-indigo-900 text-white"
                        >Создать заказ
                        </button>
                    </div>
                </form>
            </dialog>
        </>
    )

}