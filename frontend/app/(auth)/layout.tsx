import type { ReactNode } from "react";

import I18nProvider from "@/app/components/i18n/I18nProvider";
import PublicLanguageSwitcher from "@/app/components/i18n/PublicLanguageSwitcher";
import PublicThemeProvider from "@/app/components/theme/PublicThemeProvider";
import PublicThemeToggle from "@/app/components/theme/PublicThemeToggle";
import { getDictionary } from "@/lib/i18n";
import { getPublicLanguage } from "@/lib/language/server";
import { getPublicTheme } from "@/lib/theme/server";

export const instant = false;

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const [language, theme] = await Promise.all([getPublicLanguage(), getPublicTheme()]);
  const dictionary = getDictionary(language);

  return (
    <I18nProvider language={language} dictionary={dictionary}>
      <PublicThemeProvider initialTheme={theme}>
        <div lang={language} className="relative bg-slate-100 dark:bg-slate-950">
          <div className="absolute right-4 top-3 z-10 flex items-center gap-2">
            <PublicLanguageSwitcher />
            <PublicThemeToggle
              switchToLightLabel={dictionary["theme.switchToLight"]}
              switchToDarkLabel={dictionary["theme.switchToDark"]}
            />
          </div>
          {children}
        </div>
      </PublicThemeProvider>
    </I18nProvider>
  );
}
