import Header from "@/app/components/layout/Header";
import Sidebar from "@/app/components/layout/Sidebar";
import { getCurrentUser } from "@/lib/data/auth";

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen flex bg-slate-100">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <Header user={user} />
        <main className="flex-1 bg-slate-50">{children}</main>
      </div>
    </div>
  );
}
