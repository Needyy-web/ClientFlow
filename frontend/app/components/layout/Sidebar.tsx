"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Archive,
  BookText,
  House,
  LogOut,
  Settings,
  User,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import FormError from "@/app/components/ui/FormError";
import { useI18n } from "@/app/components/i18n/I18nProvider";
import { useApiAction } from "@/app/hooks/use-api-action";
import { ROUTES } from "@/lib/constants";
import { logout } from "@/lib/mutations/auth";
import type { User as UserModel } from "@/types/user";

type SidebarProps = {
  user: UserModel;
};

export default function Sidebar({ user }: SidebarProps) {
  const { t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const { execute, isPending, error } = useApiAction();

  interface NavItem {
    label: string;
    href: string;
    icon: LucideIcon;
    requiresOrganization?: boolean;
  }

  const navlinks: NavItem[] = [
    {
      label: t("nav.dashboard"),
      href: ROUTES.dashboard,
      icon: House,
    },
    {
      label: t("nav.clients"),
      href: ROUTES.clients,
      icon: User,
      requiresOrganization: true,
    },
    {
      label: t("nav.orders"),
      href: ROUTES.orders,
      icon: BookText,
      requiresOrganization: true,
    },
    {
      label: t("nav.archive"),
      href: ROUTES.archive,
      icon: Archive,
      requiresOrganization: true,
    },
    {
      label: t("nav.employees"),
      href: ROUTES.employees,
      icon: Users,
      requiresOrganization: true,
    },
    {
      label: t("nav.settings"),
      href: ROUTES.settings,
      icon: Settings,
    },
  ];

  const visibleLinks = navlinks.filter(
    (link) => !link.requiresOrganization || user.organization_id !== null,
  );

  async function handleLogout() {
    await execute(() => logout(), {
      refresh: false,
      onSuccess: () => router.replace(ROUTES.home),
    });
  }

  return (
    <aside className="sticky top-4 flex h-[calc(100vh-2rem)] w-64 shrink-0 flex-col overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm">
      <nav className="flex flex-col gap-1">
        {visibleLinks.map((link) => {
          const isActive =
            pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              href={link.href}
              key={link.href}
              className={`flex h-10 w-full items-center gap-2 rounded-lg px-3 outline-none transition-colors duration-150 focus:ring-2 focus:ring-indigo-100 ${
                isActive
                  ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <link.icon size={18} strokeWidth={1.8} />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <FormError message={error} />
      <button
        className="mt-auto flex h-10 w-full cursor-pointer items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 px-3 text-slate-700 dark:text-slate-300 transition-colors duration-150 hover:bg-slate-100 dark:hover:bg-slate-800 active:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
        type="button"
        onClick={handleLogout}
        disabled={isPending}
      >
        <LogOut size={18} strokeWidth={1.8} />
        {isPending ? t("common.loading") : t("nav.logout")}
      </button>
    </aside>
  );
}
