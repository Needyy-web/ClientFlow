import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import Header from "@/app/components/layout/Header";
import Sidebar from "@/app/components/layout/Sidebar";
import I18nProvider from "@/app/components/i18n/I18nProvider";
import ThemeProvider from "@/app/components/theme/ThemeProvider";
import { getUnreadNotifications } from "@/lib/data/notifications";
import { getCurrentUser } from "@/lib/data/auth";
import { formatDate } from "@/lib/format";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary, translate } from "@/lib/i18n";

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  const language = user.language ?? "ru";
  const theme = user.theme ?? "light";
  const labels = getDictionary(language);
  const deletionDate = user.deletion_requested_at
    ? new Date(Date.parse(user.deletion_requested_at) + 30 * 86_400_000).toISOString()
    : null;
  const unread = user.organization_id === null ? 0 : (await getUnreadNotifications()).count;

  return (
    <I18nProvider language={language} dictionary={labels}>
      <ThemeProvider initialTheme={theme}>
        <div lang={language} className="flex min-h-dvh flex-col gap-3 bg-slate-100 p-3 dark:bg-slate-950 md:flex-row md:gap-4 md:p-4">
          <Sidebar user={user} />
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <Header user={user} unread={unread} />
            {isDemoMode() && <p role="status" className="rounded-lg bg-slate-200 px-4 py-3 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">{labels["auth.demoReadOnly"]}</p>}
            {deletionDate && <aside role="status" className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
              {translate(labels, "dashboard.deletionWarning", { date: formatDate(deletionDate, user.date_format) })}{" "}
              <Link href={ROUTES.settingsOrganization} className="font-medium underline">{labels["organization.settingsTitle"]}</Link>
            </aside>}
            <main className="flex-1 overflow-hidden rounded-xl bg-slate-50 dark:bg-slate-900">
              {children}
            </main>
          </div>
        </div>
      </ThemeProvider>
    </I18nProvider>
  );
}
