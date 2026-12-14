"use client";

import { SquareArrowOutUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ButtonLink, Reveal, SectionHeading } from "@/components/site/primitives";
import { CardGrid, ProductPage } from "@/components/ProductPage";

const SUMA_URL = "https://suma.saberetl.com";

export function SumaPage() {
  const { t, lang } = useLanguage();
  const p = t.sumaPage;
  return (
    <ProductPage
      icon="/brand/suma-icon.svg"
      large
      kicker={p.kicker}
      title={p.title}
      titleMuted={p.titleMuted}
      intro={p.intro}
      actions={
        <>
          <ButtonLink href={SUMA_URL} external>
            {t.work.suma.visit}
            <SquareArrowOutUpRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.75} />
          </ButtonLink>
          <ButtonLink href={`/${lang}/contact`} variant="ghost">
            {p.talk}
          </ButtonLink>
        </>
      }
    >
      {/* The app in a macOS-style window, fading out at the foot */}
      <section className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_90%_80%_at_70%_100%,lch(var(--hover)),lch(var(--panel))_70%)] pl-5 pt-5 sm:px-10 sm:pt-10 md:px-16 md:pt-16">
            {/* phones: the window runs off the right edge so the app stays readable */}
            <div className="w-[180%] overflow-hidden rounded-tl-xl border-l border-t border-line-2 bg-surface shadow-[0_24px_64px_-16px_rgb(0_0_0/0.7)] sm:w-full sm:rounded-t-xl sm:border-x">
              <div aria-hidden className="flex h-7 items-center gap-[7px] border-b border-black/60 px-3">
                <span className="size-[11px] rounded-full bg-[#ff5f57]" />
                <span className="size-[11px] rounded-full bg-[#febc2e]" />
                <span className="size-[11px] rounded-full bg-[#28c840]" />
              </div>
              <img key={lang} src={`/products/suma-app-${lang}.webp`} srcSet={`/products/suma-app-${lang}-1200.webp 1200w, /products/suma-app-${lang}.webp 2400w`} sizes="(min-width: 640px) min(100vw, 1100px), 180vw" alt={t.work.suma.caption} width={2400} height={1200} className="block w-full max-w-none grayscale-[30%]" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-panel to-transparent" />
          </div>
        </Reveal>
      </section>

      <section className="container-page py-24 md:py-32">
        <SectionHeading title={p.featuresTitle} subtitle={p.featuresSubtitle} />
        <div className="mt-12">
          <CardGrid items={p.features} />
        </div>
      </section>
    </ProductPage>
  );
}
