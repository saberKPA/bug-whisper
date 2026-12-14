"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import MosaicShaderBackground from "@/components/ui/mosaic-shader-background";
import { ButtonLink, Reveal } from "../site/primitives";
import { useIsMobile } from "@/hooks/use-mobile";
import { whatsappLink } from "@/i18n/config";
import { MessageCircle } from "lucide-react";

// The hero's mosaic, turned down: fewer, dimmer blobs and a slower drift, so
// the closing card echoes the first screen without competing with the copy.
// Rows are set so tiles come out about the hero's size at this height.
const SKY = {
  desktop: { intensity: 0.85, contrast: 1.7, blobs: 5, blobSize: 0.5, rows: 26, speed: 0.22, floor: { height: 0.3, strength: 0.7 } },
  mobile: { intensity: 0.95, contrast: 1.7, blobs: 4, blobSize: 0.4, rows: 30, speed: 0.22, floor: { height: 0.3, strength: 0.9 } },
};

export function Contact() {
  const { t, lang } = useLanguage();
  const c = t.contact;
  const wa = whatsappLink(c.whatsappText);
  const isMobile = useIsMobile();
  return (
    <section id="contact" className="container-page pb-28 pt-8 md:pb-36">
      <Reveal className="overflow-hidden rounded-2xl border border-line">
        <MosaicShaderBackground accent="mono" {...(isMobile ? SKY.mobile : SKY.desktop)} interactive={false} height="clamp(440px, 52vw, 520px)">
          {/* a pool of page color behind the copy so the tiles stay in the margins */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_62%_at_50%_50%,lch(var(--surface)/0.9),lch(var(--surface)/0.55)_60%,transparent_100%)] md:bg-[radial-gradient(ellipse_46%_60%_at_50%_50%,lch(var(--surface)/0.9),lch(var(--surface)/0.5)_60%,transparent_100%)]" />
          <div className="relative flex h-full flex-col items-center justify-center px-7 text-center">
            <h2 className="[text-wrap:balance] text-title-1 sm:text-display-3">
              <span className="text-ink">{c.title}</span>{" "}
              <br className="hidden sm:block" />
              <span className="text-ink-3">{c.titleMuted}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[420px] text-large text-ink-2 [text-wrap:pretty]">{c.body}</p>
            <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
              <div className="flex flex-col items-center gap-3 min-[420px]:flex-row">
                <ButtonLink href={`/${lang}/contact`} arrow>
                  {c.cta}
                </ButtonLink>
                {wa && (
                  <ButtonLink href={wa} variant="ghost" external>
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {c.whatsapp}
                  </ButtonLink>
                )}
              </div>
              <a href={`mailto:${c.email}`} className="text-small text-ink-3 transition-colors hover:text-ink">
                {c.email}
              </a>
            </div>
          </div>
        </MosaicShaderBackground>
      </Reveal>
    </section>
  );
}
