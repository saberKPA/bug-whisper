"use client";

import { Linkedin } from "lucide-react";
import { LanguageToggle } from "./LanguageToggle";
import { BrandIcon } from "./site/primitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { LINKEDIN_URL } from "@/i18n/config";

export function SiteFooter() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();
  const home = `/${lang}`;
  const links = [
    { href: `${home}#work`, label: t.nav.work },
    { href: `${home}#customers`, label: t.nav.customers },
    { href: `${home}#about`, label: t.nav.about },
    { href: `mailto:${t.contact.email}`, label: t.contact.email },
  ];

  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-3">
          <a href={`${home}#top`} className="flex items-center gap-2.5" aria-label="SABER">
            <BrandIcon src="/brand/saber-lockup.svg" className="h-[28px] w-[106px] text-ink" />
          </a>
        </div>
        <div className="md:col-span-9 flex flex-col gap-8 sm:flex-row sm:justify-between">
          <p className="text-small text-ink-3">{t.footer.tagline}</p>
          <ul className="flex flex-col gap-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-small text-ink-3 transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col-reverse gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-mini text-ink-3">
            <span>
              © {year} SABER. {t.footer.rights}
            </span>
            <a href={`${home}/privacy`} className="transition-colors hover:text-ink">
              {t.footer.privacy}
            </a>
          </div>
          <div className="flex items-center gap-3">
            {LINKEDIN_URL && (
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SABER on LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-surface-hover hover:text-ink"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
              </a>
            )}
            <LanguageToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
