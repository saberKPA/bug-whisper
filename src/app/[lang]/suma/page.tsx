import type { Metadata } from "next";
import { SumaPage } from "@/components/SumaPage";
import { isLang } from "@/i18n/config";
import { translations } from "@/i18n/translations";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const p = translations[lang].sumaPage;
  const title = `SUMA: ${p.title.replace(/\.$/, "")}`;
  return {
    title,
    description: p.meta,
    alternates: { canonical: `/${lang}/suma`, languages: { en: "/en/suma", es: "/es/suma" } },
    openGraph: { title, description: p.meta, url: `/${lang}/suma`, siteName: "SABER", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SABER" }] },
  };
}

export default function Page() {
  return <SumaPage />;
}
