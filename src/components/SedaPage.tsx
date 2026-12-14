"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { ButtonLink, Reveal, SectionHeading } from "@/components/site/primitives";
import { CardGrid, ProductPage } from "@/components/ProductPage";
import { clients, logoHeight } from "@/components/site/clients";

export function SedaPage() {
  const { t, lang } = useLanguage();
  const p = t.sedaPage;
  return (
    <ProductPage
      icon="/brand/seda-icon.svg"
      kicker={p.kicker}
      title={p.title}
      titleMuted={p.titleMuted}
      intro={p.intro}
      actions={
        <ButtonLink href={`/${lang}/contact`} arrow>
          {p.talk}
        </ButtonLink>
      }
    >
      {/* Clients, right under the hero */}
      <section className="container-page">
        <Reveal className="border-y border-line py-8">
          <p className="text-micro text-ink-4">{p.clientsLabel}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-12 gap-y-5">
            {clients.map((c) =>
              c.named ? (
                <span key={c.alt} className="flex items-center gap-2 opacity-60">
                  <img src={c.src} alt="" width={c.width} height={c.height} style={{ height: logoHeight(c, 32) }} className="w-auto" />
                  <span className="text-small font-[510] leading-[1.15] text-ink">
                    {c.alt.split(" ").map((word) => (
                      <span key={word} className="block">
                        {word}
                      </span>
                    ))}
                  </span>
                </span>
              ) : (
                <img key={c.alt} src={c.src} alt={c.alt} width={c.width} height={c.height} style={{ height: logoHeight(c, 32) }} className="w-auto opacity-60" />
              ),
            )}
          </div>
        </Reveal>
      </section>

      <section className="container-page pt-24 md:pt-32">
        <SectionHeading title={p.servicesTitle} subtitle={p.servicesSubtitle} />
        <div className="mt-12">
          <CardGrid items={p.services} />
        </div>
      </section>

      {/* The zero-risk process: the heart of how SEDA wins clients */}
      <section className="container-page py-24 md:py-32">
        <SectionHeading title={p.processTitle} subtitle={p.processSubtitle} />
        <div className="mt-12">
          <CardGrid items={p.process} numbered cols={4} />
        </div>
        <Reveal className="mt-6">
          <p className="text-regular text-ink-2">{p.processNote}</p>
        </Reveal>
        <Reveal className="mt-10">
          <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-line-2 p-7 md:flex-row md:items-baseline md:gap-8">
            <h3 className="shrink-0 text-title-3 text-ink">{p.supportTitle}</h3>
            <p className="max-w-[640px] text-regular text-ink-3 [text-wrap:pretty]">{p.supportBody}</p>
          </div>
        </Reveal>
      </section>
    </ProductPage>
  );
}
