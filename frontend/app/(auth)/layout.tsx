import type { ReactNode } from "react";

import I18nProvider from "@/app/components/i18n/I18nProvider";
import PublicLanguageSwitcher from "@/app/components/i18n/PublicLanguageSwitcher";
import { getDictionary } from "@/lib/i18n";
import { getPublicLanguage } from "@/lib/language/server";
export const instant = false;

export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const language = await getPublicLanguage();


  return (
    <I18nProvider language={language} dictionary={getDictionary(language)}>
      <div className="fixed right-4 top-4 z-50 bg-white/80 backdrop-blur dark:bg-slate-900/80">
        <PublicLanguageSwitcher />
      </div>
      {children}
    </I18nProvider>
  );
}
