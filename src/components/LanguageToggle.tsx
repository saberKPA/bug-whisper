"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import type { Lang } from "@/i18n/translations";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const options: Lang[] = ["en", "es"];
  return (
    <div
      role="group"
      aria-label="Language"
      className={cn("flex h-8 items-center rounded-md border border-line p-0.5 text-micro font-[510]", className)}
    >
      {options.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "h-full rounded-[5px] px-2 uppercase transition-colors",
            lang === l ? "bg-surface-hover text-ink" : "text-ink-3 hover:text-ink"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
