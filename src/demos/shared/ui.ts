import { demoLanding, type DemoLang } from "../types";

/** Interface words the shared demo components use, per demo language. */
export const ui = {
  es: {
    demoNote: "Demo de StationByte · Negocio ficticio",
    demoCta: "Quiero una así",
    language: "Idioma",
    languages: { es: "Español", en: "English", pt: "Português" },
    call: "Llamar",
    whatsapp: "WhatsApp",
    whatsappMsg: "Hola, quería pedir un presupuesto.",
    directions: "Cómo llegar",
    website: "Sitio web",
    open: "Abierto",
    googleTitle: "Así te encuentran en Google",
    googleNote: "Ficha de Google configurada (ejemplo)",
    reviewsOnGoogle: "reseñas en Google",
    reviewsTitle: "Lo que dicen nuestros clientes",
    reviewsNote: "Reseñas de ejemplo",
    reviewLink: "Déjanos tu reseña",
    servicesTitle: "Nuestros servicios",
    seeService: "Ver servicio",
    includes: "Qué incluye",
    howWeWork: "Cómo lo hacemos",
    questions: "Preguntas frecuentes",
    askQuote: "Pedir presupuesto",
    backHome: "Volver al inicio",
    areas: "Trabajamos en",
    rights: "Todos los derechos reservados",
    legal: ["Aviso legal", "Privacidad", "Cookies"],
  },
  en: {
    demoNote: "StationByte demo · Fictional business",
    demoCta: "I want one like this",
    language: "Language",
    languages: { es: "Español", en: "English", pt: "Português" },
    call: "Call",
    whatsapp: "WhatsApp",
    whatsappMsg: "Hi, I’d like a quote.",
    directions: "Directions",
    website: "Website",
    open: "Open",
    googleTitle: "How customers find you on Google",
    googleNote: "Google Business Profile, set up (example)",
    reviewsOnGoogle: "Google reviews",
    reviewsTitle: "What our customers say",
    reviewsNote: "Sample reviews",
    reviewLink: "Write a review",
    servicesTitle: "Our services",
    seeService: "See service",
    includes: "What’s included",
    howWeWork: "How we do it",
    questions: "Frequently asked questions",
    askQuote: "Get a free estimate",
    backHome: "Back to home",
    areas: "Areas we serve",
    rights: "All rights reserved",
    legal: ["Terms", "Privacy", "Cookies"],
  },
  pt: {
    demoNote: "Demo da StationByte · Negócio fictício",
    demoCta: "Quero um assim",
    language: "Idioma",
    languages: { es: "Español", en: "English", pt: "Português" },
    call: "Ligar",
    whatsapp: "WhatsApp",
    whatsappMsg: "Olá, queria pedir um orçamento.",
    directions: "Como chegar",
    website: "Site",
    open: "Aberto",
    googleTitle: "Assim te encontram no Google",
    googleNote: "Perfil do Google configurado (exemplo)",
    reviewsOnGoogle: "avaliações no Google",
    reviewsTitle: "O que dizem nossos clientes",
    reviewsNote: "Avaliações de exemplo",
    reviewLink: "Deixe sua avaliação",
    servicesTitle: "Nossos serviços",
    seeService: "Ver serviço",
    includes: "O que inclui",
    howWeWork: "Como fazemos",
    questions: "Perguntas frequentes",
    askQuote: "Pedir orçamento",
    backHome: "Voltar ao início",
    areas: "Atendemos em",
    rights: "Todos os direitos reservados",
    legal: ["Termos de uso", "Privacidade", "Cookies"],
  },
} satisfies Record<DemoLang, unknown>;

/**
 * Contact links for a demo. Demos use fictional businesses with fictional numbers, so every call and WhatsApp
 * button opens StationByte's WhatsApp instead, saying which demo the visitor was looking at.
 */
export function demoContact(lang: DemoLang, businessName: string, slug: string) {
  const number = (process.env.NEXT_PUBLIC_WEBSITES_WHATSAPP ?? "").replace(/\D/g, "");
  const text = {
    es: `Hola, estoy viendo la demo «${businessName}» (${slug}) y quiero una web así para mi negocio.`,
    en: `Hi, I’m looking at the "${businessName}" demo (${slug}) and I’d like a website like this for my business.`,
    pt: `Olá, estou vendo a demo “${businessName}” (${slug}) e quero um site assim para o meu negócio.`,
  }[lang];
  const whatsapp = number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : demoLanding[lang];
  return { whatsapp, call: whatsapp };
}
