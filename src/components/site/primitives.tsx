"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Fades children in the first time they scroll into view. `now` is for the
 * first screen: the fade runs in CSS on load instead of waiting for scripts. */
export function Reveal({
  children,
  delay = 0,
  className,
  now,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  now?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || now) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [now]);

  return (
    <div ref={ref} className={cn(now ? "reveal-now" : "reveal", className)} style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Linear-style two-tone heading: statement in ink, second sentence in gray. */
export function SectionHeading({
  title,
  subtitle,
  className,
  center,
}: {
  title: string;
  subtitle?: string;
  className?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={cn(center && "text-center", className)}>
      <h2 className={cn("max-w-[30ch] text-title-2 sm:text-title-1 md:text-display-3", center && "mx-auto")}>
        <span className="text-ink">{title}</span>
        {subtitle && <span className="text-ink-3"> {subtitle}</span>}
      </h2>
    </Reveal>
  );
}

/**
 * Product icon drawn from an SVG file as a CSS mask, so it takes the current
 * text color and follows the theme whatever fills the source file uses.
 */
export function BrandIcon({ src, label, className }: { src: string; label?: string; className?: string }) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("inline-block shrink-0 bg-current", className)}
      style={{
        WebkitMask: `url(${src}) center / contain no-repeat`,
        mask: `url(${src}) center / contain no-repeat`,
      }}
    />
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  arrow?: boolean;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "group inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-regular font-[510] transition-colors",
        variant === "primary"
          ? "bg-btn text-btn-ink hover:opacity-90"
          : "border border-line bg-surface-panel text-ink hover:bg-surface-hover",
        className
      )}
    >
      {children}
      {arrow && <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />}
    </a>
  );
}
