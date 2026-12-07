import Link from "next/link";

import { buttonSecondaryClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { getCurrentUser } from "@/lib/data/auth";
import { getDictionary } from "@/lib/i18n";

export default async function WorkspaceNotFound() {
  const user = await getCurrentUser();
  const labels = getDictionary(user.language);
  return <section className="mx-auto max-w-2xl p-8 text-center">
    <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{labels["error.notFound"]}</h1>
    <Link className={`${buttonSecondaryClass} mt-4`} href={ROUTES.dashboard}>{labels["nav.dashboard"]}</Link>
  </section>;
}
