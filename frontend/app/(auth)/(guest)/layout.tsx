import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { ROUTES } from "@/lib/constants";
import { getCurrentUserOptional } from "@/lib/data/auth";

export const instant = false;

export default async function GuestLayout({ children }: { children: ReactNode }) {
  if (await getCurrentUserOptional()) {
    redirect(ROUTES.dashboard);
  }
  return children;
}
