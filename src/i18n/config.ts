import type { Lang } from "./translations";

export const languages: Lang[] = ["en", "es"];
export const isLang = (v: string): v is Lang => (languages as string[]).includes(v);

export const SITE_URL = "https://saberetl.com";

export const meta: Record<Lang, { title: string; description: string; locale: string }> = {
  en: {
    title: "SABER: Data infrastructure",
    description:
      "SABER is the data infrastructure company. We build best-in-class software and help businesses make better decisions with their data.",
    locale: "en_US",
  },
  es: {
    title: "SABER: Infraestructura de datos",
    description:
      "SABER es la empresa de infraestructura de datos. Creamos software de primer nivel y ayudamos a las empresas a tomar mejores decisiones con sus datos.",
    locale: "es_EC",
  },
};
