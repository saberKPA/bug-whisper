import type { Lang } from "./translations";

export const languages: Lang[] = ["en", "es"];
export const isLang = (v: string): v is Lang => (languages as string[]).includes(v);

export const SITE_URL = "https://www.saberetl.com";

// SABER's LinkedIn company page. Leave empty to hide the footer link.
export const LINKEDIN_URL = "https://www.linkedin.com/company/saberetlec";

// SABER's WhatsApp Business number: country code and number, digits only
// (e.g. "593991234567"). Leave empty to hide the WhatsApp buttons.
export const WHATSAPP_NUMBER = "593969282694";
export const WHATSAPP_DISPLAY = "+593 96 928 2694";

// The contact form on /contact. Off until email sending (Resend) is set up:
// see "Pending" in README.md. While off, the page shows email and WhatsApp.
export const CONTACT_FORM_ENABLED = false;

export const whatsappLink = (text: string) =>
  WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` : "";

export const meta: Record<Lang, { title: string; description: string; locale: string }> = {
  en: {
    title: "SABER: Data infrastructure",
    description:
      "Data infrastructure. Building the future. Better decisions with the best software, built in Latin America for companies across the region and beyond.",
    locale: "en_US",
  },
  es: {
    title: "SABER: Infraestructura de datos",
    description:
      "Infraestructura de datos. Construyendo el futuro. Mejores decisiones con el mejor software, creado en Latinoamérica para empresas de la región y del mundo.",
    locale: "es_EC",
  },
};
