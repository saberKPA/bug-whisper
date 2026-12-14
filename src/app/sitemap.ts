import type { MetadataRoute } from "next";
import { languages, SITE_URL } from "@/i18n/config";

// Every page in both languages, each pointing at its translation.
const pages = ["", "/suma", "/seda", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) =>
    languages.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/privacy" ? 0.3 : 0.7,
      alternates: { languages: Object.fromEntries(languages.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    })),
  );
}
