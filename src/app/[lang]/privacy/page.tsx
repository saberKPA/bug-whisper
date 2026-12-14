import type { Metadata } from "next";
import { PrivacyPage } from "@/components/PrivacyPage";
import { isLang } from "@/i18n/config";
import { translations } from "@/i18n/translations";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const p = translations[lang].privacy;
  const title = `${p.title.replace(/\.$/, "")} · SABER`;
  return {
    title,
    description: p.meta,
    alternates: { canonical: `/${lang}/privacy`, languages: { en: "/en/privacy", es: "/es/privacy" } },
    openGraph: { title, description: p.meta, url: `/${lang}/privacy`, siteName: "SABER", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SABER" }] },
  };
}

export default function Page() {
  return <PrivacyPage />;
}
