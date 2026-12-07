import type { ClientCompany } from "@/types/client";

import { API_ROUTES } from "../api/endpoints";
import { serverRequest } from "../api/server";

export function getClientCompanies(): Promise<ClientCompany[]> {
  return serverRequest<ClientCompany[]>(API_ROUTES.clientCompanies);
}

export function getClientCompany(id: number): Promise<ClientCompany> {
  return serverRequest<ClientCompany>(API_ROUTES.clientCompany(id), { notFoundOn404: true });
}
