import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookText,
  Building2,
  CalendarClock,
  CheckCircle2,
  Layers,
  LockKeyhole,
  Settings,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";

import { buttonPrimaryClass, buttonSecondaryClass } from "@/app/config/ui";
import { getCurrentUserOptional } from "@/lib/data/auth";
import { ROUTES } from "@/lib/constants";
import { getDictionary, translate } from "@/lib/i18n";

export const instant = false;

const featureIcons = [Users, BookText, CalendarClock, Layers, LockKeyhole, Settings];

export default async function LandingPage() {
  const user = await getCurrentUserOptional();
  if (user) {
    redirect(ROUTES.dashboard);
  }

  const dictionary = getDictionary("ru");
  const t = (key: Parameters<typeof translate>[1]) => translate(dictionary, key);

  const features = [
    t("landing.featureClients"),
    t("landing.featureOrders"),
    t("landing.featureTeam"),
    t("landing.featureArchive"),
    t("landing.featureSecurity"),
    t("landing.featureSettings"),
  ];

  const steps = [
    t("landing.stepAccount"),
    t("landing.stepOrganization"),
    t("landing.stepWork"),
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="relative">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/30">
              <Sparkles size={18} />
            </span>
            ClientFlow
          </div>
          <nav className="flex items-center gap-2">
            <Link
              href={ROUTES.login}
              className="inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t("landing.ctaSecondary")}
            </Link>
            <Link
              href={ROUTES.register}
              className={`${buttonPrimaryClass} hidden sm:inline-flex`}
            >
              {t("landing.ctaPrimary")}
            </Link>
          </nav>
        </header>

        <main>
          <section className="mx-auto grid w-full max-w-6xl gap-14 px-6 pb-24 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-indigo-300">
                <Sparkles size={14} />
                {t("landing.eyebrow")}
              </p>
              <h1 className="mt-6 max-w-2xl text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
                {t("landing.title")}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                {t("landing.subtitle")}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href={ROUTES.register} className={buttonPrimaryClass}>
                  {t("landing.ctaPrimary")}
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href={ROUTES.login}
                  className={`${buttonSecondaryClass} border-white/15 bg-white/5 text-slate-100 hover:bg-white/10`}
                >
                  {t("landing.ctaSecondary")}
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
                {[
                  t("landing.featureSecurity"),
                  t("landing.featureTeam"),
                  t("landing.featureArchive"),
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-transparent to-violet-500/10 blur-2xl" />
              <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                    <Building2 size={18} className="text-indigo-300" />
                    {t("dashboard.organization")}
                  </div>
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    {t("nav.workspace")}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    [t("dashboard.clients"), "24"],
                    [t("dashboard.activeOrders"), "12"],
                    [t("dashboard.archivedOrders"), "36"],
                    [t("dashboard.employees"), "8"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
                    >
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-2 text-2xl font-semibold text-white">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    {t("dashboard.recentOrders")}
                  </p>
                  <div className="mt-3 space-y-3">
                    {[
                      "Редизайн корпоративного сайта",
                      "Интеграция с CRM",
                      "Поддержка интернет-магазина",
                    ].map((title, index) => (
                      <div
                        key={title}
                        className="flex items-center justify-between gap-3"
                      >
                        <span className="truncate text-sm text-slate-200">
                          {title}
                        </span>
                        <span
                          className={[
                            "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium",
                            index === 0
                              ? "bg-indigo-400/10 text-indigo-300"
                              : index === 1
                                ? "bg-amber-400/10 text-amber-300"
                                : "bg-emerald-400/10 text-emerald-300",
                          ].join(" ")}
                        >
                          {index === 0
                            ? "In Progress"
                            : index === 1
                              ? "New"
                              : "Completed"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="border-y border-white/10 bg-white/[0.02]">
            <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-indigo-300">
                  {t("landing.audienceTitle")}
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                  {t("landing.audienceTitle")}
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-400">
                  {t("landing.audienceText")}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-indigo-300">
                  {t("landing.featuresTitle")}
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {features.map((feature, index) => {
                    const Icon = featureIcons[index] ?? CheckCircle2;
                    return (
                      <div
                        key={feature}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4"
                      >
                        <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
                          <Icon size={18} />
                        </span>
                        <span className="text-sm leading-6 text-slate-200">
                          {feature}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-6xl px-6 py-20">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-indigo-300">
              {t("landing.stepsTitle")}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-indigo-500/15 text-sm font-semibold text-indigo-300 ring-1 ring-indigo-400/20">
                    {index + 1}
                  </span>
                  <p className="mt-5 text-base leading-7 text-slate-200">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto w-full max-w-6xl px-6 pb-24">
            <div className="relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-600/20 via-slate-900 to-violet-600/10 p-10 text-center shadow-2xl">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(129,140,248,0.18),transparent_55%)]" />
              <div className="relative">
                <UserPlus size={30} className="mx-auto text-indigo-300" />
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">
                  {t("landing.finalTitle")}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300">
                  {t("landing.finalText")}
                </p>
                <Link
                  href={ROUTES.register}
                  className={`${buttonPrimaryClass} mt-8`}
                >
                  {t("landing.ctaPrimary")}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-slate-500 sm:flex-row">
            <span>{t("landing.footer")}</span>
            <span>© {new Date().getFullYear()} ClientFlow</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
