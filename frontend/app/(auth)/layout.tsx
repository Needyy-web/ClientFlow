import type { ReactNode } from "react";

import I18nProvider from "@/app/components/i18n/I18nProvider";
import { getDictionary } from "@/lib/i18n";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <I18nProvider language="ru" dictionary={getDictionary("ru")}>
      {children}
    </I18nProvider>
  );
}
