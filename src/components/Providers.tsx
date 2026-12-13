"use client";

import type { ReactNode } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import type { Lang } from "@/i18n/translations";

export function Providers({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LanguageProvider lang={lang}>{children}</LanguageProvider>;
}
