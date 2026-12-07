import type { OrderCreateInput, OrderUpdateInput } from "@/types/order";

import { API_ROUTES } from "../api/endpoints";
import { clientRequest } from "../api/client";

type OrderMutationResponse = {
  id: number;
};

export function createOrder(
  payload: OrderCreateInput,
): Promise<OrderMutationResponse | undefined> {
  return clientRequest<OrderMutationResponse>(API_ROUTES.orders, {
    method: "POST",
    body: payload,
  });
}

export function updateOrder(
  orderId: number,
  payload: OrderUpdateInput,
): Promise<OrderMutationResponse | undefined> {
  return clientRequest<OrderMutationResponse>(API_ROUTES.order(orderId), {
    method: "PATCH",
    body: payload,
  });
}

export function setOrderArchived(
  orderId: number,
  isArchived: boolean,
): Promise<OrderMutationResponse | undefined> {
  return updateOrder(orderId, { is_archived: isArchived });
}

export function deleteOrder(orderId: number) {
  return clientRequest<OrderMutationResponse>(API_ROUTES.order(orderId), { method: "DELETE" });
}
