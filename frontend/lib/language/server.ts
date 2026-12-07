import { cookies } from "next/headers";

import { LANGUAGE_COOKIE } from "@/lib/constants";
import { normalizeLanguage, type Language } from "@/lib/i18n";

export async function getPublicLanguage(): Promise<Language> {
  const store = await cookies();
  return normalizeLanguage(store.get(LANGUAGE_COOKIE)?.value);
}
