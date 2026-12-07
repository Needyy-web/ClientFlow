import type { ClientCompany, ClientCompanyCreateInput } from "@/types/client";

import { API_ROUTES } from "../api/endpoints";
import { clientRequest } from "../api/client";

export function createClientCompany(
  payload: ClientCompanyCreateInput,
): Promise<ClientCompany | undefined> {
  return clientRequest<ClientCompany>(API_ROUTES.clientCompanies, {
    method: "POST",
    body: payload,
  });
}

export function updateClientCompany(id: number, payload: ClientCompanyCreateInput) {
  return clientRequest<ClientCompany>(API_ROUTES.clientCompany(id), { method: "PATCH", body: payload });
}

export function deleteClientCompany(id: number) {
  return clientRequest<ClientCompany>(API_ROUTES.clientCompany(id), { method: "DELETE" });
}
