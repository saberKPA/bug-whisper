import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/Providers";
import { isLang, languages, LINKEDIN_URL, meta, SITE_URL } from "@/i18n/config";
import "@/index.css";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const m = meta[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    authors: [{ name: "SABER" }],
    alternates: { canonical: `/${lang}`, languages: { en: "/en", es: "/es" } },
    openGraph: { type: "website", url: `/${lang}`, title: m.title, description: m.description, locale: m.locale, siteName: "SABER", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SABER" }] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.jpg"] },
    // SABER icon: the SVG switches ink with the browser theme; .ico is the
    // fallback for older browsers; the Apple icon is used on home screens.
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "48x48" },
      ],
      apple: "/apple-touch-icon.png",
    },
  };
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SABER",
  url: SITE_URL,
  description: "Data infrastructure for the new era of software. SABER builds products and data systems for companies in Latin America and beyond.",
  email: "hello@saberetl.com",
  ...(LINKEDIN_URL ? { sameAs: [LINKEDIN_URL] } : {}),
};

export default async function RootLayout({ children, params }: Props & { children: ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`dark ${inter.variable} ${mono.variable}`} style={{ colorScheme: "dark" }}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Providers lang={lang}>{children}</Providers>
        {/* Vercel Web Analytics: page views only, no cookies (see /privacy) */}
        <Analytics />
      </body>
    </html>
  );
}
