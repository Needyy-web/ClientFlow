"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useI18n } from "@/app/components/i18n/I18nProvider";
import { clientRequest } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/endpoints";
import { ROUTES } from "@/lib/constants";

export default function NotificationsLink({ unread }: { unread: number }) {
  const { t } = useI18n();
  const [lastServerCount, setLastServerCount] = useState(unread);
  const [count, setCount] = useState(unread);

  if (lastServerCount !== unread) {
    setLastServerCount(unread);
    setCount(unread);
  }

  useEffect(() => {
    let cancelled = false;
    let pending = false;
    async function update() {
      if (document.hidden || pending) return;
      pending = true;
      try {
        const next = await clientRequest<{ count: number }>(API_ROUTES.notificationsUnread);
        if (next && !cancelled) setCount(next.count);
      } catch {
        // Keep the last count until the next foreground refresh.
      } finally {
        pending = false;
      }
    }
    const interval = window.setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, [unread]);

  const label = `${t("notifications.title")} · ${t("notifications.unread", { count })}`;
  return <Link href={ROUTES.notifications} className="relative inline-flex size-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" title={label} aria-label={label}>
    <Bell size={19} aria-hidden />
    {count > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-indigo-600 px-1 text-[10px] font-semibold tabular-nums text-white">{count > 99 ? "99+" : count}</span>}
  </Link>;
}
