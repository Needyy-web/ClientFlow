import type { ClientCompany } from "@/types/client";
import type { Order } from "@/types/order";
import type { User } from "@/types/user";

import { API_ROUTES } from "../api/endpoints";
import { serverRequest } from "../api/server";
import { getClientCompanies } from "./clients";
import { getUsers } from "./users";

export function getOrders(archived: boolean): Promise<Order[]> {
  return serverRequest<Order[]>(API_ROUTES.ordersList(archived));
}

export function getOrderById(orderId: number): Promise<Order> {
  return serverRequest<Order>(API_ROUTES.order(orderId), {
    notFoundOn404: true,
  });
}

export async function getOrderFormData(): Promise<{
  users: User[];
  clients: ClientCompany[];
}> {
  const [users, clients] = await Promise.all([
    getUsers(),
    getClientCompanies(),
  ]);

  return { users, clients };
}
