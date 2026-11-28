export type Order = {
    id: number,
    client_company_id: number,
    title: string,
    description: string | null,
    assignee_id: number | null,
    due_date: string | null,
    status: "New" | "In Progress" | "Completed" | "Cancelled",
    is_archived: boolean,
    created_at: string,
    assignee_name: string | null,
    client_company_name: string,
};