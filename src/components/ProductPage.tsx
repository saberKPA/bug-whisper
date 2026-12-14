"use client";

import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Contact } from "@/components/sections/Contact";
import { BrandIcon, Reveal } from "@/components/site/primitives";
import MosaicShaderBackground from "@/components/ui/mosaic-shader-background";
import { useIsMobile } from "@/hooks/use-mobile";

// The home hero's mosaic, turned well down for product pages: dimmer, fewer
// and smaller blobs, a slower drift and only a faint floor, so it stays
// present behind the headline without competing with it.
const SKY = {
  desktop: { intensity: 0.85, contrast: 1.8, blobs: 6, blobSize: 0.5, rows: 40, speed: 0.18, floor: { height: 0.26, strength: 0.65 } },
  mobile: { intensity: 1.0, contrast: 1.8, blobs: 4, blobSize: 0.36, rows: 52, speed: 0.18, floor: { height: 0.26, strength: 0.9 } },
};

/** Shared frame for a product page: header, a two-tone hero, the page's own
 * sections, then the same closing contact card as the home page. */
export function ProductPage({
  icon,
  large,
  kicker,
  title,
  titleMuted,
  intro,
  actions,
  children,
}: {
  icon: string;
  large?: boolean;
  kicker: string;
  title: string;
  titleMuted: string;
  intro: string;
  actions: ReactNode;
  children: ReactNode;
}) {
  const isMobile = useIsMobile();
  return (
    <div className="min-h-screen bg-surface text-ink">
      <SiteHeader />
      <main id="content">
        {/* Hero, pulled up under the 72px sticky header like the home page */}
        <section className="relative -mt-[72px]">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <MosaicShaderBackground accent="mono" {...(isMobile ? SKY.mobile : SKY.desktop)} interactive={false} height="100%" />
            {/* page color behind the copy: a full band on phones, a pool on the left on wider screens */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_14%,lch(var(--surface)/0.82)_32%,lch(var(--surface)/0.82)_72%,transparent_92%)] md:hidden" />
            <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_56%_68%_at_20%_52%,lch(var(--surface)/0.9),lch(var(--surface)/0.5)_55%,transparent_82%)] md:block" />
          </div>
          <div className="container-page relative pb-20 pt-[calc(72px+4rem)] md:pb-28 md:pt-[calc(72px+6rem)]">
          <Reveal now>
            <p className="flex items-center gap-2.5 text-small text-ink-3">
              <BrandIcon src={icon} className={large ? "-m-0.5 h-6 w-6 text-ink" : "h-5 w-5 text-ink"} />
              {kicker}
            </p>
            <h1 className="mt-6 max-w-[20ch] [text-wrap:balance] text-title-1 sm:text-display-3 md:text-display-2">
              <span className="text-ink">{title}</span> <span className="text-ink-3">{titleMuted}</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-large text-ink-2 [text-wrap:pretty] md:text-lead md:text-ink-3">{intro}</p>
          </Reveal>
          <Reveal now delay={100} className="mt-10 flex flex-wrap items-center gap-3">
            {actions}
          </Reveal>
          </div>
        </section>
        {children}
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

/** Numbered or plain cards in a grid, used for features and steps. */
const COLS = { 2: "grid gap-4 md:grid-cols-2", 3: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", 4: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4" };

/** A card with a `tag` is the one to notice: brighter border and a chip. */
export function CardGrid({
  items,
  numbered,
  cols = 3,
}: {
  items: { name: string; body: string; tag?: string }[];
  numbered?: boolean;
  cols?: 2 | 3 | 4;
}) {
  return (
    <div className={COLS[cols]}>
      {items.map((f, i) => (
        <Reveal key={f.name} delay={(i % cols) * 60}>
          <div className={f.tag ? "h-full rounded-2xl border border-ink-4 bg-surface-panel p-7" : "h-full rounded-2xl border border-line bg-surface-raised p-7"}>
            {(numbered || f.tag) && (
              <div className="flex h-6 items-center justify-between gap-3">
                <p className="font-mono text-mini text-ink-4">{numbered ? String(i + 1).padStart(2, "0") : ""}</p>
                {f.tag && <span className="rounded-full border border-line-2 px-2.5 py-0.5 text-micro text-ink">{f.tag}</span>}
              </div>
            )}
            <h3 className={numbered ? "mt-5 text-title-3 text-ink" : "text-title-3 text-ink"}>{f.name}</h3>
            <p className="mt-2.5 text-regular text-ink-3 [text-wrap:pretty]">{f.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
