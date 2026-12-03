export type ClientCompany = {
  id: number;
  name: string;
  organization_id: number;
  contact_name: string | null;
  email: string | null;
  phone: string | null;
  notes: string | null;
};

export type ClientCompanyCreateInput = {
  name: string;
  contact_name: string | null;
  email: string | null;
  phone: string | null;
  notes: string | null;
};
