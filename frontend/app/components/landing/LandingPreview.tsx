import {
  Archive,
  BookText,
  House,
  Settings,
  Users,
} from "lucide-react";

import Avatar from "@/app/components/ui/Avatar";
import { statusConfig } from "@/app/config/order-status";
import type { Dictionary } from "@/lib/i18n";
import type { OrderStatus } from "@/types/order";

const navItems = [
  { label: "nav.dashboard", icon: House },
  { label: "nav.clients", icon: Users },
  { label: "nav.orders", icon: BookText, active: true },
  { label: "nav.archive", icon: Archive },
  { label: "nav.employees", icon: Users },
  { label: "nav.settings", icon: Settings },
] as const;

const orders: Array<{
  title: keyof Dictionary;
  company: string;
  assignee: string;
  due: string;
  status: OrderStatus;
}> = [
  {
    title: "landing.sampleA",
    company: "Northstar",
    assignee: "Alex Morgan",
    due: "18.12",
    status: "In Progress",
  },
  {
    title: "landing.sampleB",
    company: "Atlas Group",
    assignee: "Taylor Reed",
    due: "22.12",
    status: "New",
  },
  {
    title: "landing.sampleC",
    company: "Boreal",
    assignee: "Casey Wells",
    due: "12.12",
    status: "Completed",
  },
  {
    title: "landing.sampleD",
    company: "Vector",
    assignee: "Jamie Park",
    due: "—",
    status: "Cancelled",
  },
];

export default function LandingPreview({ labels }: { labels: Dictionary }) {
  return (
    <div
      aria-hidden="true"
      className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <span className="size-2 rounded-full bg-slate-300 dark:bg-slate-700" />
        <span className="size-2 rounded-full bg-slate-300 dark:bg-slate-700" />
        <span className="size-2 rounded-full bg-slate-300 dark:bg-slate-700" />
        <div className="ml-3 flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-[10px] text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          {labels["landing.example"]}
        </div>
      </div>

      <div className="flex">
        <div className="hidden w-36 shrink-0 border-r border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-950/40 sm:block">
          <div className="mb-4 flex items-center gap-1.5 text-[11px] font-semibold text-slate-900 dark:text-slate-100">
            <span className="flex size-5 items-center justify-center rounded-md bg-indigo-600 text-[10px] font-bold text-white">
              C
            </span>
            ClientFlow
          </div>

          <div className="flex flex-col gap-0.5">
            {navItems.map((item) => (
              <span
                key={labels[item.label]}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] ${
                  "active" in item
                    ? "bg-indigo-50 font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                <item.icon size={13} strokeWidth={1.8} />
                {labels[item.label]}
              </span>
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-slate-900 dark:text-slate-100">{labels["nav.orders"]}</p>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                {labels["order.listDescription"]}
              </p>
            </div>
            <span className="shrink-0 rounded-md bg-indigo-600 px-2 py-1 text-[10px] font-medium text-white">
              {labels["dashboard.newOrder"]}
            </span>
          </div>

          <div className="flex gap-4 border-b border-slate-200 px-4 text-[11px] dark:border-slate-800">
            <span className="border-b-2 border-indigo-600 py-2 font-medium text-slate-900 dark:text-slate-100">
              {labels["dashboard.activeOrders"]}
            </span>
            <span className="py-2 text-slate-500 dark:text-slate-400">{labels["nav.archive"]}</span>
          </div>

          <table className="w-full table-fixed text-left">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
              <tr>
                <th className="px-4 py-2 font-medium">{labels["nav.orders"]}</th>
                <th className="hidden w-[26%] px-3 py-2 font-medium sm:table-cell">
                  {labels["order.assignee"]}
                </th>
                <th className="w-[32%] px-3 py-2 font-medium sm:w-[22%]">
                  {labels["order.status"]}
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={labels[order.title]}
                  className="border-t border-slate-100 first:border-t-0 dark:border-slate-800"
                >
                  <td className="px-4 py-3">
                    <p className="truncate text-[12px] font-medium text-slate-900 dark:text-slate-100">
                      {labels[order.title]}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-slate-500 dark:text-slate-400">
                      {order.due === "—"
                        ? order.company
                        : `${order.company} · ${order.due}`}
                    </p>
                  </td>
                  <td className="hidden px-3 py-3 sm:table-cell">
                    <span className="flex items-center gap-1.5">
                      <Avatar name={order.assignee} size={18} />
                      <span className="truncate text-[11px] text-slate-600 dark:text-slate-400">
                        {order.assignee.split(" ")[0]}
                      </span>
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium whitespace-nowrap ${statusConfig[order.status].className}`}
                    >
                      {labels[`order.status.${order.status}`]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
