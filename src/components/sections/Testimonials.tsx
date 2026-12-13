"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Reveal, SectionHeading } from "../site/primitives";
import { clientLogo, logoHeight } from "../site/clients";

// The company's logo beside its name, with a hairline between them.
function Logo({ name, size }: { name: string; size: "lg" | "sm" }) {
  const logo = clientLogo(name);
  if (!logo) return null;
  return (
    <span className={`flex shrink-0 items-center border-r border-line ${size === "lg" ? "h-11 pr-4" : "h-9 pr-3"}`}>
      <img src={logo.src} alt="" width={logo.width} height={logo.height} style={{ height: logoHeight(logo, size === "lg" ? 36 : 28) }} className="w-auto opacity-80" />
    </span>
  );
}

export function Testimonials() {
  const { t } = useLanguage();
  const tm = t.testimonials;
  // Kicos leads, larger, on the left; the other two stack on the right.
  const featured = tm.quotes.find((q) => q.author === "Kicos") ?? tm.quotes[0];
  const rest = tm.quotes.filter((q) => q !== featured);

  return (
    <section id="customers" className="container-page py-24 md:py-32">
      <SectionHeading title={tm.title} subtitle={tm.subtitle} />

      <div className="mt-14 grid gap-4 lg:grid-cols-2">
        <Reveal className="lg:row-span-2">
          <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface-raised p-8 md:p-10">
            <blockquote className="flex-1 whitespace-pre-line text-lead text-ink md:text-title-3 md:font-normal">
              “{featured.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
              <Logo name={featured.author} size="lg" />
              <span>
                <span className="block text-small font-[510] text-ink">{featured.author}</span>
                <span className="block text-mini text-ink-3">{featured.company}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
        {rest.map((q, i) => (
          <Reveal key={q.author} delay={(i + 1) * 80}>
            <figure className="flex h-full flex-col rounded-2xl border border-line p-7">
              <blockquote className="flex-1 text-regular text-ink-2">“{q.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Logo name={q.author} size="sm" />
                <span className="text-mini">
                  <span className="font-[510] text-ink">{q.author}</span>
                  <span className="text-ink-3"> · {q.company}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
