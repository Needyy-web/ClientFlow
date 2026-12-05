import Header from "@/app/components/layout/Header";
import Sidebar from "@/app/components/layout/Sidebar";
import I18nProvider from "@/app/components/i18n/I18nProvider";
import { getCurrentUser } from "@/lib/data/auth";
import { getDictionary } from "@/lib/i18n";

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  const language = user.language ?? "ru";

  return (
    <I18nProvider language={language} dictionary={getDictionary(language)}>
      <div className="flex min-h-screen gap-4 bg-slate-100 p-4">
        <Sidebar user={user} />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Header user={user} />
          <main className="flex-1 overflow-hidden rounded-xl bg-slate-50">
            {children}
          </main>
        </div>
      </div>
    </I18nProvider>
  );
}
