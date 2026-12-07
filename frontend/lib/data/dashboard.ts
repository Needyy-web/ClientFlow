import { API_ROUTES } from "@/lib/api/endpoints";
import { serverRequest } from "@/lib/api/server";

export type DashboardOrder = {
  id: number;
  title: string;
  status: "New" | "In Progress" | "Completed" | "Cancelled";
  due_date: string | null;
  created_at: string;
  client_company_name: string;
  assignee_name: string | null;
};

export type DashboardSummary = {
  organization: {
    id: number;
    name: string;
    created_at: string;
    deletion_requested_at: string | null;
  };
  counts: {
    clients: number;
    active_orders: number;
    in_progress_orders: number;
    completed_orders: number;
    overdue_orders: number;
    archived_orders: number;
    employees: number;
  };
  recent_orders: DashboardOrder[];
  assigned_orders: DashboardOrder[];
};

export function getDashboardSummary(): Promise<DashboardSummary> {
  return serverRequest<DashboardSummary>(API_ROUTES.dashboard);
}
