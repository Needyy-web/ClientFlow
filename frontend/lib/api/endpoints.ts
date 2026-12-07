export const API_ROUTES = {
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    me: "/auth/me",
    register: "/auth/register",
    registerResend: "/auth/register/resend",
    registerConfirm: "/auth/register/confirm",
    passwordResetRequest: "/auth/password-reset/request",
    passwordResetConfirm: "/auth/password-reset/confirm",
    passwordChange: "/auth/password/change",
    emailChangeRequest: "/auth/email-change/request",
    emailChangeConfirm: "/auth/email-change/confirm",
    emailChangeAvailability: (email: string) =>
      `/auth/email-change/availability?email=${encodeURIComponent(email)}`,
    logoutAll: "/auth/logout-all",
  },
  notifications: "/notifications",
  notificationsUnread: "/notifications/unread-count",
  notificationRead: (notificationId: number) =>
    `/notifications/${notificationId}/read`,
  notificationsReadAll: "/notifications/read-all",
  dashboard: "/dashboard",
  userMe: "/users/me",
  userAvatar: "/users/me/avatar",
  userPreferences: "/users/me/preferences",
  settings: "/settings",
  organizations: "/organizations",
  organization: (organizationId: number) => `/organizations/${organizationId}`,
  organizationTransfer: (organizationId: number) =>
    `/organizations/${organizationId}/transfer`,
  organizationCancelDeletion: (organizationId: number) =>
    `/organizations/${organizationId}/cancel-deletion`,
  users: "/users",
  userRole: (userId: number) => `/users/${userId}/role`,
  user: (userId: number) => `/users/${userId}`,
  invitations: "/invitations",
  invitation: (invitationId: number) => `/invitations/${invitationId}`,
  invitationByToken: (token: string) =>
    `/invitations/${encodeURIComponent(token)}`,
  invitationJoin: (token: string) => `/invitations/${encodeURIComponent(token)}/join`,
  invitationAccept: (token: string) =>
    `/invitations/${encodeURIComponent(token)}/accept`,
  clientCompanies: "/client_companies",
  clientCompany: (id: number) => `/client_companies/${id}`,
  orders: "/orders",
  order: (orderId: number) => `/orders/${orderId}`,
  ordersList: (archived: boolean) => `/orders?archived=${archived}`,
} as const;
