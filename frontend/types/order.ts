export type OrderStatus = "New" | "In Progress" | "Completed" | "Cancelled";

export type Order = {
  id: number;
  client_company_id: number;
  title: string;
  description: string | null;
  assignee_id: number | null;
  due_date: string | null;
  status: OrderStatus;
  is_archived: boolean;
  created_at: string;
  assignee_name: string | null;
  client_company_name: string;
};

export type OrderCreateInput = {
  client_company_id: number;
  title: string;
  description: string | null;
  status: OrderStatus;
  due_date: string | null;
  assignee_id: number | null;
};

export type OrderUpdateInput = Partial<{
  title: string;
  description: string | null;
  status: OrderStatus;
  is_archived: boolean;
  client_company_id: number;
  assignee_id: number | null;
  due_date: string | null;
}>;
