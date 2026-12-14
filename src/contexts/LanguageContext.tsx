"use client";

import { createContext, useContext, type ReactNode } from "react";
import { translations, type Dict, type Lang } from "@/i18n/translations";

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * Language comes from the URL (/en, /es). Switching remembers the choice in a
 * cookie (used by the "/" redirect) and loads the other prerendered page. A full
 * load, not a client transition: the whole document changes, <html lang> included.
 */
export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const setLang = (l: Lang) => {
    if (l === lang) return;
    document.cookie = `saber-lang=${l}; path=/; max-age=31536000; samesite=lax`;
    window.location.assign(window.location.pathname.replace(/^\/(en|es)(?=\/|$)/, `/${l}`) + window.location.hash);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
