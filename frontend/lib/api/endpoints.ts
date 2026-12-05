export const API_ROUTES = {
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    me: "/auth/me",
  },
  users: "/users",
  userRole: (userId: number) => `/users/${userId}/role`,
  user: (userId: number) => `/users/${userId}`,
  invitations: "/invitations",
  invitation: (invitationId: number) => `/invitations/${invitationId}`,
  invitationByToken: (token: string) =>
    `/invitations/${encodeURIComponent(token)}`,
  invitationAccept: (token: string) =>
    `/invitations/${encodeURIComponent(token)}/accept`,
  clientCompanies: "/client_companies",
  orders: "/orders",
  order: (orderId: number) => `/orders/${orderId}`,
  ordersList: (archived: boolean) => `/orders?archived=${archived}`,
} as const;
