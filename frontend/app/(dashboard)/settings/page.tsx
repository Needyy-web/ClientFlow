import Link from "next/link";

import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";
import AvatarCard from "@/app/components/settings/AvatarCard";
import ProfileNameForm from "@/app/components/settings/ProfileNameForm";
import OrganizationControls from "@/app/components/settings/OrganizationControls";
import PreferencesForm from "@/app/components/settings/PreferencesForm";
import SecurityForms from "@/app/components/settings/SecurityForms";
import { getUsers } from "@/lib/data/users";
import ThemeToggle from "@/app/components/settings/ThemeToggle";
import { buttonPrimaryClass } from "@/app/config/ui";
import { ROUTES } from "@/lib/constants";
import { getCurrentUser } from "@/lib/data/auth";
import { getSettings } from "@/lib/data/settings";
import { formatDate } from "@/lib/format";
import { isDemoMode } from "@/lib/demo-mode";
import { getDictionary, translate, type TranslationKey } from "@/lib/i18n";

export const instant = false;

export default async function SettingsPage() {
  const [currentUser, settings] = await Promise.all([
    getCurrentUser(),
    getSettings(),
  ]);

  const language = currentUser.language ?? "ru";
  const dictionary = getDictionary(language);
  const t = (key: TranslationKey) => translate(dictionary, key);

  const demoMode = isDemoMode();
  const { user, organization, counts } = settings;
  const members = !demoMode && user.role === "Owner" && organization ? await getUsers() : [];
  const roleLabel = user.role ? t(`role.${user.role}`) : t("role.none");

  return (
    <PageContainer>
      <PageHeader
        title={t("settings.title")}
        description={t("settings.description")}
      />

      <div className={demoMode ? "max-w-xl" : "grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]"}>
        {!demoMode && <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t("settings.profile")}
            </h2>

            <div className="mt-5 border-t border-slate-100 dark:border-slate-800 pt-5">
              <AvatarCard
                name={user.name}
                hasAvatar={user.has_avatar}
                avatarUpdatedAt={user.avatar_updated_at}
              />
            </div>

            <div className="mt-5 border-t border-slate-100 dark:border-slate-800 pt-5">
              <ProfileNameForm name={user.name} />
            </div>
          </section>

          <section id="appearance" className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t("settings.appearance")}
            </h2>
            <div className="mt-5 border-t border-slate-100 dark:border-slate-800 pt-5">
              <ThemeToggle />
              <PreferencesForm key={JSON.stringify([currentUser.language, currentUser.date_format, currentUser.notify_email, currentUser.notify_in_app])} user={currentUser} />
            </div>
          </section>

          <section id="security" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-semibold text-slate-900 dark:text-slate-100">{t("settings.security")}</h2>
            <SecurityForms pendingEmail={user.pending_email} />
          </section>

          {organization ? (
            <section id="organization" className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t("organization.settingsTitle")}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {t("organization.settingsDescription")}
              </p>

              <dl className="mt-5 space-y-3 border-t border-slate-100 dark:border-slate-800 pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {t("organization.name")}
                  </dt>
                  <dd className="truncate font-medium text-slate-900 dark:text-slate-100">
                    {organization.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {t("organization.createdAt")}
                  </dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100">
                    {formatDate(organization.created_at, currentUser.date_format)}
                  </dd>
                </div>
                {organization.owner && <div className="flex justify-between gap-4"><dt>{t("settings.organizationOwner")}</dt><dd>{organization.owner.name}</dd></div>}
              </dl>
              {user.role === "Owner" && <OrganizationControls key={organization.name} organization={organization} candidates={members.filter((member) => member.id !== user.id)} />}
            </section>
          ) : (
            <section className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t("settings.noOrganization")}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">
                {t("settings.noOrganizationText")}
              </p>
              <Link
                href={ROUTES.organizationNew}
                className={`${buttonPrimaryClass} mt-5`}
              >
                {t("dashboard.createOrganization")}
              </Link>
            </section>
          )}
        </div>}

        <aside className="space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t("settings.accountSummary")}
            </h2>

            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  {t("settings.email")}
                </dt>
                <dd className="mt-0.5 break-all font-medium text-slate-900 dark:text-slate-100">
                  {user.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  {t("settings.role")}
                </dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {roleLabel}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  {t("settings.organizationName")}
                </dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {user.organization_id === null
                    ? t("settings.noOrganization")
                    : organization?.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  {t("settings.registeredAt")}
                </dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {formatDate(user.created_at, currentUser.date_format)}
                </dd>
              </div>
            </dl>
          </section>

          {counts ? (
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t("settings.counts")}
              </h2>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {t("settings.clientsCount")}
                  </dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">
                    {counts.clients}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {t("settings.ordersCount")}
                  </dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">
                    {counts.orders}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {t("settings.employeesCount")}
                  </dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">
                    {counts.employees}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 dark:border-slate-800 pt-4 text-sm">
                <Link
                  href={ROUTES.clients}
                  className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                >
                  {t("nav.clients")}
                </Link>
                <Link
                  href={ROUTES.orders}
                  className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                >
                  {t("nav.orders")}
                </Link>
                <Link
                  href={ROUTES.employees}
                  className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                >
                  {t("nav.employees")}
                </Link>
              </div>
            </section>
          ) : null}
        </aside>
      </div>
    </PageContainer>
  );
}
