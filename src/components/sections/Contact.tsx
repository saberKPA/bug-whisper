"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { ButtonLink, Reveal } from "../site/primitives";

export function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  return (
    <section id="contact" className="container-page pb-28 pt-8 md:pb-36">
      <Reveal className="rounded-2xl border border-line bg-surface-raised px-7 py-14 text-center md:py-20">
        <h2 className="text-title-2 text-ink sm:text-title-1 md:text-display-3">{c.title}</h2>
        <p className="mx-auto mt-4 max-w-[460px] text-large text-ink-3">{c.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href={`mailto:${c.email}`}>{c.cta}</ButtonLink>
          <a href={`mailto:${c.email}`} className="text-small text-ink-3 transition-colors hover:text-ink">
            {c.email}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
