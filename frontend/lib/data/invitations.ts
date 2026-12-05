import type { Invitation, InvitationDetails } from "@/types/invitation";

import { API_ROUTES } from "../api/endpoints";
import { publicRequest } from "../api/public";
import { serverRequest } from "../api/server";

export function getInvitations(): Promise<Invitation[]> {
  return serverRequest<Invitation[]>(API_ROUTES.invitations);
}

export function getInvitationByToken(
  token: string,
): Promise<InvitationDetails> {
  return publicRequest<InvitationDetails>(API_ROUTES.invitationByToken(token));
}
