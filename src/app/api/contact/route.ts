// Contact form: sends each message to the SABER inbox through Resend
// (https://resend.com). Needs these environment variables on Vercel:
//   RESEND_API_KEY  the Resend API key (keep it secret; never commit it)
//   CONTACT_FROM    a sender on a domain verified in Resend,
//                   e.g. "SABER website <web@saberetl.com>"
//   CONTACT_TO      where messages go (defaults to hello@saberetl.com)
// Without RESEND_API_KEY the form answers 503 and the page offers email instead.

const MAX = { name: 120, email: 200, company: 160, message: 5000 };
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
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
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return Response.json({ error: "not_configured" }, { status: 503 });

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
