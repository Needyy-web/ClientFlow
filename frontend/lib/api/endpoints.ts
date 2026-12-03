export const API_ROUTES = {
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    me: "/auth/me",
  },
  users: "/users",
  clientCompanies: "/client_companies",
  orders: "/orders",
  order: (orderId: number) => `/orders/${orderId}`,
  ordersList: (archived: boolean) => `/orders?archived=${archived}`,
} as const;
