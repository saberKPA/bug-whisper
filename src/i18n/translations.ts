export type Lang = "en" | "es";

const en = {
  skip: "Skip to content",
  langSwitch: { label: "Español", target: "es" as Lang },
  nav: {
    work: "Work",
    products: "Products",
    allWork: "See all our work",
    customers: "Customers",
    about: "About",
    faq: "FAQ",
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
    learnMore: "Learn more",
    subtitle: "Products and data systems for the new era of software.",
    suma: {
      name: "SUMA",
      kind: "Medical infrastructure",
      body: "Medical software built for the new age of healthcare in Latin America. Clinical records, prescriptions and electronic invoicing in one interface engineered for care and precision, so doctors spend their time with patients, not paperwork.",
      points: ["AI", "Scheduling", "Invoicing", "Patient privacy|Privacy"],
      visit: "Visit SUMA",
      visitLabel: "Visit SUMA at suma.saberetl.com (opens in a new tab)",
      caption: "The SUMA app: a doctor's home screen with today's agenda and next patient",
    },
    seda: {
      name: "SEDA",
      kind: "Data analytics",
      body: "From scattered data to clear decisions. We connect the systems a business runs on, turn them into numbers its team can trust and build the dashboards its leaders decide with. We build it free, and you only pay if it works for you.",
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
  faq: {
    title: "Questions.",
    subtitle: "Straight answers.",
    items: [
      {
        q: "What does SABER do?",
        a: "We build software and data systems for companies in Latin America. SUMA is our medical software for doctors and practices; SEDA is our data and analytics service, where we connect a company's systems and build the dashboards its leaders decide with.",
      },
      {
        q: "Where do you work?",
        a: "We're based in Ecuador and Spain, and work with companies across Latin America and Europe, in Spanish or English.",
      },
      {
        q: "Do we have to replace the systems we already use?",
        a: "No. SEDA connects to the tools you already run on, from sales and inventory to accounting and spreadsheets, and brings their data together. Nothing has to be thrown out.",
      },
      {
        q: "How is our data kept safe?",
        a: "Your data stays yours. We only handle it on your instructions and under a written agreement that sets out how it's protected, where it's stored and how it's deleted.",
      },
      {
        q: "Who is SUMA for?",
        a: "Doctors and medical practices that want clinical records, prescriptions, scheduling and electronic invoicing in one place. You can see it at suma.saberetl.com.",
      },
      {
        q: "How do we get started?",
        a: "With a data diagnosis. We sign an NDA first, then get to know your business and the systems it runs on, and meet with you to agree on a plan and a roadmap. Send us a message or write to us on WhatsApp to set it up.",
      },
      {
        q: "What does it cost to try SEDA?",
        a: "Nothing. We build the full solution for free and you use it on a trial of two weeks to a month, depending on the solution. If it works for you, you pay when the trial ends. If it doesn't, we take it back, at no cost to you.",
      },
    ],
  },
  contact: {
    title: "Build with SABER.",
    titleMuted: "Let's talk about your data.",
    body: "Tell us about your company and what you need. We reply within one business day.",
    cta: "Send a message",
    whatsapp: "WhatsApp",
    whatsappText: "Hi SABER! I found you through your website.",
    email: "hello@saberetl.com",
  },
  sumaPage: {
    meta: "SUMA is medical software for the new age of healthcare in Latin America: clinical records, prescriptions, scheduling and electronic invoicing in one place.",
    kicker: "SUMA · Medical infrastructure",
    title: "Medical software for the new age of healthcare.",
    titleMuted: "Built for doctors in Latin America.",
    intro: "SUMA brings clinical records, prescriptions, scheduling and electronic invoicing into one calm interface, so doctors spend their time with patients, not paperwork.",
    featuresTitle: "Everything a practice runs on.",
    featuresSubtitle: "In one place.",
    features: [
      { name: "Clinical records", body: "Every visit, diagnosis and note in one patient history, ready before the patient walks in." },
      { name: "Prescriptions", body: "Write prescriptions from the patient's record, with every one kept in their history." },
      { name: "Scheduling", body: "The day's agenda at a glance: who's next, who has arrived and who's running late." },
      { name: "Electronic invoicing", body: "Invoice each visit electronically from the same screen, without a separate system." },
      { name: "AI throughout", body: "AI takes care of the busywork across the app, so doctors keep their attention on the patient." },
      { name: "Patient privacy", body: "Built around patient privacy, with each practice's data kept to its own team." },
    ],
    talk: "Talk to us",
  },
  sedaPage: {
    meta: "SEDA is SABER's data and analytics service: we connect a business's systems, model its data and build the dashboards its leaders decide with.",
    kicker: "SEDA · Data analytics",
    title: "From scattered data to clear decisions.",
    titleMuted: "Data and analytics, done for you.",
    intro: "We connect the systems a business runs on, turn them into numbers its team can trust and build the dashboards its leaders decide with.",
    servicesTitle: "What we do.",
    servicesSubtitle: "Connect, model, decide.",
    services: [
      { name: "Connect", body: "We link the systems you already use, from sales and inventory to accounting and spreadsheets, into one reliable flow of data." },
      { name: "Model", body: "We clean and organize that data into clear definitions, so every team works from the same numbers." },
      { name: "Decide", body: "We build the dashboards your leaders use every day, designed around the decisions they actually make." },
    ],
    processTitle: "How we work.",
    processSubtitle: "Zero risk, from day one.",
    process: [
      { name: "Data diagnosis", body: "We sign an NDA first. Then we get to know your business: how it runs and which systems it runs on." },
      { name: "Plan and roadmap", body: "We meet to walk you through what we found and agree on how to implement it, step by step." },
      { name: "We build it, free", body: "We build the full solution at no cost, and you use it on a free trial of two weeks to a month, depending on the solution." },
      { name: "You decide", body: "If it works for you, you pay when the trial ends. If it doesn't, we take it back, at no cost and no risk to you.", tag: "Zero risk" },
    ],
    processNote: "You only pay for a solution you've already used and know works for you.",
    supportTitle: "And we stay.",
    supportBody: "Businesses change, and so does their data. We keep the pipelines running and the dashboards current as you grow.",
    clientsLabel: "Trusted by",
    talk: "Start with a data diagnosis",
  },
  contactPage: {
    meta: "Tell SABER about your company and what you need. We reply within one business day.",
    title: "Talk to SABER.",
    titleMuted: "Tell us what you need.",
    intro: "A few lines about your company and what you're working on is all we need. We reply within one business day.",
    other: "Prefer another way?",
    emailAction: "Write to us",
    whatsappAction: "Message us",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    name: "Name",
    email: "Work email",
    company: "Company",
    optional: "optional",
    message: "How can we help?",
    messagePlaceholder: "What does your company do, and what would you like to solve?",
    submit: "Send message",
    sending: "Sending…",
    successTitle: "Thanks, your message is on its way.",
    successBody: "We'll reply to {email} within one business day.",
    invalid: "Please add your name, a valid email and a short message.",
    failed: "We couldn't send your message just now. Please write to us directly at",
  },
  footer: {
    tagline: "Data infrastructure for the new era of software.",
    rights: "All rights reserved.",
    privacy: "Privacy",
  },
  privacy: {
    meta: "How SABER handles the information you share with us through this website.",
    title: "Privacy policy.",
    updated: "Last updated December 14, 2026",
    intro:
      "This policy explains what information SABER collects through this website and when you write to us, and what we do with it. Our products are covered by their own agreements with each client.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "This website has no advertising or tracking cookies. It sets one cookie, saber-lang, which only remembers the language you chose.",
          "When you email us, we receive your name, your email address and whatever you include in your message.",
          "Our hosting provider keeps standard server logs, such as IP address and browser type, to deliver the site and keep it secure.",
          "We count visits with Vercel Web Analytics, which uses no cookies and doesn't identify you. It tells us which pages are read and roughly where visitors come from, nothing more.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "We use your messages only to reply to you and to talk about working together. We don't sell your information or share it for marketing.",
        ],
      },
      {
        heading: "Client data",
        body: [
          "When a company works with us, we handle its data only on its instructions and under a written agreement that sets out how the data is protected, where it is stored and how it is deleted.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep correspondence while it's useful to our relationship with you, and delete it when you ask, unless the law requires us to keep it.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Under Ecuador's Organic Law on Personal Data Protection (LOPDP), the EU's General Data Protection Regulation (GDPR) in Spain, and similar laws where you live, you can ask to access, correct or delete your personal data, or object to how we use it. Write to us and we'll respond within the time the law requires.",
        ],
      },
    ],
    contact: "Questions about this policy or your data? Write to",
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
    products: "Productos",
    allWork: "Ver todo nuestro trabajo",
    customers: "Clientes",
    about: "Nosotros",
    faq: "Preguntas",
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
    learnMore: "Conocer más",
    subtitle: "Productos y sistemas de datos para la nueva era del software.",
    suma: {
      name: "SUMA",
      kind: "Infraestructura médica",
      body: "Software médico para la nueva era de la salud en Latinoamérica. Historia clínica, recetas y facturación electrónica en una interfaz diseñada para el cuidado y la precisión, para que los doctores dediquen su tiempo a sus pacientes, no al papeleo.",
      points: ["IA", "Agenda", "Facturación", "Privacidad del paciente|Privacidad"],
      visit: "Visitar SUMA",
      visitLabel: "Visitar SUMA en suma.saberetl.com (se abre en una pestaña nueva)",
      caption: "La app SUMA: la pantalla de inicio de una doctora con la agenda del día y el siguiente paciente",
    },
    seda: {
      name: "SEDA",
      kind: "Analítica de datos",
      body: "De datos dispersos a decisiones claras. Conectamos los sistemas con los que opera una empresa, los convertimos en números confiables y construimos los dashboards con los que deciden sus líderes. Lo construimos gratis y solo pagas si te funciona.",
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
  faq: {
    title: "Preguntas.",
    subtitle: "Respuestas claras.",
    items: [
      {
        q: "¿Qué hace SABER?",
        a: "Construimos software y sistemas de datos para empresas en Latinoamérica. SUMA es nuestro software médico para doctores y consultorios; SEDA es nuestro servicio de datos y analítica, donde conectamos los sistemas de una empresa y construimos los dashboards con los que deciden sus líderes.",
      },
      {
        q: "¿Dónde trabajan?",
        a: "Estamos en Ecuador y España, y trabajamos con empresas de Latinoamérica y Europa, en español o en inglés.",
      },
      {
        q: "¿Tenemos que reemplazar los sistemas que ya usamos?",
        a: "No. SEDA se conecta a las herramientas con las que ya trabajas, desde ventas e inventario hasta contabilidad y hojas de cálculo, y une sus datos. No hay que desechar nada.",
      },
      {
        q: "¿Cómo protegen nuestros datos?",
        a: "Tus datos siguen siendo tuyos. Solo los tratamos según tus instrucciones y bajo un acuerdo escrito que define cómo se protegen, dónde se almacenan y cómo se eliminan.",
      },
      {
        q: "¿Para quién es SUMA?",
        a: "Para doctores y consultorios que quieren historia clínica, recetas, agenda y facturación electrónica en un solo lugar. Puedes verlo en suma.saberetl.com.",
      },
      {
        q: "¿Cómo empezamos?",
        a: "Con un diagnóstico de datos. Primero firmamos un acuerdo de confidencialidad (NDA), luego conocemos tu empresa y los sistemas con los que opera, y nos reunimos contigo para acordar un plan y una hoja de ruta. Envíanos un mensaje o escríbenos por WhatsApp para coordinarlo.",
      },
      {
        q: "¿Cuánto cuesta probar SEDA?",
        a: "Nada. Construimos la solución completa gratis y la usas en una prueba de dos semanas a un mes, según la solución. Si te sirve, pagas al terminar la prueba. Si no, la retiramos, sin ningún costo para ti.",
      },
    ],
  },
  contact: {
    title: "Construye con SABER.",
    titleMuted: "Hablemos de tus datos.",
    body: "Cuéntanos sobre tu empresa y lo que necesitas. Respondemos en un día hábil.",
    cta: "Envíanos un mensaje",
    whatsapp: "WhatsApp",
    whatsappText: "¡Hola SABER! Los encontré a través de su sitio web.",
    email: "hello@saberetl.com",
  },
  sumaPage: {
    meta: "SUMA es software médico para la nueva era de la salud en Latinoamérica: historia clínica, recetas, agenda y facturación electrónica en un solo lugar.",
    kicker: "SUMA · Infraestructura médica",
    title: "Software médico para la nueva era de la salud.",
    titleMuted: "Hecho para los doctores de Latinoamérica.",
    intro: "SUMA reúne historia clínica, recetas, agenda y facturación electrónica en una interfaz serena, para que los doctores dediquen su tiempo a sus pacientes, no al papeleo.",
    featuresTitle: "Todo lo que necesita un consultorio.",
    featuresSubtitle: "En un solo lugar.",
    features: [
      { name: "Historia clínica", body: "Cada consulta, diagnóstico y nota en una sola historia del paciente, lista antes de que entre al consultorio." },
      { name: "Recetas", body: "Emite recetas desde la historia del paciente, y cada una queda guardada en su registro." },
      { name: "Agenda", body: "La agenda del día de un vistazo: quién sigue, quién ya llegó y quién viene con retraso." },
      { name: "Facturación electrónica", body: "Factura cada consulta electrónicamente desde la misma pantalla, sin un sistema aparte." },
      { name: "IA en todo", body: "La IA se encarga del trabajo repetitivo en toda la app, para que los doctores mantengan su atención en el paciente." },
      { name: "Privacidad del paciente", body: "Diseñado en torno a la privacidad del paciente, con los datos de cada consultorio reservados a su propio equipo." },
    ],
    talk: "Habla con nosotros",
  },
  sedaPage: {
    meta: "SEDA es el servicio de datos y analítica de SABER: conectamos los sistemas de una empresa, modelamos sus datos y construimos los dashboards con los que deciden sus líderes.",
    kicker: "SEDA · Analítica de datos",
    title: "De datos dispersos a decisiones claras.",
    titleMuted: "Datos y analítica, hechos por nosotros.",
    intro: "Conectamos los sistemas con los que opera una empresa, los convertimos en números confiables y construimos los dashboards con los que deciden sus líderes.",
    servicesTitle: "Qué hacemos.",
    servicesSubtitle: "Conectar, modelar, decidir.",
    services: [
      { name: "Conectar", body: "Unimos los sistemas que ya usas, desde ventas e inventario hasta contabilidad y hojas de cálculo, en un solo flujo de datos confiable." },
      { name: "Modelar", body: "Limpiamos y ordenamos esos datos con definiciones claras, para que todos los equipos trabajen con los mismos números." },
      { name: "Decidir", body: "Construimos los dashboards que tus líderes usan a diario, diseñados en torno a las decisiones que realmente toman." },
    ],
    processTitle: "Cómo trabajamos.",
    processSubtitle: "Cero riesgo, desde el primer día.",
    process: [
      { name: "Diagnóstico de datos", body: "Primero firmamos un acuerdo de confidencialidad (NDA). Luego conocemos tu empresa: cómo opera y con qué sistemas." },
      { name: "Plan y hoja de ruta", body: "Nos reunimos para mostrarte lo que encontramos y acordar cómo implementarlo, paso a paso." },
      { name: "Lo construimos gratis", body: "Construimos la solución completa sin costo, y la usas en una prueba gratuita de dos semanas a un mes, según la solución." },
      { name: "Tú decides", body: "Si te sirve, pagas al terminar la prueba. Si no, la retiramos, sin costo ni riesgo para ti.", tag: "Cero riesgo" },
    ],
    processNote: "Solo pagas por una solución que ya usaste y sabes que te funciona.",
    supportTitle: "Y nos quedamos.",
    supportBody: "Las empresas cambian, y sus datos también. Mantenemos los flujos funcionando y los dashboards al día mientras creces.",
    clientsLabel: "Confían en nosotros",
    talk: "Empieza con un diagnóstico de datos",
  },
  contactPage: {
    meta: "Cuéntale a SABER sobre tu empresa y lo que necesitas. Respondemos en un día hábil.",
    title: "Habla con SABER.",
    titleMuted: "Cuéntanos qué necesitas.",
    intro: "Con unas líneas sobre tu empresa y lo que estás haciendo nos basta. Respondemos en un día hábil.",
    other: "¿Prefieres otro medio?",
    emailAction: "Escríbenos",
    whatsappAction: "Envíanos un mensaje",
    emailLabel: "Correo",
    whatsappLabel: "WhatsApp",
    name: "Nombre",
    email: "Correo de trabajo",
    company: "Empresa",
    optional: "opcional",
    message: "¿En qué podemos ayudarte?",
    messagePlaceholder: "¿A qué se dedica tu empresa y qué te gustaría resolver?",
    submit: "Enviar mensaje",
    sending: "Enviando…",
    successTitle: "Gracias, tu mensaje va en camino.",
    successBody: "Responderemos a {email} en un día hábil.",
    invalid: "Agrega tu nombre, un correo válido y un mensaje corto.",
    failed: "No pudimos enviar tu mensaje en este momento. Escríbenos directamente a",
  },
  footer: {
    tagline: "Infraestructura de datos para la nueva era del software.",
    rights: "Todos los derechos reservados.",
    privacy: "Privacidad",
  },
  privacy: {
    meta: "Cómo SABER trata la información que compartes con nosotros a través de este sitio.",
    title: "Política de privacidad.",
    updated: "Última actualización: 14 de diciembre de 2026",
    intro:
      "Esta política explica qué información recopila SABER a través de este sitio y cuando nos escribes, y qué hacemos con ella. Nuestros productos se rigen por sus propios acuerdos con cada cliente.",
    sections: [
      {
        heading: "Qué recopilamos",
        body: [
          "Este sitio no usa publicidad ni cookies de seguimiento. Guarda una sola cookie, saber-lang, que solo recuerda el idioma que elegiste.",
          "Cuando nos escribes, recibimos tu nombre, tu correo electrónico y lo que incluyas en tu mensaje.",
          "Nuestro proveedor de hosting guarda registros estándar del servidor, como la dirección IP y el tipo de navegador, para entregar el sitio y mantenerlo seguro.",
          "Contamos las visitas con Vercel Web Analytics, que no usa cookies ni te identifica. Nos dice qué páginas se leen y, de forma aproximada, de dónde vienen las visitas, nada más.",
        ],
      },
      {
        heading: "Cómo la usamos",
        body: [
          "Usamos tus mensajes solo para responderte y conversar sobre cómo trabajar juntos. No vendemos tu información ni la compartimos con fines de marketing.",
        ],
      },
      {
        heading: "Datos de clientes",
        body: [
          "Cuando una empresa trabaja con nosotros, tratamos sus datos solo según sus instrucciones y bajo un acuerdo escrito que define cómo se protegen, dónde se almacenan y cómo se eliminan.",
        ],
      },
      {
        heading: "Cuánto tiempo la guardamos",
        body: [
          "Guardamos la correspondencia mientras sea útil para nuestra relación contigo y la eliminamos cuando lo pidas, salvo que la ley nos obligue a conservarla.",
        ],
      },
      {
        heading: "Tus derechos",
        body: [
          "Según la Ley Orgánica de Protección de Datos Personales (LOPDP) del Ecuador, el Reglamento General de Protección de Datos (RGPD) en España, y leyes similares donde vivas, puedes pedir acceder, rectificar o eliminar tus datos personales, u oponerte a su uso. Escríbenos y responderemos dentro del plazo que exige la ley.",
        ],
      },
    ],
    contact: "¿Preguntas sobre esta política o tus datos? Escríbenos a",
  },
  notFound: {
    title: "Esta página no existe.",
    back: "Volver al inicio",
  },
};

export const translations: Record<Lang, Dict> = { en, es };
