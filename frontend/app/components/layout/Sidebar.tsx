"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Archive,
  BookText,
  House,
  LayoutDashboard,
  LogOut,
  Settings,
  User,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export default function Sidebar() {
  interface NavItem {
    label: string;
    href: string;
    icon: LucideIcon;
  }

  const navlinks: NavItem[] = [
    { label: "Главная", href: "/dashboard", icon: House },
    { label: "Клиенты", href: "/clients", icon: User },
    { label: "Заказы", href: "/orders", icon: BookText },
    { label: "Архив", href: "/archive", icon: Archive },
    { label: "Исполнители", href: "/employees", icon: Users },
    { label: "Настройки", href: "/settings", icon: Settings },
  ];

  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const response = await fetch("http://localhost:8000/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error(`Failed to logout: ${response.status}`);
    }
    router.replace("/login");
  }

  return (
    <aside className="m-4 flex w-64 shrink-0 flex-col rounded-xl bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <LayoutDashboard size={24} strokeWidth={1.8} />
        <h1 className="text-xl font-semibold text-slate-900">ClientFlow</h1>
      </div>
      <nav className="flex flex-col gap-1">
        {navlinks.map((link) => {
          const isActive =
            pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              href={link.href}
              key={link.href}
              className={`flex h-10 w-full items-center gap-2 rounded-lg px-3 outline-none transition-colors duration-150 focus:ring-2 focus:ring-indigo-100 ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <link.icon size={18} strokeWidth={1.8} />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <button
        className="mt-auto flex h-10 w-full cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-700 transition-colors duration-150 hover:bg-slate-100 active:bg-slate-200"
        type="button"
        onClick={handleLogout}
      >
        <LogOut size={18} strokeWidth={1.8} />
        Выход
      </button>
    </aside>
  );
}
