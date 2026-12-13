export type Lang = "en" | "es";

const en = {
  skip: "Skip to content",
  langSwitch: { label: "Español", target: "es" as Lang },
  nav: {
    work: "Work",
    customers: "Customers",
    about: "About",
    cta: "Contact",
  },
  hero: {
    // Two-tone headline: statement in ink, second sentence in gray.
    title: "Data infrastructure.",
    titleMuted: "Building the future.",
    subtitle:
      "Better decisions with the best software.",
    cta: "Contact us",
    secondary: "See our work",
  },
  work: {
    title: "Our work.",
    subtitle: "Products and data systems for the new era of software.",
    suma: {
      name: "SUMA",
      kind: "Medical infrastructure",
      body: "Medical software built for the new age of healthcare in Latin America. Clinical records, prescriptions and electronic invoicing in one interface engineered for care and precision, so doctors spend their time with patients, not paperwork.",
      points: ["AI", "Scheduling", "Invoicing", "GDPR compliant|GDPR"],
      visit: "Visit SUMA",
      visitLabel: "Visit SUMA at suma.saberetl.com (opens in a new tab)",
      caption: "The SUMA app: a doctor's home screen with today's agenda and next patient",
    },
    seda: {
      name: "SEDA",
      kind: "Data analytics",
      body: "From scattered data to clear decisions. We connect the systems a business runs on, turn them into numbers its team can trust and build the dashboards its leaders decide with.",
      points: ["Integrations|ETL", "Modeling", "Dashboards|BI", "Support"],
      clientsLabel: "Trusted by",
    },
    silo: {
      name: "Silo",
      kind: "Next product",
      body: "Something we've wanted to build for a long time. We'll share more when it's ready.",
      status: "In development",
    },
  },
  testimonials: {
    title: "Customers.",
    subtitle: "What the companies we work with say.",
    quotes: [
      {
        quote:
          "Since I started with Saber, I have acquired the necessary tools to understand what financial steps I should take to grow. It has been a key guide to identify which aspects I should strengthen and which I should eliminate within my entrepreneurship. Thanks to the information and clarity it has provided me, today I can make more strategic decisions aligned with the growth of my business.",
        author: "The Health Bag",
        company: "Healthcare & Nutrition",
      },
      {
        quote:
          "The automation work done by Saber has allowed us to access and understand our data in a far more efficient way. The way we now visualize information will help us drive a new stage of growth for our company, achieving this development more nimbly, securely, and, we hope, successfully.\n\nI strongly recommend that any company looking to gain a deeper understanding of how their operation works implement the knowledge and solutions gained through working with Saber.",
        author: "Kicos",
        company: "Food & Beverage",
      },
      {
        quote:
          "SABER has shown professionalism, commitment, and a real ability to understand the needs of Ventura Fitness, giving us clear and useful solutions that improve how we manage the business and make decisions. It has been an excellent experience working with their team.",
        author: "Ventura Fitness",
        company: "Fitness & Wellness",
      },
    ],
  },
  about: {
    title: "About SABER.",
    subtitle: "Building the infrastructure for Latin America's next era.",
    body: [
      "Most companies in the region still run on spreadsheets, disconnected systems and software built for somewhere else. We think the region deserves infrastructure made for it.",
      "SABER is building an ecosystem of products that share one data layer, so every tool a company runs on works together from day one. Our goal is to move the region's technology into the new era of data and software, built here, for Latin America and beyond.",
    ],
  },
  contact: {
    title: "Build with SABER.",
    titleMuted: "Let's talk about your data.",
    body: "Tell us about your company and what you need. We reply within one business day.",
    cta: "Email us",
    email: "hello@saberetl.com",
  },
  footer: {
    tagline: "Data infrastructure, products and services.",
    rights: "All rights reserved.",
  },
  notFound: {
    title: "This page doesn't exist.",
    back: "Back to home",
  },
};

export type Dict = typeof en;

