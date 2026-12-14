// Contact form: delivers each message to hello@saberetl.com through Resend
// (https://resend.com). A website can't send email on its own; Resend does
// the sending. One environment variable on Vercel is enough:
//   RESEND_API_KEY  the Resend API key (keep it secret; never commit it)
// With the Resend account registered to hello@saberetl.com, Resend's shared
// sender (onboarding@resend.dev) can deliver there without any DNS setup.
// Optional, once saberetl.com is verified in Resend:
//   CONTACT_FROM    e.g. "SABER website <web@saberetl.com>"
//   CONTACT_TO      another inbox (defaults to hello@saberetl.com)
// Without RESEND_API_KEY the form answers 503 and the page offers email instead.

import { CONTACT_FORM_ENABLED } from "@/i18n/config";

const MAX = { name: 120, email: 200, company: 160, message: 5000 };
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  if (!CONTACT_FORM_ENABLED) return Response.json({ error: "disabled" }, { status: 404 });
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: a field people never see. Bots fill it; pretend it worked.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const company = clean(body.company, MAX.company);
  const message = clean(body.message, MAX.message);
  const lang = body.lang === "es" ? "es" : "en";
  if (!name || !isEmail(email) || message.length < 2) return Response.json({ error: "invalid" }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM || "SABER website <onboarding@resend.dev>";
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [process.env.CONTACT_TO || "hello@saberetl.com"],
      reply_to: email,
      subject: `Website: ${name}${company ? ` (${company})` : ""}`,
      text: [`Name: ${name}`, `Email: ${email}`, `Company: ${company || "-"}`, `Language: ${lang}`, "", message].join("\n"),
    }),
  });
  if (!res.ok) {
    console.error("contact: resend failed", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
