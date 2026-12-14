"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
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

type Product = { href: string; icon: string; large?: boolean; name: string; kind: string };

/** "Products" in the desktop bar: opens on hover or click, closes on Escape,
 * on a click elsewhere or when the pointer leaves. */
function ProductsMenu({ label, products, allWork, allWorkHref, active }: { label: string; products: Product[]; allWork: string; allWorkHref: string; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // a short grace period so the pointer can travel from the button to the panel
  const show = () => (clearTimeout(timer.current), setOpen(true));
  const hide = () => (timer.current = setTimeout(() => setOpen(false), 120));

  return (
    <div ref={ref} className="relative" onPointerEnter={(e) => e.pointerType === "mouse" && show()} onPointerLeave={(e) => e.pointerType === "mouse" && hide()}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="products-menu"
        className={cn(
          "flex h-8 items-center gap-1 rounded-full px-3 pt-[2px] text-mini font-[510] transition-colors hover:text-ink",
          open || active ? "text-ink" : "text-ink-3"
        )}
      >
        {label}
        <ChevronDown aria-hidden className={cn("-mt-[2px] h-3 w-3 transition-transform duration-200", open && "rotate-180")} strokeWidth={2} />
      </button>
      {open && (
        <div id="products-menu" className="menu-pop absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-2">
          <div className="rounded-2xl border border-line-2 bg-surface-raised/95 p-1.5 shadow-[0_24px_48px_-12px_rgb(0_0_0/0.6)] backdrop-blur-[20px]">
            {products.map((p) => (
              <a key={p.href} href={p.href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-surface-hover">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface">
                  <BrandIcon src={p.icon} className={p.large ? "h-[22px] w-[22px] text-ink" : "h-[18px] w-[18px] text-ink"} />
                </span>
                <span>
                  <span className="block text-small font-[510] text-ink">{p.name}</span>
                  <span className="block text-mini text-ink-3">{p.kind}</span>
                </span>
              </a>
            ))}
            <div className="mx-2.5 my-1 border-t border-line" />
            <a href={allWorkHref} onClick={() => setOpen(false)} className="group flex items-center justify-between rounded-xl px-2.5 py-2.5 text-mini text-ink-3 transition-colors hover:bg-surface-hover hover:text-ink">
              {allWork}
              <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const { t, lang } = useLanguage();
  // Section links point at the home page, so they also work from other pages
  // (on the home page itself they just scroll).
  const home = `/${lang}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // which page we're on, to mark its link (set after mount: pages are prerendered)
  const [path, setPath] = useState("");
  useEffect(() => setPath(window.location.pathname.replace(/\/$/, "")), []);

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

  const products: Product[] = [
    { href: `${home}/suma`, icon: "/brand/suma-icon.svg", large: true, name: t.work.suma.name, kind: t.work.suma.kind },
    { href: `${home}/seda`, icon: "/brand/seda-icon.svg", name: t.work.seda.name, kind: t.work.seda.kind },
  ];
  const links = [
    { href: `${home}#customers`, label: t.nav.customers },
    { href: `${home}#about`, label: t.nav.about },
    { href: `${home}#faq`, label: t.nav.faq },
  ];
  const onProduct = products.some((p) => p.href === path);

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
        <a href={`${home}#top`} className="flex items-center justify-self-start" aria-label="SABER">
          {/* Official lockup: vector icon + "SABER" in Bank Gothic, drawn in the ink colour. */}
          <BrandIcon src="/brand/saber-lockup.svg" className="h-[36px] w-[136px] text-ink" />
        </a>

        <nav className="hidden items-center md:flex" aria-label="Main">
          <ProductsMenu label={t.nav.products} products={products} allWork={t.nav.allWork} allWorkHref={`${home}#work`} active={onProduct} />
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
            href={`${home}/contact`}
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
          <nav className="container-page flex flex-col gap-1 overflow-y-auto pt-6" aria-label="Main">
            <p className="menu-in pb-1 text-mini text-ink-4" style={{ animationDelay: "40ms" }}>
              {t.nav.products}
            </p>
            {products.map((p, i) => (
              <a
                key={p.href}
                href={p.href}
                onClick={() => setOpen(false)}
                aria-current={p.href === path ? "page" : undefined}
                className="menu-in flex items-center gap-3 py-2 transition-colors active:opacity-70"
                style={{ animationDelay: `${90 + i * 50}ms` }}
              >
                <BrandIcon src={p.icon} className={p.large ? "-m-0.5 h-8 w-8 text-ink" : "h-7 w-7 text-ink"} />
                <span>
                  <span className="block text-title-2 leading-tight text-ink">{p.name}</span>
                  <span className="block text-small text-ink-3">{p.kind}</span>
                </span>
              </a>
            ))}
            <div className="menu-in my-3 border-t border-line" style={{ animationDelay: "190ms" }} />
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="menu-in py-2.5 text-title-1 text-ink transition-colors active:text-ink-3"
                style={{ animationDelay: `${240 + i * 50}ms` }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div
            className="menu-in container-page mt-auto flex flex-col gap-3 pb-[max(24px,env(safe-area-inset-bottom))]"
            style={{ animationDelay: `${240 + links.length * 50}ms` }}
          >
            <a
              href={`${home}/contact`}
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
