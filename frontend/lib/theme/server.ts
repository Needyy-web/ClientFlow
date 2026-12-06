import { cookies } from "next/headers";

import {
  PUBLIC_THEME_COOKIE,
  normalizePublicTheme,
  type PublicTheme,
} from "./shared";

export async function getPublicTheme(): Promise<PublicTheme> {
  const store = await cookies();
  return normalizePublicTheme(store.get(PUBLIC_THEME_COOKIE)?.value);
}
