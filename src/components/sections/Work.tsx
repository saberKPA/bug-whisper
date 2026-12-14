"use client";
import { ArrowRight, SquareArrowOutUpRight } from "lucide-react";

import { useLanguage } from "@/contexts/LanguageContext";
import { BrandIcon, Reveal, SectionHeading } from "../site/primitives";
import { clients, logoHeight } from "../site/clients";

const SUMA_URL = "https://suma.saberetl.com";


// Icons are sized so their rings match. SUMA's crosshair arms reach well past
// its ring, so it is drawn larger and spills into the gap (same footprint).
function ProjectTitle({ icon, name, kind, large }: { icon: string; name: string; kind: string; large?: boolean }) {
  return (
    <div className="flex items-center gap-3.5">
      <BrandIcon src={icon} className={large ? "-m-1 h-11 w-11 text-ink" : "h-9 w-9 text-ink"} />
      <div>
        <h3 className="text-title-3 text-ink">{name}</h3>
        <p className="text-mini text-ink-3">{kind}</p>
      </div>
    </div>
  );
}

// Tags always sit on one line. A tag written "Long|Short" shows its short form
// below the `short` breakpoint, where the card is too narrow for the full row.
function Points({ items, short = "sm" }: { items: string[]; short?: "sm" | "lg" }) {
  const [shortCls, longCls] = short === "sm" ? ["sm:hidden", "max-sm:hidden"] : ["lg:hidden", "max-lg:hidden"];
  return (
    <ul className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {items.map((p) => {
        const [long, brief] = p.split("|");
        return (
          <li key={p} className="shrink-0 whitespace-nowrap rounded-full border border-line px-2 py-0.5 text-micro text-ink-3">
            {brief ? (
              <>
                <span className={shortCls}>{brief}</span>
                <span className={longCls}>{long}</span>
              </>
            ) : (
              long
            )}
          </li>
        );
      })}
    </ul>
  );
}

function LearnMore({ href, name, children }: { href: string; name: string; children: string }) {
  return (
    <a href={href} className="group -mt-2 inline-flex w-fit items-center gap-1.5 text-small font-[510] text-ink transition-colors hover:text-ink-2">
      {children}
      <span className="sr-only"> {name}</span>
      <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
    </a>
  );
}

