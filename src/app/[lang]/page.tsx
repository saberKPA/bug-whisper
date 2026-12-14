import { HomePage } from "@/components/HomePage";
import { isLang } from "@/i18n/config";
import { translations } from "@/i18n/translations";

type Props = { params: Promise<{ lang: string }> };

export default async function Page({ params }: Props) {
  const { lang } = await params;
  // FAQ structured data, so search engines can show the answers in results
  const faq = isLang(lang)
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: translations[lang].faq.items.map((i) => ({
          "@type": "Question",
          name: i.q,
          acceptedAnswer: { "@type": "Answer", text: i.a },
        })),
      }
    : null;
  return (
    <>
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />}
      <HomePage />
    </>
  );
}
