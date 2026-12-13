"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./site/primitives";

/** Text-only language switch, styled like Linear's "Log in". */
function LangSwitch({ className }: { className?: string }) {
  const { t, setLang } = useLanguage();
  return (
    <button
      onClick={() => setLang(t.langSwitch.target)}
      className={cn("h-8 rounded-full px-3 pt-[2px] text-mini font-[510] text-ink-3 transition-colors hover:text-ink", className)}
    >
      {t.langSwitch.label}
    </button>
  );
}

export function SiteHeader() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Mobile menu: lock page scroll while open; close on Escape or when the
  // screen grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#work", label: t.nav.work },
    { href: "#customers", label: t.nav.customers },
    { href: "#about", label: t.nav.about },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        open
          ? "border-transparent bg-surface"
          : scrolled
            ? "border-line bg-surface/80 backdrop-blur-[20px]"
            : "border-transparent bg-transparent"
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-btn focus:px-3 focus:py-1.5 focus:text-mini focus:text-btn-ink"
      >
        {t.skip}
      </a>
      {/* Linear layout: logo left, nav links centred on the page, actions right.
          Equal 1fr side columns keep the links truly centred whatever the widths.
          Inter's capitals ride high in their line box, so header labels carry
          pt-[2px]: that drops them 1px onto the same centre line as the
          logo's letters and the Contact pill (measured, within half a pixel). */}
      <div className="container-page flex h-[72px] items-center md:grid md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="flex items-center justify-self-start" aria-label="SABER">
          {/* Official lockup: vector icon + "SABER" in Bank Gothic, drawn in the ink colour. */}
          <BrandIcon src="/brand/saber-lockup.svg" className="h-[36px] w-[136px] text-ink" />
        </a>

        <nav className="hidden items-center md:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="flex h-8 items-center rounded-full px-3 pt-[2px] text-mini font-[510] text-ink-3 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-1 justify-self-end md:flex">
          <LangSwitch />
          <a
            href="#contact"
            className="flex h-8 items-center rounded-full bg-btn px-3 pt-[2px] text-mini font-[510] text-btn-ink transition-opacity hover:opacity-90"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Two lines that fold into an X. */}
        <button
          className="relative -mr-2 ml-auto flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span
            className={cn(
              "absolute h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-300 ease-out",
              open ? "rotate-45" : "-translate-y-[3.5px]"
            )}
          />
          <span
            className={cn(
              "absolute h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-300 ease-out",
              open ? "-rotate-45" : "translate-y-[3.5px]"
            )}
          />
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[72px] flex flex-col bg-surface md:hidden"
        >
          <nav className="container-page flex flex-col gap-1 pt-6" aria-label="Main">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="menu-in py-2.5 text-title-1 text-ink transition-colors active:text-ink-3"
                style={{ animationDelay: `${40 + i * 50}ms` }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div
            className="menu-in container-page mt-auto flex flex-col gap-3 pb-[max(24px,env(safe-area-inset-bottom))]"
            style={{ animationDelay: `${40 + links.length * 50}ms` }}
          >
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-full bg-btn text-regular font-[510] text-btn-ink"
            >
              {t.nav.cta}
            </a>
            <LangSwitch className="h-11 self-center pt-0 text-small" />
          </div>
        </div>
      )}
    </header>
  );
}