const es: Dict = {
  skip: "Saltar al contenido",
  langSwitch: { label: "English", target: "en" },
  nav: {
    work: "Trabajo",
    customers: "Clientes",
    about: "Nosotros",
    cta: "Contacto",
  },
  hero: {
    title: "Infraestructura de datos.",
    titleMuted: "Construyendo el futuro.",
    subtitle:
      "Mejores decisiones con el mejor software.",
    cta: "Contáctanos",
    secondary: "Ver nuestro trabajo",
  },
  work: {
    title: "Nuestro trabajo.",
    subtitle: "Productos y sistemas de datos para la nueva era del software.",
    suma: {
      name: "SUMA",
      kind: "Infraestructura médica",
      body: "Software médico para la nueva era de la salud en Latinoamérica. Historia clínica, recetas y facturación electrónica en una interfaz diseñada para el cuidado y la precisión, para que los doctores dediquen su tiempo a sus pacientes, no al papeleo.",
      points: ["IA", "Agenda", "Facturación", "Cumple GDPR|GDPR"],
      visit: "Visitar SUMA",
      visitLabel: "Visitar SUMA en suma.saberetl.com (se abre en una pestaña nueva)",
      caption: "La app SUMA: la pantalla de inicio de una doctora con la agenda del día y el siguiente paciente",
    },
    seda: {
      name: "SEDA",
      kind: "Analítica de datos",
      body: "De datos dispersos a decisiones claras. Conectamos los sistemas con los que opera una empresa, los convertimos en números confiables y construimos los dashboards con los que deciden sus líderes.",
      points: ["Integraciones|ETL", "Modelado", "Dashboards|BI", "Soporte"],
      clientsLabel: "Confían en nosotros",
    },
    silo: {
      name: "Silo",
      kind: "Próximo producto",
      body: "Algo que llevamos mucho tiempo queriendo construir. Compartiremos más cuando esté listo.",
      status: "En desarrollo",
    },
  },
  testimonials: {
    title: "Clientes.",
    subtitle: "Lo que dicen las empresas con las que trabajamos.",
    quotes: [
      {
        quote:
          "Desde que empecé con Saber, he adquirido las herramientas necesarias para comprender qué pasos financieros debo tomar para crecer. Ha sido una guía clave para identificar qué aspectos debo fortalecer y cuáles debo eliminar dentro de mi emprendimiento. Gracias a la información y claridad que me ha brindado, hoy puedo tomar decisiones más estratégicas y alineadas con el crecimiento de mi negocio.",
        author: "The Health Bag",
        company: "Salud y Nutrición",
      },
      {
        quote:
          "El trabajo de automatización realizado por Saber nos ha permitido acceder y comprender nuestros datos de una manera mucho más eficiente. Además, la forma en que ahora visualizamos la información nos ayudará a impulsar una nueva etapa de crecimiento para nuestra empresa, logrando este desarrollo de manera más ágil, segura y, esperamos, exitosa.\n\nRecomiendo ampliamente a cualquier empresa que desee entender con mayor profundidad el funcionamiento de su operación implementar los conocimientos y soluciones adquiridos a través del trabajo con Saber.",
        author: "Kicos",
        company: "Alimentos y Bebidas",
      },
      {
        quote:
          "SABER ha demostrado profesionalismo, compromiso y una gran capacidad para entender las necesidades de Ventura Fitness, brindándonos soluciones claras y útiles para mejorar nuestra gestión y toma de decisiones. Ha sido una excelente experiencia trabajar con su equipo.",
        author: "Ventura Fitness",
        company: "Fitness y Bienestar",
      },
    ],
  },
  about: {
    title: "Sobre SABER.",
    subtitle: "Construyendo la infraestructura para la nueva era de Latinoamérica.",
    body: [
      "La mayoría de empresas de la región todavía funciona con hojas de cálculo, sistemas desconectados y software hecho para otros mercados. Creemos que la región merece infraestructura hecha para ella.",
      "SABER está construyendo un ecosistema de productos que comparten una misma capa de datos, para que todas las herramientas de una empresa funcionen juntas desde el primer día. Nuestro objetivo es llevar la tecnología de la región a la nueva era de los datos y el software, construida aquí, para Latinoamérica y el mundo.",
    ],
  },
  contact: {
    title: "Construye con SABER.",
    titleMuted: "Hablemos de tus datos.",
    body: "Cuéntanos sobre tu empresa y lo que necesitas. Respondemos en un día hábil.",
    cta: "Envíanos un correo",
    email: "hello@saberetl.com",
  },
  footer: {
    tagline: "Infraestructura de datos, productos y servicios.",
    rights: "Todos los derechos reservados.",
  },
  notFound: {
    title: "Esta página no existe.",
    back: "Volver al inicio",
  },
};

export const translations: Record<Lang, Dict> = { en, es };