export function Work() {
  const { t, lang } = useLanguage();
  const w = t.work;

  return (
    <section id="work" className="container-page py-24 md:py-32">
      <SectionHeading title={w.title} subtitle={w.subtitle} />

      <div className="mt-14 grid gap-4">
        {/* SUMA */}
        <Reveal>
          <article className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl border border-line bg-surface-raised lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
            <div className="flex flex-col gap-6 p-7 md:p-9">
              <ProjectTitle icon="/brand/suma-icon.svg" name={w.suma.name} kind={w.suma.kind} large />
              <p className="max-w-[440px] text-regular text-ink-2">{w.suma.body}</p>
              <LearnMore href={`/${lang}/suma`} name={w.suma.name}>{w.learnMore}</LearnMore>
              <div className="mt-auto">
                <Points items={w.suma.points} />
              </div>
            </div>
            {/* The SUMA app as a window peeking into the card: inset top-left,
                running off the right and bottom edges, fading out at the foot. */}
            <a
              href={SUMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={w.suma.visitLabel}
              className="group relative block min-h-[360px] overflow-hidden sm:min-h-[420px] lg:min-h-[300px] border-t border-line bg-[radial-gradient(ellipse_90%_80%_at_80%_100%,lch(var(--hover)),lch(var(--panel))_70%)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink-3 lg:border-l lg:border-t-0"
            >
              {/* macOS-style window: title bar with the traffic lights, then the app */}
              <div className="absolute left-6 top-6 w-[200%] transition-transform sm:left-7 sm:top-7 sm:w-[125%] duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 overflow-hidden rounded-tl-xl border-l border-t border-line-2 bg-surface shadow-[0_24px_64px_-16px_rgb(0_0_0/0.7)] md:left-10 md:top-10 lg:w-[125%]">
                <div aria-hidden className="flex h-7 items-center gap-[7px] border-b border-black/60 px-3">
                  <span className="size-[11px] rounded-full bg-[#ff5f57]" />
                  <span className="size-[11px] rounded-full bg-[#febc2e]" />
                  <span className="size-[11px] rounded-full bg-[#28c840]" />
                </div>
                <img
                  key={lang}
                  src={`/products/suma-app-${lang}.webp`}
                  srcSet={`/products/suma-app-${lang}-1200.webp 1200w, /products/suma-app-${lang}.webp 2400w`}
                  sizes="(min-width: 1024px) 820px, (min-width: 640px) 110vw, 180vw"
                  alt={w.suma.caption}
                  width={2400}
                  height={1200}
                  loading="lazy"
                  className="block w-full max-w-none grayscale-[30%]"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-surface-panel from-35% to-transparent lg:h-20 lg:from-0%" />
              {/* the visible call to action, pinned to the card's bottom-right corner */}
              <span className="absolute bottom-5 right-5 inline-flex h-9 items-center gap-2 rounded-full border border-line-2 bg-surface/80 px-4 text-mini font-[510] text-ink backdrop-blur-md transition-colors group-hover:border-ink-4 group-hover:bg-surface-hover/90 md:bottom-6 md:right-6">
                {w.suma.visit}
                <SquareArrowOutUpRight aria-hidden className="size-3.5 text-ink-3 transition-colors group-hover:text-ink" strokeWidth={1.75} />
              </span>
            </a>
          </article>
        </Reveal>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          {/* SEDA */}
          <Reveal>
            <article className="flex h-full flex-col gap-6 overflow-hidden rounded-2xl border border-line bg-surface-raised p-7 md:p-9">
              <ProjectTitle icon="/brand/seda-icon.svg" name={w.seda.name} kind={w.seda.kind} />
              <p className="max-w-[460px] text-regular text-ink-2 [text-wrap:pretty]">{w.seda.body}</p>
              <LearnMore href={`/${lang}/seda`} name={w.seda.name}>{w.learnMore}</LearnMore>
              <Points items={w.seda.points} short="lg" />
              <div className="mt-auto border-t border-line pt-6">
                <p className="text-micro text-ink-4">{w.seda.clientsLabel}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-4">
                  {clients.map((c) => (
                    c.named ? (
                      <span key={c.alt} className="flex items-center gap-2 opacity-60">
                        <img src={c.src} alt="" width={c.width} height={c.height} style={{ height: logoHeight(c, 32) }} className="w-auto" />
                        <span className="text-small font-[510] leading-[1.15] text-ink">
                          {c.alt.split(" ").map((word) => (
                            <span key={word} className="block">{word}</span>
                          ))}
                        </span>
                      </span>
                    ) : (
                      <img key={c.alt} src={c.src} alt={c.alt} width={c.width} height={c.height} style={{ height: logoHeight(c, 32) }} className="w-auto opacity-60" />
                    )
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Silo */}
          <Reveal delay={80}>
            <article className="flex h-full flex-col gap-6 rounded-2xl border border-dashed border-line-2 p-7 md:p-9">
              <ProjectTitle icon="/brand/silo-icon.svg" name={w.silo.name} kind={w.silo.kind} />
              <p className="text-regular text-ink-2 [text-wrap:pretty]">{w.silo.body}</p>
              {/* Redacted text, like a blacked-out document: word-sized bars that
                  hint there's more to say without saying what */}
              <div aria-hidden className="flex max-w-[340px] flex-col gap-[9px]">
                {[
                  [44, 72, 28, 96, 52],
                  [64, 36, 88, 56],
                  [80, 40, 60],
                ].map((line, i) => (
                  <div key={i} className="flex gap-1.5">
                    {line.map((wd, j) => (
                      <span key={j} className="h-[13px] rounded-[2px] bg-line-2/70" style={{ width: wd }} />
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-auto">
                <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-0.5 text-micro text-ink-3">
                  <span className="h-1.5 w-1.5 rounded-full border border-ink-3" />
                  {w.silo.status}
                </span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
