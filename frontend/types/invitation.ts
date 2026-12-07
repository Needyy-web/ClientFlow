export type Invitation = {
  id: number;
  email: string;
  expires_at: string;
  created_at: string;
  is_expired: boolean;
};

export type InvitationCreated = {
  id: number;
  email: string;
  expires_at: string;
  created_at: string;
  token: string;
};

export type InvitationDetails = {
  id: number;
  email: string;
  expires_at: string;
  organization_name: string;
};

export type InvitationCreateInput = {
  email: string;
};

export type InvitationAcceptInput = {
  name: string;
  password: string;
  language?: "en" | "ru";
};
