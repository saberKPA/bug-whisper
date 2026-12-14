"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { track } from "@vercel/analytics";
import { ArrowRight, Check, Mail, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useLanguage } from "@/contexts/LanguageContext";
import { whatsappLink } from "@/i18n/config";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "invalid" | "failed";

const field =
  // 16px on phones: iOS zooms into any smaller field when it is tapped.
  "w-full rounded-lg border border-line bg-surface px-3.5 text-[16px] sm:text-regular text-ink placeholder:text-ink-4 transition-colors hover:border-line-2 focus:border-ink-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/15";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline gap-1.5 text-small font-[510] text-ink-2">
        {label}
        {hint && <span className="font-normal text-ink-4">({hint})</span>}
      </span>
      {children}
    </label>
  );
}

export function ContactPage() {
  const { t, lang } = useLanguage();
  const p = t.contactPage;
  const email = t.contact.email;
  const wa = whatsappLink(t.contact.whatsappText);
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!data.name?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email?.trim() ?? "") || (data.message?.trim().length ?? 0) < 2) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSentTo(data.email.trim());
      setStatus("sent");
      track("Contact form sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      <SiteHeader />
      <main id="content" className="container-page pb-28 pt-16 md:pb-36 md:pt-24">
        {/* Phones: pitch, form, then other ways to reach us. Wide screens: pitch
            and other ways on the left, form on the right. */}
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr]">
          <div className="lg:col-start-1 lg:row-start-1">
            <h1 className="[text-wrap:balance] text-title-1 md:text-display-3">
              <span className="text-ink">{p.title}</span> <br className="hidden sm:block" />
              <span className="text-ink-3">{p.titleMuted}</span>
            </h1>
            <p className="mt-6 max-w-[440px] text-large text-ink-2 [text-wrap:pretty]">{p.intro}</p>
          </div>

          {/* The form */}
          <div className="rounded-2xl border border-line bg-surface-raised p-6 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            {status === "sent" ? (
              <div className="flex min-h-[420px] flex-col items-start justify-center" role="status">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-2 bg-surface">
                  <Check className="h-4 w-4 text-ink" strokeWidth={2} />
                </span>
                <h2 className="mt-6 text-title-3 text-ink">{p.successTitle}</h2>
                <p className="mt-2 text-regular text-ink-3">{p.successBody.replace("{email}", sentTo)}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={p.name}>
                    <input name="name" autoComplete="name" required maxLength={120} className={cn(field, "h-11")} />
                  </Field>
                  <Field label={p.email}>
                    <input name="email" type="email" autoComplete="email" required maxLength={200} className={cn(field, "h-11")} />
                  </Field>
                </div>
                <Field label={p.company} hint={p.optional}>
                  <input name="company" autoComplete="organization" maxLength={160} className={cn(field, "h-11")} />
                </Field>
                <Field label={p.message}>
                  <textarea name="message" required rows={6} maxLength={5000} placeholder={p.messagePlaceholder} className={cn(field, "resize-y py-3 leading-relaxed")} />
                </Field>
                {/* honeypot: hidden from people, tempting to bots */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

                {(status === "invalid" || status === "failed") && (
                  <p role="alert" className="text-small text-ink-2">
                    {status === "invalid" ? (
                      p.invalid
                    ) : (
                      <>
                        {p.failed}{" "}
                        <a href={`mailto:${email}`} className="text-ink underline decoration-line-2 underline-offset-4">
                          {email}
                        </a>
                        .
                      </>
                    )}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex h-10 items-center gap-2 rounded-full bg-btn px-4 text-regular font-[510] text-btn-ink transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {status === "sending" ? p.sending : p.submit}
                  {status !== "sending" && <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />}
                </button>
              </form>
            )}
          </div>

          {/* Other ways to reach us */}
          <div className="border-t border-line pt-8 lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="text-small text-ink-4">{p.other}</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${email}`} onClick={() => track("Email click")} className="group inline-flex items-center gap-3 text-regular text-ink-2 transition-colors hover:text-ink">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-raised">
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="text-ink-4">{p.emailLabel} · </span>
                    {email}
                  </span>
                </a>
              </li>
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("WhatsApp click")} className="group inline-flex items-center gap-3 text-regular text-ink-2 transition-colors hover:text-ink">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-raised">
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                    <span>{p.whatsappLabel}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
