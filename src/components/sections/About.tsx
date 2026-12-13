"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Reveal, SectionHeading } from "../site/primitives";
import { LatamMap } from "./LatamMap";

export function About() {
  const { t } = useLanguage();
  const a = t.about;
  return (
    <section id="about" className="container-page py-24 md:py-32">
      <div className="grid items-center gap-12 border-t border-line pt-14 md:grid-cols-2 md:gap-16">
        <div>
          <SectionHeading title={a.title} subtitle={a.subtitle} />
          <Reveal delay={80} className="mt-8 space-y-5 text-large text-ink-2 [text-wrap:pretty]">
            {a.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
        <LatamMap className="mx-auto w-full max-w-[520px]" />
      </div>
    </section>
  );
}
