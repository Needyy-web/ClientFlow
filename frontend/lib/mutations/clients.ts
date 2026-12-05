import type { ClientCompany, ClientCompanyCreateInput } from "@/types/client";

import { API_ROUTES } from "../api/endpoints";
import { clientRequest } from "../api/client";

type ClientCompanyCreated = Pick<
  ClientCompany,
  "id" | "name" | "organization_id"
>;

export function createClientCompany(
  payload: ClientCompanyCreateInput,
): Promise<ClientCompanyCreated | undefined> {
  return clientRequest<ClientCompanyCreated>(API_ROUTES.clientCompanies, {
    method: "POST",
    body: payload,
  });
}
