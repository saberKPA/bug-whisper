"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const { t, lang } = useLanguage();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-surface px-6 text-center">
      <div className="font-mono text-mini text-ink-4">404</div>
      <h1 className="text-display-3 text-ink md:text-display-1">{t.notFound.title}</h1>
      <a href={`/${lang}`} className="flex h-10 items-center rounded-full bg-btn px-4 text-regular font-[510] text-btn-ink transition-opacity hover:opacity-90">
        {t.notFound.back}
      </a>
    </div>
  );
};

export default NotFound;
