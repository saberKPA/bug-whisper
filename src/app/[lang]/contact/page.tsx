import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { isLang } from "@/i18n/config";
import { translations } from "@/i18n/translations";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const p = translations[lang].contactPage;
  const title = `${p.title.replace(/\.$/, "")} · SABER`;
  return {
    title,
    description: p.meta,
    alternates: { canonical: `/${lang}/contact`, languages: { en: "/en/contact", es: "/es/contact" } },
    openGraph: { title, description: p.meta, url: `/${lang}/contact`, siteName: "SABER", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SABER" }] },
  };
}

export default function Page() {
  return <ContactPage />;
}
