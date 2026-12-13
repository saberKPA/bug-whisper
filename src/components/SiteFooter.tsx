"use client";

import { LanguageToggle } from "./LanguageToggle";
import { BrandIcon } from "./site/primitives";
import { useLanguage } from "@/contexts/LanguageContext";

export function SiteFooter() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const links = [
    { href: "#work", label: t.nav.work },
    { href: "#customers", label: t.nav.customers },
    { href: "#about", label: t.nav.about },
    { href: `mailto:${t.contact.email}`, label: t.contact.email },
  ];

  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-3">
          <a href="#top" className="flex items-center gap-2.5" aria-label="SABER">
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
          <div className="text-mini text-ink-4">
            © {year} SABER. {t.footer.rights}
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
