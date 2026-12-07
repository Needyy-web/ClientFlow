import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import NotificationsList from "@/app/components/notifications/NotificationsList";
import { getCurrentUser } from "@/lib/data/auth";
import { getNotifications, getUnreadNotifications } from "@/lib/data/notifications";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary } from "@/lib/i18n";

export default async function NotificationsPage() {
  const [user, notifications, { count }] = await Promise.all([getCurrentUser(), getNotifications(), getUnreadNotifications()]);
  return <PageContainer>
    <PageHeader title={getDictionary(user.language)["notifications.title"]} />
    <NotificationsList items={notifications} unread={count} format={user.date_format} readOnly={isDemoMode()} />
  </PageContainer>;
}
