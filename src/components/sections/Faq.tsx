"use client";

import { Plus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Reveal, SectionHeading } from "../site/primitives";

/** Questions and answers as native disclosure widgets: keyboard and screen
 * reader friendly, and readable even before scripts load. */
export function Faq() {
  const { t } = useLanguage();
  const f = t.faq;
  return (
    <section id="faq" className="container-page pb-24 md:pb-32">
      <div className="grid gap-10 border-t border-line pt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-16">
        <SectionHeading title={f.title} subtitle={f.subtitle} />
        <Reveal delay={80}>
          <div className="border-t border-line md:border-t-0">
            {f.items.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-large text-ink transition-colors hover:text-ink-2 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus aria-hidden className="h-4 w-4 shrink-0 text-ink-3 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.75} />
                </summary>
                <p className="max-w-[620px] pb-6 pr-10 text-regular text-ink-3 [text-wrap:pretty]">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
