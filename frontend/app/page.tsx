import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Archive,
  BookText,
  Check,
  Link2,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

import DemoLoginButton from "@/app/components/auth/DemoLoginButton";
import I18nProvider from "@/app/components/i18n/I18nProvider";
import PublicLanguageSwitcher from "@/app/components/i18n/PublicLanguageSwitcher";
import LandingPreview from "@/app/components/landing/LandingPreview";
import PublicThemeProvider from "@/app/components/theme/PublicThemeProvider";
import PublicThemeToggle from "@/app/components/theme/PublicThemeToggle";
import { buttonPrimaryClass } from "@/app/config/ui";
import { statusConfig } from "@/app/config/order-status";
import { isDemoMode } from "@/lib/demo-mode";
import { ROUTES } from "@/lib/constants";
import { getCurrentUserOptional } from "@/lib/data/auth";
import { getDictionary, translate } from "@/lib/i18n";
import { getPublicLanguage } from "@/lib/language/server";
import { getPublicTheme } from "@/lib/theme/server";

export const instant = false;

export default async function LandingPage() {
  const demoMode = isDemoMode();
  const user = await getCurrentUserOptional();
  if (user) {
    redirect(ROUTES.dashboard);
  }

  const [publicTheme, language] = await Promise.all([
    getPublicTheme(),
    getPublicLanguage(),
  ]);
  const dictionary = getDictionary(language);
  const t = (key: Parameters<typeof translate>[1]) => translate(dictionary, key);

  const features = [
    {
      icon: Link2,
      title: t("landing.featureClientsTitle"),
      text: t("landing.featureClientsText"),
    },
    {
      icon: BookText,
      title: t("landing.featureOrdersTitle"),
      text: t("landing.featureOrdersText"),
    },
    {
      icon: UserPlus,
      title: t("landing.featureTeamTitle"),
      text: t("landing.featureTeamText"),
    },
    {
      icon: Archive,
      title: t("landing.featureArchiveTitle"),
      text: t("landing.featureArchiveText"),
    },
  ];

  const steps = [
    {
      title: t("landing.stepAccountTitle"),
      text: t("landing.stepAccountText"),
    },
    {
      title: t("landing.stepOrganizationTitle"),
      text: t("landing.stepOrganizationText"),
    },
    {
      title: t("landing.stepWorkTitle"),
      text: t("landing.stepWorkText"),
    },
  ];

  const securityPoints = [
    t("landing.securityPoint1"),
    t("landing.securityPoint2"),
    t("landing.securityPoint3"),
  ];

  const workflow = [
    {
      label: t("order.status.New"),
      className: statusConfig.New.className,
    },
    {
      label: t("order.status.In Progress"),
      className: statusConfig["In Progress"].className,
    },
    {
      label: t("order.status.Completed"),
      className: statusConfig.Completed.className,
    },
    {
      label: t("order.status.Cancelled"),
      className: statusConfig.Cancelled.className,
    },
  ];

  return (
    <I18nProvider language={language} dictionary={dictionary}>
      <PublicThemeProvider initialTheme={publicTheme}>
        <div lang={language} className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <header className="border-b border-slate-200 dark:border-slate-800">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-6">
            <Link
              href={ROUTES.home}
              className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-slate-950 dark:text-slate-50"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-[13px] font-bold text-white">
                C
              </span>
              ClientFlow
            </Link>

            <nav
              aria-label={t("landing.navigation")}
              className="hidden items-center gap-7 text-sm text-slate-600 md:flex dark:text-slate-400"
            >
              <a
                href="#features"
                className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
              >
                {t("landing.navFeatures")}
              </a>
              <a
                href="#how"
                className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
              >
                {t("landing.navHow")}
              </a>
              <a
                href="#security"
                className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
              >
                {t("landing.navSecurity")}
              </a>
            </nav>

            <div className="flex items-center gap-1 sm:gap-2">
              <div>
                <PublicLanguageSwitcher />
              </div>
              <PublicThemeToggle
                switchToLightLabel={t("theme.switchToLight")}
                switchToDarkLabel={t("theme.switchToDark")}
              />
              <Link
                href={ROUTES.login}
                className="hidden h-10 items-center rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 sm:inline-flex dark:text-slate-400 dark:hover:text-slate-100"
              >
                {t("landing.ctaSecondary")}
              </Link>
              {demoMode ? <DemoLoginButton /> : <Link href={ROUTES.register} className={buttonPrimaryClass}>
                {t("landing.ctaPrimary")}
              </Link>}
            </div>
          </div>
        </header>

        <main>
          <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:pb-24 lg:pt-20">
            <div className="min-w-0">
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {t("landing.eyebrow")}
              </p>
              <h1 className="mt-4 max-w-[34rem] text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.035em] text-slate-950 sm:text-5xl dark:text-slate-50">
                {t("landing.title")}
              </h1>
              <p className="mt-5 max-w-[34rem] text-base leading-7 text-slate-600 dark:text-slate-400">
                {t("landing.subtitle")}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                {demoMode ? <DemoLoginButton /> : <Link href={ROUTES.register} className={buttonPrimaryClass}>
                  {t("landing.ctaPrimary")}
                  <ArrowRight size={16} />
                </Link>}
                <Link
                  href={ROUTES.login}
                  className="text-sm font-medium text-slate-600 underline-offset-4 transition-colors hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100"
                >
                  {t("landing.ctaSecondary")}
                </Link>
              </div>
              <p className="mt-5 max-w-md text-xs leading-5 text-slate-500 dark:text-slate-400">
                {t(demoMode ? "auth.demoReadOnly" : "landing.note")}
              </p>
            </div>

            <LandingPreview labels={dictionary} />
          </section>

          <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-md">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t("landing.workflowTitle")}
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {t("landing.workflowText")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {workflow.map((stage, index) => (
                  <span key={stage.label} className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${stage.className}`}
                    >
                      {stage.label}
                    </span>
                    {index < workflow.length - 1 ? (
                      <ArrowRight
                        size={14}
                        className="text-slate-400 dark:text-slate-600"
                      />
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section
            id="features"
            className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16"
          >
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50">
                {t("landing.featuresTitle")}
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">
                {t("landing.audienceText")}
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4 py-6">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                    <feature.icon size={18} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="how" className="mx-auto w-full max-w-6xl px-6 pb-20">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50">
              {t("landing.stepsTitle")}
            </h2>
            <div className="mt-8 grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-3 sm:gap-10 dark:border-slate-800">
              {steps.map((step, index) => (
                <div key={step.title}>
                  <span className="font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-slate-100">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="security"
            className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 lg:grid-cols-2 lg:gap-16">
              <div>
                <span className="flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-emerald-400">
                  <ShieldCheck size={20} strokeWidth={1.8} />
                </span>
                <h2 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-slate-50">
                  {t("landing.securityTitle")}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {t("landing.securityText")}
                </p>
              </div>

              <ul className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {securityPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 py-4 text-sm leading-6 text-slate-700 dark:text-slate-300"
                  >
                    <Check
                      size={16}
                      className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-400"
                      strokeWidth={2.2}
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mx-auto w-full max-w-3xl px-6 py-20 text-center sm:py-24">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50">
              {t("landing.finalTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-400">
              {t("landing.finalText")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              {demoMode ? <DemoLoginButton /> : <Link href={ROUTES.register} className={buttonPrimaryClass}>
                {t("landing.ctaPrimary")}
                <ArrowRight size={16} />
              </Link>}
              <Link
                href={ROUTES.login}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              >
                {t("landing.ctaSecondary")}
              </Link>
            </div>
          </section>
        </main>

          <footer className="border-t border-slate-200 dark:border-slate-800">
            <div className="mx-auto w-full max-w-6xl px-6 py-10">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-sm">
                <div className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                  <span className="flex size-7 items-center justify-center rounded-md bg-indigo-600 text-[11px] font-bold text-white">
                    C
                  </span>
                  ClientFlow
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {t("landing.footer")}
                </p>
              </div>

              <nav
                aria-label={t("landing.footerLinks")}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
              >
                <a
                  href="#features"
                  className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                >
                  {t("landing.navFeatures")}
                </a>
                <a
                  href="#how"
                  className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                >
                  {t("landing.navHow")}
                </a>
                <a
                  href="#security"
                  className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                >
                  {t("landing.navSecurity")}
                </a>
                <Link
                  href={ROUTES.login}
                  className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                >
                  {t("landing.ctaSecondary")}
                </Link>
                {!demoMode && <Link
                  href={ROUTES.register}
                  className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                >
                  {t("landing.ctaPrimary")}
                </Link>}
              </nav>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
              © ClientFlow
            </div>
            </div>
          </footer>
        </div>
      </PublicThemeProvider>
    </I18nProvider>
  );
}
