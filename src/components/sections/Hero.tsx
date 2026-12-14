"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import MosaicShaderBackground from "@/components/ui/mosaic-shader-background";
import { ButtonLink, Reveal } from "../site/primitives";
import { useIsMobile } from "@/hooks/use-mobile";

// Background settings per screen size. Blobs are sized against the screen
// height but drift within its width, so on a tall, narrow phone the desktop
// values pile into one white mass: phones get fewer, smaller, dimmer blobs.
// `floor` adds an uneven band of light along the bottom that wanders on its
// own, on top of the drifting blobs.
const SKY = {
  desktop: { intensity: 1.0, contrast: 1.8, blobs: 7, blobSize: 0.45, rows: 52, speed: 0.3, floor: { height: 0.24, strength: 0.7 } },
  mobile: { intensity: 1.15, contrast: 1.8, blobs: 5, blobSize: 0.33, rows: 60, speed: 0.3, floor: { height: 0.26, strength: 1.0 } },
};

export function Hero() {
  const { t } = useLanguage();
  const h = t.hero;
  const isMobile = useIsMobile();
  return (
    // Full first screen, pulled up under the 72px sticky header.
    <section id="top" className="-mt-[72px]">
      <MosaicShaderBackground accent="mono" {...(isMobile ? SKY.mobile : SKY.desktop)} interactive={false} height="100svh">
        {/* Scrim behind the copy so the tiles never fight the text. On phones the
            copy spans the full width, so it gets a full-width band instead of the
            left-weighted pool used on wider screens. */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_18%,lch(var(--surface)/0.88)_36%,lch(var(--surface)/0.88)_70%,transparent_80%)] md:hidden" />
        <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_60%_65%_at_22%_55%,lch(var(--surface)/0.85),transparent_75%)] md:block" />
        <div className="container-page relative flex h-full flex-col justify-center pt-[72px]">
          <Reveal now>
            <h1 className="[text-wrap:balance] text-display-3 text-ink sm:text-display-2">
              <span className="text-ink">{h.title}</span>{" "}
              {/* the gray sentence starts its own line on wider screens */}
              <br className="hidden md:block" />
              <span className="text-ink-3">{h.titleMuted}</span>
            </h1>
            <p className="mt-6 max-w-[540px] text-large [text-wrap:pretty] md:[text-wrap:balance] text-ink-2 md:text-lead md:text-ink-3">{h.subtitle}</p>
          </Reveal>
          <Reveal now delay={100} className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="#contact">{h.cta}</ButtonLink>
            <ButtonLink href="#work" variant="ghost">
              {h.secondary}
            </ButtonLink>
          </Reveal>
        </div>
      </MosaicShaderBackground>
    </section>
  );
}
