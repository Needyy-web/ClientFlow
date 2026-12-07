import type {
  InvitationAcceptInput,
  InvitationCreateInput,
  InvitationCreated,
} from "@/types/invitation";

import { clientRequest } from "../api/client";
import { API_ROUTES } from "../api/endpoints";

type InvitationAccepted = {
  message: string;
  user_id: number;
};

type InvitationRevoked = {
  id: number;
  email: string;
};

export function createInvitation(
  payload: InvitationCreateInput,
): Promise<InvitationCreated | undefined> {
  return clientRequest<InvitationCreated>(API_ROUTES.invitations, {
    method: "POST",
    body: payload,
  });
}

export function revokeInvitation(
  invitationId: number,
): Promise<InvitationRevoked | undefined> {
  return clientRequest<InvitationRevoked>(
    API_ROUTES.invitation(invitationId),
    {
      method: "DELETE",
    },
  );
}

export function acceptInvitation(
  token: string,
  payload: InvitationAcceptInput,
): Promise<InvitationAccepted | undefined> {
  return clientRequest<InvitationAccepted>(
    API_ROUTES.invitationAccept(token),
    {
      method: "POST",
      body: payload,
    },
  );
}

export function joinInvitation(token: string) {
  return clientRequest<InvitationAccepted>(API_ROUTES.invitationJoin(token), { method: "POST" });
}
