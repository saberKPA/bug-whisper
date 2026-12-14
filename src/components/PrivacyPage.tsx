"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useLanguage } from "@/contexts/LanguageContext";

export function PrivacyPage() {
  const { t } = useLanguage();
  const p = t.privacy;
  const email = t.contact.email;
  return (
    <div className="min-h-screen bg-surface text-ink">
      <SiteHeader />
      <main id="content" className="container-page pb-28 pt-16 md:pb-36 md:pt-24">
        <article className="mx-auto max-w-[680px]">
          <h1 className="text-title-1 text-ink md:text-display-3">{p.title}</h1>
          <p className="mt-3 text-small text-ink-4">{p.updated}</p>
          <p className="mt-10 text-large text-ink-2 [text-wrap:pretty]">{p.intro}</p>
          {p.sections.map((s) => (
            <section key={s.heading} className="mt-12 border-t border-line pt-8">
              <h2 className="text-title-3 text-ink">{s.heading}</h2>
              <div className="mt-4 space-y-4 text-regular text-ink-2 [text-wrap:pretty]">
                {s.body.map((b) => (
                  <p key={b}>{b}</p>
                ))}
              </div>
            </section>
          ))}
          <p className="mt-12 border-t border-line pt-8 text-regular text-ink-2">
            {p.contact}{" "}
            <a href={`mailto:${email}`} className="text-ink underline decoration-line-2 underline-offset-4 transition-colors hover:decoration-ink">
              {email}
            </a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
