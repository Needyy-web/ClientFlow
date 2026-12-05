import { API_ROUTES } from "../api/endpoints";
import { clientRequest } from "../api/client";

export type Organization = {
  id: number;
  name: string;
  created_at: string;
  deletion_requested_at?: string | null;
};

export function createOrganization(
  name: string,
): Promise<Organization | undefined> {
  return clientRequest<Organization>(API_ROUTES.organizations, {
    method: "POST",
    body: { name },
  });
}

export function renameOrganization(
  organizationId: number,
  name: string,
): Promise<Organization | undefined> {
  return clientRequest<Organization>(
    API_ROUTES.organization(organizationId),
    {
      method: "PATCH",
      body: { name },
    },
  );
}

export function transferOwnership(
  organizationId: number,
  userId: number,
  previousOwnerRole: "Admin" | "Employee",
): Promise<{ message: string } | undefined> {
  return clientRequest<{ message: string }>(
    API_ROUTES.organizationTransfer(organizationId),
    {
      method: "POST",
      body: {
        user_id: userId,
        previous_owner_role: previousOwnerRole,
      },
    },
  );
}

export function requestOrganizationDeletion(
  organizationId: number,
): Promise<Organization | undefined> {
  return clientRequest<Organization>(
    API_ROUTES.organization(organizationId),
    {
      method: "DELETE",
    },
  );
}

export function cancelOrganizationDeletion(
  organizationId: number,
): Promise<Organization | undefined> {
  return clientRequest<Organization>(
    API_ROUTES.organizationCancelDeletion(organizationId),
    {
      method: "POST",
    },
  );
}
