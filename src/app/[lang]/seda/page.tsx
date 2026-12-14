import type { Metadata } from "next";
import { SedaPage } from "@/components/SedaPage";
import { isLang } from "@/i18n/config";
import { translations } from "@/i18n/translations";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const p = translations[lang].sedaPage;
  const title = `SEDA: ${p.title.replace(/\.$/, "")}`;
  return {
    title,
    description: p.meta,
    alternates: { canonical: `/${lang}/seda`, languages: { en: "/en/seda", es: "/es/seda" } },
    openGraph: { title, description: p.meta, url: `/${lang}/seda`, siteName: "SABER", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SABER" }] },
  };
}

export default function Page() {
  return <SedaPage />;
}
